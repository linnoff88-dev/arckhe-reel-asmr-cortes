import*as t from"three";import{RODADAS as V,GOLPES as se,FINAL as S,DURACAO as ce,contagem as ie,rodadaEm as H,rng as le}from"./cortes.js";import{OBJETO as A}from"../objeto.js";const W=1080,Z=1920,B=(e,o=0,a=1)=>Math.min(a,Math.max(o,e)),ue=(e,o,a)=>e+(o-e)*a,C=(e,o,a)=>B((e-o)/(a-o)),F=e=>e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2,D=e=>1-Math.pow(1-e,3),de=e=>{if(e>=1)return 1;const o=D(B(e/.7));return e<.7?o:1+Math.sin((e-.7)/.3*Math.PI)*.06},me=document.getElementById("world"),G=new t.WebGLRenderer({canvas:me,antialias:!0,preserveDrawingBuffer:!0});G.setSize(W,Z,!1),G.setPixelRatio(1),G.toneMapping=t.ACESFilmicToneMapping,G.toneMappingExposure=1.05,G.outputColorSpace=t.SRGBColorSpace;const h=new t.Scene;h.background=new t.Color(789520);const O=new t.PerspectiveCamera(36,W/Z,.5,400),X=new t.Vector3(-.45,1,.55).normalize();h.add(new t.HemisphereLight(16774368,1710626,.9));const J=new t.DirectionalLight(16773596,1.6);J.position.copy(X).multiplyScalar(60),h.add(J);const $=new t.DirectionalLight(10273766,.5);$.position.set(30,20,-40),h.add($);const N=new t.Mesh(new t.PlaneGeometry(400,400),new t.MeshStandardMaterial({color:1513245,roughness:.95}));N.rotation.x=-Math.PI/2,N.position.y=-1.6,h.add(N);const K=new t.Mesh(new t.BoxGeometry(30,1.6,22),new t.MeshStandardMaterial({color:2302763,roughness:.7}));K.position.y=-.8,h.add(K);const pe=new t.Mesh(new t.BoxGeometry(30.4,.05,22.4),new t.MeshStandardMaterial({color:16436245,roughness:.4,emissive:3812864}));pe.position.y=-.07;function fe(){const e=document.createElement("canvas");e.width=e.height=128;const o=e.getContext("2d"),a=o.createRadialGradient(64,64,4,64,64,64);return a.addColorStop(0,"rgba(0,0,0,0.75)"),a.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=a,o.fillRect(0,0,128,128),new t.CanvasTexture(e)}const I=new t.Mesh(new t.PlaneGeometry(1,1),new t.MeshBasicMaterial({map:fe(),transparent:!0,depthWrite:!1}));I.rotation.x=-Math.PI/2,I.position.y=.01,h.add(I);const u=A.raios,L=e=>new t.Color().setRGB(e[0],e[1],e[2],t.SRGBColorSpace),j=[-4.4,0,4.4].map(e=>new t.Vector3(e,0,-16)),Q=new t.MeshStandardMaterial({color:14674160,roughness:.08,metalness:0,transparent:!0,opacity:.22,depthWrite:!1}),ve=L(A.camadas[0].cor),Y=L(A.pasta),he=j.map((e,o)=>{const a=new t.Mesh(new t.CylinderGeometry(1.95,1.85,6,48,1,!0),Q);a.position.set(e.x,3,e.z),h.add(a);const r=new t.Mesh(new t.CylinderGeometry(1.85,1.85,.25,48),Q);r.position.set(e.x,.12,e.z),h.add(r);const i=ve.clone().lerp(Y,o/2),n=new t.MeshStandardMaterial({color:i,roughness:o===2?.25:.8}),s=new t.Mesh(new t.CylinderGeometry(1.8,1.75,1,48),n);return s.position.set(e.x,.25,e.z),s.scale.y=.001,h.add(s),s}),we=`
  attribute vec3 aCasa; attribute vec3 aMeia; attribute vec4 aMov;
  uniform vec3 uPos;
  varying vec3 vW; varying vec3 vO; varying vec3 vCasa; varying vec3 vMeia;
  void main() {
    vec3 meia = aMeia * aMov.w;
    vec3 o = aMov.xyz + uPos;               // onde fica a origem da fruta para esta c\xE9lula
    vec3 w = aCasa + position * meia + o;   // BoxGeometry(2,2,2): position vai de -1 a 1
    vW = w; vO = o; vCasa = aCasa; vMeia = meia;
    gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
  }`,xe=`
  uniform mat4 projectionMatrix;
  uniform vec3 uR; uniform vec3 uLuz; uniform float uPasta; uniform vec3 uCorPasta;
  uniform float uAte[4]; uniform vec3 uCor[4]; uniform int uN;
  uniform vec4 uSem; uniform vec2 uSemZona; uniform vec3 uSemCor;   // uSem = passo, tamanho, densidade, liga
  uniform vec4 uAnel; uniform vec3 uAnelCor;                         // uAnel = largura, de, ate, liga
  varying vec3 vW; varying vec3 vO; varying vec3 vCasa; varying vec3 vMeia;
  float h1(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  vec3 dentro(vec3 p) {
    float rr = length(p / uR);
    vec3 c = uCor[uN - 1];
    for (int i = 0; i < 4; i++) { if (i < uN && rr <= uAte[i]) { c = uCor[i]; break; } }
    if (uAnel.w > 0.5 && rr >= uAnel.y && rr <= uAnel.z && mod(floor(rr / uAnel.x), 2.0) > 0.5) c = uAnelCor;
    if (uSem.w > 0.5 && rr >= uSemZona.x && rr <= uSemZona.y) {
      vec3 cel = floor(p / uSem.x);
      vec3 centro = (cel + 0.2 + 0.6 * vec3(h1(cel), h1(cel + 19.1), h1(cel + 47.3))) * uSem.x;
      if (h1(cel + 3.3) < uSem.z && length(p - centro) < uSem.y) c = uSemCor;
    }
    c *= 0.93 + 0.14 * h1(floor(p * 7.0));
    return mix(c, uCorPasta, uPasta);
  }
  void main() {
    vec3 ro = cameraPosition - vO;
    vec3 rd = normalize(vW - cameraPosition);
    vec3 inv = 1.0 / rd;
    vec3 ta = (vCasa - vMeia - ro) * inv, tb = (vCasa + vMeia - ro) * inv;
    vec3 tmn = min(ta, tb), tmx = max(ta, tb);
    float b0 = max(max(tmn.x, tmn.y), tmn.z), b1 = min(min(tmx.x, tmx.y), tmx.z);
    vec3 oe = ro / uR, de = rd / uR;
    float A = dot(de, de), B = dot(oe, de), C = dot(oe, oe) - 1.0, D = B * B - A * C;
    if (D < 0.0) discard;
    D = sqrt(D);
    float e0 = (-B - D) / A, e1 = (-B + D) / A;
    float t0 = max(b0, e0), t1 = min(b1, e1);
    if (t0 > t1 || t1 < 0.0) discard;
    vec3 p = ro + rd * t0;
    vec3 n;
    bool casca = e0 >= b0;
    if (casca) n = normalize(p / (uR * uR));
    else if (b0 == tmn.x) n = vec3(-sign(rd.x), 0.0, 0.0);
    else if (b0 == tmn.y) n = vec3(0.0, -sign(rd.y), 0.0);
    else n = vec3(0.0, 0.0, -sign(rd.z));
    vec3 c = dentro(p);
    float dif = max(dot(n, uLuz), 0.0);
    float brilho = pow(max(dot(reflect(-uLuz, n), -rd), 0.0), casca ? 30.0 : 14.0) * (casca ? 0.35 : 0.22);
    float borda = pow(clamp(1.0 - dot(n, -rd), 0.0, 1.0), 3.0) * 0.18;
    vec3 col = c * (0.34 + 0.86 * dif) + brilho + borda * vec3(0.6, 0.72, 0.9);
    vec4 clip = projectionMatrix * viewMatrix * vec4(p + vO, 1.0);
    gl_FragDepth = (clip.z / clip.w) * 0.5 + 0.5;
    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;function ge(){const e=A.camadas.slice(0,4),o=A.sementes,a=A.aneis;return{uR:{value:new t.Vector3(...u)},uLuz:{value:X},uPos:{value:new t.Vector3},uPasta:{value:0},uCorPasta:{value:Y},uAte:{value:[0,1,2,3].map(r=>e[r]?e[r].ate:9)},uCor:{value:[0,1,2,3].map(r=>L((e[r]||e[e.length-1]).cor))},uN:{value:e.length},uSem:{value:new t.Vector4(o?o.passo:1,o?o.tamanho:0,o?o.densidade:0,o?1:0)},uSemZona:{value:new t.Vector2(o?o.de:0,o?o.ate:0)},uSemCor:{value:L(o?o.cor:[0,0,0])},uAnel:{value:new t.Vector4(a?a.largura:1,a?a.de:0,a?a.ate:0,a?1:0)},uAnelCor:{value:L(a?a.cor:[0,0,0])}}}const k=new t.BoxGeometry(2,2,2),U=V.map((e,o)=>{const[a,r,i]=e.grade,n=[2*u[0]/a,2*u[1]/r,2*u[2]/i],s=[];for(let m=0;m<a;m++)for(let p=0;p<r;p++)for(let M=0;M<i;M++){const z=[-u[0]+(m+.5)*n[0],-u[1]+(p+.5)*n[1],-u[2]+(M+.5)*n[2]];let b=0;for(let w=0;w<3;w++){const T=B(0,z[w]-n[w]/2,z[w]+n[w]/2);b+=(T/u[w])**2}b<1&&s.push({ix:m,iy:p,iz:M,c:z})}const v=s.length,x=new t.InstancedBufferGeometry;x.index=k.index,x.attributes.position=k.attributes.position;const _=new Float32Array(v*3),g=new Float32Array(v*3),y=new Float32Array(v*4),d=le((A.semente||1)+o*7919),P=s.map(()=>[d()*2-1,d(),d()*2-1,d()]);s.forEach((m,p)=>{_.set(m.c,p*3),g.set([n[0]/2,n[1]/2,n[2]/2],p*3),y[p*4+3]=1}),x.setAttribute("aCasa",new t.InstancedBufferAttribute(_,3)),x.setAttribute("aMeia",new t.InstancedBufferAttribute(g,3));const c=new t.InstancedBufferAttribute(y,4);c.setUsage(t.DynamicDrawUsage),x.setAttribute("aMov",c),x.instanceCount=v;const l=new t.ShaderMaterial({vertexShader:we,fragmentShader:xe,uniforms:ge()}),f=new t.Mesh(x,l);return f.frustumCulled=!1,f.visible=!1,h.add(f),{r:e,i:o,cels:s,extra:P,passo:n,mov:y,aMov:c,mesh:f,mat:l,golpes:se[o]}});U.forEach(e=>{e.planoX=new Array(e.r.grade[0]-1).fill(1/0),e.planoZ=new Array(e.r.grade[2]-1).fill(1/0),e.picar=[];for(const o of e.golpes)for(const a of o.planos)o.eixo==="x"?e.planoX[a]=o.t:o.eixo==="z"?e.planoZ[a]=o.t:e.picar.push(o.t)});const ye=(e,o)=>D(C(e,o,o+.14));function ee(e,o,a){const r=new Float32Array(e.length+1);for(let n=0;n<e.length;n++)r[n+1]=r[n]+a*ye(o,e[n]);const i=r[e.length]/2;for(let n=0;n<=e.length;n++)r[n]-=i;return r}function Me(e,o){const{r:a,cels:r,extra:i,mov:n}=e,s=a.despeja+1.7;if(e.mesh.visible=o>=a.cai-.4&&o<s,!e.mesh.visible)return 0;const v=de(C(o,a.cai-.4,a.cai+.15));e.mat.uniforms.uPos.value.set(0,u[1]+(1-v)*26,0);const _=ee(e.planoX,o,a.folga),g=ee(e.planoZ,o,a.folga);let y=0;for(const c of e.picar)c<=o&&y++;const d=e.picar.length?D(y/e.picar.length):0;e.mat.uniforms.uPasta.value=e.i===2?B((d-.55)/.45)*.85:0;const P=j[e.i];for(let c=0;c<r.length;c++){const l=r[c],f=i[c];let m=_[l.ix],p=g[l.iz],M=0,z=1;if(d>0){const w=l.c[1]+u[1];m+=d*(l.c[0]*.55+f[0]*1.6),p+=d*(l.c[2]*.45+f[2]*1.6),M+=d*(w*.32-w+l.iy*.05),z=1-.38*d}const b=F(C(o,a.despeja+f[3]*.55,a.despeja+f[3]*.55+.75));if(b>0){const w=l.c[0]+m,T=l.c[1]+M+u[1],re=l.c[2]+p;m+=b*(P.x-w),p+=b*(P.z-re),M+=b*(5-T)+Math.sin(Math.PI*b)*7,z*=1-b}n[c*4]=m,n[c*4+1]=M,n[c*4+2]=p,n[c*4+3]=z}return e.aMov.needsUpdate=!0,v*(1-C(o,a.despeja,a.despeja+.6))*(1+d*.6)}const be=new t.MeshStandardMaterial({color:13225686,metalness:.35,roughness:.3}),Ce=new t.MeshStandardMaterial({color:3816004,roughness:.6}),R=new t.Group;h.add(R);const Se=Array.from({length:10},()=>{const e=new t.Group,o=new t.Mesh(new t.BoxGeometry(.05,1.6,12),be);o.position.y=.8,e.add(o);const a=new t.Mesh(new t.BoxGeometry(.35,.9,4),Ce);return a.position.set(0,1.4,-8),e.add(a),R.add(e),e});function Ae(e,o){if(R.visible=!1,!e||o<e.r.ini-.5||o>e.r.fim+.35)return;const a=e.golpes;let r=0;for(;r<a.length&&a[r].t<=o;)r++;const i=a[r-1],n=a[r],s=i?i.t:e.r.ini-.5,v=n?n.t:e.r.fim+.35,x=B((o-s)/(v-s)),_=Math.min(u[1]*2+1.5,40*(v-s)),g=n||i;R.visible=!0,R.position.y=_*Math.pow(Math.sin(Math.PI*x),.8),R.rotation.y=g.eixo==="z"||g.eixo==="picar"&&g.planos[0]>.5?Math.PI/2:0;const y=c=>c.planos.map(l=>{if(c.eixo==="picar")return(l-.5)*2*u[0]*1.5;const f=c.eixo==="x"?e.r.grade[0]:e.r.grade[2],m=c.eixo==="x"?u[0]:u[2];return-m+(l+1)/f*2*m}),d=i?y(i):null,P=y(g);Se.forEach((c,l)=>{if(c.visible=l<P.length,!c.visible)return;const f=P[l],m=d&&d[l]!==void 0&&i.eixo===g.eixo?d[l]:f+3,p=ue(m,f,F(x));c.position.set(R.rotation.y?-p:p,0,0)})}const E=e=>document.getElementById(e),Pe=e=>e.toLocaleString("pt-BR"),ze=V.map((e,o)=>E("chip"+o)),Be=[0,1,2].map(e=>E("pote"+e));E("titulo").textContent=`${A.titulo} \xB7 10 \u2192 1.000 cortes`;function Re(e){const o=H(e),a=V[o];E("contador").textContent=Pe(ie(e,o)),ze.forEach((n,s)=>{const v=e>=V[s].fim+.1;n.className="chip"+(s===o&&!v?" agora":"")+(v?" feito":"")+(s>o?" depois":"")});const r=C(e,S.camera,S.camera+.5);E("topo").style.opacity=String(1-.35*r),E("chamada").style.opacity=String(D(C(e,S.chamada,S.chamada+.5)));const i=new t.Vector3;Be.forEach((n,s)=>{i.set(j[s].x,6.6,j[s].z).project(O),n.style.left=((i.x*.5+.5)*W).toFixed(1)+"px",n.style.top=((-i.y*.5+.5)*Z).toFixed(1)+"px",n.style.opacity=String(D(C(e,S.camera+1,S.camera+1.5)))})}const oe={pos:new t.Vector3(-15,31,27),olha:new t.Vector3(0,1.5,-1.5)},te={pos:new t.Vector3(0,14,17),olha:new t.Vector3(0,3,-16)},ae=new t.Vector3,ne=new t.Vector3;function q(e){e=B(e,0,ce);const o=F(C(e,S.camera,S.camera+1.4));ae.lerpVectors(oe.pos,te.pos,o),ne.lerpVectors(oe.olha,te.olha,o),O.position.copy(ae),O.lookAt(ne);let a=0;for(const r of U)a=Math.max(a,Me(r,e));I.scale.set(u[0]*2.6*(1+.3*a),u[2]*2.6*(1+.3*a),1),I.material.opacity=B(a),Ae(U[H(e)],e),he.forEach((r,i)=>{const n=V[i],s=F(C(e,n.despeja+.3,n.despeja+1.6))*(1.8+i*1.5);r.scale.y=Math.max(.001,s),r.position.y=.25+s/2}),Re(e),G.render(h,O)}window.addEventListener("hf-seek",e=>q(e.detail.time)),window.__hf=window.__hf||{},window.__hf.buildReady=window.__hf.buildReady||{},window.__hf.buildReady.mundo=Promise.all(["900 40px Montserrat","800 40px Sora",'700 40px "JetBrains Mono"'].map(e=>document.fonts.load(e))).catch(()=>{}).then(()=>q(window.__hfThreeTime||0)),q(window.__hfThreeTime||0);
