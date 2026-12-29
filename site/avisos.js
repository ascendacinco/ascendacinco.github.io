// Avisos do Sistema no canto da tela. Só Rank real, vindo do banco. O nome só vem de quem autorizou no app.
import{calmo}from'./lib.js';
const T=[(r,n)=>`Após despertar, ${n||'um novo Caçador'} realizou a Avaliação de Rank da Associação. O medidor de mana registrou <b>Rank ${r}</b>.`,
 (r,n)=>`${n||'Um novo Caçador'} passou pela Avaliação de Rank na Associação e teve seu poder mágico medido como <b>Rank ${r}</b>.`,
 (r,n)=>`${n||'Um novo Caçador'} passou pela Avaliação de Despertar na Associação e foi classificado como <b>Rank ${r}</b>.`];
const VOCE=['?','Sua Avaliação de Despertar ainda não foi registrada.'];let M=[VOCE];
const dia=d=>d<1?'hoje':d<2?'ontem':`há ${d} dias`;
async function ranks(){if(window.__ranks)return window.__ranks;
 const r=await fetch('https://cmsguhjqniqmyhrfgnuy.supabase.co/rest/v1/rpc/recent_rank_notices',{method:'POST',headers:{'Content-Type':'application/json',apikey:'sb_publishable_TjluAYy4KNu1YOU8WiY3CQ_B7aPGUtw'},body:'{}'});return r.ok?r.json():[]}
const limpo=n=>typeof n==='string'&&/^[\p{L}\p{N} ._'-]{2,24}$/u.test(n)?`<b>${n}</b>`:'';
const mistura=l=>{for(let i=l.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[l[i],l[j]]=[l[j],l[i]]}return l};
// sorteia até 4 nomes autorizados e 3 sem nome entre os mais recentes; se o banco não responder, fica só o aviso para o visitante
async function sorteia(){try{const l=(await ranks()).filter(x=>x.days_ago>=0).map(x=>[x.rank,x.days_ago|0,limpo(x.name)]).filter(x=>(x[2]?/^[A-ES]$/:/^[A-E]$/).test(x[0]));
 const L=mistura([...mistura(l.filter(x=>x[2])).slice(0,4),...mistura(l.filter(x=>!x[2])).slice(0,3)]);
 M=[...L.map(([r,d,n],i)=>[r,T[i%3](r,n),dia(d)]),VOCE]}catch{}}
export default function(lar,clique){let k=0,fim=false,t;const cenas=[...document.querySelectorAll(innerWidth<900?'.cena,.hero,.passos,.planos,.final':'.cena,.hero,.planos,.final')];
 const livre=()=>!document.hidden&&!cenas.some(e=>{const r=e.getBoundingClientRect();return r.top<innerHeight*.6&&r.bottom>innerHeight*.3});
 const mostra=()=>{if(fim)return;if(!livre()){t=setTimeout(mostra,1500);return}const m=M[k%M.length],voce=m[0]==='?',lk=document.querySelector('.fixo').getAttribute('href').replace(/utm_content=[^&#]*/,'utm_content=aviso'),e=document.createElement('div');e.className='aviso holo'+(voce?' voce':'');e.dataset.r=m[0];
  e.innerHTML=`${voce?'<span class="selo-r">?</span>':`<img src="site/img/rank-${m[0]}.webp" alt="" width="52" height="52">`}<div><span class="rotulo">[Sistema]${voce?' Aviso':' '+m[2]}</span><p>${m[1]}</p>${voce?`<a href="${lk}">Fazer minha avaliação</a>`:''}</div><button type="button" aria-label="Fechar aviso">×</button><i></i>`;
  lar.replaceChildren(e);clique(1.5);if(!calmo)e.animate([{transform:'translateX(-110%)',opacity:0},{transform:'translateX(3%)',opacity:1,offset:.7},{transform:'none'}],{duration:520,easing:'cubic-bezier(.2,.8,.2,1)'});
  const sai=()=>{clearTimeout(t);const a=calmo?null:e.animate([{opacity:1},{opacity:0,transform:'translateX(-40%)'}],{duration:260,fill:'forwards'});if(a)a.onfinish=()=>e.remove();else e.remove();k++;if(k>=M.length)return;t=setTimeout(mostra,14000)};
  e.querySelector('button').onclick=()=>{sai();clearTimeout(t);fim=true};t=setTimeout(sai,voce?9000:6500)};
addEventListener('scroll',()=>{if(lar.firstChild)lar.classList.toggle('longe',!livre())},{passive:true});
 new IntersectionObserver(e=>{lar.style.visibility=e[0].isIntersecting?'hidden':''},{threshold:.35}).observe(document.querySelector('.final .carta'));
 t=setTimeout(async()=>{await sorteia();mostra()},window.__fixo?300:9000);window.__aviso=n=>{clearTimeout(t);k=n;mostra()}}
