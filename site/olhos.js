import{COMUM,VS,abrir,palco,fagulhas,falas,clamp,mix,ss,calmo}from'./lib.js';
// Os olhos do Ascendido acendem quando a frase vira.
export default function(lar){
 const cv=lar.querySelector('canvas'),G=abrir(cv);if(!G){lar.classList.add('semgl');return}
 const P=G.prog(VS,COMUM+`uniform sampler2D A,B;uniform vec4 C;uniform vec2 M;uniform float wk,ex,W,Dz,seg;
 const vec2 e1=vec2(.398,.2965),e2=vec2(.594,.2965);
 void main(){vec2 f=gl_FragCoord.xy/R;f.y=1.-f.y;vec2 px=f*R,q=(px-C.xy)/C.zw;float as=C.w/C.z;
  vec2 ol=vec2(.496,.2965),dv=(q-ol)*vec2(1.,as);float ds=length(dv);
  float an=exp(-pow((ds-W*1.5)*9.,2.))*(1.-W)*step(.001,W);q-=normalize(dv+.0001)*an*.035/vec2(1.,as);
  vec2 dp=texture2D(B,clamp(q,0.,1.)).rg;float sil=smoothstep(.25,.8,dp.g);q+=M*vec2(.020,.011)*(dp.r-.35);
  vec2 qc=clamp(q,.002,.998);float ca=an*.012+ex*.003;
  vec3 a=vec3(texture2D(A,qc+vec2(ca,0.)).r,texture2D(A,qc).g,texture2D(A,qc-vec2(ca,0.)).b);
  float lm=dot(a,vec3(.2,.4,.4)),lb=C.z<R.x?.16:0.,fora=smoothstep(-lb,.16-lb,max(-q.x,q.x-1.));a*=1.-fora;
  // pálpebras: antes de despertar, os olhos estão no escuro
  vec2 d1=(q-e1)*vec2(1.,as),d2=(q-e2)*vec2(1.,as);float inc=d1.x*.22,ind=-d2.x*.22;float ab=mix(.0,.06,wk);
  float mo=max(smoothstep(.098,.055,length(d1*vec2(1.,1.9))),smoothstep(.098,.055,length(d2*vec2(1.,1.9))));
  float fe=q.x<.496?abs(d1.y-inc*.4):abs(d2.y-ind*.4);float vis=smoothstep(ab+.006,ab-.004,fe)*step(.01,wk);
  float dent=smoothstep(.30,.62,lm);vec3 pele=vec3(.030,.034,.052);a=mix(a,mix(pele,a,vis),mo*max(dent,.0)*1.);a=mix(a,pele+lm*.05,mo*(1.-vis)*smoothstep(.16,.4,lm));
  float acorda=.34+.66*wk;vec3 o=a*acorda;o+=a*smoothstep(.25,.7,lm)*(1.-mo)*ex*1.1;
  // mana atrás do Ascendido
  vec2 s=dv*vec2(1.1,.8);float m1=fum(s+vec2(0.,T*.03),T*5.),m2=fum(s*1.7+vec2(.4,T*.05),T*7.);float col=pow(clamp(m1*1.35-.18,0.,1.),2.2)*(.35+m2);
  float tr=smoothstep(1.35,.1,length(dv*vec2(1.,.62)-vec2(0.,.12)));vec3 mana=mix(vec3(.10,.42,.95),vec3(.45,.28,1.),smoothstep(.3,.75,m2));
  o+=mana*col*tr*(1.-sil)*(.30+wk*.75+ex*1.7);o+=mana*col*sil*.10*(wk+ex);
  // luz dos olhos
  float b=exp(-length(d1)*19.)+exp(-length(d2)*19.),fx=(exp(-abs(d1.y)*170.)*exp(-abs(d1.x)*4.6)+exp(-abs(d2.y)*170.)*exp(-abs(d2.x)*4.6)),pul=.85+.15*sin(T*2.4);
  float w2=wk*wk;o+=vec3(.36,.78,1.)*(b*.55+fx*.55)*w2*pul*(1.+ex*1.6);o+=vec3(.8,.95,1.)*exp(-abs(dv.y)*260.)*exp(-abs(dv.x)*2.2)*ex*.9;
  o+=vec3(.36,.76,1.)*an*.85;o+=vec3(.3,.6,1.)*seg*.10*exp(-ds*2.5);
  // vira pontos ao rolar
  float nd=n(q*vec2(1.3,2.)),cai=smoothstep(nd-.06,nd+.06,Dz*1.25-.1);o*=1.-cai;
  vec3 fd=vec3(.016,.063,.122)*.8+vec3(.03,.10,.22)*pow(fum(f*vec2(R.x/R.y,1.),T*3.),2.)*1.6*smoothstep(1.2,.1,length((f-vec2(.5,.38))*vec2(R.x/R.y,1.)));o+=fd*cai;
  o*=1.-smoothstep(.60,1.,f.y)*.62*(1.-cai*.5);o=o/(1.+max(o-.8,0.)*.7);o+=gr(gl_FragCoord.xy)*.028;gl_FragColor=vec4(o,1.);}`);
 let A,B,pd=0,W=1,foi=false;const fg=fagulhas(G,innerWidth<700?110:200),fala=falas(lar,'.fala'),g=G.g;
 palco(lar,cv,S=>{if(!pd){pd=1;G.foto('rosto').then(t=>A=t);G.foto('prof').then(t=>B=t)}
  const p=S.p,n=p<.24?0:p<.46?1:p<.68?2:3;fala(n);const lig=p>.68;if(lig&&!foi){foi=true;if(!calmo)W=0;lar.dispatchEvent(new CustomEvent('acende'))}if(!lig)foi=false;
  const wk=ss(.10,.50,p)*.34+ss(.66,.72,p)*.66,ex=ss(.67,.73,p)*.75;W=Math.min(1,W+S.dt/1.25);if(!A||!B)return;
  const d=S.dpr,desk=S.W>=900,z=1+p*.16,pw=(desk?Math.max(S.H*.92,S.W*.40):Math.max(S.W*1.06,S.H*.62))*z,ph=pw*1.75,cx=desk?S.W*.68:S.W*.5,py=(desk?S.H*.44:S.H*.35)-ph*.2965,R=[cv.width,cv.height];
  g.viewport(0,0,...R);P.set({R,T:S.t,N:G.ruido,A,B,C:[(cx-pw*.496)*d,py*d,pw*d,ph*d],M:[S.mx,S.my],wk,ex,W:W<1?W:0,Dz:0,seg:0});G.quad(P);
  fg({T:S.t,R,c:[.30,.66,1],V:1+ex*2,F:.25+wk*.5+ex*.3,C:[0,.4],O:W<1?Math.sin(W*3.14)*.25:0});window.__olho=1})}
