import{COMUM,VS,abrir,palco,fagulhas,falas,clamp,mix,ss,hex,calmo}from'./lib.js';
// Rolou, subiu de Rank. Os cinco primeiros aparecem; o Rank S fica em segredo e a arte dele nem está no arquivo.
const E=[['praca','#86aedb','E'],['caverna','#3ddc68','D'],['salao','#4da3ff','C'],['fenda','#b06cff','B'],['cume','#ffc747','A'],['espadas','#ff4d4d','S']];
export default function(lar){
 const cv=lar.querySelector('canvas'),G=abrir(cv);if(!G){lar.classList.add('semgl');return}
 const P=G.prog(VS,COMUM+`uniform sampler2D A,B,S0,S1,L,Z,X;uniform vec4 C;uniform vec2 M;uniform vec3 c0,c1;uniform float seg,D,K,i0,i1,g0,g1,dr,W,pr,brilho,desk;
 vec4 fig(sampler2D s,vec2 q){return q.x<0.||q.x>1.||q.y<0.||q.y>1.?vec4(0.):texture2D(s,q);}
 float halo(vec2 q,float i){vec2 u=(q-.5)/1.5+.5;if(u.x<.01||u.x>.99||u.y<0.||u.y>1.)return 0.;return texture2D(L,vec2((i+u.x)/7.,u.y)).r;}
 void main(){vec2 f=gl_FragCoord.xy/R;f.y=1.-f.y;vec2 px=f*R;vec3 c=mix(c0,c1,K);
  vec2 pe=C.xy+C.zw*vec2(.49,.965);
  // onda de choque no chão quando o Rank sobe
  float ch=length((px-pe)/vec2(1.,.34))/R.y,on=exp(-pow((ch-W*.75)*16.,2.))*(1.-W)*step(.001,W);
  vec2 g=f+normalize(px-pe+.01)*on*.012;
  vec2 u=(cobre(g,.8)-.5)*(.90-.05*pr)+.5+M*vec2(.018,.010);
  float corte=smoothstep(.0,.35,K*1.35-n(f*.9)*.35);
  vec3 o=mix(cena(A,u,c0,1.),cena(B,u,c1,1.),corte);
  o*=mix(.34,1.,smoothstep(.95,.20,length((f-vec2(.5,.42))*vec2(R.x/R.y,1.)*.9)));
  // névoa em duas camadas
  float nv=fum(f*vec2(R.x/R.y,1.)*1.1+M*.02,T*2.2);o+=c*pow(nv,2.4)*.34*smoothstep(.15,.95,f.y);
  // dragão atrás, só sombra e contorno
  if(dr>.002){vec2 q=(px-(pe-vec2(C.w*.74,C.w*1.20)))/(C.w*vec2(1.44,1.8)*.98)+M*.006;q.y=(q.y)*1.;vec4 d=fig(X,q);float n1=n(q*1.3),v=smoothstep(n1-.12,n1+.12,dr*1.3-.12);
   float r=d.a-fig(X,q+vec2(.0,.012)).a,s2=d.a-fig(X,q+vec2(-.008,-.004)).a;vec3 dc=d.rgb*(vec3(.16,.13,.17)+c1*.20)+c1*(max(r,0.)*.8+max(s2,0.)*.7)*(.7+.3*sin(T*1.3));
   float br=dot(d.rgb,vec3(-.8,.9,.9));dc+=vec3(1.,.35,.25)*smoothstep(.55,.95,br)*.9;
   o=mix(o,dc,d.a*v*(.94-.35*smoothstep(.55,1.,q.y)));o+=c1*d.a*exp(-pow((dr*1.3-.12-n1)*9.,2.))*.8*step(dr,.995);}
  // luz do altar subindo
  vec2 e=(px-pe)/(C.w*.40);float fx=exp(-e.x*e.x*3.2)*smoothstep(.12,-1.9,e.y)*step(e.y,.3);o+=c*fx*(.07+.10*fum(vec2(e.x*.7,e.y*.25),T*5.))*(1.+brilho*2.);
  // altar
  vec2 z=(px-(pe-vec2(C.w*.34,C.w*.106)))/(C.w*vec2(.68,.236));vec4 al=fig(Z,z);float pen=smoothstep(.10,.42,al.b-al.r*1.2);
  float gd=.5+.5*sin(T*1.6-length((z-vec2(.5,.42))*vec2(1.,2.2))*16.);al.rgb=mix(al.rgb*.62,al.rgb*1.35+vec3(.02,.16,.24),pen);al.rgb+=al.a*pen*mix(c,vec3(.36,.85,1.),.55)*(.16+.30*gd+brilho*1.4);o=o*(1.-al.a)+al.rgb;
  o+=c*on*1.5;
  // aura: brilho que sobe feito chama
  vec2 q=(px-C.xy)/C.zw;float sb=fum(q*vec2(.9,.55)+vec2(0.,T*.05),T*4.);vec2 w=vec2((sb-.5)*.16,(sb-.35)*.22);
  float ha=mix(halo(q+w,i0)*g0,halo(q+w,i1)*g1,K);o+=c*ha*(.28+sb*1.1)+c*pow(ha,3.)*.35;
  // sombra dos pés
  o*=1.-.55*exp(-dot((px-pe)/(C.w*vec2(.15,.03)),(px-pe)/(C.w*vec2(.15,.03))));
  // Ascendido: a armadura nova sobe dos pés à cabeça queimando na cor dela
  float nz=n(q*vec2(.9,1.4))*.7+n(q*3.1)*.3,th=(1.-q.y)*.78+nz*.22,dd=mix(-.08,1.08,D),m=smoothstep(th-.004,th+.004,dd);
  vec4 a0=fig(S0,q),a1=fig(S1,q),a=mix(a0,a1,m);float un=max(a0.a,a1.a);
  float rim=max(0.,a.a-mix(fig(S0,q+vec2(-.007,-.004)).a,fig(S1,q+vec2(-.007,-.004)).a,m))+max(0.,a.a-mix(fig(S0,q+vec2(.007,-.004)).a,fig(S1,q+vec2(.007,-.004)).a,m));
  vec3 lz=mix(vec3(.80,.86,.98),vec3(1.),q.y*.0+.4)+c*.12;a.rgb*=lz*mix(1.,.80,smoothstep(.72,1.,q.y));float sg=seg*m;a.rgb+=a.a*c*rim*mix(.42,1.25,sg);vec2 o1=(q-vec2(.4495,.1105))*vec2(1.,1.633),o2=(q-vec2(.5145,.1105))*vec2(1.,1.633);a.rgb+=a.a*sg*(vec3(1.,.16,.14)*(exp(-dot(o1,o1)*9000.)+exp(-dot(o2,o2)*9000.))*1.7+vec3(1.,.8,.75)*(exp(-dot(o1*vec2(1.,2.4),o1*vec2(1.,2.4))*42000.)+exp(-dot(o2*vec2(1.,2.4),o2*vec2(1.,2.4))*42000.))*1.3);
  o=o*(1.-a.a)+a.rgb;
  float bd=exp(-pow((th-dd)*26.,2.))*un*step(.001,D)*step(D,.999),bf=exp(-pow((th-dd)*7.,2.))*un*step(.001,D)*step(D,.999);
  vec3 cq=c1/max(.35,dot(c1,vec3(.33)))*.42;o+=cq*bf*.30+(cq+.28)*bd*1.05;
  // clarão curto ao completar
  o+=c*brilho*.16*exp(-length((px-C.xy-C.zw*.5)/R.y)*2.2);
  // leitura do texto
  float pb=mix(smoothstep(.56,.98,f.y)*.80,smoothstep(.62,.0,f.x)*.62,desk);o*=1.-pb;o*=1.-smoothstep(.16,.0,f.y)*.6;
  o=o/(1.+max(o-.82,0.)*.75);o+=gr(gl_FragCoord.xy)*.030;gl_FragColor=vec4(o,1.);}`);
 const fg=fagulhas(G,innerWidth<700?120:220),cor=E.map(e=>hex(e[1])),aura=[.10,.26,.38,.66,1.0,1.1],X={},pede=(k,n)=>{if(X[k]===undefined){X[k]=null;G.foto(n).then(t=>X[k]=t)}};
 const fala=falas(lar,'.fala'),bs=[...lar.querySelectorAll('.brasao>*')],bt=[...lar.querySelectorAll('.escada button')],N=5;
 bt.forEach(b=>b.onclick=()=>{const r=lar.getBoundingClientRect(),h=r.height-innerHeight;scrollTo({top:scrollY+r.top+h*((+b.dataset.i)/N*.93+.02),behavior:calmo?'auto':'smooth'})});let onda=1,ult=0,bri=0;
 palco(lar,cv,S=>{const v=clamp((S.p-.03)/.90)*N,i=Math.min(N-1,Math.floor(v)),l=v-i,D=ss(.30,.86,l),K=ss(.38,.92,l),at=l>.60?i+1:i;
  pede('L','glow');pede('Z','altar');for(const k of[i,i+1,i+2])if(k<=N){pede('c'+k,'c'+(k+1));pede('s'+k,'s-'+E[k][0])}
  if(at!==ult){if(at>ult&&!calmo){onda=0;bri=1}ult=at;lar.dispatchEvent(new CustomEvent('troca'))}onda=Math.min(1,onda+S.dt/1.1);bri*=Math.exp(-S.dt*3.2);
  if(fala(at)){bs.forEach((b,k)=>b.classList.toggle('on',k===at));bt.forEach(b=>{b.classList.toggle('on',+b.dataset.i<=at);b.setAttribute('aria-current',+b.dataset.i===at)});lar.style.setProperty('--tom',E[at][1]);lar.dataset.at=at}
  const d=S.dpr,desk=S.W>=900,H=S.V,ch=desk?H*.80:Math.min(H*.655-H*.03-64,S.W*1.40),cw=ch*480/784,topo=desk?H*.10:H*.650-ch,x=(desk?S.W*.66:S.W*.5)-cw*.49+S.mx*-6,y=topo+S.my*-3;
  const u={R:[cv.width,cv.height],T:S.t,N:G.ruido,A:X['s'+i],B:X['s'+(i+1)]||X['s'+i],S0:X['c'+i],S1:X['c'+(i+1)]||X['c'+i],L:X.L,Z:X.Z,X:null,C:[x*d,y*d,cw*d,ch*d],M:[S.mx,S.my],c0:cor[i],c1:cor[i+1],D,K,i0:i+1,i1:i+2,g0:aura[i],g1:aura[i+1],dr:0,seg:i===N-1?1:0,W:onda<1?onda:0,pr:S.p,brilho:bri,desk:desk?1:0};
  G.g.viewport(0,0,cv.width,cv.height);P.set(u);G.quad(P);fg({T:S.t,R:u.R,c:cor[i].map((a,k)=>mix(a,cor[i+1][k],K)),V:1+bri*3+i*.25,F:.5+i*.09,C:[(x+cw/2)/S.W*2-1,0],O:0});window.__evo=!!(X.c0&&X.s0&&X['c'+(i+1)]&&X['s'+(i+1)])})}
