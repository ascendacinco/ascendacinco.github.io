// Aviso do Sistema no canto da tela. Só entra aqui o que for verdade; avaliação de outra pessoa, só real e autorizada.
import{calmo}from'./lib.js';
const M=[['?','Sua Avaliação de Despertar ainda não foi registrada.']];
export default function(lar,clique){let k=0,fim=false,t;const cenas=[...document.querySelectorAll(innerWidth<900?'.cena,.hero,.passos,.final':'.cena,.hero,.final')];
 const livre=()=>!document.hidden&&!cenas.some(e=>{const r=e.getBoundingClientRect();return r.top<innerHeight*.6&&r.bottom>innerHeight*.3});
 const mostra=()=>{if(fim)return;if(!livre()){t=setTimeout(mostra,1500);return}const m=M[k%M.length],voce=m[0]==='?',lk=document.querySelector('.fixo').getAttribute('href').replace(/utm_content=[^&#]*/,'utm_content=aviso'),e=document.createElement('div');e.className='aviso holo'+(voce?' voce':'');e.dataset.r=m[0];
  e.innerHTML=`${voce?'<span class="selo-r">?</span>':`<img src="site/img/rank-${m[0]}.webp" alt="" width="52" height="52">`}<div><span class="rotulo">[Sistema]${voce?' Aviso':''}</span><p>${m[1]}</p>${voce?`<a href="${lk}">Fazer minha avaliação</a>`:''}</div><button type="button" aria-label="Fechar aviso">×</button><i></i>`;
  lar.replaceChildren(e);clique(1.5);if(!calmo)e.animate([{transform:'translateX(-110%)',opacity:0},{transform:'translateX(3%)',opacity:1,offset:.7},{transform:'none'}],{duration:520,easing:'cubic-bezier(.2,.8,.2,1)'});
  const sai=()=>{clearTimeout(t);const a=calmo?null:e.animate([{opacity:1},{opacity:0,transform:'translateX(-40%)'}],{duration:260,fill:'forwards'});if(a)a.onfinish=()=>e.remove();else e.remove();k++;if(k>=M.length)return;t=setTimeout(mostra,14000)};
  e.querySelector('button').onclick=()=>{sai();clearTimeout(t);fim=true};t=setTimeout(sai,voce?9000:6500)};
addEventListener('scroll',()=>{if(lar.firstChild)lar.classList.toggle('longe',!livre())},{passive:true});
 new IntersectionObserver(e=>{lar.style.visibility=e[0].isIntersecting?'hidden':''},{threshold:.35}).observe(document.querySelector('.final .carta'));
 t=setTimeout(mostra,window.__fixo?300:25000);window.__aviso=n=>{clearTimeout(t);k=n;mostra()}}
