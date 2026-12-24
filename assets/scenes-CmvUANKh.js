import{A as e,C as t,D as n,E as r,F as i,I as a,L as o,M as s,N as c,O as l,P as u,RAMP as d,S as f,T as p,TAU as m,_ as h,a as g,b as _,c as v,d as y,f as b,g as x,h as ee,i as te,j as S,k as ne,l as re,m as ie,n as ae,o as oe,p as se,r as ce,rnd as C,s as le,u as ue,v as de,w as fe,x as w,y as pe}from"./layer-DpMyi7OV.js";var T=.95,E=.78,me=T*E,he=1.15,ge=.3,_e=`#e9e0cb`,D=`#2a211a`,O=`#b9ad92`,k=`
varying vec2 vUv;
varying vec3 vN;
varying vec3 vAt;
void main() {
  vUv = uv;
  vN = normalize(mat3(modelMatrix) * normal);
  vec4 at = modelMatrix * vec4(position, 1.0);
  vAt = at.xyz;
  gl_Position = projectionMatrix * viewMatrix * at;
}`,ve=`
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
}`,ye=`
precision highp float;
uniform float uShown;
varying vec2 vUv;
void main() {
  float r = length(vUv - 0.5) * 2.0;
  gl_FragColor = vec4(0.0, 0.0, 0.0, uShown * 0.62 * smoothstep(1.0, 0.25, r));
}`,A={transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,premultipliedAlpha:!0};function j(e,n,r){let i=document.createElement(`canvas`);i.width=e*96,i.height=n*96;let a=i.getContext(`2d`);if(a){a.fillStyle=_e,a.fillRect(0,0,i.width,i.height),a.textAlign=`center`,a.textBaseline=`middle`;for(let t=0;t<e*n;t++)a.save(),a.translate(t%e*96+48,Math.floor(t/e)*96+48),r(a,t,96),a.restore()}let o=new t(i);return o.colorSpace=``,o}var M=(e,t)=>new a().fromBufferAttribute(e.getAttribute(`position`),t);function be(e,t,n,i){let o=new r(e,0),s=o.getAttribute(`uv`),[c,l]=[5,4],u=Array.from({length:20},(e,t)=>{let[n,r,i]=[0,1,2].map(e=>M(o,t*3+e)),u=new a().add(n).add(r).add(i).divideScalar(3);return[0,1,2].forEach(e=>{let n=m/4+e*m/3;s.setXY(t*3+e,(t%c+.5+Math.cos(n)*.5)/c,1-(Math.floor(t/c)+.56-Math.sin(n)*.5)/l)}),{out:u.clone().normalize(),up:n.clone().sub(u).normalize()}});return{geo:o,skin:j(c,l,(e,r,a)=>{let o=r===i?n:(r*7+3)%t+1;e.translate(0,a*.06),e.strokeStyle=O,e.lineWidth=a*.07,e.beginPath();for(let t=0;t<3;t++){let n=-m/4+t*m/3;e.lineTo(Math.cos(n)*a*.5,Math.sin(n)*a*.5)}e.closePath(),e.stroke(),e.fillStyle=D,e.font=`700 ${a*(o>99?.24:o>9?.34:.4)}px "Barlow Condensed", "Barlow", sans-serif`,e.fillText(String(o),0,a*.02),(o===6||o===9)&&e.fillRect(-a*.09,a*.17,a*.18,a*.03)}),faces:u}}var xe=[[[0,0]],[[-1,-1],[1,1]],[[-1,-1],[0,0],[1,1]],[[-1,-1],[1,1],[-1,1],[1,-1]],[[-1,-1],[1,1],[-1,1],[1,-1],[0,0]],[[-1,-1],[1,1],[-1,1],[1,-1],[-1,0],[1,0]]],N=[1,6,2,5,3,4];function Se(e,t,n){if(t===1){e.beginPath();for(let t=0;t<8;t++){let r=t*m/8-m/4,i=n*(t%2?.1:.34);e.lineTo(Math.cos(r)*i,Math.sin(r)*i)}e.fill()}else if(t===2){e.strokeStyle=D,e.lineWidth=n*.075,e.lineCap=`round`;for(let t of[0,m/2]){e.beginPath();for(let r=0;r<=1;r+=.05){let i=t+r*m*.8;e.lineTo(Math.cos(i)*n*.33*r,Math.sin(i)*n*.33*r)}e.stroke()}}}function Ce(e,t){let n=new f(e,e,e),r=n.getAttribute(`uv`),i=Array.from({length:6},(e,t)=>{let i=[0,1,2,3].map(e=>M(n,t*4+e)),o=new a;for(let e of i)o.add(e);let s=new a().subVectors(i[0],i[2]).normalize();for(let e=0;e<4;e++)r.setX(t*4+e,(r.getX(t*4+e)+t)/6);return{out:o.normalize(),up:s}});return{geo:n,skin:j(6,1,(e,n,r)=>{if(e.strokeStyle=O,e.lineWidth=r*.08,e.strokeRect(-r/2,-r/2,r,r),e.fillStyle=D,t)Se(e,N[n]??0,r);else for(let[t,i]of xe[(N[n]??1)-1]??[])e.beginPath(),e.arc(t*r*.25,i*r*.25,r*.085,0,m),e.fill()}),faces:i}}function we(e){let t=new fe(e,e,e*.16,40),n=t.getAttribute(`uv`),r=t.getAttribute(`normal`);for(let e=0;e<n.count;e++){let t=r.getY(e);Math.abs(t)<.5?n.setXY(e,2.5/3,.5):n.setX(e,(n.getX(e)+(t>0?0:1))/3)}let i=j(3,1,(e,t,n)=>{if(e.strokeStyle=D,e.fillStyle=D,t===2){e.fillStyle=O,e.fillRect(-n/2,-n/2,n,n);return}let r=e.createRadialGradient(-n*.08,-n*.1,n*.05,0,0,n*.5);r.addColorStop(0,`#efe7d4`),r.addColorStop(.72,`#d3c7ab`),r.addColorStop(.8,`#8f8264`),r.addColorStop(.84,`#e6dcc4`),r.addColorStop(1,`#b5a888`),e.fillStyle=r,e.fillRect(-n/2,-n/2,n,n),e.fillStyle=D,e.rotate(m/4),t===0?(e.beginPath(),e.moveTo(0,-n*.27),e.lineTo(n*.18,0),e.lineTo(0,n*.27),e.lineTo(-n*.18,0),e.fill()):(e.lineWidth=n*.09,e.beginPath(),e.arc(0,0,n*.18,0,m),e.stroke())}),o=new a(0,0,-1);return{geo:t,skin:i,faces:[{out:new a(0,1,0),up:o},{out:new a(0,-1,0),up:o}]}}function P({out:t,up:n},r){let i=new a().crossVectors(n,t),o=new e().makeBasis(i,n,t),s=new c().setFromRotationMatrix(o.transpose());return new c().setFromAxisAngle(new a(0,0,1),r).multiply(s)}function F(e,t,n,r,i,a){let o={value:0},c=new u({...A,vertexShader:k,fragmentShader:ve,uniforms:{uSkin:{value:t.skin},uShown:o}}),l=new u({...A,vertexShader:k,fragmentShader:ye,uniforms:{uShown:o}}),d=new S(t.geo,c),f=new S(new s(1,1),l);d.renderOrder=61,f.renderOrder=60,d.visible=f.visible=!1,e.scene.add(f,d);let p=-r,m=[...a];e.start({step:t=>{if(p+=t,p<0)return!0;let r=Math.min(1,p/T),{x:a,y:s,z:c,turn:l}=i(r);d.visible=f.visible=!0,d.position.set(a,-s,c+n*.6),d.quaternion.copy(l),f.position.set(a+n*.12+c*.28,-(s+n*.2+c*.42),1),f.scale.setScalar(n*3+c*.5);let u=Math.max(0,(p-T-he)/ge);for(o.value=Math.min(1,p*14)*Math.max(0,1-u);m.length&&r>=(m[0]??1);){m.shift();let t=m.length?.5:.25;e.smoke({x:a,y:s+n*.4},`steel`,3,26*e.scale,{alpha:t,life:.5})}return u<1},end:()=>{e.scene.remove(d,f),t.geo.dispose(),t.skin.dispose(),f.geometry.dispose(),c.dispose(),l.dispose()}})}function Te(e,t,n,r,i,o){let s=34*Math.max(.8,e.scale);i.forEach((l,u)=>{let d={x:n.x+(u-(i.length-1)/2)*s*2.6,y:n.y},[f,p]=[d.x-t.x,d.y-t.y],m=Math.hypot(f,p)||1,h={x:d.x-f/m*230,y:d.y-p/m*230},g=r===6||r===`planar`,_=g?Math.max(0,N.indexOf(l)):Math.floor(C(0,20)),v=g?Ce(s*1.25,r===`planar`):be(s,r,l,_),y=P(v.faces[_]??{out:new a(0,0,1),up:new a(0,1,0)},C(-.25,.25)),b=new a(p/m,f/m,0).normalize(),x=new c;F(e,v,s,o+u*.07,t=>{let n=1-(1-t)**2.2,r=t<.4?90*(1-((t-.05)/.35)**2):t<.68?34*(1-((t-.54)/.14)**2):t<.84?9*(1-((t-.76)/.08)**2):0;return x.setFromAxisAngle(b,-(1-n)*11),{x:h.x+(d.x-h.x)*n,y:h.y+(d.y-h.y)*n,z:Math.max(0,r)*e.scale,turn:x.clone().multiply(y)}},[.4,.68,.84])})}function Ee(e,t,n,r,i){let o=32*Math.max(.8,e.scale);r.forEach((s,l)=>{let u={x:n.x+(l-(r.length-1)/2)*o*2.5,y:n.y},d=we(o),f=d.faces[+!s];if(!f)return;let p=P(f,C(-.3,.3)),h={x:u.x+(t.x-u.x)*.7,y:u.y+(t.y-u.y)*.7},g=new a(1,C(-.25,.25),0).normalize(),_=new c;F(e,d,o,i+l*.09,t=>{let n=Math.min(1,t/E),r=Math.max(0,(t-E)/.21999999999999997),i=1720*n*(1-n)+(r?56*r*(1-r):0),a=(1-n)*m*4+Math.sin(r*16)*.22*(1-r);return _.setFromAxisAngle(g,a),{x:h.x+(u.x-h.x)*n,y:h.y+(u.y-h.y)*n,z:i*e.scale,turn:_.clone().multiply(p)}},[E])})}var I=[`feather`,`bat`,`moth`,`rat`,`beetle`,`fish`,`wings`,`hand`,`cog`,`coin`,`blade`,`paw`,`crown`,`hourglass`],L=256,R=4,z=12;function B(e,t){t(),e.save(),e.scale(-1,1),t(),e.restore()}function V(e,t,n){e.fillStyle=n,e.fill(new Path2D(t))}function H(e,t,n,r){e.strokeStyle=n,e.lineWidth=r,e.stroke(new Path2D(t))}var De={feather(e){V(e,`M4 84 C-26 70 -40 30 -34 -14 C-28 -58 -6 -96 22 -114 C38 -84 42 -38 34 4 C28 40 18 68 4 84 Z`,`#d8d8d8`),V(e,`M4 84 C-26 70 -40 30 -34 -14 C-28 -58 -6 -96 22 -114 C6 -50 2 20 4 84 Z`,`#9a9a9a`);for(let t=0;t<13;t++){let n=66-t*12.5,r=4+t*1.1;H(e,`M${r} ${n} q18 -10 30 -34`,`rgba(90,90,90,.35)`,1.4),H(e,`M${r} ${n} q-22 -6 -40 -26`,`rgba(50,50,50,.35)`,1.4)}e.globalCompositeOperation=`destination-out`,H(e,`M14 24 L50 -10`,`#000`,3),H(e,`M-8 40 L-46 14`,`#000`,4),H(e,`M12 -30 L52 -66`,`#000`,3),e.globalCompositeOperation=`source-over`,H(e,`M0 118 C2 70 2 0 22 -112`,`#fff`,4)},bat(e){B(e,()=>{V(e,`M0 -26 C14 -40 22 -44 34 -46 C40 -62 46 -70 52 -76 C78 -66 106 -34 122 12 C108 4 96 4 88 14 C78 4 64 6 58 20 C48 12 36 16 30 30 C20 22 10 26 0 40 Z`,`#555`),H(e,`M10 -22 L50 -72 L88 12 M50 -72 L58 18 M50 -72 L30 28`,`#9a9a9a`,3),V(e,`M0 -52 L12 -66 L14 -40 L0 -30 Z`,`#444`)}),V(e,`M0 -52 C16 -52 17 -34 14 -14 C12 14 6 34 0 46 C-6 34 -12 14 -14 -14 C-17 -34 -16 -52 0 -52 Z`,`#333`)},moth(e){B(e,()=>{V(e,`M4 -14 C22 -84 76 -104 108 -88 C118 -52 86 -8 4 6 Z`,`#c8c8c8`),V(e,`M4 2 C54 0 82 26 76 62 C64 92 22 70 4 26 Z`,`#8c8c8c`),H(e,`M6 -8 L96 -80 M6 -4 L104 -58 M6 0 L84 -28`,`rgba(40,40,40,.5)`,2),V(e,`M78 -72 a9 9 0 1 0 .1 0 Z M52 36 a8 8 0 1 0 .1 0 Z`,`#fff`),H(e,`M2 -28 Q14 -62 32 -70`,`#777`,2.5)}),V(e,`M0 -34 C8 -30 8 40 0 54 C-8 40 -8 -30 0 -34 Z`,`#333`)},rat(e){H(e,`M0 40 C10 66 -12 82 0 118`,`#8a7a78`,6),B(e,()=>{H(e,`M16 -22 L32 -40 M18 30 L36 44`,`#666`,7),V(e,`M12 -56 a11 11 0 1 0 .1 0 Z`,`#999`)}),V(e,`M0 -92 C10 -84 16 -66 17 -46 C30 -22 30 32 0 46 C-30 32 -30 -22 -17 -46 C-16 -66 -10 -84 0 -92 Z`,`#4c4c4c`),V(e,`M-4 -84 C6 -70 8 -40 14 -10 C16 14 8 34 0 42 C4 10 -10 -40 -4 -84 Z`,`#6e6e6e`)},beetle(e){B(e,()=>{H(e,`M18 -30 L52 -56 L62 -84 M24 0 L64 0 L84 14 M20 30 L54 56 L56 88`,`#333`,7),H(e,`M8 -72 Q14 -98 34 -104`,`#444`,4)}),V(e,`M0 -84 C16 -82 20 -64 18 -52 L-18 -52 C-20 -64 -16 -82 0 -84 Z`,`#333`),V(e,`M0 -56 C34 -54 42 0 34 34 C26 66 10 78 0 80 C-10 78 -26 66 -34 34 C-42 0 -34 -54 0 -56 Z`,`#4a4a4a`),V(e,`M8 -44 C24 -36 28 -4 24 24 C14 10 8 -14 8 -44 Z`,`#a4a4a4`),H(e,`M0 -54 L0 78`,`#222`,4)},fish(e){B(e,()=>{V(e,`M14 -34 C44 -22 62 2 66 24 C46 16 28 10 16 8 Z`,`#555`),V(e,`M0 74 C14 84 34 100 40 120 C24 112 10 104 0 100 Z`,`#555`),V(e,`M10 34 C22 40 30 50 32 60 C20 56 12 52 8 48 Z`,`#555`)}),V(e,`M0 -120 C18 -104 26 -70 24 -30 C22 20 12 60 4 96 L-4 96 C-12 60 -22 20 -24 -30 C-26 -70 -18 -104 0 -120 Z`,`#666`),H(e,`M0 -70 C4 -20 2 30 0 80`,`#999`,6)},hand(e){let t=(t,n)=>{H(e,t,`#6a6a6a`,n),H(e,t,`#d2d2d2`,n*.6)};t(`M-9 120 L-8 34`,13),t(`M10 120 L8 34`,11),V(e,`M-24 34 C-30 12 -26 -10 -20 -18 L22 -16 C28 -4 26 18 20 34 Z`,`#8c8c8c`);for(let[n,r,i]of[[-18,-34,-82],[-6,-10,-106],[8,14,-100],[20,38,-76]]){let[a,o]=[(n+r)/2+(r-n)*.25,(i-16)/2];t(`M${n*.8} 22 L${n} -16`,9),t(`M${n} -20 L${a} ${o}`,10),t(`M${a} ${o-4} L${r} ${i+14}`,8.5),H(e,`M${r} ${i+12} L${r*.94} ${i-6}`,`#e8e8e8`,5)}t(`M-22 18 L-46 -4`,10),t(`M-48 -7 L-52 -32`,8.5)},cog(e){let t=new Path2D;for(let e=0;e<12;e++){let n=e/12*m,r=(e,t)=>[Math.cos(n+e)*t,Math.sin(n+e)*t],i=m/12;e?t.lineTo(...r(0,92)):t.moveTo(...r(0,92)),t.lineTo(...r(i*.12,117)),t.lineTo(...r(i*.42,117)),t.lineTo(...r(i*.54,92))}t.closePath(),e.fillStyle=`#7d7d7d`,e.fill(t),e.lineWidth=4,e.strokeStyle=`#d0d0d0`,e.stroke(t);let n=(t,n,r)=>{e.beginPath(),e.arc(0,0,t,0,m),e.lineWidth=n,e.strokeStyle=r,e.stroke()};n(74,3,`#3c3c3c`),e.globalCompositeOperation=`destination-out`;for(let t=0;t<5;t++){let n=t/5*m;e.beginPath(),e.arc(0,0,64,n+.16,n+m/5-.16),e.arc(0,0,32,n+m/5-.32,n+.32,!0),e.fill()}e.beginPath(),e.arc(0,0,11,0,m),e.fill(),e.globalCompositeOperation=`source-over`,n(24,5,`#c4c4c4`)},coin(e){let t=(t,n,r=0)=>{e.beginPath(),e.arc(r,r,t,0,m),e.fillStyle=n,e.fill()};t(112,`#5a5a5a`),t(104,`#c8c8c8`,-3),t(86,`#8a8a8a`),t(82,`#a8a8a8`,2);let n=new Path2D;for(let e=0;e<16;e++){let t=e/16*m-Math.PI/2,r=e%2?26:e%4?46:70;n.lineTo(Math.cos(t)*r,Math.sin(t)*r)}n.closePath(),e.fillStyle=`#f4f4f4`,e.fill(n)},blade(e){V(e,`M0 -122 L13 -96 L10 62 L0 66 Z`,`#f0f0f0`),V(e,`M0 -122 L-13 -96 L-10 62 L0 66 Z`,`#9c9c9c`),H(e,`M0 -92 L0 44`,`#5c5c5c`,3),V(e,`M-36 58 Q0 70 36 58 L38 70 Q0 82 -38 70 Z`,`#6e6e6e`),V(e,`M-6 76 L6 76 L5 106 L-5 106 Z`,`#3a3a3a`),V(e,`M0 104 a9 9 0 1 0 .1 0 Z`,`#8c8c8c`)},paw(e){e.fillStyle=`#c0c0c0`;for(let[t,n,r,i,a]of[[-52,-14,17,27,-.45],[-20,-52,18,30,-.12],[20,-52,18,30,.12],[52,-14,17,27,.45]])e.beginPath(),e.ellipse(t,n,r,i,a,0,m),e.fill(),e.beginPath(),e.ellipse(t*1.16,n-i-14,3.5,10,a,0,m),e.fill();V(e,`M0 -2 C28 -2 52 30 48 54 C42 78 18 64 0 64 C-18 64 -42 78 -48 54 C-52 30 -28 -2 0 -2 Z`,`#c0c0c0`)},crown(e){V(e,`M-92 52 L-104 -42 L-58 6 L-38 -70 L0 -4 L38 -70 L58 6 L104 -42 L92 52 Z`,`#b4b4b4`),V(e,`M0 -4 L38 -70 L58 6 L104 -42 L92 52 L0 52 Z`,`#8c8c8c`),H(e,`M-92 52 L-104 -42 L-58 6 L-38 -70 L0 -4 L38 -70 L58 6 L104 -42 L92 52`,`#f2f2f2`,5),V(e,`M-94 50 Q0 74 94 50 L92 84 Q0 108 -92 84 Z`,`#d0d0d0`),H(e,`M-94 50 Q0 74 94 50 M-92 84 Q0 108 92 84`,`#fff`,4);for(let[t,n,r]of[[-104,-50,10],[-38,-80,12],[38,-80,12],[104,-50,10]])e.beginPath(),e.arc(t,n,r,0,m),e.fillStyle=`#fff`,e.fill();V(e,`M0 60 L14 78 L0 97 L-14 78 Z M-56 60 L-46 72 L-56 86 L-66 72 Z M56 60 L66 72 L56 86 L46 72 Z`,`#2c2c2c`)},hourglass(e){V(e,`M-56 -92 C-56 -40 -12 -22 -7 0 C-12 22 -56 40 -56 92 L56 92 C56 40 12 22 7 0 C12 -22 56 -40 56 -92 Z`,`rgba(120,120,120,.35)`),V(e,`M-43 -52 C-30 -28 -8 -18 -4 0 L4 0 C8 -18 30 -28 43 -52 Q0 -42 -43 -52 Z`,`#f4f4f4`),V(e,`M-50 90 C-48 66 -22 54 0 46 C22 54 48 66 50 90 Z`,`#f4f4f4`),H(e,`M0 0 L0 50`,`#fff`,4),H(e,`M-56 -92 C-56 -40 -12 -22 -7 0 C-12 22 -56 40 -56 92 M56 -92 C56 -40 12 -22 7 0 C12 22 56 40 56 92`,`#d8d8d8`,4),V(e,`M-76 -114 L76 -114 L70 -92 L-70 -92 Z M-76 114 L76 114 L70 92 L-70 92 Z`,`#8a8a8a`),H(e,`M-74 -112 L74 -112 M-68 94 L68 94`,`#e8e8e8`,4),H(e,`M-68 -92 L-68 92 M68 -92 L68 92`,`#7a7a7a`,7)},wings(e){B(e,()=>{V(e,`M4 -34 C22 -54 40 -60 58 -58 C64 -70 70 -76 78 -78 C98 -66 116 -34 124 8 C110 -4 98 -4 90 6 C80 -6 66 -2 60 14 C48 2 36 6 30 24 C20 14 12 18 6 30 Z`,`#fff`),V(e,`M4 58 C14 66 18 74 16 84 C10 78 6 74 2 72 Z`,`#fff`)}),V(e,`M0 -122 C6 -116 9 -106 8 -96 L15 -88 L6 -88 C5 -74 6 -60 10 -46 C16 -20 12 12 7 36 C5 62 9 84 3 106 L12 120 L0 116 L-10 124 L-3 104 C2 84 -5 62 -7 36 C-12 12 -16 -20 -10 -46 C-6 -60 -5 -74 -6 -88 L-15 -88 L-8 -96 C-9 -106 -6 -116 0 -122 Z`,`#fff`)}};function Oe(){let e=document.createElement(`canvas`);e.width=L*4,e.height=L*R;let n=e.getContext(`2d`);n&&(n.lineCap=`round`,n.lineJoin=`round`,I.forEach((e,t)=>{n.save(),n.translate(t%4*L+L/2,Math.floor(t/4)*L+L/2),n.scale(.86,.86),De[e](n),n.restore()}));let r=new t(e);return r.minFilter=ne,r.premultiplyAlpha=!0,r}var ke=null,Ae=()=>ke??=Oe(),je=`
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
}`,Me=`
precision highp float;
uniform sampler2D uSheet;
uniform vec2 uCell;
uniform vec2 uGrid;
uniform vec3 uDark;
uniform vec3 uLight;
uniform float uGlow;
uniform float uRim;
uniform float uUnder;
uniform float uSoft;
uniform sampler2D uNoise;
uniform vec4 uCards[${z}];
varying vec2 vUv;
varying vec4 vLook;
varying vec2 vMat;
void main() {
  vec2 p = vUv;
  // The body swings from the shoulders back.
  p.x += sin(p.y * 6.0 + vLook.w) * vLook.z * (1.1 - p.y);
  p = clamp(p, 0.01, 0.99);
  vec4 s = texture2D(uSheet, (uCell + vec2(p.x, p.y)) * uGrid, max(vLook.y, uSoft));
  float a = s.a * vLook.x;
  if (uUnder > 0.5) {
    for (int i = 0; i < ${z}; i++) {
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
  float rim = 1.0 - smoothstep(0.4, 0.9, texture2D(uSheet, (uCell + p) * uGrid, 1.3 + uSoft * 1.6).a);
  color += uLight * rim * uRim;
  if (uSoft > 0.0) {
    // Seen through water: light plays over its back, and it is lost where the water is deep.
    float n = texture2D(uNoise, vMat * 0.0022 + vec2(vLook.w * 0.012, 0.0)).r;
    float m = texture2D(uNoise, vMat * 0.006 - vec2(0.0, vLook.w * 0.02)).r;
    color *= 0.25 + 1.5 * smoothstep(0.35, 0.8, n * 0.6 + m * 0.4);
    a *= 0.55 + 0.45 * smoothstep(0.2, 0.6, n);
  }
  gl_FragColor = vec4(color * a, a * (1.0 - uGlow));
}`;function Ne(e,t){let n=I.indexOf(t.shape);return new u({vertexShader:je,fragmentShader:Me,uniforms:{uSheet:{value:Ae()},uCell:{value:[n%4,3-Math.floor(n/4)]},uGrid:{value:[.25,1/R]},uDark:{value:_(t.dark)},uLight:{value:_(t.light)},uGlow:{value:t.glow??0},uNoise:e.shared.uNoise,uSoft:{value:t.soft??0},uRim:{value:t.rim??0},uUnder:{value:+!!t.under},uCards:{value:Array.from({length:z},()=>new o)}},transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:201,blendDst:205})}function U(e,t){let r=t.n*2,i=new l,a=new s(1,1);i.index=a.index,i.setAttribute(`position`,a.getAttribute(`position`));let o=e=>{let t=new n(new Float32Array(r*e),e);return t.setUsage(p),t},[c,u,d]=[o(3),o(4),o(4)];i.setAttribute(`aAt`,c),i.setAttribute(`aForm`,u),i.setAttribute(`aLook`,d);let f=Ne(e,t),m=new S(i,f);m.frustumCulled=!1,m.renderOrder=t.under?1:12,e.scene.add(m);let h=f.uniforms.uCards?.value,g=0,_=0,v=()=>{if(!t.under)return;let{at:e,others:n}=t.under,r=n().map(t=>({o:t,d:Math.hypot(t.x-e.x,t.y-e.y)})).sort((e,t)=>e.d-t.d);h.forEach((e,t)=>{let n=r[t]?.o;if(!n){e.set(0,0,0,0);return}let[i,a]=[n.w/2,(n.h??n.w*1.4)/2];e.set(n.x,-n.y,n.rot?a:i,n.rot?i:a)})};v(),e.start({step:e=>{g+=e,_+=e,_>.12&&(_=0,v());let n=[];for(let r=0;r<t.n;r++){let i=t.each(r,g,e);i&&i.alpha>.004&&n.push(i)}let r=0,a=(e,n)=>{let[i,a]=n?[e.z*.22+2,e.z*.34+3]:[0,0];c.setXYZ(r,e.x+i,-(e.y+a),n?1:e.z),u.setXYZW(r,e.size*e.open,e.size,-e.turn,0);let o=t.blur??1.4+Math.min(3,e.z/45);d.setXYZW(r,e.alpha*(n?t.shade:1),n?o:0,e.bend??0,e.stride??0),r++};if(t.shade)for(let e of n)a(e,!0);if(!t.shadeOnly)for(let e of n)a(e,!1);i.instanceCount=r;for(let e of[c,u,d])e.needsUpdate=!0;return g<t.time&&(!t.there||t.there())},end:()=>{e.scene.remove(m),i.dispose(),a.dispose(),f.dispose()}})}var W=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},G=(e,t,n=.2)=>W(0,n,e)*(1-W(t-n*1.8,t,e));function Pe(e,t,n,r,i){let a=1.5,o=r,s=Math.atan2(n.x,-n.y);e.dim(.22,a*.8),U(e,{shape:`wings`,n:1,dark:`#000`,light:`#000`,shade:.62,shadeOnly:!0,blur:2.2,time:a,each:(e,r)=>{let i=r/a-.5,c=(i+Math.sin(i*Math.PI*2)*-.06)*o*2.7;return{x:t.x+n.x*c,y:t.y+n.y*c,z:0,turn:s+Math.sin(r*2.1)*.05,size:o,open:1.02-.3*Math.max(0,Math.sin(r*5.4+.6)),alpha:G(r,a,.25)}}});let c=e.scale,l={x:-n.y,y:n.x};e.many(26,e=>{let r=e/26-.5,s=C(-.32,.32)*o;return{kind:`spark`,ramp:d[i],x:t.x+n.x*r*o*1.7+l.x*s,y:t.y+n.y*r*o*1.7+l.y*s,z:C(60,150),vx:n.x*90+C(-30,30),vy:n.y*90+C(-30,30),fall:160,drag:.8,size:C(3,5.5)*c,life:C(.6,1.1),wait:.15+e/26*a*.7,streak:!0}})}var K={light:[`#a98f63`,`#fff8e4`],water:[`#3d5a70`,`#d4e6ee`],fire:[`#8a2a12`,`#ffc069`],rot:[`#17131c`,`#6d6078`],root:[`#4a4a2c`,`#d6d2a4`],steel:[`#5e6468`,`#e4e6e6`]};function Fe(e,t,n,r){let[i,a]=K[n],o=Array.from({length:r},(e,n)=>{let i=n/r*m+C(-.3,.3);return{x:t.x+Math.cos(i)*t.w*C(.35,1.15),y:t.y+Math.sin(i)*t.w*C(.5,1.2)-t.w*.15,wait:C(0,.45),fall:C(1,1.5),sway:C(.16,.3)*t.w,phase:C(0,m),lean:C(-1.4,1.4),size:t.w*C(.42,.62)}});U(e,{shape:`feather`,n:r,dark:i,light:a,glow:n===`light`||n===`fire`?.12:0,shade:.42,time:2.9,each:(e,n)=>{let r=o[e];if(!r)return null;let i=n-r.wait;if(i<0)return null;let a=Math.min(1,i/r.fall),s=(1-a)**1.15,c=Math.sin(r.phase+a*7.5)*s**.4;return{x:r.x+c*r.sway,y:r.y-s*t.w*.5+Math.abs(c)*r.sway*.25,z:2+s*150,turn:r.lean+c*.75,size:r.size,open:1-.55*Math.abs(Math.sin(r.phase+a*5))*s**.5,alpha:W(0,.18,i)*(1-W(r.fall+.35,r.fall+.95,i))}}})}function q(e,t,n,r,i){let a=n?2.1:1.5,o=Array.from({length:r},(e,i)=>{let a=i/r*m+C(-.35,.35);return{a,x:t.x+Math.cos(a)*t.w*.16,y:t.y+Math.sin(a)*t.w*.22,v:t.w*(n?C(.65,1):C(1.4,2.4)),curl:C(.5,1.5)*(Math.random()<.5?-1:1),wait:C(0,n?.35:.22),beat:n?C(17,22):C(25,32),phase:C(0,m),size:t.w*(n?C(.28,.4):C(.5,.78))}}),[s,c]=n?K[i===`rot`?`water`:i]:[`#0d0813`,`#8468ad`];U(e,{shape:n?`moth`:`bat`,n:r,dark:s,light:c,glow:n?.15:0,rim:n?0:.75,shade:n?.25:.4,time:a+.4,each:(e,t,r)=>{let i=o[e];if(!i)return null;let s=t-i.wait;if(s<0)return null;let c=Math.sin(s*(n?5:8)+i.phase)*(n?2.4:1.6);i.a+=(i.curl+c)*r;let l=i.v*(n?1:.55+s*.9);return i.x+=Math.cos(i.a)*l*r,i.y+=Math.sin(i.a)*l*r,{x:i.x,y:i.y,z:10+W(0,a,s)*(n?60:170),turn:i.a+Math.PI/2,size:i.size*W(-.12,.2,s),open:.42+.58*Math.abs(Math.sin(s*i.beat*.5+i.phase)),alpha:G(s,a,.14)}}})}function J(e,t,n,r){let i=n?1.5:1.25,a=Array.from({length:r},(e,i)=>{let a=i/r*m+C(-.25,.25);return{a,x:t.x+Math.cos(a)*t.w*.42,y:t.y+Math.sin(a)*t.w*.62,v:t.w*(n?C(1,1.9):C(1.7,2.7)),wait:C(0,.4),phase:C(0,m),size:t.w*(n?C(.24,.34):C(.48,.64))}});U(e,{shape:n?`beetle`:`rat`,n:r,dark:n?`#0a1008`:`#140f0d`,light:n?`#86a45c`:`#a08871`,rim:.7,shade:.6,time:i+.45,each:(e,t,r)=>{let o=a[e];if(!o)return null;let s=t-o.wait;if(s<0)return null;let c=.35+.65*Math.max(0,Math.sin(s*(n?11:7)+o.phase))**.5;return o.a+=Math.sin(s*6+o.phase*3)*(n?3.4:2)*r,o.x+=Math.cos(o.a)*o.v*c*r,o.y+=Math.sin(o.a)*o.v*c*r,{x:o.x,y:o.y,z:2,turn:o.a+Math.PI/2+(n?Math.sin(s*40)*.08:0),size:o.size,open:1,alpha:G(s,i,.12),bend:n?0:.09,stride:s*24}}})}function Ie(e,t,n,r,i,a){let o=2.6,s=Math.atan2(n.x,-n.y),c=e.scale;for(let n=0;n<4;n++)e.ring(t,`water`,(300+n*110)*c,.1+n*.35,.7);e.dim(.18,o*.8),U(e,{shape:`fish`,n:1,dark:`#020d16`,light:`#357f9f`,rim:1.3,soft:1.8,shade:0,time:o,under:{at:t,others:i},there:a,each:(e,i)=>{let a=(i/o-.5)*r*2.3,c=Math.sin(i*2.6)*r*.07;return{x:t.x+n.x*a-n.y*c,y:t.y+n.y*a+n.x*c,z:0,turn:s+Math.cos(i*2.6)*.16,size:r,open:1.05,alpha:G(i,o,.4)*.92,bend:.07,stride:i*5}}})}function Le(e,t,n,r,i){let a=Array.from({length:n},(e,r)=>{let i=(r+.5)/n*m+C(-.12,.12),[a,o]=[Math.cos(i),Math.sin(i)],s=Math.min(.5/Math.max(.01,Math.abs(a)),.7/Math.max(.01,Math.abs(o)));return{x:t.x+a*s*t.w,y:t.y+o*s*t.w,dir:{x:a,y:o},turn:Math.atan2(a,-o)+C(-.3,.3),wait:C(0,.35),size:t.w*C(.62,.84),phase:C(0,m)}}),o=e.scale;for(let t of a)e.smoke({x:t.x+t.dir.x*8,y:t.y+t.dir.y*8},`root`,2,34*o,{wait:t.wait+.01,alpha:.5});U(e,{shape:`hand`,n,dark:`#1f2418`,light:`#cfcaa6`,rim:.15,shade:.6,under:{at:t,others:r},there:i,time:2.4,each:(e,t)=>{let n=a[e];if(!n)return null;let r=t-n.wait;if(r<0)return null;let i=W(0,.38,r)*(1-W(1.4,2,r)),o=Math.sin(r*9+n.phase),s=(i-.62)*n.size+o*n.size*.03;return{x:n.x+n.dir.x*s,y:n.y+n.dir.y*s,z:3,turn:n.turn+o*.12,size:n.size,open:.92+.12*Math.sin(r*9+n.phase+1),alpha:W(.02,.2,r)*(1-W(1.75,2,r))}}})}function Re(e,t,n,r){let i=2.2,a=t.w*.95,o=Math.random()<.5?-1:1,s=C(0,m),c=e.scale;for(let n=0;n<3;n++)e.ring(t,`water`,(270+n*70)*c,.05+n*.4,.6);U(e,{shape:`fish`,n:3,dark:`#04121c`,light:`#4aa3c4`,rim:.8,soft:.4,shade:0,time:i,under:{at:t,others:n},there:r,each:(e,n)=>{let r=s+e/3*m+o*n*2.5,c=1+W(i*.6,i,n)*.7,l=t.w*.95*c,u=t.w*1.12*c,d=Math.cos(r)*l,f=Math.sin(r)*u,p=Math.atan2(-Math.sin(r)*l*o,-Math.cos(r)*u*o);return{x:t.x+d,y:t.y+f,z:0,turn:p,size:a,open:1,alpha:G(n,i,.3)*.95,bend:.12,stride:n*11}}})}function ze(e,t,n,r){let i=2.1,a=[[-.5,-.62,1.05,1],[.42,-.86,.78,-1],[.66,-.12,.92,1],[.46,.68,.98,-1],[-.4,.82,.72,1],[-.68,.16,.8,-1]];e.dim(.1,i*.7),U(e,{shape:`cog`,n:a.length,dark:`#0d1013`,light:`#aab4ba`,rim:.25,shade:.55,blur:2,under:{at:t,others:n},there:r,time:i,each:(e,n)=>{let r=a[e];if(!r)return null;let[o,s,c,l]=r,u=W(e*.05,.4+e*.05,n)*(1-W(1.6500000000000001,i,n)),d=n*5,f=(Math.floor(d)+W(.35,.9,d%1))*(m/12/c);return{x:t.x+o*t.w*(.55+u*.45),y:t.y+s*t.w*(.55+u*.45),z:2,turn:f*l,size:c*t.w*(.7+u*.3),open:1,alpha:u}}}),e.sparks(t,`fire`,10,300)}function Be(e,t,n,r){let i=Array.from({length:n},(r,i)=>{let a=i/n*m+C(-.4,.4);return{dx:Math.cos(a)*t.w*C(.6,1.15),dy:Math.sin(a)*t.w*C(.75,1.25),wait:C(0,.18),air:C(.42,.6),high:C(70,140)*e.scale,spin:C(9,15),turn:C(0,m),size:t.w*C(.19,.27)}});e.flare(t,`light`,t.w*2.4,.4,.7),U(e,{shape:`coin`,n,dark:`#4a2d08`,light:`#ffdd80`,shade:.5,there:r,time:2.2,each:(e,n)=>{let r=i[e];if(!r)return null;let a=n-r.wait;if(a<0)return null;let[o,s,c]=[r.air,r.air*1.5,r.air*1.75],l=(e,t,n)=>{let r=(a-e)/(t-e);return 4*r*(1-r)*n},u=a<o?l(0,o,r.high):a<s?l(o,s,r.high*.22):a<c?l(s,c,r.high*.06):0,d=Math.min(1,a/c)**.8;return{x:t.x+r.dx*d,y:t.y+r.dy*d-u*.35,z:2+u,turn:r.turn+d*2,size:r.size,open:a<c?.2+.8*Math.abs(Math.cos(a*r.spin)):1,alpha:W(0,.06,a)*(1-W(1.6,2,a))}}})}function Ve(e,t,n,r){let i=1.7;U(e,{shape:`blade`,n:7,dark:`#14181c`,light:`#dfe7ec`,rim:.2,shade:.55,under:{at:t,others:n},there:r,time:i,each:(e,n)=>{let r=e-3,a=Math.abs(r)*.055,o=W(a,.24+a,n)*(1-W(1.38,1.68,n)),s=Math.sin(Math.min(1,Math.max(0,(n-a-.2)/.22))*Math.PI)*.05,c=r*.36*(.55+o*.45),l=t.w*(.2+o*.62+s-Math.abs(r)*.03);return{x:t.x+Math.sin(c)*l,y:t.y-Math.cos(c)*l,z:2,turn:c,size:t.w*(1.24-Math.abs(r)*.07),open:1,alpha:W(0,.1,n-a)*(1-W(1.56,i,n))}}}),e.many(14,n=>{let r=(n%7-3)*.36,i=t.w*C(.9,1.35);return{kind:`spark`,ramp:`steel`,x:t.x+Math.sin(r)*i,y:t.y-Math.cos(r)*i,z:12,vx:Math.sin(r)*120,vy:-Math.cos(r)*120,size:C(2.5,4.5)*e.scale,life:C(.2,.4),wait:.26+Math.abs(n%7-3)*.055,streak:!0}})}function He(e,t,n,r,i,a){let[o,s]=[t.x-n.x,t.y-n.y],c=Math.hypot(o,s)||1,l={x:o/c,y:s/c};U(e,{shape:`paw`,n:8,dark:`#000`,light:K[r][1],glow:.3,shade:0,under:{at:t,others:i},there:a,time:2.2,each:(e,n)=>{let r=e*.09;if(n<r)return null;let i=t.w*(.62+(7-e)*.36),a=(e%2?1:-1)*t.w*.2,o=Math.sin(e/8*2.4)*t.w*.3;return{x:t.x-l.x*i-l.y*(a+o),y:t.y-l.y*i+l.x*(a+o),z:0,turn:Math.atan2(l.x,-l.y)+(e%2?.12:-.12),size:t.w*.44*(1+.35*(1-W(0,.12,n-r))),open:1,alpha:W(0,.07,n-r)*(1-W(.75,1.45,n-r))}}})}function Ue(e,t){let n=2.1,r=Math.max(62,Math.min(96,t.h*1.7)),i={x:t.x+r*.32,y:Math.max(r*.5,t.y-r*.22)};e.dim(.4,1.2),e.flare(i,`light`,t.w*1.4,.85,1.9),U(e,{shape:`crown`,n:1,dark:`#4d2f08`,light:`#ffe49a`,rim:.15,shade:.6,time:n,each:(e,t)=>{let a=Math.min(1,t/.42),o=t>.42&&t<.62?Math.sin((t-.42)/.2*Math.PI)*7:0,s=(1-a*a)*170+o;return{x:i.x,y:i.y-s*.25,z:4+s,turn:Math.sin(t*7)*.16*Math.max(0,1-t/.75),size:r,open:1,alpha:W(0,.14,t)*(1-W(1.6500000000000001,n,t))}}}),e.many(18,t=>{let n=t/18*m;return{kind:`spark`,ramp:`light`,x:i.x+Math.cos(n)*r*.4,y:i.y+r*.2+Math.sin(n)*r*.16,z:8,vx:Math.cos(n)*C(90,190),vy:Math.sin(n)*C(40,100),drag:2,size:C(3,5)*e.scale,life:C(.3,.6),wait:.42,streak:!0}})}function We(e,t,n){let r=2.1;e.dim(.45,1.5),e.flare(t,`water`,n*2,.45,1.8),U(e,{shape:`hourglass`,n:1,dark:`#0b1c28`,light:`#cfeeff`,glow:.2,rim:.2,shade:.55,time:r,each:(e,i)=>{let a=W(.45,1.05,i);return{...t,z:40+Math.sin(a*Math.PI)*45,turn:a*Math.PI+Math.sin(W(.95,1.5,i)*Math.PI)*.1,size:n*(.85+.15*W(0,.3,i)),open:1,alpha:W(0,.22,i)*(1-W(1.6500000000000001,r,i))}}})}function Ge(e,t,n,r,i,a,o){let s=e.weak?.5:1,c=e=>Math.round(e*(.75+i*.6)*s);t===`feathers`?Fe(e,n,r,c(13)):t===`bats`?q(e,n,!1,c(12),r):t===`moths`?q(e,n,!0,c(9),r):t===`rats`?J(e,n,!1,c(9)):t===`beetles`?J(e,n,!0,c(14)):t===`hands`?Le(e,n,c(8),a,o):t===`cogs`?ze(e,n,a,o):t===`coins`?Be(e,n,c(10),o):t===`blades`?Ve(e,n,a,o):t===`paws`?He(e,n,e.middle,r,a,o):t===`fish`?Re(e,n,a,o):e.leaves(n,c(20),e.scale)}var Ke=`
varying vec2 vMat;
void main() {
  vec4 at = modelMatrix * vec4(position, 1.0);
  vMat = at.xy;
  gl_Position = projectionMatrix * viewMatrix * at;
}`,qe=`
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
}`,Je={water:{kind:0,ramp:`water`,smoke:`water`,long:420},fire:{kind:1,ramp:`fire`,smoke:`soot`,long:250},rot:{kind:2,ramp:`blight`,smoke:`murk`,long:460},light:{kind:3,ramp:`light`,smoke:`light`,long:420},dusk:{kind:4,ramp:`soot`,smoke:`soot`,long:1},sun:{kind:5,ramp:`light`,smoke:`light`,long:1}},Ye=e=>e in Je;function Y(e,t,n,{size:r,reach:a,wait:o,ramp:c,course:l}){let d=Je[n],f={x:0,y:1,z:1},p={value:0},m=new u({vertexShader:Ke,fragmentShader:qe,transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,premultipliedAlpha:!0,uniforms:{uNoise:e.shared.uNoise,uRamps:e.shared.uRamps,uKind:{value:d.kind},uRows:{value:new i(w(c??d.ramp),w(d.smoke))},uFrom:{value:new i(t.x,-t.y)},uFront:{value:f},uReach:{value:a},uTime:p,uScale:{value:e.scale}}}),h=new S(new s(1,1),m);h.renderOrder=20,h.visible=!1,h.position.set(t.x,-t.y,2),h.scale.setScalar(r),e.scene.add(h);let g=-o;e.start({step:t=>{if(g+=t,g<0)return!0;h.visible=!0,p.value=g;let n=l(g);return f.x=n.front,f.y=Math.min(f.x+1,d.long*e.scale+f.x*.25),f.z=n.left,n.left>0},end:()=>{e.scene.remove(h),h.geometry.dispose(),m.dispose()}})}var Xe=(e,t)=>n=>({front:n*t,left:Math.max(0,1-Math.max(0,n-e/t*.7)/.5)});function Ze(e,t,n,r,i,a){Y(e,t,n,{size:r*2.4,reach:1e6,wait:a,course:Xe(r,i)})}function Qe(e,t,n,r,i){Y(e,t,`light`,{size:r*2,reach:r,wait:0,ramp:n,course:Xe(r,i)})}function $e(e,t,n,r){Y(e,t,`dusk`,{size:n*2,reach:n,wait:0,course:e=>({front:n*(1-Math.max(0,1-e/r)**2),left:Math.max(0,1-Math.max(0,e-r-.5)/.6)})})}function et(e,t,n,r){Y(e,t,`sun`,{size:n*2,reach:n,wait:0,course:e=>({front:n,left:e>=r?0:Math.max(.001,Math.min(1,e/.35)*Math.min(1,(r-e)/.9))})})}function tt(e,t){switch(e){case`fire`:return{kind:`flame`,size:C(22,32)*t,grow:8,life:.26,long:1.4};case`rot`:return Math.random()<.35?{kind:`flame`,size:C(16,24)*t,grow:10,life:.3,long:1.4,alpha:.5}:{kind:`smoke`,ramp:`murk`,size:C(20,30)*t,grow:40*t,life:.5,alpha:.85};case`water`:return{kind:`water`,size:C(17,25)*t,grow:6,life:.3,long:1.6};case`root`:return{kind:`leaf`,size:C(11,16)*t,life:.45,long:1.9,fall:60};default:return{kind:`glow`,size:C(28,38)*t,grow:8,life:.28}}}function nt(e,t,n,r,{n:i,wait:a,time:o,ramp:s=d[r],hit:c}){let l=e.scale,u=Array.from({length:i},(e,n)=>({late:n/Math.max(1,i)*.45,side:(n%2?1:-1)*C(.05,.17),was:t})),f=-a/o,p=!1;e.start({step:i=>{f+=i/o;let a=n(),[d,h]=[a.x-t.x,a.y-t.y];for(let n of u){let i=f-n.late;if(i<=0||i>1)continue;let a=i*i*(3-2*i),o=Math.sin(Math.PI*a)*n.side,c={x:t.x+d*a-h*o,y:t.y+h*a+d*o},u=Math.hypot(c.x-n.was.x,c.y-n.was.y),p=Math.atan2(-(c.y-n.was.y),c.x-n.was.x),g=Math.min(12,Math.max(1,Math.round(u/(9*l))));for(let t=1;t<=g;t++)e.bits.add({ramp:s,x:n.was.x+(c.x-n.was.x)*t/g,y:n.was.y+(c.y-n.was.y)*t/g,z:14+Math.sin(Math.PI*a)*40,turn:r===`root`?C(0,m):p,alpha:.85,...tt(r,l)});n.was=c}return!p&&f>=1&&(p=!0,c?.()),f<1.45},end:()=>{p||c?.()}})}var X=e=>({x:e.x+C(0,e.w),y:e.y+e.h*C(.35,1)}),Z=e=>({x:e.x+e.w/2,y:e.y+e.h/2});function rt(e,t,n,r){e.flare(Z(t),n,t.w*(.8+r*.5),.35+r*.4,.8),e.many(8+r*26,()=>({kind:n===`root`?`leaf`:n===`water`?`water`:Math.random()<.4?`glow`:`spark`,ramp:n===`steel`?`light`:d[n],...X(t),z:6,vx:C(-10,10),vy:C(-95,-35),vz:C(10,70),drag:.8,size:(n===`root`?C(8,12):n===`water`?C(6,11):C(4,9))*e.scale,long:n===`root`?1.9:1.7,turn:n===`root`?C(0,m):Math.PI/2,spin:n===`root`?C(-3,3):0,life:C(.55,1.1),wait:C(.001,.25),alpha:.9}))}function it(e,t,n){let r=Z(t);e.many(7+n*24,()=>{let i=C(0,m),a=C(30,120+n*160);return{kind:`water`,ramp:`wine`,x:r.x+C(-.3,.3)*t.w,y:r.y+C(-.2,.3)*t.h,z:6,vx:Math.cos(i)*a,vy:Math.sin(i)*a*.6+40,vz:C(60,260),fall:900,size:C(5,11+n*8)*e.scale,grow:C(5,9),turn:C(0,m),life:C(.35,.75)}}),n>.4&&e.shake(n*.5)}function at(e,t,n,r,i){let a=n/84;if(i)e.flare(t,`steel`,200*a,.9,.4),e.ring(t,`steel`,190*a,0,.6),e.many(30,()=>{let r=e.rim(t,n),[i,o]=[r.x-t.x,r.y-t.y];return{kind:`spark`,ramp:`fire`,...r,z:8,vx:i*C(1,4),vy:o*C(1,4),vz:C(60,260),fall:1300,bounce:.3,size:C(3,5)*a,life:C(.25,.6),streak:!0}});else{e.flare(t,r,220*a,.6,.9);for(let[n,i]of[250,190].entries())e.bits.add({kind:`ring`,ramp:d[r],...t,z:2,size:i*a,grow:96*a,turn:C(0,m),life:.5,wait:.001+n*.12,alpha:.9});Q(e,t,n,r,.7,.3)}}function Q(e,t,n,r,i,a=0,o=12+i*34,s=d[r]){let c=n/84,l=r===`fire`||r===`rot`;e.many(o,()=>({kind:l?`flame`:r===`root`?`leaf`:r===`water`?`water`:`spark`,ramp:s,...e.rim(t,n),z:6,vx:C(-8,8),vy:C(-120,-50)*c,vz:C(20,90),drag:.7,size:(l?C(14,24):r===`root`?C(8,13):r===`water`?C(8,14):4.5)*c,long:r===`root`?1.9:1.7,turn:r===`root`?C(0,m):Math.PI/2,spin:r===`root`?C(-3,3):0,life:C(.35,.8),wait:a+C(.001,.3),alpha:.9}))}function ot(e,t,n,r,i,a){let o=n/84;r?(e.flare(t,i,180*o,.25+a*.4,.7),Q(e,t,n,i,a)):e.many(6+a*12,()=>({kind:`smoke`,ramp:`murk`,...e.rim(t,n),z:8,vx:C(-14,14),vy:C(18,60)*o,drag:.8,size:C(16,28)*o,grow:C(30,46)*o,turn:C(0,m),spin:C(-1.5,1.5),life:C(.5,1),wait:C(.001,.2),alpha:.8}))}function st(e,t,n,r,i){let a=n/84,o=Math.min(1,Math.abs(i)/8);o>.6&&(e.dim(.5,.7),e.shake(o*.7)),e.flare(t,r,(240+o*260)*a,.6+o*.4,.9),e.ring(t,d[r],(210+o*240)*a,0,.8);let s=28+Math.round(o*22);e.many(s,e=>{let n=e/s*m,c=(i>0?118:74)*a,l=(i>0?-52:90+o*170)*a,u=190*a;return{kind:`spark`,ramp:d[r],x:t.x+Math.cos(n)*c,y:t.y+Math.sin(n)*c,z:6,vx:Math.cos(n)*l-Math.sin(n)*u,vy:Math.sin(n)*l+Math.cos(n)*u,drag:1.4,size:C(4,6.5)*a,life:C(.45,.8),streak:!0}}),Q(e,t,n,r,.35+o*.6,.1)}var $=1050;function ct(e,t,n,r,i){let a=e.scale;e.dim(.55,i+.35);let o=Ye(n);o&&Ze(e,t,n,r,$,i);let s=-i*$,c=!1;e.start({step:i=>{let l=Math.max(0,s);if(s+=i*$,s<=0)return!0;c||(c=!0,e.shake(1),e.flare(t,n,r*1.1,1,r/$+.5),o||e.ring(t,`dust`,r*1.7,0,.6));let u=Math.min(o?7:44,Math.round(m*s/(26*a)));return e.many(u,()=>{let e=C(0,m),r=C(l,s),i={ramp:d[n],x:t.x+Math.cos(e)*r,y:t.y+Math.sin(e)*r,z:C(4,20),vx:Math.cos(e)*260,vy:Math.sin(e)*260,vz:C(20,120),drag:3,turn:-e};return n===`fire`||n===`rot`||n===`light`?{...i,kind:n===`rot`?`chip`:n===`fire`?`spark`:`glow`,x:t.x+Math.cos(e)*s,y:t.y+Math.sin(e)*s,size:(n===`light`?C(14,30):C(5,11))*a,vx:Math.cos(e)*C(200,700),vy:Math.sin(e)*C(200,700),vz:C(120,380),streak:n===`fire`,alpha:n===`light`?.5:1,life:C(.4,.9)}:n===`water`?{...i,kind:`water`,x:t.x+Math.cos(e)*s,y:t.y+Math.sin(e)*s,size:C(5,12)*a,vx:Math.cos(e)*$*1.2,vy:Math.sin(e)*$*1.2,vz:C(120,380),fall:1200,life:C(.25,.45)}:n===`root`?{...i,kind:`leaf`,size:C(10,17)*a,long:1.9,spin:C(-6,6),fall:200,life:C(.5,1)}:{...i,kind:Math.random()<.35?`glow`:`spark`,size:C(6,12)*a,streak:!0,life:C(.25,.5)}}),s<r}})}function lt(e,t,n,r,i){let a=Math.hypot(n,r);i?(e.dim(.45,2.4),e.flare(t,`light`,Math.max(n,r)*.75,1,3.2),Ze(e,t,`light`,a,780,0),et(e,t,a,2.9),e.many(46,()=>({kind:`glow`,ramp:`light`,x:C(0,n),y:r*C(.3,1.05),z:10,vx:C(-14,14),vy:C(-90,-30),vz:C(0,30),drag:.2,size:C(8,24)*e.scale,life:C(1.1,2.3),wait:C(.15,1.1),alpha:.6}))):(e.dim(.5,2.2),$e(e,t,a,1.15))}function ut(e,t,n,r){e.flare(t,r,n,.8,.8);let i=620*Math.max(.7,e.scale);Qe(e,t,d[r],n*.85,i),r===`root`&&e.many(26,()=>{let n=C(0,m),r=i*C(.7,1.05);return{kind:`leaf`,ramp:`leaf`,x:t.x+Math.cos(n)*24,y:t.y+Math.sin(n)*24,z:12,vx:Math.cos(n)*r,vy:Math.sin(n)*r,vz:C(20,90),drag:1.1,fall:120,size:C(9,16)*e.scale,long:1.9,turn:-n,spin:C(-5,5),life:C(.5,.95)}})}function dt(e,t,n,r,i){let a=n/84;i?(e.dim(.45,.5),e.flare(t,`rot`,300*a,.8,1),e.many(20,()=>{let r=e.rim(t,n),[i,o]=[r.x-t.x,r.y-t.y];return{kind:`smoke`,ramp:`murk`,...r,z:2,vx:i*C(.6,1.6),vy:o*C(.6,1.6),drag:2.4,size:C(34,58)*a,grow:C(26,44)*a,turn:C(0,m),spin:C(-.8,.8),life:C(.7,1.3),alpha:.85}}),Q(e,t,n,`rot`,.9,0,34,`murk`),r!==`rot`&&Q(e,t,n,r,.3,.35)):at(e,t,n,`light`,!1)}function ft(e,t,n,r){let i=n/84;e.flare(t,r,130*i,.5,.3),e.sparks(t,`light`,14,300),e.many(9,()=>{let e=C(0,m),n=C(60,230)*i;return{kind:`spark`,ramp:`light`,...t,z:8,vx:Math.cos(e)*n,vy:Math.sin(e)*n,vz:C(90,260),fall:1e3,bounce:.4,size:C(5,9)*i,life:C(.35,.7)}})}function pt(e,t,n,r){let i=n/84;e.flare(t,r,260*i,.7,.7),e.ring(t,d[r],230*i,0,.7),Q(e,t,n,r,.5)}function mt(e,t,n,{from:r,fan:i,to:a,wide:o},s){let c=n.length,l=n.map((e,n)=>{let r=document.createElement(`img`);r.className=`spilled`,r.alt=``,r.src=e,r.referrerPolicy=`no-referrer`,r.style.width=`${o}px`,r.style.opacity=`0`,t.append(r);let a=n-(c-1)/2;return{el:r,late:n*.07,done:!1,lies:{x:i.x+a*o*.72,y:i.y+a*a*o*.035,rot:a*5}}}),u=.26,d=a?.26:0,f=0;e.start({step:e=>{f+=e;let t=!1;return l.forEach(({el:e,late:n,lies:i,...o},c)=>{let p=f-n,m=1-(1-Math.min(1,Math.max(0,p/u)))**3,h=a?Math.min(1,Math.max(0,(p-u-.5)/d))**2:0,g=a??i,_=r.x+(i.x-r.x)*m+(g.x-i.x)*h,v=r.y+(i.y-r.y)*m+(g.y-i.y)*h,y=(.4+.6*m)*(1-.65*h);if(e.style.transform=`translate(${_}px, ${v}px) translate(-50%, -50%) rotate(${i.rot*m}deg) scale(${y})`,e.style.opacity=String(Math.min(1,m*3)*(1-h*h)),p<.76+d){t=!0;return}e.style.opacity=`0`;let b=l[c];!o.done&&b&&(b.done=!0,s?.(c,i))}),t},end:()=>{for(let{el:e}of l)e.remove()}})}function ht(e,t,n){let r=12+n*26;e.many(r,()=>({kind:`water`,ramp:`bile`,...X(t),z:6,vx:C(-8,8),vy:C(14,70),size:C(7,13)*e.scale,grow:-3,long:1.8,turn:Math.PI/2,life:C(.5,1),wait:C(.001,.3)})),e.smoke(Z(t),`rot`,8,40*e.scale,{ramp:`bile`,alpha:.55,life:1})}function gt(e,t,n,r){let i={x:t/2,y:n/2},a=Math.max(t,n);r?(e.dim(.5,1.3),e.flare({x:t*.8,y:n*.12},`water`,a*.7,.55,1.8)):e.flare({x:i.x,y:n*.1},`light`,a*.95,.9,1.8)}function _t(e,t,n,r){e.dim(.35+r*.25,.55);let i=0,a=0,o=!1;e.start({step:s=>{i+=s;let c=t();if(!c||i>.95)return!1;if(i<.18)return!0;for(o||(o=!0,e.flare(c,n,c.w*(2.6+r),.5+r*.4,.9)),a+=s*(50+r*70);a>=1;a--)Q(e,c,c.w,n,0,0,1);return!0}})}function vt(e,t,n){e.flare(Z(t),`water`,t.w*1.3,.8+n*.2,.7),e.ring(Z(t),`frost`,t.w*.9,0,.6),e.many(40+n*40,()=>{let n=X(t),r=C(0,m),i=C(90,260)*e.scale;return{kind:`spark`,ramp:`frost`,...n,z:8,vx:Math.cos(r)*i,vy:Math.sin(r)*i,drag:4,size:C(6,11)*e.scale,life:C(.2,.5),wait:C(.001,.35),streak:!0}})}export{me as COIN_LANDS,T as THROW,$ as WAVE,at as bind,Ge as bring,ot as change,vt as charge,ae as claim,ft as crack,Ue as crowned,Ie as deep,lt as ending,ce as fog,te as freeze,g as ground,oe as guard,it as harm,rt as heal,st as invoke,_t as loom,le as pass,ht as poison,dt as raise,ut as rally,v as rift,re as rises,Te as rollDice,ue as rush,y as scar,b as sign,gt as sky,se as slash,ie as soul,mt as spill,ee as stamp,x as stir,nt as stream,h as swell,Ee as tossCoins,We as turnGlass,pt as turned,de as ward,ct as wave,Pe as wings,pe as wound};