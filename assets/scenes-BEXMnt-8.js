import{A as e,C as t,D as n,E as r,F as i,M as a,N as o,O as s,P as c,RAMP as l,S as u,T as d,TAU as f,_ as p,a as m,b as h,c as g,d as _,f as v,g as y,h as b,i as ee,j as x,k as S,l as te,m as ne,n as re,o as ie,p as ae,r as oe,rnd as C,s as se,u as ce,v as le,w as ue,x as de,y as fe}from"./layer-C1I-76uv.js";var w=.95,T=.78,pe=w*T,me=1.15,he=.3,ge=`#e9e0cb`,E=`#2a211a`,D=`#b9ad92`,O=`
varying vec2 vUv;
varying vec3 vN;
varying vec3 vAt;
void main() {
  vUv = uv;
  vN = normalize(mat3(modelMatrix) * normal);
  vec4 at = modelMatrix * vec4(position, 1.0);
  vAt = at.xyz;
  gl_Position = projectionMatrix * viewMatrix * at;
}`,_e=`
precision highp float;
uniform sampler2D uSkin;
uniform float uShown;
varying vec2 vUv;
varying vec3 vN;
varying vec3 vAt;
void main() {
  vec3 n = normalize(vN);
  vec3 lamp = normalize(vec3(-0.45, 0.6, 0.95));
  float lit = max(0.0, dot(n, lamp));
  // A worn shine, only where the lamp is mirrored.
  float shine = pow(max(0.0, dot(reflect(-lamp, n), vec3(0.0, 0.0, 1.0))), 24.0) * 0.22;
  vec3 c = texture2D(uSkin, vUv).rgb * (0.34 + 0.78 * lit) + shine;
  gl_FragColor = vec4(c * uShown, uShown);
}`,ve=`
precision highp float;
uniform float uShown;
varying vec2 vUv;
void main() {
  float r = length(vUv - 0.5) * 2.0;
  gl_FragColor = vec4(0.0, 0.0, 0.0, uShown * 0.62 * smoothstep(1.0, 0.25, r));
}`,k={transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,premultipliedAlpha:!0};function A(e,t,n){let r=document.createElement(`canvas`);r.width=e*96,r.height=t*96;let i=r.getContext(`2d`);if(i){i.fillStyle=ge,i.fillRect(0,0,r.width,r.height),i.textAlign=`center`,i.textBaseline=`middle`;for(let r=0;r<e*t;r++)i.save(),i.translate(r%e*96+48,Math.floor(r/e)*96+48),n(i,r,96),i.restore()}let a=new de(r);return a.colorSpace=``,a}var j=(e,t)=>new c().fromBufferAttribute(e.getAttribute(`position`),t);function ye(e,t,n,r){let i=new ue(e,0),a=i.getAttribute(`uv`),[o,s]=[5,4],l=Array.from({length:20},(e,t)=>{let[n,r,l]=[0,1,2].map(e=>j(i,t*3+e)),u=new c().add(n).add(r).add(l).divideScalar(3);return[0,1,2].forEach(e=>{let n=f/4+e*f/3;a.setXY(t*3+e,(t%o+.5+Math.cos(n)*.5)/o,1-(Math.floor(t/o)+.56-Math.sin(n)*.5)/s)}),{out:u.clone().normalize(),up:n.clone().sub(u).normalize()}});return{geo:i,skin:A(o,s,(e,i,a)=>{let o=i===r?n:(i*7+3)%t+1;e.translate(0,a*.06),e.strokeStyle=D,e.lineWidth=a*.07,e.beginPath();for(let t=0;t<3;t++){let n=-f/4+t*f/3;e.lineTo(Math.cos(n)*a*.5,Math.sin(n)*a*.5)}e.closePath(),e.stroke(),e.fillStyle=E,e.font=`700 ${a*(o>99?.24:o>9?.34:.4)}px "Barlow Condensed", "Barlow", sans-serif`,e.fillText(String(o),0,a*.02),(o===6||o===9)&&e.fillRect(-a*.09,a*.17,a*.18,a*.03)}),faces:l}}var be=[[[0,0]],[[-1,-1],[1,1]],[[-1,-1],[0,0],[1,1]],[[-1,-1],[1,1],[-1,1],[1,-1]],[[-1,-1],[1,1],[-1,1],[1,-1],[0,0]],[[-1,-1],[1,1],[-1,1],[1,-1],[-1,0],[1,0]]],M=[1,6,2,5,3,4];function xe(e,t,n){if(t===1){e.beginPath();for(let t=0;t<8;t++){let r=t*f/8-f/4,i=n*(t%2?.1:.34);e.lineTo(Math.cos(r)*i,Math.sin(r)*i)}e.fill()}else if(t===2){e.strokeStyle=E,e.lineWidth=n*.075,e.lineCap=`round`;for(let t of[0,f/2]){e.beginPath();for(let r=0;r<=1;r+=.05){let i=t+r*f*.8;e.lineTo(Math.cos(i)*n*.33*r,Math.sin(i)*n*.33*r)}e.stroke()}}}function Se(e,t){let n=new h(e,e,e),r=n.getAttribute(`uv`),i=Array.from({length:6},(e,t)=>{let i=[0,1,2,3].map(e=>j(n,t*4+e)),a=new c;for(let e of i)a.add(e);let o=new c().subVectors(i[0],i[2]).normalize();for(let e=0;e<4;e++)r.setX(t*4+e,(r.getX(t*4+e)+t)/6);return{out:a.normalize(),up:o}});return{geo:n,skin:A(6,1,(e,n,r)=>{if(e.strokeStyle=D,e.lineWidth=r*.08,e.strokeRect(-r/2,-r/2,r,r),e.fillStyle=E,t)xe(e,M[n]??0,r);else for(let[t,i]of be[(M[n]??1)-1]??[])e.beginPath(),e.arc(t*r*.25,i*r*.25,r*.085,0,f),e.fill()}),faces:i}}function Ce(e){let t=new u(e,e,e*.16,40),n=t.getAttribute(`uv`),r=t.getAttribute(`normal`);for(let e=0;e<n.count;e++){let t=r.getY(e);Math.abs(t)<.5?n.setXY(e,2.5/3,.5):n.setX(e,(n.getX(e)+(t>0?0:1))/3)}let i=A(3,1,(e,t,n)=>{if(e.strokeStyle=E,e.fillStyle=E,t===2){e.fillStyle=D,e.fillRect(-n/2,-n/2,n,n);return}let r=e.createRadialGradient(-n*.08,-n*.1,n*.05,0,0,n*.5);r.addColorStop(0,`#efe7d4`),r.addColorStop(.72,`#d3c7ab`),r.addColorStop(.8,`#8f8264`),r.addColorStop(.84,`#e6dcc4`),r.addColorStop(1,`#b5a888`),e.fillStyle=r,e.fillRect(-n/2,-n/2,n,n),e.fillStyle=E,e.rotate(f/4),t===0?(e.beginPath(),e.moveTo(0,-n*.27),e.lineTo(n*.18,0),e.lineTo(0,n*.27),e.lineTo(-n*.18,0),e.fill()):(e.lineWidth=n*.09,e.beginPath(),e.arc(0,0,n*.18,0,f),e.stroke())}),a=new c(0,0,-1);return{geo:t,skin:i,faces:[{out:new c(0,1,0),up:a},{out:new c(0,-1,0),up:a}]}}function N({out:e,up:t},n){let r=new c().crossVectors(t,e),i=new s().makeBasis(r,t,e),a=new x().setFromRotationMatrix(i.transpose());return new x().setFromAxisAngle(new c(0,0,1),n).multiply(a)}function P(t,n,r,i,o,s){let c={value:0},l=new a({...k,vertexShader:O,fragmentShader:_e,uniforms:{uSkin:{value:n.skin},uShown:c}}),u=new a({...k,vertexShader:O,fragmentShader:ve,uniforms:{uShown:c}}),d=new S(n.geo,l),f=new S(new e(1,1),u);d.renderOrder=61,f.renderOrder=60,d.visible=f.visible=!1,t.scene.add(f,d);let p=-i,m=[...s];t.start({step:e=>{if(p+=e,p<0)return!0;let n=Math.min(1,p/w),{x:i,y:a,z:s,turn:l}=o(n);d.visible=f.visible=!0,d.position.set(i,-a,s+r*.6),d.quaternion.copy(l),f.position.set(i+r*.12+s*.28,-(a+r*.2+s*.42),1),f.scale.setScalar(r*3+s*.5);let u=Math.max(0,(p-w-me)/he);for(c.value=Math.min(1,p*14)*Math.max(0,1-u);m.length&&n>=(m[0]??1);){m.shift();let e=m.length?.5:.25;t.smoke({x:i,y:a+r*.4},`steel`,3,26*t.scale,{alpha:e,life:.5})}return u<1},end:()=>{t.scene.remove(d,f),n.geo.dispose(),n.skin.dispose(),f.geometry.dispose(),l.dispose(),u.dispose()}})}function we(e,t,n,r,i,a){let o=34*Math.max(.8,e.scale);i.forEach((s,l)=>{let u={x:n.x+(l-(i.length-1)/2)*o*2.6,y:n.y},[d,f]=[u.x-t.x,u.y-t.y],p=Math.hypot(d,f)||1,m={x:u.x-d/p*230,y:u.y-f/p*230},h=r===6||r===`planar`,g=h?Math.max(0,M.indexOf(s)):Math.floor(C(0,20)),_=h?Se(o*1.25,r===`planar`):ye(o,r,s,g),v=N(_.faces[g]??{out:new c(0,0,1),up:new c(0,1,0)},C(-.25,.25)),y=new c(f/p,d/p,0).normalize(),b=new x;P(e,_,o,a+l*.07,t=>{let n=1-(1-t)**2.2,r=t<.4?90*(1-((t-.05)/.35)**2):t<.68?34*(1-((t-.54)/.14)**2):t<.84?9*(1-((t-.76)/.08)**2):0;return b.setFromAxisAngle(y,-(1-n)*11),{x:m.x+(u.x-m.x)*n,y:m.y+(u.y-m.y)*n,z:Math.max(0,r)*e.scale,turn:b.clone().multiply(v)}},[.4,.68,.84])})}function Te(e,t,n,r,i){let a=32*Math.max(.8,e.scale);r.forEach((o,s)=>{let l={x:n.x+(s-(r.length-1)/2)*a*2.5,y:n.y},u=Ce(a),d=u.faces[+!o];if(!d)return;let p=N(d,C(-.3,.3)),m={x:l.x+(t.x-l.x)*.7,y:l.y+(t.y-l.y)*.7},h=new c(1,C(-.25,.25),0).normalize(),g=new x;P(e,u,a,i+s*.09,t=>{let n=Math.min(1,t/T),r=Math.max(0,(t-T)/.21999999999999997),i=1720*n*(1-n)+(r?56*r*(1-r):0),a=(1-n)*f*4+Math.sin(r*16)*.22*(1-r);return g.setFromAxisAngle(h,a),{x:m.x+(l.x-m.x)*n,y:m.y+(l.y-m.y)*n,z:i*e.scale,turn:g.clone().multiply(p)}},[T])})}var F=[`feather`,`bat`,`moth`,`rat`,`beetle`,`fish`,`wings`,`hand`],I=256,L=12;function R(e,t){t(),e.save(),e.scale(-1,1),t(),e.restore()}function z(e,t,n){e.fillStyle=n,e.fill(new Path2D(t))}function B(e,t,n,r){e.strokeStyle=n,e.lineWidth=r,e.stroke(new Path2D(t))}var Ee={feather(e){z(e,`M4 84 C-26 70 -40 30 -34 -14 C-28 -58 -6 -96 22 -114 C38 -84 42 -38 34 4 C28 40 18 68 4 84 Z`,`#d8d8d8`),z(e,`M4 84 C-26 70 -40 30 -34 -14 C-28 -58 -6 -96 22 -114 C6 -50 2 20 4 84 Z`,`#9a9a9a`);for(let t=0;t<13;t++){let n=66-t*12.5,r=4+t*1.1;B(e,`M${r} ${n} q18 -10 30 -34`,`rgba(90,90,90,.35)`,1.4),B(e,`M${r} ${n} q-22 -6 -40 -26`,`rgba(50,50,50,.35)`,1.4)}e.globalCompositeOperation=`destination-out`,B(e,`M14 24 L50 -10`,`#000`,3),B(e,`M-8 40 L-46 14`,`#000`,4),B(e,`M12 -30 L52 -66`,`#000`,3),e.globalCompositeOperation=`source-over`,B(e,`M0 118 C2 70 2 0 22 -112`,`#fff`,4)},bat(e){R(e,()=>{z(e,`M0 -26 C14 -40 22 -44 34 -46 C40 -62 46 -70 52 -76 C78 -66 106 -34 122 12 C108 4 96 4 88 14 C78 4 64 6 58 20 C48 12 36 16 30 30 C20 22 10 26 0 40 Z`,`#555`),B(e,`M10 -22 L50 -72 L88 12 M50 -72 L58 18 M50 -72 L30 28`,`#9a9a9a`,3),z(e,`M0 -52 L12 -66 L14 -40 L0 -30 Z`,`#444`)}),z(e,`M0 -52 C16 -52 17 -34 14 -14 C12 14 6 34 0 46 C-6 34 -12 14 -14 -14 C-17 -34 -16 -52 0 -52 Z`,`#333`)},moth(e){R(e,()=>{z(e,`M4 -14 C22 -84 76 -104 108 -88 C118 -52 86 -8 4 6 Z`,`#c8c8c8`),z(e,`M4 2 C54 0 82 26 76 62 C64 92 22 70 4 26 Z`,`#8c8c8c`),B(e,`M6 -8 L96 -80 M6 -4 L104 -58 M6 0 L84 -28`,`rgba(40,40,40,.5)`,2),z(e,`M78 -72 a9 9 0 1 0 .1 0 Z M52 36 a8 8 0 1 0 .1 0 Z`,`#fff`),B(e,`M2 -28 Q14 -62 32 -70`,`#777`,2.5)}),z(e,`M0 -34 C8 -30 8 40 0 54 C-8 40 -8 -30 0 -34 Z`,`#333`)},rat(e){B(e,`M0 40 C10 66 -12 82 0 118`,`#8a7a78`,6),R(e,()=>{B(e,`M16 -22 L32 -40 M18 30 L36 44`,`#666`,7),z(e,`M12 -56 a11 11 0 1 0 .1 0 Z`,`#999`)}),z(e,`M0 -92 C10 -84 16 -66 17 -46 C30 -22 30 32 0 46 C-30 32 -30 -22 -17 -46 C-16 -66 -10 -84 0 -92 Z`,`#4c4c4c`),z(e,`M-4 -84 C6 -70 8 -40 14 -10 C16 14 8 34 0 42 C4 10 -10 -40 -4 -84 Z`,`#6e6e6e`)},beetle(e){R(e,()=>{B(e,`M18 -30 L52 -56 L62 -84 M24 0 L64 0 L84 14 M20 30 L54 56 L56 88`,`#333`,7),B(e,`M8 -72 Q14 -98 34 -104`,`#444`,4)}),z(e,`M0 -84 C16 -82 20 -64 18 -52 L-18 -52 C-20 -64 -16 -82 0 -84 Z`,`#333`),z(e,`M0 -56 C34 -54 42 0 34 34 C26 66 10 78 0 80 C-10 78 -26 66 -34 34 C-42 0 -34 -54 0 -56 Z`,`#4a4a4a`),z(e,`M8 -44 C24 -36 28 -4 24 24 C14 10 8 -14 8 -44 Z`,`#a4a4a4`),B(e,`M0 -54 L0 78`,`#222`,4)},fish(e){R(e,()=>{z(e,`M14 -34 C44 -22 62 2 66 24 C46 16 28 10 16 8 Z`,`#555`),z(e,`M0 74 C14 84 34 100 40 120 C24 112 10 104 0 100 Z`,`#555`),z(e,`M10 34 C22 40 30 50 32 60 C20 56 12 52 8 48 Z`,`#555`)}),z(e,`M0 -120 C18 -104 26 -70 24 -30 C22 20 12 60 4 96 L-4 96 C-12 60 -22 20 -24 -30 C-26 -70 -18 -104 0 -120 Z`,`#666`),B(e,`M0 -70 C4 -20 2 30 0 80`,`#999`,6)},hand(e){let t=(t,n)=>{B(e,t,`#6a6a6a`,n),B(e,t,`#d2d2d2`,n*.6)};t(`M-9 120 L-8 34`,13),t(`M10 120 L8 34`,11),z(e,`M-24 34 C-30 12 -26 -10 -20 -18 L22 -16 C28 -4 26 18 20 34 Z`,`#8c8c8c`);for(let[n,r,i]of[[-18,-34,-82],[-6,-10,-106],[8,14,-100],[20,38,-76]]){let[a,o]=[(n+r)/2+(r-n)*.25,(i-16)/2];t(`M${n*.8} 22 L${n} -16`,9),t(`M${n} -20 L${a} ${o}`,10),t(`M${a} ${o-4} L${r} ${i+14}`,8.5),B(e,`M${r} ${i+12} L${r*.94} ${i-6}`,`#e8e8e8`,5)}t(`M-22 18 L-46 -4`,10),t(`M-48 -7 L-52 -32`,8.5)},wings(e){R(e,()=>{z(e,`M4 -34 C22 -54 40 -60 58 -58 C64 -70 70 -76 78 -78 C98 -66 116 -34 124 8 C110 -4 98 -4 90 6 C80 -6 66 -2 60 14 C48 2 36 6 30 24 C20 14 12 18 6 30 Z`,`#fff`),z(e,`M4 58 C14 66 18 74 16 84 C10 78 6 74 2 72 Z`,`#fff`)}),z(e,`M0 -122 C6 -116 9 -106 8 -96 L15 -88 L6 -88 C5 -74 6 -60 10 -46 C16 -20 12 12 7 36 C5 62 9 84 3 106 L12 120 L0 116 L-10 124 L-3 104 C2 84 -5 62 -7 36 C-12 12 -16 -20 -10 -46 C-6 -60 -5 -74 -6 -88 L-15 -88 L-8 -96 C-9 -106 -6 -116 0 -122 Z`,`#fff`)}};function De(){let e=document.createElement(`canvas`);e.width=I*4,e.height=I*2;let t=e.getContext(`2d`);t&&(t.lineCap=`round`,t.lineJoin=`round`,F.forEach((e,n)=>{t.save(),t.translate(n%4*I+I/2,Math.floor(n/4)*I+I/2),t.scale(.86,.86),Ee[e](t),t.restore()}));let r=new de(e);return r.minFilter=n,r.premultiplyAlpha=!0,r}var Oe=null,ke=()=>Oe??=De(),Ae=`
attribute vec3 aAt;
attribute vec4 aForm;
attribute vec4 aLook;
varying vec2 vUv;
varying vec4 vLook;
varying vec2 vMat;
void main() {
  vUv = position.xy + 0.5;
  vLook = aLook;
  float c = cos(aForm.z), s = sin(aForm.z);
  vec2 q = position.xy * aForm.xy;
  vec3 at = aAt + vec3(c * q.x - s * q.y, s * q.x + c * q.y, 0.0);
  vMat = at.xy;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(at, 1.0);
}`,je=`
precision highp float;
uniform sampler2D uSheet;
uniform vec2 uCell;
uniform vec3 uDark;
uniform vec3 uLight;
uniform float uGlow;
uniform float uRim;
uniform float uUnder;
uniform float uSoft;
uniform sampler2D uNoise;
uniform vec4 uCards[${L}];
varying vec2 vUv;
varying vec4 vLook;
varying vec2 vMat;
void main() {
  vec2 p = vUv;
  // The body swings from the shoulders back.
  p.x += sin(p.y * 6.0 + vLook.w) * vLook.z * (1.1 - p.y);
  p = clamp(p, 0.01, 0.99);
  vec4 s = texture2D(uSheet, (uCell + vec2(p.x, p.y)) * vec2(0.25, 0.5), max(vLook.y, uSoft));
  float a = s.a * vLook.x;
  if (uUnder > 0.5) {
    for (int i = 0; i < ${L}; i++) {
      vec4 c = uCards[i];
      if (c.z <= 0.0) break;
      vec2 q = abs(vMat - c.xy) - c.zw;
      a *= smoothstep(-1.0, 1.0, max(q.x, q.y));
    }
  }
  if (a < 0.004) discard;
  if (vLook.y > 0.0) { gl_FragColor = vec4(0.0, 0.0, 0.0, a); return; }
  vec3 color = mix(uDark, uLight, s.r / max(s.a, 0.01));
  // Lamplight along the edge, so that a dark thing is seen on a dark table.
  float rim = 1.0 - smoothstep(0.4, 0.9, texture2D(uSheet, (uCell + p) * vec2(0.25, 0.5), 1.3 + uSoft * 1.6).a);
  color += uLight * rim * uRim;
  if (uSoft > 0.0) {
    // Seen through water: light plays over its back, and it is lost where the water is deep.
    float n = texture2D(uNoise, vMat * 0.0022 + vec2(vLook.w * 0.012, 0.0)).r;
    float m = texture2D(uNoise, vMat * 0.006 - vec2(0.0, vLook.w * 0.02)).r;
    color *= 0.25 + 1.5 * smoothstep(0.35, 0.8, n * 0.6 + m * 0.4);
    a *= 0.55 + 0.45 * smoothstep(0.2, 0.6, n);
  }
  gl_FragColor = vec4(color * a, a * (1.0 - uGlow));
}`;function Me(e,t){let n=F.indexOf(t.shape);return new a({vertexShader:Ae,fragmentShader:je,uniforms:{uSheet:{value:ke()},uCell:{value:[n%4,1-Math.floor(n/4)]},uDark:{value:le(t.dark)},uLight:{value:le(t.light)},uGlow:{value:t.glow??0},uNoise:e.shared.uNoise,uSoft:{value:t.soft??0},uRim:{value:t.rim??0},uUnder:{value:+!!t.under},uCards:{value:Array.from({length:L},()=>new i)}},transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:201,blendDst:205})}function V(n,i){let a=i.n*2,o=new r,s=new e(1,1);o.index=s.index,o.setAttribute(`position`,s.getAttribute(`position`));let c=e=>{let n=new d(new Float32Array(a*e),e);return n.setUsage(t),n},[l,u,f]=[c(3),c(4),c(4)];o.setAttribute(`aAt`,l),o.setAttribute(`aForm`,u),o.setAttribute(`aLook`,f);let p=Me(n,i),m=new S(o,p);m.frustumCulled=!1,m.renderOrder=i.under?1:12,n.scene.add(m);let h=p.uniforms.uCards?.value,g=0,_=0,v=()=>{if(!i.under)return;let{at:e,others:t}=i.under,n=t().map(t=>({o:t,d:Math.hypot(t.x-e.x,t.y-e.y)})).sort((e,t)=>e.d-t.d);h.forEach((e,t)=>{let r=n[t]?.o;if(!r){e.set(0,0,0,0);return}let[i,a]=[r.w/2,(r.h??r.w*1.4)/2];e.set(r.x,-r.y,r.rot?a:i,r.rot?i:a)})};v(),n.start({step:e=>{g+=e,_+=e,_>.12&&(_=0,v());let t=[];for(let n=0;n<i.n;n++){let r=i.each(n,g,e);r&&r.alpha>.004&&t.push(r)}let n=0,r=(e,t)=>{let[r,a]=t?[e.z*.22+2,e.z*.34+3]:[0,0];l.setXYZ(n,e.x+r,-(e.y+a),t?1:e.z),u.setXYZW(n,e.size*e.open,e.size,-e.turn,0);let o=i.blur??1.4+Math.min(3,e.z/45);f.setXYZW(n,e.alpha*(t?i.shade:1),t?o:0,e.bend??0,e.stride??0),n++};if(i.shade)for(let e of t)r(e,!0);if(!i.shadeOnly)for(let e of t)r(e,!1);o.instanceCount=n;for(let e of[l,u,f])e.needsUpdate=!0;return g<i.time},end:()=>{n.scene.remove(m),o.dispose(),s.dispose(),p.dispose()}})}var H=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},U=(e,t,n=.2)=>H(0,n,e)*(1-H(t-n*1.8,t,e));function Ne(e,t,n,r,i){let a=1.5,o=r,s=Math.atan2(n.x,-n.y);e.dim(.22,a*.8),V(e,{shape:`wings`,n:1,dark:`#000`,light:`#000`,shade:.62,shadeOnly:!0,blur:2.2,time:a,each:(e,r)=>{let i=r/a-.5,c=(i+Math.sin(i*Math.PI*2)*-.06)*o*2.7;return{x:t.x+n.x*c,y:t.y+n.y*c,z:0,turn:s+Math.sin(r*2.1)*.05,size:o,open:1.02-.3*Math.max(0,Math.sin(r*5.4+.6)),alpha:U(r,a,.25)}}});let c=e.scale,u={x:-n.y,y:n.x};e.many(26,e=>{let r=e/26-.5,s=C(-.32,.32)*o;return{kind:`spark`,ramp:l[i],x:t.x+n.x*r*o*1.7+u.x*s,y:t.y+n.y*r*o*1.7+u.y*s,z:C(60,150),vx:n.x*90+C(-30,30),vy:n.y*90+C(-30,30),fall:160,drag:.8,size:C(3,5.5)*c,life:C(.6,1.1),wait:.15+e/26*a*.7,streak:!0}})}var W={light:[`#a98f63`,`#fff8e4`],water:[`#3d5a70`,`#d4e6ee`],fire:[`#8a2a12`,`#ffc069`],rot:[`#17131c`,`#6d6078`],root:[`#4a4a2c`,`#d6d2a4`],steel:[`#5e6468`,`#e4e6e6`]};function Pe(e,t,n,r){let[i,a]=W[n],o=Array.from({length:r},(e,n)=>{let i=n/r*f+C(-.3,.3);return{x:t.x+Math.cos(i)*t.w*C(.35,1.15),y:t.y+Math.sin(i)*t.w*C(.5,1.2)-t.w*.15,wait:C(0,.45),fall:C(1,1.5),sway:C(.16,.3)*t.w,phase:C(0,f),lean:C(-1.4,1.4),size:t.w*C(.42,.62)}});V(e,{shape:`feather`,n:r,dark:i,light:a,glow:n===`light`||n===`fire`?.12:0,shade:.42,time:2.9,each:(e,n)=>{let r=o[e];if(!r)return null;let i=n-r.wait;if(i<0)return null;let a=Math.min(1,i/r.fall),s=(1-a)**1.15,c=Math.sin(r.phase+a*7.5)*s**.4;return{x:r.x+c*r.sway,y:r.y-s*t.w*.5+Math.abs(c)*r.sway*.25,z:2+s*150,turn:r.lean+c*.75,size:r.size,open:1-.55*Math.abs(Math.sin(r.phase+a*5))*s**.5,alpha:H(0,.18,i)*(1-H(r.fall+.35,r.fall+.95,i))}}})}function G(e,t,n,r,i){let a=n?2.1:1.5,o=Array.from({length:r},(e,i)=>{let a=i/r*f+C(-.35,.35);return{a,x:t.x+Math.cos(a)*t.w*.16,y:t.y+Math.sin(a)*t.w*.22,v:t.w*(n?C(.65,1):C(1.4,2.4)),curl:C(.5,1.5)*(Math.random()<.5?-1:1),wait:C(0,n?.35:.22),beat:n?C(17,22):C(25,32),phase:C(0,f),size:t.w*(n?C(.28,.4):C(.5,.78))}}),[s,c]=n?W[i===`rot`?`water`:i]:[`#0d0813`,`#8468ad`];V(e,{shape:n?`moth`:`bat`,n:r,dark:s,light:c,glow:n?.15:0,rim:n?0:.75,shade:n?.25:.4,time:a+.4,each:(e,t,r)=>{let i=o[e];if(!i)return null;let s=t-i.wait;if(s<0)return null;let c=Math.sin(s*(n?5:8)+i.phase)*(n?2.4:1.6);i.a+=(i.curl+c)*r;let l=i.v*(n?1:.55+s*.9);return i.x+=Math.cos(i.a)*l*r,i.y+=Math.sin(i.a)*l*r,{x:i.x,y:i.y,z:10+H(0,a,s)*(n?60:170),turn:i.a+Math.PI/2,size:i.size*H(-.12,.2,s),open:.42+.58*Math.abs(Math.sin(s*i.beat*.5+i.phase)),alpha:U(s,a,.14)}}})}function K(e,t,n,r){let i=n?1.5:1.25,a=Array.from({length:r},(e,i)=>{let a=i/r*f+C(-.25,.25);return{a,x:t.x+Math.cos(a)*t.w*.42,y:t.y+Math.sin(a)*t.w*.62,v:t.w*(n?C(1,1.9):C(1.7,2.7)),wait:C(0,.4),phase:C(0,f),size:t.w*(n?C(.24,.34):C(.48,.64))}});V(e,{shape:n?`beetle`:`rat`,n:r,dark:n?`#0a1008`:`#140f0d`,light:n?`#86a45c`:`#a08871`,rim:.7,shade:.6,time:i+.45,each:(e,t,r)=>{let o=a[e];if(!o)return null;let s=t-o.wait;if(s<0)return null;let c=.35+.65*Math.max(0,Math.sin(s*(n?11:7)+o.phase))**.5;return o.a+=Math.sin(s*6+o.phase*3)*(n?3.4:2)*r,o.x+=Math.cos(o.a)*o.v*c*r,o.y+=Math.sin(o.a)*o.v*c*r,{x:o.x,y:o.y,z:2,turn:o.a+Math.PI/2+(n?Math.sin(s*40)*.08:0),size:o.size,open:1,alpha:U(s,i,.12),bend:n?0:.09,stride:s*24}}})}function Fe(e,t,n,r,i){let a=2.6,o=Math.atan2(n.x,-n.y),s=e.scale;for(let n=0;n<4;n++)e.ring(t,`water`,(300+n*110)*s,.1+n*.35,.7);e.dim(.18,a*.8),V(e,{shape:`fish`,n:1,dark:`#020d16`,light:`#357f9f`,rim:1.3,soft:1.8,shade:0,time:a,under:{at:t,others:i},each:(e,i)=>{let s=(i/a-.5)*r*2.3,c=Math.sin(i*2.6)*r*.07;return{x:t.x+n.x*s-n.y*c,y:t.y+n.y*s+n.x*c,z:0,turn:o+Math.cos(i*2.6)*.16,size:r,open:1.05,alpha:U(i,a,.4)*.92,bend:.07,stride:i*5}}})}function Ie(e,t,n,r){let i=Array.from({length:n},(e,r)=>{let i=(r+.5)/n*f+C(-.12,.12),[a,o]=[Math.cos(i),Math.sin(i)],s=Math.min(.5/Math.max(.01,Math.abs(a)),.7/Math.max(.01,Math.abs(o)));return{x:t.x+a*s*t.w,y:t.y+o*s*t.w,dir:{x:a,y:o},turn:Math.atan2(a,-o)+C(-.3,.3),wait:C(0,.35),size:t.w*C(.62,.84),phase:C(0,f)}}),a=e.scale;for(let t of i)e.smoke({x:t.x+t.dir.x*8,y:t.y+t.dir.y*8},`root`,2,34*a,{wait:t.wait+.01,alpha:.5});V(e,{shape:`hand`,n,dark:`#1f2418`,light:`#cfcaa6`,rim:.15,shade:.6,under:{at:t,others:r},time:2.4,each:(e,t)=>{let n=i[e];if(!n)return null;let r=t-n.wait;if(r<0)return null;let a=H(0,.38,r)*(1-H(1.4,2,r)),o=Math.sin(r*9+n.phase),s=(a-.62)*n.size+o*n.size*.03;return{x:n.x+n.dir.x*s,y:n.y+n.dir.y*s,z:3,turn:n.turn+o*.12,size:n.size,open:.92+.12*Math.sin(r*9+n.phase+1),alpha:H(.02,.2,r)*(1-H(1.75,2,r))}}})}function Le(e,t,n){let r=2.2,i=t.w*.95,a=Math.random()<.5?-1:1,o=C(0,f),s=e.scale;for(let n=0;n<3;n++)e.ring(t,`water`,(270+n*70)*s,.05+n*.4,.6);V(e,{shape:`fish`,n:3,dark:`#04121c`,light:`#4aa3c4`,rim:.8,soft:.4,shade:0,time:r,under:{at:t,others:n},each:(e,n)=>{let s=o+e/3*f+a*n*2.5,c=1+H(r*.6,r,n)*.7,l=t.w*.95*c,u=t.w*1.12*c,d=Math.cos(s)*l,p=Math.sin(s)*u,m=Math.atan2(-Math.sin(s)*l*a,-Math.cos(s)*u*a);return{x:t.x+d,y:t.y+p,z:0,turn:m,size:i,open:1,alpha:U(n,r,.3)*.95,bend:.12,stride:n*11}}})}function Re(e,t,n,r,i,a){let o=e.weak?.5:1,s=e=>Math.round(e*(.75+i*.6)*o);t===`feathers`?Pe(e,n,r,s(13)):t===`bats`?G(e,n,!1,s(12),r):t===`moths`?G(e,n,!0,s(9),r):t===`rats`?K(e,n,!1,s(9)):t===`beetles`?K(e,n,!0,s(14)):t===`hands`?Ie(e,n,s(8),a):t===`fish`?Le(e,n,a):e.leaves(n,s(20),e.scale)}var ze=`
varying vec2 vMat;
void main() {
  vec4 at = modelMatrix * vec4(position, 1.0);
  vMat = at.xy;
  gl_Position = projectionMatrix * viewMatrix * at;
}`,Be=`
precision highp float;
uniform sampler2D uNoise;
uniform sampler2D uRamps;
/** Its colors, and those of the smoke it leaves. */
uniform vec2 uRows;
uniform float uKind;
uniform vec2 uFrom;
/** How far the front has come, how long what is behind it is, how much is left of it. */
uniform vec3 uFront;
/** No further than this, thinning out before it. */
uniform float uReach;
uniform float uTime;
uniform float uScale;
varying vec2 vMat;

float cloud(vec2 p) { return texture2D(uNoise, p).r; }
vec3 ramp(float heat) { return texture2D(uRamps, vec2(clamp(heat, 0.01, 0.99), uRows.x)).rgb; }
vec3 smoke(float heat) { return texture2D(uRamps, vec2(clamp(heat, 0.01, 0.99), uRows.y)).rgb; }

// One body of water: a steep front that breaks, and a long back.
vec4 water(vec2 dir, vec2 q, float r) {
  // The front runs ahead in tongues and hangs back between them.
  float tongues = cloud(dir * 0.33 + 0.4) - 0.5;
  float ripple = cloud(q * 0.0016 + dir * uTime * 0.03) - 0.5;
  float back = uFront.x + (tongues * 110.0 + ripple * 60.0) * uScale - r;
  if (back < -34.0 * uScale) discard;
  float x = back / uFront.y;
  if (x > 1.0) discard;

  // The mat is dark just ahead of the water, where it leans over.
  float shade = smoothstep(-34.0 * uScale, 0.0, back) * step(back, 0.0) * 0.4;

  // Folds dragged out along the way the water runs.
  vec2 along = q * 0.0021 - dir * uTime * 0.16;
  vec2 bend = vec2(cloud(along * 1.4 + 0.2), cloud(along * 1.4 + 0.7)) - 0.5;
  vec2 f = along + bend * 0.12;
  float n = cloud(f);
  vec2 slope = vec2(cloud(f + vec2(0.012, 0.0)), cloud(f + vec2(0.0, 0.012))) - n;
  // Steep where it breaks, then falling away.
  float crest = exp(-back / (30.0 * uScale));
  vec2 tilt = slope * 7.0 + dir * crest * 0.85;
  float lit = dot(tilt, vec2(-0.55, 0.83));
  float fine = cloud(q * 0.006 - dir * uTime * 0.3 + bend * 0.2);

  // Foam: thick on the breaking edge, then lace that tears open behind it.
  float edge = 1.0 - smoothstep(4.0 * uScale, 26.0 * uScale, back + (fine - 0.5) * 34.0 * uScale);
  float lace = smoothstep(0.1, 0.0, abs(n - 0.5) - 0.012) * smoothstep(0.42, 0.7, fine);
  float foam = max(edge, lace * (1.0 - smoothstep(0.1, 0.75, x)) * 0.75);

  // Thins out to nothing in rags, not along a line.
  float body = 1.0 - smoothstep(0.25, 1.0, x + (n - 0.5) * 0.7);
  float a = smoothstep(0.0, 3.0 * uScale, back) * body * mix(0.8, 0.5, smoothstep(0.0, 0.5, x));
  vec3 c = ramp(0.26 + (n - 0.5) * 0.35 + lit * 0.3 + crest * 0.12);
  c += smoothstep(0.38, 0.75, lit) * 0.3;
  c = mix(c, ramp(0.86 + fine * 0.12), foam * 0.85);
  a = max(a, foam * body * 0.92 * step(0.0, back));
  return vec4(c * a, max(a, shade));
}

// A wall of fire: tongues licking outward, hottest just behind the front, smoke after it.
vec4 fire(vec2 dir, vec2 q, float r) {
  float far = r / uScale;
  float lick = cloud(dir * (0.8 + far * 0.0008 - uTime * 0.5));
  vec2 bend = vec2(cloud(q * 0.0034 + 0.2 - dir * uTime * 0.2), cloud(q * 0.0034 + 0.7)) - 0.5;
  float n = cloud(q * 0.0038 - dir * uTime * 0.55 + bend * 0.22);
  float fine = cloud(q * 0.0095 - dir * uTime * 0.9 + bend * 0.3);
  float back = uFront.x + ((lick - 0.5) * 190.0 + (n - 0.5) * 70.0) * uScale - r;
  float x = back / uFront.y;
  if (back < 0.0 || x > 1.6) discard;
  float heat = 0.98 - x * 1.15 + (n - 0.5) * 0.95 + (fine - 0.5) * 0.45;
  heat *= smoothstep(0.0, 46.0 * uScale, back);
  float a = smoothstep(0.1, 0.42, heat);
  vec3 c = ramp(min(0.9, heat * 0.86));
  vec4 burning = vec4(c * a, a * (0.92 - 0.45 * smoothstep(0.5, 0.9, heat)));
  float soot = smoothstep(0.25, 0.6, x) * (1.0 - smoothstep(0.8, 1.5, x + (n - 0.5) * 0.8));
  soot *= smoothstep(0.3, 0.75, n + (lick - 0.5) * 0.4) * 0.6;
  vec3 s = smoke(0.25 + (n - 0.5) * 0.8 + (fine - 0.5) * 0.4) + ramp(0.45) * (1.0 - a) * 0.12;
  return burning + vec4(s * soot, soot) * (1.0 - burning.a);
}

// Murk creeping out in roots of its own: black, with a violet edge where it eats.
vec4 rot(vec2 dir, vec2 q, float r) {
  float far = r / uScale;
  float reach_ = 1.0 - abs(cloud(dir * (0.62 + far * 0.0002) + 0.13) * 2.0 - 1.0);
  vec2 bend = vec2(cloud(q * 0.0026 + 0.2), cloud(q * 0.0026 + 0.7 + uTime * 0.05)) - 0.5;
  float n = cloud(q * 0.0024 - dir * uTime * 0.12 + bend * 0.3);
  float fine = cloud(q * 0.0085 - dir * uTime * 0.18 + bend * 0.3);
  float back = uFront.x + ((reach_ - 0.6) * 210.0 + (fine - 0.5) * 70.0) * uScale - r;
  float x = back / uFront.y;
  if (back < 0.0 || x > 1.0) discard;
  float body = 1.0 - smoothstep(0.3, 1.0, x + (n - 0.5) * 0.9);
  float a = smoothstep(0.0, 6.0 * uScale, back) * body * 0.93;
  float rim = 1.0 - smoothstep(0.0, 15.0 * uScale, back);
  // Veins of it, going out as the murk settles.
  float vein = smoothstep(0.075, 0.0, abs(n - 0.5)) * smoothstep(0.35, 0.65, fine);
  vein *= (1.0 - smoothstep(0.05, 0.6, x)) * 0.75;
  vec3 c = smoke(0.12 + (n - 0.3) * 0.55 + (fine - 0.5) * 0.35);
  c = mix(c, ramp(0.72 + fine * 0.2), max(rim * 0.9, vein));
  return vec4(c * a, a);
}

// Light swept over the table in rays: it covers nothing, it only brightens.
vec4 light(vec2 dir, vec2 q, float r) {
  float ray = cloud(dir * 1.25 + 0.3) * 0.65 + cloud(dir * 2.3 + uTime * 0.05) * 0.35;
  float n = cloud(q * 0.0022 - dir * uTime * 0.25);
  // Its front is a clean swell, not a crackle.
  float back = uFront.x + (cloud(dir * 0.21 + 0.3) - 0.5) * 90.0 * uScale - r;
  float x = back / uFront.y;
  if (back < -20.0 * uScale || x > 1.0) discard;
  float line = exp(-abs(back) / ((back > 0.0 ? 22.0 : 6.0) * uScale));
  float in_ = step(0.0, back);
  // A smaller one is a breath of wind: it swells and passes, with no rim to see.
  if (uReach < 1e5) {
    line = 0.0;
    in_ = smoothstep(0.0, 100.0 * uScale, back) * (1.2 + ray * 0.9);
  }
  float glow = in_ * exp(-x * 3.4) * (0.25 + smoothstep(0.3, 0.75, ray) * 0.9);
  float veil = in_ * (1.0 - x) * n * 0.16;
  float a = line * 0.75 + glow * 0.62 + veil;
  a *= 1.0 - smoothstep(0.8, 1.0, x);
  vec3 c = ramp(0.36 + line * 0.5 + glow * 0.3);
  return vec4(c * a, a * 0.3);
}

// The dark comes in from all sides and closes over the middle.
vec4 dusk(vec2 dir, vec2 q, float r) {
  float n = cloud(q * 0.0017 + dir * uTime * 0.06);
  float fine = cloud(q * 0.0052 + dir * uTime * 0.12 + n * 0.1);
  float left = uReach - uFront.x;
  float back = r - left + ((n - 0.5) * 190.0 + (fine - 0.5) * 60.0) * uScale;
  float a = smoothstep(0.0, 210.0 * uScale, back);
  // Its edge is smoke with the last of the light on it.
  float edge = a * (1.0 - a) * 4.0;
  vec3 c = smoke(0.06 + edge * (0.12 + (fine - 0.4) * 0.5));
  a = min(0.94, a * (0.9 + fine * 0.2));
  return vec4(c * a, a);
}

// Rays standing out from one place, turning slowly.
vec4 sun(vec2 dir, float r) {
  float turn = uTime * 0.09;
  vec2 one = mat2(cos(turn), sin(turn), -sin(turn), cos(turn)) * dir;
  vec2 two = mat2(cos(turn), -sin(turn), sin(turn), cos(turn)) * dir;
  float ray = cloud(one * 0.62 + 0.3) * cloud(two * 1.05 + 0.6);
  ray = smoothstep(0.12, 0.5, ray);
  float far = r / uReach;
  float a = (ray * 0.62 + 0.14) * exp(-far * 2.6) * (1.0 - smoothstep(0.75, 1.0, far));
  // Not over the name plate it comes from.
  a *= smoothstep(0.0, 0.16, far) * 0.75 + 0.25;
  vec3 c = ramp(0.16 + a * 0.62);
  return vec4(c * a, a * 0.42);
}

void main() {
  vec2 off = vMat - uFrom;
  float r = length(off);
  vec2 dir = off / max(r, 1.0);
  vec2 q = vMat / uScale;
  vec4 o = uKind < 0.5 ? water(dir, q, r)
    : uKind < 1.5 ? fire(dir, q, r)
    : uKind < 2.5 ? rot(dir, q, r)
    : uKind < 3.5 ? light(dir, q, r)
    : uKind < 4.5 ? dusk(dir, q, r)
    : sun(dir, r);
  float soft = uKind < 3.5 ? 1.0 - smoothstep(0.55, 1.0, r / uReach) : 1.0;
  gl_FragColor = o * uFront.z * soft;
}`,q={water:{kind:0,ramp:`water`,smoke:`water`,long:420},fire:{kind:1,ramp:`fire`,smoke:`soot`,long:250},rot:{kind:2,ramp:`blight`,smoke:`murk`,long:460},light:{kind:3,ramp:`light`,smoke:`light`,long:420},dusk:{kind:4,ramp:`soot`,smoke:`soot`,long:1},sun:{kind:5,ramp:`light`,smoke:`light`,long:1}},Ve=e=>e in q;function J(t,n,r,{size:i,reach:s,wait:c,ramp:l,course:u}){let d=q[r],f={x:0,y:1,z:1},p={value:0},m=new a({vertexShader:ze,fragmentShader:Be,transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,premultipliedAlpha:!0,uniforms:{uNoise:t.shared.uNoise,uRamps:t.shared.uRamps,uKind:{value:d.kind},uRows:{value:new o(fe(l??d.ramp),fe(d.smoke))},uFrom:{value:new o(n.x,-n.y)},uFront:{value:f},uReach:{value:s},uTime:p,uScale:{value:t.scale}}}),h=new S(new e(1,1),m);h.renderOrder=20,h.visible=!1,h.position.set(n.x,-n.y,2),h.scale.setScalar(i),t.scene.add(h);let g=-c;t.start({step:e=>{if(g+=e,g<0)return!0;h.visible=!0,p.value=g;let n=u(g);return f.x=n.front,f.y=Math.min(f.x+1,d.long*t.scale+f.x*.25),f.z=n.left,n.left>0},end:()=>{t.scene.remove(h),h.geometry.dispose(),m.dispose()}})}var Y=(e,t)=>n=>({front:n*t,left:Math.max(0,1-Math.max(0,n-e/t*.7)/.5)});function He(e,t,n,r,i,a){J(e,t,n,{size:r*2.4,reach:1e6,wait:a,course:Y(r,i)})}function Ue(e,t,n,r,i){J(e,t,`light`,{size:r*2,reach:r,wait:0,ramp:n,course:Y(r,i)})}function We(e,t,n,r){J(e,t,`dusk`,{size:n*2,reach:n,wait:0,course:e=>({front:n*(1-Math.max(0,1-e/r)**2),left:Math.max(0,1-Math.max(0,e-r-.5)/.6)})})}function Ge(e,t,n,r){J(e,t,`sun`,{size:n*2,reach:n,wait:0,course:e=>({front:n,left:e>=r?0:Math.max(.001,Math.min(1,e/.35)*Math.min(1,(r-e)/.9))})})}function Ke(e,t){switch(e){case`fire`:return{kind:`flame`,size:C(22,32)*t,grow:8,life:.26,long:1.4};case`rot`:return Math.random()<.35?{kind:`flame`,size:C(16,24)*t,grow:10,life:.3,long:1.4,alpha:.5}:{kind:`smoke`,ramp:`murk`,size:C(20,30)*t,grow:40*t,life:.5,alpha:.85};case`water`:return{kind:`water`,size:C(17,25)*t,grow:6,life:.3,long:1.6};case`root`:return{kind:`leaf`,size:C(11,16)*t,life:.45,long:1.9,fall:60};default:return{kind:`glow`,size:C(28,38)*t,grow:8,life:.28}}}function qe(e,t,n,r,{n:i,wait:a,time:o,ramp:s=l[r],hit:c}){let u=e.scale,d=Array.from({length:i},(e,n)=>({late:n/Math.max(1,i)*.45,side:(n%2?1:-1)*C(.05,.17),was:t})),p=-a/o,m=!1;e.start({step:i=>{p+=i/o;let a=n(),[l,h]=[a.x-t.x,a.y-t.y];for(let n of d){let i=p-n.late;if(i<=0||i>1)continue;let a=i*i*(3-2*i),o=Math.sin(Math.PI*a)*n.side,c={x:t.x+l*a-h*o,y:t.y+h*a+l*o},d=Math.hypot(c.x-n.was.x,c.y-n.was.y),m=Math.atan2(-(c.y-n.was.y),c.x-n.was.x),g=Math.min(12,Math.max(1,Math.round(d/(9*u))));for(let t=1;t<=g;t++)e.bits.add({ramp:s,x:n.was.x+(c.x-n.was.x)*t/g,y:n.was.y+(c.y-n.was.y)*t/g,z:14+Math.sin(Math.PI*a)*40,turn:r===`root`?C(0,f):m,alpha:.85,...Ke(r,u)});n.was=c}return!m&&p>=1&&(m=!0,c?.()),p<1.45},end:()=>{m||c?.()}})}var X=e=>({x:e.x+C(0,e.w),y:e.y+e.h*C(.35,1)}),Z=e=>({x:e.x+e.w/2,y:e.y+e.h/2});function Je(e,t,n,r){e.flare(Z(t),n,t.w*(.8+r*.5),.35+r*.4,.8),e.many(8+r*26,()=>({kind:n===`root`?`leaf`:n===`water`?`water`:Math.random()<.4?`glow`:`spark`,ramp:n===`steel`?`light`:l[n],...X(t),z:6,vx:C(-10,10),vy:C(-95,-35),vz:C(10,70),drag:.8,size:(n===`root`?C(8,12):n===`water`?C(6,11):C(4,9))*e.scale,long:n===`root`?1.9:1.7,turn:n===`root`?C(0,f):Math.PI/2,spin:n===`root`?C(-3,3):0,life:C(.55,1.1),wait:C(.001,.25),alpha:.9}))}function Ye(e,t,n){let r=Z(t);e.many(7+n*24,()=>{let i=C(0,f),a=C(30,120+n*160);return{kind:`water`,ramp:`wine`,x:r.x+C(-.3,.3)*t.w,y:r.y+C(-.2,.3)*t.h,z:6,vx:Math.cos(i)*a,vy:Math.sin(i)*a*.6+40,vz:C(60,260),fall:900,size:C(5,11+n*8)*e.scale,grow:C(5,9),turn:C(0,f),life:C(.35,.75)}}),n>.4&&e.shake(n*.5)}function Xe(e,t,n,r,i){let a=n/84;if(i)e.flare(t,`steel`,200*a,.9,.4),e.ring(t,`steel`,190*a,0,.6),e.many(30,()=>{let r=e.rim(t,n),[i,o]=[r.x-t.x,r.y-t.y];return{kind:`spark`,ramp:`fire`,...r,z:8,vx:i*C(1,4),vy:o*C(1,4),vz:C(60,260),fall:1300,bounce:.3,size:C(3,5)*a,life:C(.25,.6),streak:!0}});else{e.flare(t,r,220*a,.6,.9);for(let[n,i]of[250,190].entries())e.bits.add({kind:`ring`,ramp:l[r],...t,z:2,size:i*a,grow:96*a,turn:C(0,f),life:.5,wait:.001+n*.12,alpha:.9});Q(e,t,n,r,.7,.3)}}function Q(e,t,n,r,i,a=0,o=12+i*34,s=l[r]){let c=n/84,u=r===`fire`||r===`rot`;e.many(o,()=>({kind:u?`flame`:r===`root`?`leaf`:r===`water`?`water`:`spark`,ramp:s,...e.rim(t,n),z:6,vx:C(-8,8),vy:C(-120,-50)*c,vz:C(20,90),drag:.7,size:(u?C(14,24):r===`root`?C(8,13):r===`water`?C(8,14):4.5)*c,long:r===`root`?1.9:1.7,turn:r===`root`?C(0,f):Math.PI/2,spin:r===`root`?C(-3,3):0,life:C(.35,.8),wait:a+C(.001,.3),alpha:.9}))}function Ze(e,t,n,r,i,a){let o=n/84;r?(e.flare(t,i,180*o,.25+a*.4,.7),Q(e,t,n,i,a)):e.many(6+a*12,()=>({kind:`smoke`,ramp:`murk`,...e.rim(t,n),z:8,vx:C(-14,14),vy:C(18,60)*o,drag:.8,size:C(16,28)*o,grow:C(30,46)*o,turn:C(0,f),spin:C(-1.5,1.5),life:C(.5,1),wait:C(.001,.2),alpha:.8}))}function Qe(e,t,n,r,i){let a=n/84,o=Math.min(1,Math.abs(i)/8);o>.6&&(e.dim(.5,.7),e.shake(o*.7)),e.flare(t,r,(240+o*260)*a,.6+o*.4,.9),e.ring(t,l[r],(210+o*240)*a,0,.8);let s=28+Math.round(o*22);e.many(s,e=>{let n=e/s*f,c=(i>0?118:74)*a,u=(i>0?-52:90+o*170)*a,d=190*a;return{kind:`spark`,ramp:l[r],x:t.x+Math.cos(n)*c,y:t.y+Math.sin(n)*c,z:6,vx:Math.cos(n)*u-Math.sin(n)*d,vy:Math.sin(n)*u+Math.cos(n)*d,drag:1.4,size:C(4,6.5)*a,life:C(.45,.8),streak:!0}}),Q(e,t,n,r,.35+o*.6,.1)}var $=1050;function $e(e,t,n,r,i){let a=e.scale;e.dim(.55,i+.35);let o=Ve(n);o&&He(e,t,n,r,$,i);let s=-i*$,c=!1;e.start({step:i=>{let u=Math.max(0,s);if(s+=i*$,s<=0)return!0;c||(c=!0,e.shake(1),e.flare(t,n,r*1.1,1,r/$+.5),o||e.ring(t,`dust`,r*1.7,0,.6));let d=Math.min(o?7:44,Math.round(f*s/(26*a)));return e.many(d,()=>{let e=C(0,f),r=C(u,s),i={ramp:l[n],x:t.x+Math.cos(e)*r,y:t.y+Math.sin(e)*r,z:C(4,20),vx:Math.cos(e)*260,vy:Math.sin(e)*260,vz:C(20,120),drag:3,turn:-e};return n===`fire`||n===`rot`||n===`light`?{...i,kind:n===`rot`?`chip`:n===`fire`?`spark`:`glow`,x:t.x+Math.cos(e)*s,y:t.y+Math.sin(e)*s,size:(n===`light`?C(14,30):C(5,11))*a,vx:Math.cos(e)*C(200,700),vy:Math.sin(e)*C(200,700),vz:C(120,380),streak:n===`fire`,alpha:n===`light`?.5:1,life:C(.4,.9)}:n===`water`?{...i,kind:`water`,x:t.x+Math.cos(e)*s,y:t.y+Math.sin(e)*s,size:C(5,12)*a,vx:Math.cos(e)*$*1.2,vy:Math.sin(e)*$*1.2,vz:C(120,380),fall:1200,life:C(.25,.45)}:n===`root`?{...i,kind:`leaf`,size:C(10,17)*a,long:1.9,spin:C(-6,6),fall:200,life:C(.5,1)}:{...i,kind:Math.random()<.35?`glow`:`spark`,size:C(6,12)*a,streak:!0,life:C(.25,.5)}}),s<r}})}function et(e,t,n,r,i){let a=Math.hypot(n,r);i?(e.dim(.45,2.4),e.flare(t,`light`,Math.max(n,r)*.75,1,3.2),He(e,t,`light`,a,780,0),Ge(e,t,a,2.9),e.many(46,()=>({kind:`glow`,ramp:`light`,x:C(0,n),y:r*C(.3,1.05),z:10,vx:C(-14,14),vy:C(-90,-30),vz:C(0,30),drag:.2,size:C(8,24)*e.scale,life:C(1.1,2.3),wait:C(.15,1.1),alpha:.6}))):(e.dim(.5,2.2),We(e,t,a,1.15))}function tt(e,t,n,r){e.flare(t,r,n,.8,.8);let i=620*Math.max(.7,e.scale);Ue(e,t,l[r],n*.85,i),r===`root`&&e.many(26,()=>{let n=C(0,f),r=i*C(.7,1.05);return{kind:`leaf`,ramp:`leaf`,x:t.x+Math.cos(n)*24,y:t.y+Math.sin(n)*24,z:12,vx:Math.cos(n)*r,vy:Math.sin(n)*r,vz:C(20,90),drag:1.1,fall:120,size:C(9,16)*e.scale,long:1.9,turn:-n,spin:C(-5,5),life:C(.5,.95)}})}function nt(e,t,n,r,i){let a=n/84;i?(e.dim(.45,.5),e.flare(t,`rot`,300*a,.8,1),e.many(20,()=>{let r=e.rim(t,n),[i,o]=[r.x-t.x,r.y-t.y];return{kind:`smoke`,ramp:`murk`,...r,z:2,vx:i*C(.6,1.6),vy:o*C(.6,1.6),drag:2.4,size:C(34,58)*a,grow:C(26,44)*a,turn:C(0,f),spin:C(-.8,.8),life:C(.7,1.3),alpha:.85}}),Q(e,t,n,`rot`,.9,0,34,`murk`),r!==`rot`&&Q(e,t,n,r,.3,.35)):Xe(e,t,n,`light`,!1)}function rt(e,t,n,r){let i=n/84;e.flare(t,r,130*i,.5,.3),e.sparks(t,`light`,14,300),e.many(9,()=>{let e=C(0,f),n=C(60,230)*i;return{kind:`spark`,ramp:`light`,...t,z:8,vx:Math.cos(e)*n,vy:Math.sin(e)*n,vz:C(90,260),fall:1e3,bounce:.4,size:C(5,9)*i,life:C(.35,.7)}})}function it(e,t,n,r){let i=n/84;e.flare(t,r,260*i,.7,.7),e.ring(t,l[r],230*i,0,.7),Q(e,t,n,r,.5)}function at(e,t,n,{from:r,fan:i,to:a,wide:o},s){let c=n.length,l=n.map((e,n)=>{let r=document.createElement(`img`);r.className=`spilled`,r.alt=``,r.src=e,r.referrerPolicy=`no-referrer`,r.style.width=`${o}px`,r.style.opacity=`0`,t.append(r);let a=n-(c-1)/2;return{el:r,late:n*.07,done:!1,lies:{x:i.x+a*o*.72,y:i.y+a*a*o*.035,rot:a*5}}}),u=.26,d=a?.26:0,f=0;e.start({step:e=>{f+=e;let t=!1;return l.forEach(({el:e,late:n,lies:i,...o},c)=>{let p=f-n,m=1-(1-Math.min(1,Math.max(0,p/u)))**3,h=a?Math.min(1,Math.max(0,(p-u-.5)/d))**2:0,g=a??i,_=r.x+(i.x-r.x)*m+(g.x-i.x)*h,v=r.y+(i.y-r.y)*m+(g.y-i.y)*h,y=(.4+.6*m)*(1-.65*h);if(e.style.transform=`translate(${_}px, ${v}px) translate(-50%, -50%) rotate(${i.rot*m}deg) scale(${y})`,e.style.opacity=String(Math.min(1,m*3)*(1-h*h)),p<.76+d){t=!0;return}e.style.opacity=`0`;let b=l[c];!o.done&&b&&(b.done=!0,s?.(c,i))}),t},end:()=>{for(let{el:e}of l)e.remove()}})}function ot(e,t,n){let r=12+n*26;e.many(r,()=>({kind:`water`,ramp:`bile`,...X(t),z:6,vx:C(-8,8),vy:C(14,70),size:C(7,13)*e.scale,grow:-3,long:1.8,turn:Math.PI/2,life:C(.5,1),wait:C(.001,.3)})),e.smoke(Z(t),`rot`,8,40*e.scale,{ramp:`bile`,alpha:.55,life:1})}function st(e,t,n,r){let i={x:t/2,y:n/2},a=Math.max(t,n);r?(e.dim(.5,1.3),e.flare({x:t*.8,y:n*.12},`water`,a*.7,.55,1.8)):e.flare({x:i.x,y:n*.1},`light`,a*.95,.9,1.8)}function ct(e,t,n,r){e.dim(.35+r*.25,.55);let i=0,a=0,o=!1;e.start({step:s=>{i+=s;let c=t();if(!c||i>.95)return!1;if(i<.18)return!0;for(o||(o=!0,e.flare(c,n,c.w*(2.6+r),.5+r*.4,.9)),a+=s*(50+r*70);a>=1;a--)Q(e,c,c.w,n,0,0,1);return!0}})}function lt(e,t){let n=Z(t);e.dim(.35,.8),e.flare(n,`light`,t.w*1.5,.9,1.5),e.ring(n,`light`,t.w*1.3,.25,.6),e.many(34,()=>({kind:Math.random()<.3?`glow`:`spark`,ramp:`light`,x:t.x+C(0,t.w),y:t.y-C(30,90)*e.scale,z:10,vx:C(-8,8),vy:C(50,120)*e.scale,size:C(5,10)*e.scale,long:1.6,turn:-Math.PI/2,life:C(.5,1),wait:C(.001,.5)}))}function ut(e,t,n){e.flare(Z(t),`water`,t.w*1.3,.8+n*.2,.7),e.ring(Z(t),`frost`,t.w*.9,0,.6),e.many(40+n*40,()=>{let n=X(t),r=C(0,f),i=C(90,260)*e.scale;return{kind:`spark`,ramp:`frost`,...n,z:8,vx:Math.cos(r)*i,vy:Math.sin(r)*i,drag:4,size:C(6,11)*e.scale,life:C(.2,.5),wait:C(.001,.35),streak:!0}})}function dt(e,t,n,r){let i=Z(t),a=Math.min(Math.max(n,r)*.55,620);e.dim(.4,.8),e.flare(i,`water`,a,.7,1.3),e.many(90,t=>{let n=t/90*f*3,r=a*(.45+.55*t/90),o=.8;return{kind:`spark`,ramp:`frost`,x:i.x+Math.cos(n)*r,y:i.y+Math.sin(n)*r,z:8,vx:(-Math.cos(n)*r*.9-Math.sin(n)*220)/o,vy:(-Math.sin(n)*r*.9+Math.cos(n)*220)/o,size:C(5,9)*e.scale,life:o,wait:.001+t/90*.3,streak:!0}})}export{pe as COIN_LANDS,w as THROW,$ as WAVE,dt as again,Xe as bind,Re as bring,Ze as change,ut as charge,re as claim,rt as crack,lt as crown,Fe as deep,et as ending,oe as fog,ee as freeze,m as ground,ie as guard,Ye as harm,Je as heal,Qe as invoke,ct as loom,se as pass,ot as poison,nt as raise,tt as rally,g as rift,we as rollDice,te as rush,ce as scar,_ as sign,st as sky,v as slash,ae as soul,at as spill,ne as stamp,b as stir,qe as stream,Te as tossCoins,it as turned,y as ward,$e as wave,Ne as wings,p as wound};