import {test} from 'node:test';
import assert from 'node:assert/strict';
import worker from './worker.mjs';
import {handleContact,contactRoute} from './contact-worker.mjs';

const origin='https://obst.party';
function request({path='/api/kontakt',body={name:'Test',email:'visitor@example.org',message:'Eine lokale Testnachricht.'},headers={},method='POST',raw}={}) {
  return new Request(origin+path,{method,headers:{Origin:origin,Accept:'application/json','Content-Type':'application/x-www-form-urlencoded','CF-Connecting-IP':'192.0.2.1',...headers},...(method==='POST'?{body:raw??new URLSearchParams(body)}:{})});
}
function environment(){const messages=[],keys=[];return {messages,keys,env:{CONTACT_EMAIL:{async send(message){messages.push(message);return {messageId:'test-only'};}},CONTACT_LIMIT:{async limit({key}){keys.push(key);return {success:true};}}}};}

test('all six imprint forms use one restricted contact service without invoking game assets',async()=>{
  for(const prefix of ['','/obstgartenwache','/obst-fusion','/obst-rallye','/obst-n-plopp','/obstland']){
    const {env,messages,keys}=environment();
    const response=await worker.fetch(request({path:prefix+'/api/kontakt?ignored=1'}),env);
    assert.equal(response.status,200);assert.equal((await response.json()).ok,true);
    assert.equal(messages.length,1);assert.equal(messages[0].to,'party@marioobst.com');
    assert.equal(messages[0].replyTo,'visitor@example.org');assert.equal(messages[0].from.email,'party@formular.marioobst.com');
    assert.ok(messages[0].text.includes(prefix+'/impressum'));assert.ok(!messages[0].text.includes('192.0.2.1'));
    assert.ok(!keys[0].includes('192.0.2.1'));assert.equal(keys[0].length,'obst-party-contact:'.length+64);
  }
  assert.equal(contactRoute('/obstlandish/api/kontakt'),null);assert.equal(contactRoute('/api/kontakt/extra'),null);
});

test('name is optional, plain text is retained and successful response never echoes submissions',async()=>{
  const {env,messages}=environment();
  const response=await handleContact(request({body:{email:'a+b@example.org',message:'<script>Kein HTML</script>\nZeile zwei.'}}),env);
  assert.equal(response.status,200);assert.ok(messages[0].text.includes('<script>Kein HTML</script>'));
  assert.equal(messages[0].html,undefined);assert.ok(!(await response.text()).includes('<script>'));
});

test('invalid inputs, header injection, honeypots and unexpected recipients do not send',async()=>{
  const cases=[{email:'bad',message:'Hallo'},{email:'ok@example.org\r\nBcc: other@example.org',message:'Hallo'},
    {email:'ok@example.org',message:'  '},{email:'ok@example.org',message:'x'.repeat(5001)},
    {email:'ok@example.org',message:'Hallo',name:'Name\nBcc'},{email:'ok@example.org',message:'Hallo',website:'spam'},
    {email:'ok@example.org',message:'Hallo',to:'other@example.org'}];
  for(const body of cases){const {env,messages}=environment();const response=await handleContact(request({body}),env);assert.equal(response.status,400);assert.equal(messages.length,0);}
  const {env,messages}=environment();assert.equal((await handleContact(request({raw:'email=a@example.org&email=b@example.org&message=Hallo'}),env)).status,400);assert.equal(messages.length,0);
});

test('cross-origin submissions, unsupported methods and body formats are rejected',async()=>{
  for(const [options,expected] of [[{headers:{Origin:'https://example.net'}},403],[{headers:{Origin:''}},403],[{headers:{'Sec-Fetch-Site':'cross-site'}},403],[{method:'GET'},405],[{headers:{'Content-Type':'application/json'}},415]]){
    const {env,messages}=environment();const response=await handleContact(request(options),env);assert.equal(response.status,expected);assert.equal(messages.length,0);
  }
});

test('body size is bounded even when Content-Length is missing or incorrect',async()=>{
  for(const options of [{raw:'message='+ 'x'.repeat(70000)},{headers:{'Content-Length':'70000'}}]){
    const {env,messages}=environment();assert.equal((await handleContact(request(options),env)).status,413);assert.equal(messages.length,0);
  }
});

test('the advertised character limit also accepts URL-encoded German text',async()=>{
  const {env,messages}=environment();
  const text='Grüße aus Thüringen. '.repeat(200);
  assert.ok(text.length<5000);
  assert.equal((await handleContact(request({body:{email:'test@example.org',message:text}}),env)).status,200);
  assert.ok(messages[0].text.includes(text.trim()));
});

test('unavailable bindings, rate limits and delivery failures fail honestly without sending twice',async()=>{
  assert.equal((await handleContact(request(),{})).status,503);
  const limited=environment();limited.env.CONTACT_LIMIT.limit=async()=>({success:false});
  const tooMany=await handleContact(request(),limited.env);assert.equal(tooMany.status,429);assert.equal(tooMany.headers.get('Retry-After'),'60');assert.equal(limited.messages.length,0);
  const failed=environment();failed.env.CONTACT_EMAIL.send=async()=>{throw new Error('Private provider error');};
  const response=await handleContact(request(),failed.env);assert.equal(response.status,502);assert.ok(!(await response.text()).includes('Private provider'));
});

test('without JavaScript the form returns an accessible result with a fixed return link',async()=>{
  const {env}=environment();const response=await handleContact(request({path:'/obstland/api/kontakt',headers:{Accept:'text/html'}}),env);
  assert.equal(response.status,200);assert.ok((await response.text()).includes('href="/obstland/impressum#kontakt"'));
  assert.equal(response.headers.get('Cache-Control'),'no-store');
});
