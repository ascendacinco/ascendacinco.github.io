import{abrir,COMUM,VS,clamp,mix,ss,hex,calmo}from'./lib.js';import evolucao from'./evolucao.js';import olhos from'./olhos.js';import fone from'./fone.js';import avisos from'./avisos.js';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
// quem vem da tela de assinatura do app (?de=app) já tem Rank: sem flexões, sem cenas pesadas, só o que ajuda a decidir
const doApp=document.documentElement.classList.contains('do-app');
// ---------- cards: Rank, equipamento, card, filtro
const K=[['B','Épico com escudo','Lâmina',''],['D','Floresta com broquel','Lâmina',''],['C','Raro com adaga de gelo','Eclipse',''],['A','Dourado com escudo','Lâmina',''],['B','Épico com escudo','Eclipse','Holograma'],['E','Duna com adaga','Ferro',''],['C','Aço com dragão','Lâmina',''],['D','Vinho com estilete','Eclipse',''],['B','Épico com adaga','Lâmina',''],['A','Dourado com escudo','Ferro','Nanquim'],['C','Chamas negras','Ferro',''],['E','Trapos com escudo','Lâmina',''],['D','Runa celeste','Ferro','Holograma'],['A','Dourado com adaga','Eclipse',''],['C','Bronze com escudo','Lâmina',''],['B','Épico com dragão','Ferro',''],['D','Couro com escudo','Eclipse','Nanquim'],['E','Viajante com orbe','Eclipse',''],['A','Dourado com dragão','Eclipse','Holograma'],['C','Raro com botas cometa','Eclipse',''],['D','Preto com escudo','Ferro',''],['B','Épico com chamas','Eclipse',''],['E','Carvão com adaga','Ferro','Holograma'],['A','Dourado com capa nobre','Lâmina','']];
const COR={E:'#a9c4e0',D:'#3ddc68',C:'#4da3ff',B:'#b06cff',A:'#ffc747'},LUZ=new Set([9,16,18]); // os claros só entram na parada, para não piscar
const FOTO=[];let prontos=[];const carrega=i=>new Promise(r=>{const m=new Image;m.onload=()=>(m.decode?m.decode():Promise.resolve()).catch(()=>{}).then(()=>{FOTO[i]=m;prontos.push(i);r()});m.onerror=r;m.src=`site/cards/${i}.webp`});
// ---------- som: um clique seco a cada troca; só toca depois que a pessoa liga
let ac,som=false;const botSom=$('#som');function clique(f=1,forte=false){if(!som||!ac)return;const t=ac.currentTime,b=ac.createBuffer(1,900,44100),d=b.getChannelData(0);for(let i=0;i<900;i++)d[i]=(Math.random()*2-1)*Math.exp(-i/(forte?170:60));const s=ac.createBufferSource(),q=ac.createBiquadFilter(),g=ac.createGain();s.buffer=b;q.type='bandpass';q.frequency.value=(forte?900:2600)*f;q.Q.value=1.1;g.gain.value=forte?.5:.22;s.connect(q).connect(g).connect(ac.destination);s.start(t);if(forte){const o=ac.createOscillator(),h=ac.createGain();o.frequency.setValueAtTime(190,t);o.frequency.exponentialRampToValueAtTime(70,t+.12);h.gain.setValueAtTime(.35,t);h.gain.exponentialRampToValueAtTime(.001,t+.16);o.connect(h).connect(ac.destination);o.start(t);o.stop(t+.17)}}
const liga=v=>{som=v;if(v){ac??=new(window.AudioContext||window.webkitAudioContext)();ac.resume?.()}botSom.setAttribute('aria-pressed',v)};botSom.onclick=()=>{liga(!som);clique(1,true)};
const vibra=n=>{try{navigator.userActivation?.hasBeenActive&&navigator.vibrate?.(n)}catch{}};
// ---------- roleta: rajada rápida, freia, trava, recomeça
let velRol=0,corHero=hex(COR.B);const AZUL=hex('#3f8fe0'),OURO=hex('#c99a45'),of=$('.oferta');const raizCor=document.documentElement;let tomAlvo=hex(COR.B),tom=[...tomAlvo];
class Roleta{constructor(el,{leque=[],aoMudar,cor=true}={}){this.el=el;this.giro=$('.giro',el);this.cx=$('canvas',el).getContext('2d');this.leque=leque;this.aoMudar=aoMudar;this.cor=cor;this.n=0;this.passo=0;this.fila=[];this.parada=false;this.vis=false;this.lado=1;new IntersectionObserver(e=>{this.vis=e[0].isIntersecting;clearTimeout(this.t);if(this.vis)this.t=setTimeout(()=>this.roda(),500)}).observe(el)}
 desenha(cx,i){const m=FOTO[i];if(!m)return;cx.clearRect(0,0,420,799);cx.drawImage(m,0,0)}
 // o brilho é pintado só em cima do card, nunca no vazio em volta
 brilho(i){const c=this.cx,t0=performance.now(),f=t=>{if(this.n!==i)return;const k=(t-t0)/620;this.desenha(c,i);if(k>=1)return;const x=-260+k*940,g=c.createLinearGradient(x,0,x+230,70);g.addColorStop(0,'#fff0');g.addColorStop(.5,`rgba(255,255,255,${.5*Math.sin(Math.PI*k)})`);g.addColorStop(1,'#fff0');c.save();c.globalCompositeOperation='source-atop';c.fillStyle=g;c.fillRect(0,0,420,799);c.restore();requestAnimationFrame(f)};requestAnimationFrame(f)}
 mostra(i,forte){this.n=i;this.desenha(this.cx,i);const L=prontos.length;this.leque.forEach((c,k)=>this.desenha(c,prontos[(prontos.indexOf(i)+[1,L-1,2,L-2][k]+L)%L]));
  this.el.style.setProperty('--tom',COR[K[i][0]]);if(this.cor){corHero=hex(COR[K[i][0]]);raizCor.style.setProperty('--tom',COR[K[i][0]])}this.aoMudar?.(i,forte);
  if(!calmo){this.lado*=-1;this.giro.animate([{transform:`rotateY(${this.lado*(forte?16:11)}deg) scale(${forte?1.07:1.035})`},{transform:'none'}],{duration:forte?420:150,easing:'cubic-bezier(.2,.9,.25,1)'});if(forte&&this.cor)this.brilho(i)}
  clique(.92+Math.random()*.16,forte)}
 roda(){clearTimeout(this.t);if(!this.vis||this.parada||document.hidden){if(this.vis&&!this.parada)this.t=setTimeout(()=>this.roda(),600);return}
  if(prontos.length<3){this.t=setTimeout(()=>this.roda(),200);return}
  const R=calmo?[0]:[1,1,1,1,1,1,1,1.25,1.7,2.4,0],fim=this.passo>=R.length-1;let c=prontos.filter(i=>i!==this.n&&!this.fila.includes(i)&&(fim||!LUZ.has(i)));if(!c.length)c=prontos.filter(i=>i!==this.n);const i=c[Math.random()*c.length|0];this.fila.push(i);if(this.fila.length>Math.min(12,prontos.length-2))this.fila.shift();
  this.mostra(i,fim);const rap=clamp(1-Math.abs(velRol)*.0004,.72,1);this.t=setTimeout(()=>this.roda(),fim?(calmo?3200:1500):135*R[this.passo]*rap);this.passo=fim?0:this.passo+1}
 alterna(){this.parada=!this.parada;if(this.parada){clearTimeout(this.t);this.mostra(this.n,true);vibra(18)}else{this.passo=0;this.roda()}return this.parada}}
// ---------- hero
const hero=$('.hero'),lq=$('.leque');lq.innerHTML='<canvas width="420" height="799"></canvas>'.repeat(4);const dd=$$('.visor dd'),parar=$('.parar');
const R1=new Roleta($('.hero .carta'),{leque:$$('canvas',lq).map(c=>c.getContext('2d')),aoMudar(i){const k=K[i];[k[1],k[2],k[3]||'Sem filtro'].forEach((t,j)=>{if(dd[j].textContent!==t){dd[j].textContent=t;if(!calmo)dd[j].animate([{transform:'translateY(35%)',opacity:0},{transform:'none',opacity:1}],{duration:120})}})}});
const trava=()=>{const p=R1.alterna();hero.classList.toggle('travou',p);$('.h2b p').textContent=p?'Boa escolha. Falta o Rank dele. Toque no card para trocar.':'Equipamento você ganha treinando. O card e o filtro você escolhe.';if(p)$('.rankdele').focus({preventScroll:true});$('.hero .carta').setAttribute('aria-label',p?'Continuar a troca de visuais':'Parar a troca de visuais')};parar.onclick=trava;$('.hero .carta').onclick=()=>{if(!som&&!ac)liga(true);trava()};
// ---------- a Carta e a pedra de nível, os mesmos desenhos do app (AttributeCard.tsx). A cor da raridade vem do estilo (--c0, --c1, --c2)
const PENT=(x,y,r)=>[0,1,2,3,4].map(i=>{const a=(-90+72*i)*Math.PI/180;return[x+r*Math.cos(a),y+r*Math.sin(a)]}),PP=l=>l.map(q=>q.map(n=>+n.toFixed(2)).join()).join(' ');
const RARO=[['#eef3f9','#9fb0c6','#3b4a60'],['#7df0a6','#1fa85c','#08331d'],['#8ccbff','#1f78e0','#08264d'],['#d3a8ff','#7f3fe0','#260c52'],['#ffe08a','#d9930f','#442b02']],pinta=(e,n)=>RARO[n].forEach((c,i)=>e.style.setProperty('--c'+i,c));
const BORDA='M23 14H84Q97 14 97 27V78L77 98H16Q3 98 3 85V34Z',DENTRO='M24 16.3H84Q94.7 16.3 94.7 27V77L76 95.7H16Q5.3 95.7 5.3 85V35Z',FIG={EMP:[-3,13,112,.65,62,66],PUX:[-8,-3,110,1.052,45,45],PER:[10,-3,82,1.521,46,46],COR:[3.5,-3,103,.957,37,48],CAR:[-3,-4,109,1,50,64]};
const carta=(k,id)=>{const f=FIG[k];return`<svg class="carta-at" viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="${id}g" x2=".85" y2="1"><stop class="g0"/><stop class="g1" offset=".45"/><stop class="g2" offset="1"/></linearGradient><clipPath id="${id}c"><path d="${DENTRO}"/></clipPath><clipPath id="${id}u"><path d="M-60-60H160V${f[5]}H50V${f[4]}H-60Z"/><path d="${DENTRO}"/></clipPath></defs><path d="${BORDA}" class="bo"/><g clip-path="url(#${id}c)"><path d="M0 0H100V100H0Z" fill="url(#${id}g)"/><path d="M50 24 82.3 47.5 70 85.5H30L17.7 47.5Z" fill="none" stroke="#fff" stroke-width="1.6" opacity=".6"/><path d="M58 10H86L30 100H2Z" fill="#fff" opacity=".2"/></g><path d="${DENTRO}" fill="none" stroke="#fff" stroke-width="2.6"/><image clip-path="url(#${id}u)" href="site/img/ca-${k.toLowerCase()}.webp" x="${f[0]}" y="${f[1]}" width="${f[2]}" height="${(f[2]*f[3]).toFixed(1)}"/></svg>`};
const O=PENT(12,12.8,10.6),pedra=`<svg viewBox="0 0 24 24"><polygon class="p0" points="${PP(O)}"/><g class="p1"><polygon class="a" points="${PP(O)}"/><polygon class="b" points="${PP([O[1],O[2],O[3],[12,12.8]])}"/><polygon fill="#fff" opacity=".95" points="${PP([O[4],O[0],[12,12.8]])}"/></g></svg>`;
// ---------- primeira pergunta: pontos e títulos são os que o app dá para a flexão completa
{$('.icone').innerHTML=carta('EMP','rsp');const V=[null,[47,'Aríete Vivo',2],[55,'Punho do Arqueiro',2],[61,'Impacto Sísmico',3],[70,'Muralha em Movimento',3],[80,'Punho Lendário',4]],f=$('.pergunta'),r=$('.resposta'),C=['#a9c4e0','#3ddc68','#4da3ff','#b06cff','#ffc747'],L=[5,1,14,21,23];let volta;
 $$('.opcoes button').forEach((b,i)=>{b.onclick=()=>{
  if(!ac)liga(true);
  const v=V[i],n=v?v[2]:0,p=$('.ganho p',r),frase=x=>`${x} pontos${i===5?' ou mais':''}. Faltam 4 atributos para o seu Rank.`;
  r.style.setProperty('--t',C[n]);pinta($('.icone',r),n);
  $('.rotulo',r).textContent=v?'Empurrar':'Ponto de partida';$('strong',r).textContent=v?v[1]:'Tudo bem. Comece na parede.';
  p.textContent=v?frase(v[0]):'Flexão na parede também vale ponto. O treino parte daí.';
  f.hidden=true;r.hidden=false;volta=b;$('.botao',r).focus({preventScroll:true});clique(.8,true);vibra(22);
  if(!calmo){
   $('.ganho',r).animate([{transform:'scale(.86)',opacity:0,filter:'brightness(2.2)'},{transform:'scale(1.03)',opacity:1,offset:.6},{transform:'none',filter:'none'}],{duration:460,easing:'cubic-bezier(.2,.9,.25,1)'});
   if(v){const t0=performance.now(),q=t=>{if(r.hidden||volta!==b)return;const k=clamp((t-t0)/700);p.textContent=frase(Math.round(v[0]*(1-Math.pow(1-k,3))));if(k<1)requestAnimationFrame(q)};requestAnimationFrame(q)}}
  if(FOTO[L[n]]&&!R1.parada){clearTimeout(R1.t);R1.passo=0;R1.mostra(L[n],true);R1.t=setTimeout(()=>R1.roda(),2600)}}});
 $('.volta',r).onclick=()=>{r.hidden=true;f.hidden=false;volta?.focus({preventScroll:true})}}
const R2=new Roleta($('.final .carta'),{cor:false});
if(!doApp)(async()=>{const o=[0,3,1,2,5,4,7,8,10,14,13,6,9,11,12,15,16,17,18,19,20,21,22,23];await carrega(0);R1.mostra(0,true);await Promise.all(o.slice(1,5).map(carrega));const rede=navigator.connection||{},max=rede.saveData||/2g|3g/.test(rede.effectiveType||'')?10:o.length;for(let i=5;i<max;i+=3)await Promise.all(o.slice(i,i+3).map(carrega))})();
// ---------- atributos que evoluem com a rolagem
$('.lista-at').innerHTML=[['EMP','Empurrar','Da parede à flexão de um braço'],['PUX','Puxar','Com barra, ou com toalha e mesa'],['PER','Pernas','Da cadeira ao pistol squat'],['COR','Core','Da prancha ao L-sit'],['CAR','Cardio','Fôlego para o treino e para o dia']].map(a=>`<article class="cristal">${carta(a[0],'at'+a[0])}<div><h3>${a[1]}</h3><p>${a[2]}</p><span class="blocos">${`<u>${pedra}</u>`.repeat(6)}</span></div></article>`).join('');
const at=$$('.lista-at article').map(e=>({e,i:$('.carta-at',e),b:$$('u',e),n:-1})),RAR=['#e8eef4','#3ddc68','#4da3ff','#b06cff','#ffc747','#ff4d4d'];
// ---------- calendário da falta
$('.dias').innerHTML=['✓','✓','✕','3 min','✓','✓','✓'].map((t,i)=>`<span class="${i===2?'x':i===3?'r':''}">${t}</span>`).join('');
// ---------- rolagem: cada seção sabe quanto andou
const S=$$('[data-s]').map(e=>({e,p:0,v:-1})),passos=$$('.passos li'),apar=$('.aparelho'),usa=doApp?()=>{}:fone($('.passos'),(a,b)=>clique(a,b)),cenas=$$('.cena,.passos'),pilha=$$('.pilha article'),fixo=$('.fixo');let y0=scrollY,passo=-1,ant=0,fv=[0,0];
const mede={hero(p,e){const a=ss(.10,.32,p),b=ss(.26,.42,p),c=ss(.80,1,p);e.style.setProperty('--a',a);e.style.setProperty('--b',b*(1-ss(.86,.97,p)));e.style.setProperty('--c',c);e.classList.toggle('dois',p>.3&&p<.9);e.classList.toggle('um',p<.24)},
 passos(p,e){const v=clamp(p*4.15-.02,0,3.999),i=v|0;e.style.setProperty('--v',v);e.style.setProperty('--f',v-i);if(i!==passo){passo=i;passos.forEach((l,k)=>{l.classList.toggle('on',k===i);l.classList.toggle('foi',k<i)});clique(.8)}fv=[i,v-i];const r=calmo?0:(v-1.75)*-9;apar.style.transform=`perspective(1100px) rotateY(${r}deg) rotateX(${6-p*10}deg) translateY(${(0.5-p)*26}px)`},
 final(p,e){e.style.setProperty('--p',p)}};
let nv;function quadro(t){requestAnimationFrame(quadro);if(document.hidden)return;const dt=Math.min(.1,(t-ant)/1000||.016);ant=t;const y=scrollY,H=innerHeight;velRol=mix(velRol,(y-y0)/dt,1-Math.exp(-dt*8));y0=y;
 for(const s of S){const r=s.e.getBoundingClientRect();if(r.bottom<-H||r.top>H*2)continue;const alvo=clamp(-r.top/Math.max(1,r.height-H));s.p=calmo||window.__fixo?alvo:mix(s.p,alvo,1-Math.exp(-dt*11));if(Math.abs(s.p-s.v)>.0004){s.v=s.p;mede[s.e.classList[0]](s.p,s.e)}}
 {const r=S[1].e.getBoundingClientRect();if(r.top<H*.7&&r.bottom>H*.2)usa(fv[0],fv[1],dt,velRol)}
 for(const e of cenas){const r=e.getBoundingClientRect(),s=clamp(1-r.bottom/H);if(s!==e._s){e._s=s;e.style.setProperty('--sai',s)}}
 for(const o of at){const r=o.e.getBoundingClientRect();if(r.bottom<0||r.top>H)continue;const n=clamp(Math.floor(((H*.98-r.top)/(H*.80))*5),0,4);if(n!==o.n){const sobe=n>o.n&&o.n>=0;o.n=n;pinta(o.e,n);o.e.style.setProperty('--r',RAR[n]);o.b.forEach((u,k)=>u.classList.toggle('on',k<=n));if(sobe&&!calmo)o.i.animate([{transform:'scale(1.16)',filter:'brightness(1.9)'},{transform:'none',filter:'none'}],{duration:260,easing:'ease-out'});clique(1.2)}}
 if(!calmo)pilha.forEach((c,k)=>{const q=pilha[k+1];if(!q)return;const v=clamp(1-(q.getBoundingClientRect().top-c.getBoundingClientRect().top)/c.offsetHeight);c.style.transform=`scale(${1-v*.06})`;c.style.filter=v>.02?`brightness(${1-v*.55})`:''});
 {const q=of.getBoundingClientRect();tomAlvo=S[0].e.getBoundingClientRect().bottom>H*.5?corHero:q.top<H*.6&&q.bottom>H*.4?OURO:AZUL}
 fixo.classList.toggle('on',S[0].e.getBoundingClientRect().bottom<H*.4&&!esconde()&&!(innerWidth<900&&S[1].e.getBoundingClientRect().bottom>H&&S[1].p<.75&&S[1].e.getBoundingClientRect().top<H*.8));avs.classList.toggle('sobe',fixo.classList.contains('on'));nv?.(t,dt)}
const avs=$('.avisos'),esc=$$('.olhos,.evolucao,.oferta,.final,footer');function esconde(){const H=innerHeight;return esc.some(e=>{const r=e.getBoundingClientRect();return r.top<H*.8&&r.bottom>H*.25})}
requestAnimationFrame(quadro);
// preço que conta até o valor
const pr=$('[data-ate]');new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting)return;o.disconnect();if(calmo)return;const t0=performance.now(),f=t=>{const k=1-Math.pow(1-clamp((t-t0)/900),3);pr.textContent=(19.9+(12.49-19.9)*k).toFixed(2).replace('.',',');if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)},{threshold:.8}).observe(pr);
// ---------- névoa de fundo na cor do visual
{const cv=$('#nevoa'),G=abrir(cv);if(G){const P=G.prog(VS,COMUM+`uniform vec3 c;uniform float Y,V;void main(){vec2 f=gl_FragCoord.xy/R;f.y=1.-f.y;vec2 q=vec2(f.x*R.x/R.y,f.y);float a=fum(q*1.2+vec2(0.,Y*.35),T*3.),b=fum(q*2.1+vec2(a*.5,Y*.7),T*4.);vec3 o=vec3(.012,.045,.092)+c*pow(a*b*2.,2.2)*.42*smoothstep(1.25,.1,length((f-vec2(.5,.42))*vec2(1.,.8)));vec2 g=vec2(q.x*26.,(f.y+Y*1.6)*26.),k=floor(g),h=texture2D(N,(k+.5)/256.).ba;float s=texture2D(N,k*vec2(.013,.017)).a;float d=length(fract(g)-.5+vec2(sin(T+s*20.),cos(T*.8+s*30.))*.25);o+=(c*.7+.3)*step(.965,s)*exp(-d*(9.-abs(V)*2.))*.8*(.5+.5*sin(T*1.5+s*60.));o+=gr(gl_FragCoord.xy)*.02;gl_FragColor=vec4(o,1.);}`);
 const med=()=>{const k=Math.min(1,Math.sqrt(4.2e5/(innerWidth*innerHeight)));cv.width=innerWidth*k;cv.height=innerHeight*k};med();addEventListener('resize',med);const cobre=$$('.cena');let par=0;
 nv=(t,dt)=>{if(cobre.some(e=>{const r=e.getBoundingClientRect();return r.top<=0&&r.bottom>=innerHeight}))return;if((par^=1)&&!window.__fixo)return;tom=tom.map((v,i)=>mix(v,tomAlvo[i],1-Math.exp(-dt*9)));G.g.viewport(0,0,cv.width,cv.height);P.set({R:[cv.width,cv.height],T:calmo?5:t/1000,N:G.ruido,c:tom,Y:scrollY/innerHeight,V:clamp(velRol/2500,-1,1)});G.quad(P)}}}
if(!doApp){avisos($('.avisos'),clique);olhos($('.olhos'));evolucao($('.evolucao'))}$('.olhos').addEventListener('acende',()=>{clique(.7,true);vibra(25)});$('.evolucao').addEventListener('troca',()=>{clique(.8,true);vibra(12)});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&R1.vis&&!R1.parada)R1.roda()});
// ---------- sinal de rolagem do topo: leva a "Do sofá à primeira missão"
$('.espia').onclick=e=>{e.preventDefault();$('#por-dentro').scrollIntoView({behavior:calmo?'auto':'smooth'});clique(.8)};
// ---------- volta para a mesma oferta: o passo anterior do navegador guarda a tela; sem ele, abre a assinatura
if(doApp){const plano=()=>location.replace('app/#/premium'),volta=e=>{e.preventDefault();if(!document.referrer.startsWith(new URL('app/',location.href).href)||history.length<2)return plano();history.back();setTimeout(()=>{if(!document.hidden)plano()},1500)};
 $('.ao-plano').onclick=volta;const m=$('.topo a');m.onclick=volta;m.setAttribute('aria-label','Voltar para o meu plano')}
// ---------- medição: até onde a pessoa rolou e qual botão tocou, uma vez cada, no Clarity que a página já usa. Sem dado pessoal
{const ja=new Set,marca=n=>{if(ja.has(n))return;ja.add(n);try{window.clarity?.('event',n)}catch{}};
 const o=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){o.unobserve(e.target);marca('viu_'+e.target.classList[0])}}),{rootMargin:'-45% 0px -45% 0px'});$$('main>section').forEach(e=>o.observe(e));if(doApp)marca('veio_do_app');
 $$('.opcoes button').forEach(b=>b.addEventListener('click',()=>marca('respondeu_pergunta'))); // só que respondeu, nunca a resposta
 const LUGAR=[['.aviso','aviso'],['.resposta','resposta'],['.h2c','visual'],['.evolucao','rank_s'],['.final','final'],['.fixo','fixo']];
 document.addEventListener('click',e=>{const a=e.target.closest?.('a[href*="app/"]');if(a){const c=a.closest('.planos article'),n=c?'plano_'+(c.matches('.anual')?'anual':$('h3',c).textContent==='Mensal'?'mensal':'gratis'):LUGAR.find(l=>a.closest(l[0]))?.[1];if(n)marca('clique_'+n)}if(e.target.closest?.('#explainer-trigger'))marca('clique_video');if(e.target.closest?.('.espia'))marca('clique_veja_como');if(e.target.closest?.('.ao-plano'))marca('voltou_ao_plano');if(e.target.closest?.('.ir'))marca('clique_menu_planos')},true)}

