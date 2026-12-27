const $=s=>document.querySelector(s),say=t=>$('#live').textContent=t;
// ---- own matrix library (column-major) ----
const I=()=>Float32Array.of(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1);
const mul=(a,b)=>{const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++){let s=0;for(let k=0;k<4;k++)s+=a[k*4+r]*b[c*4+k];o[c*4+r]=s}return o};
const T=(x,y,z)=>{const m=I();m[12]=x;m[13]=y;m[14]=z;return m},S=(x,y,z)=>{const m=I();m[0]=x;m[5]=y;m[10]=z;return m};
const RX=a=>{const m=I(),c=Math.cos(a),s=Math.sin(a);m[5]=c;m[6]=s;m[9]=-s;m[10]=c;return m};
const RY=a=>{const m=I(),c=Math.cos(a),s=Math.sin(a);m[0]=c;m[2]=-s;m[8]=s;m[10]=c;return m};
const RZ=a=>{const m=I(),c=Math.cos(a),s=Math.sin(a);m[0]=c;m[1]=s;m[4]=-s;m[5]=c;return m};
const persp=(f,a,n,r)=>{const m=new Float32Array(16),t=1/Math.tan(f/2);m[0]=t/a;m[5]=t;m[10]=(r+n)/(n-r);m[11]=-1;m[14]=2*r*n/(n-r);return m};
const ortho=(h,a,n,r)=>{const m=I();m[0]=1/(h*a);m[5]=1/h;m[10]=-2/(r-n);m[14]=-(r+n)/(r-n);return m};
const nrm=v=>{const l=Math.hypot(...v);return v.map(x=>x/l)},crs=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
function look(e,c){const f=nrm(c.map((x,i)=>x-e[i])),s=nrm(crs(f,[0,1,0])),u=crs(s,f),m=I();
m[0]=s[0];m[4]=s[1];m[8]=s[2];m[1]=u[0];m[5]=u[1];m[9]=u[2];m[2]=-f[0];m[6]=-f[1];m[10]=-f[2];m[12]=-dot(s,e);m[13]=-dot(u,e);m[14]=dot(f,e);return m}
const M=(t,r,s)=>mul(T(...t),mul(RZ(r[2]),mul(RY(r[1]),mul(RX(r[0]),S(...s)))));
// ---- data ----
const PAL=[['Black','#1b1b1d'],['White','#f1f1ee'],['Red','#c4302b'],['Navy','#1f3a6e'],['Brown','#6b4328'],['Olive','#5b6b32'],['Sand','#c9b28a'],['Grey','#8a8d93']];
const MATS=['Leather','Suede','Cotton','Denim','Rubber'];
const RIGS={Studio:{l:[.4,1,.8],c:[1,1,1],a:.35},Daylight:{l:[.8,1,.3],c:[1.15,1.05,.9],a:.5},Indoor:{l:[-.7,.5,.7],c:[.9,.63,.4],a:.25}};
const SH=[40,41,42,43,44,45],CL=['S','M','L','XL'];
const PR=[{id:'sneaker',n:'Urban Sneaker',t:'Shoes',e:'👟',p:59,z:SH,d:5,c:[0,0,0],s:{Upper:[1,0],Accent:[3,0],Sole:[7,4]}},
{id:'boot',n:'Chelsea Boot',t:'Shoes',e:'🥾',p:89,z:SH,d:6,c:[0,.2,0],s:{Upper:[4,0],Accent:[0,0],Sole:[0,4]}},
{id:'street',n:'Street Look',t:'Outfits',e:'👕',p:79,z:CL,d:9,c:[0,.3,0],s:{Top:[1,2],Bottom:[3,3],Shoes:[0,0]}},
{id:'smart',n:'Smart Look',t:'Outfits',e:'🧥',p:129,z:CL,d:9,c:[0,.3,0],s:{Top:[3,2],Bottom:[7,2],Shoes:[4,0]}}];
const hex=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255);
function build(p){const o=[],a=(k,sl,t,r,s)=>o.push({k,sl,M:M(t,r,s)}),f=(k,t,r,s)=>o.push({k,fix:hex('#c8a58a'),M:M(t,r,s)});
if(p.t=='Shoes'){a('sp','Sole',[0,-.4,0],[0,0,0],[1.3,.15,.52]);a('sp','Upper',[-.05,-.05,0],[0,0,0],[1.15,.45,.45]);a('sp','Upper',[-.8,0,0],[0,0,0],[.45,.5,.43]);
a('sp','Accent',[.95,-.18,0],[0,0,0],[.4,.25,.38]);a('cu','Accent',[.3,.38,0],[0,0,-.3],[.55,.07,.3]);
for(let i=0;i<4;i++){const x=.1+i*.18;a('cu','Accent',[x,.42-(x-.3)*.31,0],[0,0,-.3],[.05,.04,.42])}
if(p.id=='boot')a('cy','Upper',[-.6,.65,0],[0,0,0],[.4,.9,.4])}
else{const L=p.id=='smart'?.95:.5;f('sp',[0,2,0],[0,0,0],[.28,.34,.28]);a('cy','Top',[0,1,0],[0,0,0],[.55,1.1,.33]);
for(const x of[-1,1]){a('cy','Top',[x*.78,1.45-L/2,0],[0,0,x*.12],[.17,L,.17]);f('cy',[x*.78,.95,0],[0,0,x*.12],[.12,1,.12]);f('sp',[x*.84,.4,0],[0,0,0],[.11,.13,.11]);
a('cy','Bottom',[x*.24,-.4,0],[0,0,0],[.22,1.7,.22]);a('sp','Shoes',[x*.24,-1.3,.12],[0,0,0],[.2,.13,.36])}
a('cy','Bottom',[0,.48,0],[0,0,0],[.57,.2,.35])}return o}
// ---- WebGL2 ----
const c=$('#cv'),gl=c.getContext('webgl2');
const VS=`#version 300 es
layout(location=0) in vec3 p;layout(location=1) in vec3 n;uniform mat4 uM,uVP;out vec3 vN,vW;
void main(){vec4 w=uM*vec4(p,1.);vW=w.xyz;vN=transpose(inverse(mat3(uM)))*n;gl_Position=uVP*w;}`;
const FS=`#version 300 es
precision highp float;in vec3 vN,vW;out vec4 o;uniform vec3 uCol,uEye,uL,uLc;uniform float uAmb,uDist;uniform int uMat,uMode;
float h(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);}
void main(){vec3 N=normalize(vN),V=normalize(uEye-vW),c=pow(uCol,vec3(2.2));
if(uMode==2){float d=clamp((length(uEye-vW)-uDist+3.)/6.,0.,1.);o=vec4(vec3(1.-d),1.);return;}
if(uMode==1){o=vec4(pow(c*(.7+.3*max(dot(N,normalize(vec3(.3,1.,.6))),0.)),vec3(1./2.2)),1.);return;}
float sp=.3,sh=16.,t=1.;vec2 q=vW.xy+vW.z*.7;
if(uMat==0){sp=.9;sh=80.;t=.94+.06*h(floor(q*60.));}
else if(uMat==1){sp=.03;sh=4.;t=.8+.2*h(floor(q*90.));}
else if(uMat==2){sp=.05;sh=6.;t=.88+.12*(sin(q.x*160.)*sin(q.y*160.)*.5+.5);}
else if(uMat==3){sp=.03;sh=4.;t=.78+.22*(sin((q.x+q.y)*180.)*.5+.5)*(.6+.4*h(floor(q*180.)));}
vec3 L=normalize(uL),H=normalize(L+V);float d=max(dot(N,L),0.);
float s=d>0.?pow(max(dot(N,H),0.),sh)*sp:0.;
o=vec4(pow(c*t*(uAmb+d*uLc)+uLc*s,vec3(1./2.2)),1.);}`;
let U={},MESH={};
if(gl){const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o};
const pg=gl.createProgram();gl.attachShader(pg,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pg,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pg);gl.useProgram(pg);
['uM','uVP','uCol','uEye','uL','uLc','uAmb','uMat','uMode','uDist'].forEach(k=>U[k]=gl.getUniformLocation(pg,k));gl.enable(gl.DEPTH_TEST);
const mk=(v,i)=>{const vao=gl.createVertexArray();gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(v),gl.STATIC_DRAW);
gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(i),gl.STATIC_DRAW);
gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,24,0);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,3,gl.FLOAT,false,24,12);return{vao,n:i.length}};
{const N=24,v=[],i=[];for(let a=0;a<=N;a++){const t=a*Math.PI/N;for(let b=0;b<=N;b++){const f=b*2*Math.PI/N,x=Math.sin(t)*Math.cos(f),y=Math.cos(t),z=Math.sin(t)*Math.sin(f);v.push(x,y,z,x,y,z)}}
for(let a=0;a<N;a++)for(let b=0;b<N;b++){const p=a*(N+1)+b,q=p+N+1;i.push(p,q,p+1,q,q+1,p+1)}MESH.sp=mk(v,i)}
{const F=[[[0,0,1],[1,0,0],[0,1,0]],[[0,0,-1],[-1,0,0],[0,1,0]],[[1,0,0],[0,0,-1],[0,1,0]],[[-1,0,0],[0,0,1],[0,1,0]],[[0,1,0],[1,0,0],[0,0,-1]],[[0,-1,0],[1,0,0],[0,0,1]]],v=[],i=[];
F.forEach(([n,u,w],k)=>{[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([a,b])=>v.push(...[0,1,2].map(j=>(n[j]+a*u[j]+b*w[j])/2),...n));i.push(k*4,k*4+1,k*4+2,k*4,k*4+2,k*4+3)});MESH.cu=mk(v,i)}
{const N=24,v=[],i=[];for(let a=0;a<=N;a++){const f=a*2*Math.PI/N,x=Math.cos(f),z=Math.sin(f);v.push(x,-.5,z,x,0,z,x,.5,z,x,0,z)}
for(let a=0;a<N;a++){const p=a*2;i.push(p,p+1,p+2,p+1,p+3,p+2)}
for(const s of[-1,1]){const b=v.length/6;v.push(0,s*.5,0,0,s,0);for(let a=0;a<=N;a++){const f=a*2*Math.PI/N;v.push(Math.cos(f),s*.5,Math.sin(f),0,s,0)}for(let a=0;a<N;a++)i.push(b,b+1+a,b+2+a)}MESH.cy=mk(v,i)}}
else c.after('WebGL2 is not available in this browser, so the 3D viewer cannot run.');
// ---- state ----
let cur,st,slot,parts,cam,drag=null,last=0;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),zoom=f=>cam.d=clamp(cam.d*f,cur.d*.5,cur.d*1.8);
const ld=k=>{try{return JSON.parse(localStorage.getItem(k))||[]}catch{return[]}};
let cart=ld('cart');const sv=()=>{try{localStorage.setItem('cart',JSON.stringify(cart))}catch{}},cbu=()=>$('#cb').textContent='Cart ('+cart.length+')';cbu();
function frame(t){requestAnimationFrame(frame);const dt=Math.min((t-last)/1000,.1);last=t;if(!gl||!cur||$('#v-view').hidden)return;
const md=$('#vw').value;if(md=='photo'){cam.y=.5;cam.p=.15}else if($('#spin').checked&&!$('#rm').checked&&!drag)cam.y+=dt*.5;
const w=Math.max(1,c.clientWidth*devicePixelRatio|0),h=Math.max(1,c.clientHeight*devicePixelRatio|0);if(c.width!=w||c.height!=h){c.width=w;c.height=h}
gl.viewport(0,0,w,h);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
const cp=Math.cos(cam.p),e=[cur.c[0]+cam.d*cp*Math.sin(cam.y),cur.c[1]+cam.d*Math.sin(cam.p),cur.c[2]+cam.d*cp*Math.cos(cam.y)];
const fv=$('#fov').value*Math.PI/180,P=$('#pj').value=='o'?ortho(cam.d*Math.tan(fv/2),w/h,.1,100):persp(fv,w/h,.1,100),R=RIGS[$('#lt').value];
gl.uniformMatrix4fv(U.uVP,false,mul(P,look(e,cur.c)));gl.uniform3fv(U.uEye,e);gl.uniform3fv(U.uL,R.l);gl.uniform3fv(U.uLc,R.c);gl.uniform1f(U.uAmb,R.a);gl.uniform1f(U.uDist,cam.d);gl.uniform1i(U.uMode,md=='photo'?1:md=='depth'?2:0);
for(const p of parts){gl.uniformMatrix4fv(U.uM,false,p.M);gl.uniform3fv(U.uCol,p.fix||hex(PAL[st[p.sl].c][1]));gl.uniform1i(U.uMat,p.fix?2:st[p.sl].m);const m=MESH[p.k];gl.bindVertexArray(m.vao);gl.drawElements(gl.TRIANGLES,m.n,gl.UNSIGNED_SHORT,0)}}
requestAnimationFrame(frame);
// ---- viewer UI ----
function ui(){const s=st[slot];$('#pt').textContent=cur.n;
$('#slots').innerHTML=Object.keys(st).map(k=>`<button data-s="${k}" aria-pressed="${k==slot}">${k}</button>`).join('');
$('#cn').textContent=PAL[s.c][0]+' · '+MATS[s.m];
$('#sws').innerHTML=PAL.map((x,i)=>`<button class="sw" data-c="${i}" style="background:${x[1]}" aria-label="${x[0]}" aria-pressed="${i==s.c}" title="${x[0]}"></button>`).join('');
$('#mats').innerHTML=MATS.map((x,i)=>`<button data-m="${i}" aria-pressed="${i==s.m}">${x}</button>`).join('')}
function open(id){cur=PR.find(p=>p.id==id);st={};for(const k in cur.s)st[k]={c:cur.s[k][0],m:cur.s[k][1]};slot=Object.keys(st)[0];parts=build(cur);cam={y:.6,p:.25,d:cur.d};
$('#sz').innerHTML=cur.z.map(z=>`<option>${z}</option>`).join('');$('#pr').textContent='$'+cur.p;$('#vw').value='3d';ui();say(cur.n+' opened')}
$('#lt').innerHTML=Object.keys(RIGS).map(k=>`<option>${k}</option>`).join('');
$('#ctl').onclick=e=>{const b=e.target.closest('button[data-s],button[data-c],button[data-m]');if(!b)return;const[d,v]=Object.entries(b.dataset)[0];
if(d=='s')slot=v;else if(d=='c')st[slot].c=+v;else st[slot].m=+v;ui();$(`[data-${d}="${v}"]`).focus();say(slot+': '+PAL[st[slot].c][0]+' '+MATS[st[slot].m])};
c.onpointerdown=e=>{drag=[e.clientX,e.clientY];c.setPointerCapture(e.pointerId)};
c.onpointermove=e=>{if(!drag||$('#vw').value=='photo')return;cam.y-=(e.clientX-drag[0])*.01;cam.p=clamp(cam.p+(e.clientY-drag[1])*.01,-1.2,1.2);drag=[e.clientX,e.clientY]};
c.onpointerup=c.onpointercancel=()=>drag=null;
c.addEventListener('wheel',e=>{e.preventDefault();zoom(e.deltaY>0?1.08:.93)},{passive:false});
c.onkeydown=e=>{const k={ArrowLeft:[-.1,0],ArrowRight:[.1,0],ArrowUp:[0,.1],ArrowDown:[0,-.1]}[e.key];
if(k&&$('#vw').value!='photo'){e.preventDefault();cam.y+=k[0];cam.p=clamp(cam.p+k[1],-1.2,1.2)}else if(e.key=='+'||e.key=='=')zoom(.9);else if(e.key=='-')zoom(1.1)};
$('#add').onclick=()=>{cart.push({n:cur.n,z:$('#sz').value,d:Object.entries(st).map(([k,v])=>`${k}: ${PAL[v.c][0]} ${MATS[v.m]}`).join(', '),p:cur.p});sv();cbu();say(cur.n+' added to cart')};
$('#share').onclick=()=>navigator.clipboard.writeText(location.href).then(()=>say('Link copied'),()=>say('Copy failed'));
// ---- catalog, cart, survey ----
let flt='All',q='';
function rs(){$('#fl').innerHTML=['All','Shoes','Outfits'].map(x=>`<button data-f="${x}" aria-pressed="${x==flt}">${x}</button>`).join('');
$('#grid').innerHTML=PR.filter(p=>(flt=='All'||p.t==flt)&&p.n.toLowerCase().includes(q)).map(p=>`<button class="card" data-go="${p.id}"><span class="ic">${p.e}</span><b>${p.n}</b><span class="mut">${p.t} · $${p.p}</span></button>`).join('')||'<p>No products found.</p>'}
$('#fl').onclick=e=>{const b=e.target.closest('[data-f]');if(b){flt=b.dataset.f;rs();$(`[data-f="${flt}"]`).focus()}};
$('#q').oninput=e=>{q=e.target.value.toLowerCase();rs()};rs();
function rc(){$('#cl').innerHTML=cart.length?cart.map((x,i)=>`<li>${x.n} (size ${x.z}), ${x.d} — $${x.p} <button data-r="${i}">Remove</button></li>`).join(''):'<li>Your cart is empty.</li>';$('#tot').textContent='Total: $'+cart.reduce((a,x)=>a+x.p,0)}
$('#cl').onclick=e=>{const b=e.target.closest('[data-r]');if(b){cart.splice(+b.dataset.r,1);sv();cbu();rc();say('Item removed')}};
$('#co').onclick=()=>{$('#cm').textContent=cart.length?'Order placed (demo only, no payment taken).':'Add something to your cart first.';if(cart.length){cart=[];sv();cbu();rc()}};
const SQ=['I think that I would like to use this system frequently.','I found the system unnecessarily complex.','I thought the system was easy to use.','I think that I would need the support of a technical person to use this system.','I found the various functions in this system were well integrated.','I thought there was too much inconsistency in this system.','I imagine that most people would learn to use this system very quickly.','I found the system very cumbersome to use.','I felt very confident using the system.','I needed to learn a lot of things before I could get going with this system.'];
$('#sf').innerHTML=`<label>Version tested <select id="sg"><option value="3D">ShopSpin 3D</option><option value="Photo">Photo store</option></select></label>`+SQ.map((t,i)=>`<fieldset><legend>${i+1}. ${t}</legend><div class="row">${[1,2,3,4,5].map(n=>`<label><input type="radio" name="q${i}" value="${n}"> ${n}</label>`).join('')}</div></fieldset>`).join('')+`<button class="pri" id="ss">Submit</button>`;
$('#ss').onclick=()=>{let sum=0;for(let i=0;i<10;i++){const r=document.querySelector(`input[name=q${i}]:checked`);if(!r){$('#sr').textContent='Please answer all 10 questions.';return}sum+=i%2?5-r.value:r.value-1}
const sc=sum*2.5,all=ld('sus');all.push({g:$('#sg').value,s:sc});try{localStorage.setItem('sus',JSON.stringify(all))}catch{}
const av=g=>{const a=all.filter(x=>x.g==g);return a.length?(a.reduce((s,x)=>s+x.s,0)/a.length).toFixed(1)+' (n='+a.length+')':'none'};
$('#sr').textContent=`Your SUS score: ${sc} / 100. Saved on this device. Averages: 3D ${av('3D')}, Photo ${av('Photo')}.`;
document.querySelectorAll('#sf input').forEach(i=>i.checked=false)};
// ---- routing + settings ----
function route(){const h=location.hash.slice(1);['shop','view','cart','sus'].forEach(v=>$('#v-'+v).hidden=true);
if(h=='cart'){rc();$('#v-cart').hidden=false}else if(h=='sus')$('#v-sus').hidden=false;else if(PR.some(p=>p.id==h)){open(h);$('#v-view').hidden=false}else $('#v-shop').hidden=false}
document.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b){const v=b.dataset.go;if(location.hash.slice(1)==v)route();else location.hash=v}});
addEventListener('hashchange',route);route();
$('#ts').oninput=e=>document.documentElement.style.fontSize=e.target.value+'%';
$('#hc').onchange=e=>document.body.classList.toggle('hc',e.target.checked);
$('#rm').checked=matchMedia('(prefers-reduced-motion:reduce)').matches;
