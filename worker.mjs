// Public entrance. Games are separate Workers reached only through service bindings.
import {contactRoute,handleContact} from './contact-worker.mjs';
export const games=Object.freeze([
  {path:'/obstgartenwache',binding:'GARTENWACHE'},
  {path:'/obst-fusion',binding:'FRUCHTFUSION'},
  {path:'/obst-rallye',binding:'OBST_RALLYE'},
  {path:'/obst-n-plopp',binding:'OBST_N_PLOPP'},
  {path:'/obstland',binding:'OBSTLAND'}
]);

export const aliases=Object.freeze([{from:'/gartenwache',to:'/obstgartenwache'},{from:'/fruchtfusion',to:'/obst-fusion'},{from:'/obstplopp',to:'/obst-n-plopp'}]);

export default {
  async fetch(request,env){
    const url=new URL(request.url);
    if(contactRoute(url.pathname))return handleContact(request,env);
    if(!['GET','HEAD'].includes(request.method))return new Response('Diese Website unterstützt nur GET und HEAD.',{status:405,headers:{Allow:'GET, HEAD','Content-Type':'text/plain; charset=utf-8'}});
    const alias=aliases.find(a=>url.pathname===a.from||url.pathname.startsWith(a.from+'/'));
    if(alias){url.pathname=alias.to+url.pathname.slice(alias.from.length);if(url.pathname===alias.to+'/')url.pathname=alias.to;return Response.redirect(url.href,308);}
    const game=games.find(g=>url.pathname===g.path||url.pathname.startsWith(g.path+'/'));
    if(!game)return env.ASSETS.fetch(request);
    if(url.pathname===game.path+'/'){
      url.pathname=game.path;
      return Response.redirect(url.href,308);
    }
    const service=env[game.binding];
    if(!service)return new Response('Dieses Spiel ist gerade nicht verfügbar. Bitte versuche es später erneut.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8','Cache-Control':'no-store'}});
    const upstream=new URL(url);upstream.pathname=url.pathname.slice(game.path.length)||'/';
    const response=await service.fetch(new Request(upstream,{method:request.method,headers:request.headers,redirect:'manual'}));
    // Asset clean-URL redirects and legacy aliases must stay inside the game's path.
    const location=response.headers.get('Location');
    if(location&&[301,302,303,307,308].includes(response.status)){
      const target=new URL(location,upstream);
      if(target.origin===url.origin&&target.pathname!==game.path&&!target.pathname.startsWith(game.path+'/')){
        target.pathname=game.path+(target.pathname==='/'?'':target.pathname);
        const headers=new Headers(response.headers);headers.set('Location',target.href);
        return new Response(response.body,{status:response.status,statusText:response.statusText,headers});
      }
    }
    return response;
  }
};
