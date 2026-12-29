// Base comum: WebGL puro, sem biblioteca. Uma tela presa enquanto a página rola.
export const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,v)=>{v=clamp((v-a)/(b-a));return v*v*(3-2*v)};
export const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
export const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
export const VS='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
export const COMUM=`precision highp float;
uniform vec2 R;uniform float T;uniform sampler2D N;
float n(vec2 p){return texture2D(N,p).r;}
float fum(vec2 p,float t){return n(p*.5+vec2(t*.010,t*.018))*.55+n(p*1.15+vec2(-t*.017,t*.034)+.3)*.3+n(p*2.6+vec2(t*.02,t*.07))*.15;}
float gr(vec2 f){return texture2D(N,f/256.+fract(T*vec2(7.1,3.7))).a-.5;}
// cenário do app: metade esquerda é a base, metade direita é a luz; a cor entra na hora
vec3 cena(sampler2D s,vec2 uv,vec3 c,float luz){uv=clamp(uv,.004,.996);
 float b=texture2D(s,vec2(uv.x*.5,uv.y)).r,l=texture2D(s,vec2(.5+uv.x*.5,uv.y)).r;
 vec3 f=vec3(.010,.030,.066)+pow(b,1.25)*mix(vec3(.12,.22,.40),c,.36)*1.15;
 return f+(pow(l,1.55)*c*.92+pow(l,6.)*.28)*luz;}
vec2 cobre(vec2 f,float prop){float r=R.x/R.y;return r>prop?vec2(f.x,(f.y-.5)*prop/r+.5):vec2((f.x-.5)*r/prop+.5,f.y);}
`;
export function abrir(cv){
 const g=cv.getContext('webgl',{alpha:false,antialias:false,depth:false,powerPreference:'high-performance'});if(!g)return null;
 g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
 const q=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,q);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);
 const G={g,cv,quad(P){g.bindBuffer(g.ARRAY_BUFFER,q);const a=P.at('a');g.enableVertexAttribArray(a);g.vertexAttribPointer(a,2,g.FLOAT,false,0,0);g.drawArrays(g.TRIANGLES,0,3);g.disableVertexAttribArray(a)},
 prog(vs,fs){const p=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,vs],[g.FRAGMENT_SHADER,fs]]){const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS)&&!g.isContextLost())console.error(g.getShaderInfoLog(o));g.attachShader(p,o)}
  g.linkProgram(p);const U={},n=g.getProgramParameter(p,g.ACTIVE_UNIFORMS);let tu=0;for(let i=0;i<n;i++){const u=g.getActiveUniform(p,i);U[u.name]={l:g.getUniformLocation(p,u.name),t:u.type,s:u.type===g.SAMPLER_2D?tu++:0}}
  return{p,at:k=>g.getAttribLocation(p,k),set(o){g.useProgram(p);for(const k in o){const u=U[k];if(!u)continue;const v=o[k];if(u.t===g.SAMPLER_2D){g.activeTexture(g.TEXTURE0+u.s);g.bindTexture(g.TEXTURE_2D,v||G.vazia);g.uniform1i(u.l,u.s)}else if(u.t===g.FLOAT)g.uniform1f(u.l,v);else g['uniform'+v.length+'fv'](u.l,v)}}}},
 tex(src,rep){const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);const w=rep?g.REPEAT:g.CLAMP_TO_EDGE;g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,w);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,w);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR);
  if(src.data){g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,src.w,src.h,0,g.RGBA,g.UNSIGNED_BYTE,src.data);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true)}else g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,src);return t},
 async foto(nome){return G.tex(await img(nome))}};
 G.vazia=G.tex({data:new Uint8Array(4),w:1,h:1});G.ruido=G.tex(ruido(),true);return G}
const cache={};
export const img=n=>cache[n]??=new Promise((ok,no)=>{const i=new Image;i.onload=()=>(i.decode?.()??Promise.resolve()).then(()=>ok(i),()=>ok(i));i.onerror=no;i.src='site/img/'+n+'.webp'});
function ruido(){const w=256,d=new Uint8Array(w*w*4);let s=7;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;
 const camada=c=>{const v=Array.from({length:c*c},rnd),o=new Float32Array(w*w);for(let y=0;y<w;y++)for(let x=0;x<w;x++){const X=x/w*c,Y=y/w*c,i=X|0,j=Y|0,u=X-i,t=Y-j,a=u*u*(3-2*u),b=t*t*(3-2*t),k=(p,q)=>v[(q%c)*c+p%c];o[y*w+x]=mix(mix(k(i,j),k(i+1,j),a),mix(k(i,j+1),k(i+1,j+1),a),b)}return o};
 for(let ch=0;ch<2;ch++){const L=[4,8,16,32,64].map(camada);for(let i=0;i<w*w;i++){let v=0,k=.5;for(const l of L){v+=l[i]*k;k*=.5}d[i*4+ch]=clamp((v/.97-.5)*1.7+.5)*255}}
 for(let i=0;i<w*w;i++){d[i*4+2]=0;d[i*4+3]=rnd()*255}return{data:d,w,h:w}}
// laço: só trabalha quando a seção está na tela; a qualidade baixa sozinha se o aparelho cansar
export function palco(lar,cv,quadro){
 const S={p:0,alvo:0,mx:0,my:0,tx:0,ty:0,t:0,W:1,H:1,V:1,q:1,fps:60,dpr:1,vel:0};let na=false,ant=0,soma=0,cont=0,ini=0,ro=0;
 const med=()=>{const r=cv.parentElement.getBoundingClientRect();S.W=r.width;S.H=r.height;S.V=cv.nextElementSibling?.offsetHeight||S.H;const lim=Math.sqrt((S.W<900?1.15e6:1.6e6)/(S.W*S.H));S.dpr=Math.min(Math.min(devicePixelRatio||1,2)*S.q,Math.max(lim*S.q,.5));const w=Math.round(S.W*S.dpr),h=Math.round(S.H*S.dpr);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}};
 const f=a=>{if(!na){ro=0;return}ro=requestAnimationFrame(f);const dt=Math.min(.1,(a-ant)/1000||.016);ant=a;S.dt=dt;soma+=dt;
  if(++cont===40){S.fps=Math.round(40/soma);if(a-ini>1500&&!window.__fixo&&S.fps<42&&S.q>.4){S.q*=.8;med()}soma=cont=0}
  S.t=calmo?6:a/1000;const r=lar.getBoundingClientRect();S.alvo=clamp(-r.top/Math.max(1,r.height-S.H));const p0=S.p;S.p=calmo||window.__fixo?S.alvo:mix(S.p,S.alvo,1-Math.exp(-dt*9));S.vel=(S.p-p0)/dt;
  const k=1-Math.exp(-dt*4),bx=calmo?0:Math.sin(S.t*.5)*.25,by=calmo?0:Math.cos(S.t*.37)*.2;S.mx=mix(S.mx,S.tx*.8+bx,k);S.my=mix(S.my,S.ty*.6+by,k);quadro(S)};
 addEventListener('resize',()=>{if(na)med()});addEventListener('pointermove',e=>{S.tx=e.clientX/innerWidth*2-1;S.ty=e.clientY/innerHeight*2-1},{passive:true});
 new IntersectionObserver(e=>{na=e[0].isIntersecting;if(na){med();ini=ant=performance.now();if(!ro)ro=requestAnimationFrame(f)}},{rootMargin:'8% 0px'}).observe(lar);return S}
// fagulhas: tudo calculado na placa de vídeo
export function fagulhas(G,n){const g=G.g,d=new Float32Array(n*4);let s=11;for(let i=0;i<d.length;i++)d[i]=(s=(s*48271)%2147483647)/2147483647;const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,d,g.STATIC_DRAW);
 const P=G.prog(`attribute vec4 a;uniform float T,K,V,O;uniform vec2 R,C;varying float o;void main(){float v=fract(a.y+T*(.03+a.z*.05)*V);float x=a.x*2.-1.+sin(T*.6*a.z+a.w*6.3)*.05;vec2 p=vec2(x,v*2.2-1.1);vec2 e=p-C;p+=e*O*(.4+a.w);o=sin(v*3.1416)*(.35+.65*sin(T*2.*a.w+a.x*40.)*.5+.3);gl_Position=vec4(p,0.,1.);gl_PointSize=R.y*.0022*(1.+pow(a.w,6.)*7.+a.z*2.)*K;}`,
 `precision mediump float;uniform vec3 c;uniform float F;varying float o;void main(){float d=length(gl_PointCoord-.5)*2.;float k=smoothstep(1.,.0,d);gl_FragColor=vec4((c*k*.55+vec3(1.)*pow(k,5.))*o*F,0.);}`);
 return o=>{g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE);P.set({K:1,V:1,O:0,F:1,C:[0,0],...o});g.bindBuffer(g.ARRAY_BUFFER,b);const a=P.at('a');g.enableVertexAttribArray(a);g.vertexAttribPointer(a,4,g.FLOAT,false,0,0);g.drawArrays(g.POINTS,0,n);g.disableVertexAttribArray(a);g.disable(g.BLEND)}}
// troca o texto da janela sem salto
export function falas(raiz,sel){const l=[...raiz.querySelectorAll(sel)];let at=-1;return i=>{if(i===at)return false;at=i;l.forEach((e,k)=>{e.classList.toggle('on',k===i);e.inert=k!==i});return true}}
