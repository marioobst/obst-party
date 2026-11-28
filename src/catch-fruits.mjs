export const FRUITS=[
  {value:2,name:'Kirschen',color:'#742341',background:'#fff0ee'},
  {value:4,name:'Erdbeere',color:'#8d2341',background:'#ffe0e9'},
  {value:8,name:'Zitrone',color:'#67510e',background:'#fff0b5'},
  {value:16,name:'Orange',color:'#793616',background:'#ffdaad'},
  {value:32,name:'Birne',color:'#35551b',background:'#e5f1b5'},
  {value:64,name:'Apfel',color:'#882e31',background:'#ffc7b8'},
  {value:128,name:'Pfirsich',color:'#773333',background:'#fdbeb4'},
  {value:256,name:'Trauben',color:'#4a2f75',background:'#e6cef8'},
  {value:512,name:'Ananas',color:'#604617',background:'#f4dc8c'},
  {value:1024,name:'Kokosnuss',color:'#55392d',background:'#e7d3bd'},
  {value:2048,name:'Wassermelone',color:'#184e38',background:'#bce8bc'}
];
export function fruit(value){return FRUITS.find(f=>f.value===value)||{...FRUITS.at(-1),value,name:'Melonenfest'};}
const face=(x=50,y=59)=>`<g fill="#352631"><ellipse cx="${x-9}" cy="${y}" rx="2.5" ry="3.5"/><ellipse cx="${x+9}" cy="${y}" rx="2.5" ry="3.5"/></g><path d="M${x-4} ${y+9}q4 5 8 0" fill="none" stroke="#352631" stroke-width="2.4" stroke-linecap="round"/><g fill="#fa8e97" opacity=".65"><ellipse cx="${x-15}" cy="${y+6}" rx="4" ry="2"/><ellipse cx="${x+15}" cy="${y+6}" rx="4" ry="2"/></g>`;
const leaf='<path d="M50 26Q52 5 75 15Q72 34 50 26" fill="#4b9b4b" stroke="#34723d" stroke-width="2"/><path d="M53 25l15-7" stroke="#a8d67c" stroke-width="2" stroke-linecap="round"/>';
export function fruitSvg(value,prefix='f'){
  const rank=Math.min(10,Math.max(0,Math.log2(value)-1)),id=prefix.replace(/[^a-zA-Z0-9_-]/g,'');
  const shapes=[
    `<path d="M29 48Q32 17 58 14Q65 30 72 47" fill="none" stroke="#438346" stroke-width="4" stroke-linecap="round"/><path d="M56 15Q37 3 35 17Q42 28 56 15" fill="#78b75d"/><circle cx="29" cy="62" r="21" fill="url(#${id}a)"/><circle cx="70" cy="62" r="21" fill="url(#${id}a)"/><ellipse cx="22" cy="53" rx="5" ry="7" fill="#fff" opacity=".4"/><ellipse cx="63" cy="53" rx="5" ry="7" fill="#fff" opacity=".4"/>${face(29,61)}${face(70,61)}`,
    `<path d="M23 39Q22 20 50 25Q81 20 79 41Q71 70 51 88Q28 73 23 39" fill="url(#${id}a)" stroke="#c13e56" stroke-width="2"/><path d="M50 30L32 15l6 17-18 1 20 10 10-12 11 12 21-9-20-3 4-16Z" fill="#4a9b57"/><g fill="#ffe5a0">${[[34,46],[49,43],[65,46],[31,58],[69,58],[40,72],[60,72],[50,80]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="1.7" ry="2.7" transform="rotate(-15 ${x} ${y})"/>`).join('')}</g>${face(50,58)}`,
    `${leaf}<path d="M18 46Q21 23 48 29Q67 23 81 44Q96 49 82 57Q76 82 51 78Q29 84 18 63Q5 57 18 46" fill="url(#${id}a)" stroke="#d6a226" stroke-width="2"/><path d="M30 42Q35 34 46 36" fill="none" stroke="#fff9d4" stroke-width="6" stroke-linecap="round"/>${face(50,55)}`,
    `${leaf}<circle cx="50" cy="57" r="32" fill="url(#${id}a)" stroke="#d67b25" stroke-width="2"/><path d="M29 43Q35 33 46 34" fill="none" stroke="#ffdf95" stroke-width="7" stroke-linecap="round"/><g fill="#ce791c" opacity=".25"><circle cx="29" cy="65" r="1"/><circle cx="73" cy="56" r="1"/><circle cx="62" cy="78" r="1"/></g>${face()}`,
    `<path d="M48 27q-4-15 3-18" stroke="#73553a" stroke-width="5" stroke-linecap="round"/>${leaf}<path d="M50 23Q32 25 34 42Q12 63 23 79Q30 95 52 91Q78 93 81 75Q84 57 65 44Q66 26 50 23" fill="url(#${id}a)" stroke="#7aab48" stroke-width="2"/><path d="M32 64q-5 12 2 17" stroke="#e9f6a9" stroke-width="6" fill="none" stroke-linecap="round"/>${face(51,66)}`,
    `<path d="M50 32q-7-15 0-23" stroke="#70513d" stroke-width="5" stroke-linecap="round"/>${leaf}<path d="M50 31Q25 16 19 45Q10 65 27 83Q38 96 50 88Q64 95 76 82Q92 63 81 43Q74 20 50 31" fill="url(#${id}a)" stroke="#c34c4b" stroke-width="2"/><path d="M29 44q-5 8-4 17" stroke="#ffbda5" stroke-width="7" fill="none" stroke-linecap="round"/>${face(51,58)}`,
    `${leaf}<path d="M50 35Q30 19 20 39Q7 60 28 81Q42 94 50 90Q67 93 83 68Q95 43 73 29Q62 24 50 35" fill="url(#${id}a)" stroke="#d78070" stroke-width="2"/><path d="M51 39q-8 18 0 36" stroke="#d96f6a" fill="none" stroke-width="2.5" opacity=".5"/><path d="M30 43q-8 9-5 17" fill="none" stroke="#ffdbc0" stroke-width="6" stroke-linecap="round"/>${face(52,58)}`,
    `<path d="M50 34q2-20 13-22" fill="none" stroke="#5c7548" stroke-width="4"/><path d="M54 26Q27 2 24 26Q31 43 54 26" fill="#629c5c"/>${[[35,42],[63,42],[25,59],[49,59],[74,59],[37,76],[61,76],[49,90]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="13" fill="url(#${id}a)" stroke="#8156aa" stroke-width="1.5"/>`).join('')}${face(49,57)}`,
    `<path d="M37 36L24 12l17 9 5-18 10 18 18-12-9 27" fill="#549459" stroke="#3c794b" stroke-width="2"/><rect x="24" y="30" width="53" height="62" rx="24" fill="url(#${id}a)" stroke="#b58d36" stroke-width="2"/><g stroke="#b38b35" opacity=".5" stroke-width="1.5"><path d="M27 46l40 40M25 63l26 26M40 33l34 34M72 46L33 85M75 63L50 90M60 33L27 66"/></g>${face(51,58)}`,
    `<path d="M18 55Q16 20 50 19Q88 21 84 56L78 81Q46 106 23 79Z" fill="url(#${id}a)" stroke="#87634f" stroke-width="2"/><ellipse cx="51" cy="43" rx="31" ry="25" fill="#f9efdc" stroke="#b98c65" stroke-width="5"/><ellipse cx="51" cy="43" rx="22" ry="16" fill="#fff9e9"/>${face(51,42)}<g stroke="#ac8966" fill="none" stroke-width="2" opacity=".6"><path d="M23 61l6 18M37 70l4 18M65 70l-3 18M79 60l-6 19"/></g>`,
    `<path d="M11 37Q51 13 90 38Q83 88 50 92Q17 87 11 37" fill="#4e9b61" stroke="#357b50" stroke-width="2"/><path d="M17 39Q52 19 84 40Q77 79 50 84Q26 78 17 39" fill="#d4e7a4"/><path d="M23 40Q50 24 79 41Q72 72 50 77Q30 72 23 40" fill="url(#${id}a)"/>${[[35,42],[65,42],[30,53],[72,53],[42,67],[61,68]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="1.5" ry="2.7" fill="#663f40"/>`).join('')}${face(51,48)}`
  ];
  const colors=[['#ff7689','#c72d50'],['#ff8193','#e44768'],['#fff28c','#e9bd37'],['#ffc06b','#ed9236'],['#dcf195','#94c45a'],['#ff9c83','#dd5d58'],['#ffdbac','#ec9388'],['#c29de4','#9364b7'],['#f9e190','#d6ae4b'],['#c6a380','#8a664e'],['#ff9b9f','#eb6679']][rank];
  return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"><defs><linearGradient id="${id}a" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="${colors[0]}"/><stop offset="1" stop-color="${colors[1]}"/></linearGradient></defs><ellipse cx="51" cy="92" rx="26" ry="4" fill="#382342" opacity=".08"/>${shapes[rank]}</svg>`;
}
