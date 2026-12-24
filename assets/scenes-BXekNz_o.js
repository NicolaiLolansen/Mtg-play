import{C as e,RAMP as t,S as n,T as r,TAU as i,_ as a,a as o,b as s,c,d as l,f as u,g as d,h as f,i as p,l as m,m as h,n as g,o as _,p as v,r as y,rnd as b,s as x,u as S,v as ee,w as C,x as w,y as T}from"./layer-Dk7nT1-b.js";var E=.95,D=.78,te=E*D,ne=1.15,re=.3,ie=`#e9e0cb`,O=`#2a211a`,k=`#b9ad92`,A=`
varying vec2 vUv;
varying vec3 vN;
varying vec3 vAt;
void main() {
  vUv = uv;
  vN = normalize(mat3(modelMatrix) * normal);
  vec4 at = modelMatrix * vec4(position, 1.0);
  vAt = at.xyz;
  gl_Position = projectionMatrix * viewMatrix * at;
}`,j=`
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
}`,M=`
precision highp float;
uniform float uShown;
varying vec2 vUv;
void main() {
  float r = length(vUv - 0.5) * 2.0;
  gl_FragColor = vec4(0.0, 0.0, 0.0, uShown * 0.62 * smoothstep(1.0, 0.25, r));
}`,N={transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,premultipliedAlpha:!0};function P(e,t,n){let r=document.createElement(`canvas`);r.width=e*96,r.height=t*96;let i=r.getContext(`2d`);if(i){i.fillStyle=ie,i.fillRect(0,0,r.width,r.height),i.textAlign=`center`,i.textBaseline=`middle`;for(let r=0;r<e*t;r++)i.save(),i.translate(r%e*96+48,Math.floor(r/e)*96+48),n(i,r,96),i.restore()}let a=new d(r);return a.colorSpace=``,a}var F=(e,t)=>new r().fromBufferAttribute(e.getAttribute(`position`),t);function ae(e,t,n,a){let o=new ee(e,0),s=o.getAttribute(`uv`),[c,l]=[5,4],u=Array.from({length:20},(e,t)=>{let[n,a,u]=[0,1,2].map(e=>F(o,t*3+e)),d=new r().add(n).add(a).add(u).divideScalar(3);return[0,1,2].forEach(e=>{let n=i/4+e*i/3;s.setXY(t*3+e,(t%c+.5+Math.cos(n)*.5)/c,1-(Math.floor(t/c)+.56-Math.sin(n)*.5)/l)}),{out:d.clone().normalize(),up:n.clone().sub(d).normalize()}});return{geo:o,skin:P(c,l,(e,r,o)=>{let s=r===a?n:(r*7+3)%t+1;e.translate(0,o*.06),e.strokeStyle=k,e.lineWidth=o*.07,e.beginPath();for(let t=0;t<3;t++){let n=-i/4+t*i/3;e.lineTo(Math.cos(n)*o*.5,Math.sin(n)*o*.5)}e.closePath(),e.stroke(),e.fillStyle=O,e.font=`700 ${o*(s>99?.24:s>9?.34:.4)}px "Barlow Condensed", "Barlow", sans-serif`,e.fillText(String(s),0,o*.02),(s===6||s===9)&&e.fillRect(-o*.09,o*.17,o*.18,o*.03)}),faces:u}}var oe=[[[0,0]],[[-1,-1],[1,1]],[[-1,-1],[0,0],[1,1]],[[-1,-1],[1,1],[-1,1],[1,-1]],[[-1,-1],[1,1],[-1,1],[1,-1],[0,0]],[[-1,-1],[1,1],[-1,1],[1,-1],[-1,0],[1,0]]],I=[1,6,2,5,3,4];function se(e,t,n){if(t===1){e.beginPath();for(let t=0;t<8;t++){let r=t*i/8-i/4,a=n*(t%2?.1:.34);e.lineTo(Math.cos(r)*a,Math.sin(r)*a)}e.fill()}else if(t===2){e.strokeStyle=O,e.lineWidth=n*.075,e.lineCap=`round`;for(let t of[0,i/2]){e.beginPath();for(let r=0;r<=1;r+=.05){let a=t+r*i*.8;e.lineTo(Math.cos(a)*n*.33*r,Math.sin(a)*n*.33*r)}e.stroke()}}}function ce(e,t){let n=new f(e,e,e),a=n.getAttribute(`uv`),o=Array.from({length:6},(e,t)=>{let i=[0,1,2,3].map(e=>F(n,t*4+e)),o=new r;for(let e of i)o.add(e);let s=new r().subVectors(i[0],i[2]).normalize();for(let e=0;e<4;e++)a.setX(t*4+e,(a.getX(t*4+e)+t)/6);return{out:o.normalize(),up:s}});return{geo:n,skin:P(6,1,(e,n,r)=>{if(e.strokeStyle=k,e.lineWidth=r*.08,e.strokeRect(-r/2,-r/2,r,r),e.fillStyle=O,t)se(e,I[n]??0,r);else for(let[t,a]of oe[(I[n]??1)-1]??[])e.beginPath(),e.arc(t*r*.25,a*r*.25,r*.085,0,i),e.fill()}),faces:o}}function le(e){let t=new a(e,e,e*.16,40),n=t.getAttribute(`uv`),o=t.getAttribute(`normal`);for(let e=0;e<n.count;e++){let t=o.getY(e);Math.abs(t)<.5?n.setXY(e,2.5/3,.5):n.setX(e,(n.getX(e)+(t>0?0:1))/3)}let s=P(3,1,(e,t,n)=>{if(e.strokeStyle=O,e.fillStyle=O,t===2){e.fillStyle=k,e.fillRect(-n/2,-n/2,n,n);return}let r=e.createRadialGradient(-n*.08,-n*.1,n*.05,0,0,n*.5);r.addColorStop(0,`#efe7d4`),r.addColorStop(.72,`#d3c7ab`),r.addColorStop(.8,`#8f8264`),r.addColorStop(.84,`#e6dcc4`),r.addColorStop(1,`#b5a888`),e.fillStyle=r,e.fillRect(-n/2,-n/2,n,n),e.fillStyle=O,e.rotate(i/4),t===0?(e.beginPath(),e.moveTo(0,-n*.27),e.lineTo(n*.18,0),e.lineTo(0,n*.27),e.lineTo(-n*.18,0),e.fill()):(e.lineWidth=n*.09,e.beginPath(),e.arc(0,0,n*.18,0,i),e.stroke())}),c=new r(0,0,-1);return{geo:t,skin:s,faces:[{out:new r(0,1,0),up:c},{out:new r(0,-1,0),up:c}]}}function L({out:e,up:t},i){let a=new r().crossVectors(t,e),o=new T().makeBasis(a,t,e),s=new n().setFromRotationMatrix(o.transpose());return new n().setFromAxisAngle(new r(0,0,1),i).multiply(s)}function R(t,n,r,i,a,o){let c={value:0},l=new e({...N,vertexShader:A,fragmentShader:j,uniforms:{uSkin:{value:n.skin},uShown:c}}),u=new e({...N,vertexShader:A,fragmentShader:M,uniforms:{uShown:c}}),d=new s(n.geo,l),f=new s(new w(1,1),u);d.renderOrder=61,f.renderOrder=60,d.visible=f.visible=!1,t.scene.add(f,d);let p=-i,m=[...o];t.start({step:e=>{if(p+=e,p<0)return!0;let n=Math.min(1,p/E),{x:i,y:o,z:s,turn:l}=a(n);d.visible=f.visible=!0,d.position.set(i,-o,s+r*.6),d.quaternion.copy(l),f.position.set(i+r*.12+s*.28,-(o+r*.2+s*.42),1),f.scale.setScalar(r*3+s*.5);let u=Math.max(0,(p-E-ne)/re);for(c.value=Math.min(1,p*14)*Math.max(0,1-u);m.length&&n>=(m[0]??1);){m.shift();let e=m.length?.5:.25;t.smoke({x:i,y:o+r*.4},`steel`,3,26*t.scale,{alpha:e,life:.5})}return u<1},end:()=>{t.scene.remove(d,f),n.geo.dispose(),n.skin.dispose(),f.geometry.dispose(),l.dispose(),u.dispose()}})}function z(e,t,i,a,o,s){let c=34*Math.max(.8,e.scale);o.forEach((l,u)=>{let d={x:i.x+(u-(o.length-1)/2)*c*2.6,y:i.y},[f,p]=[d.x-t.x,d.y-t.y],m=Math.hypot(f,p)||1,h={x:d.x-f/m*230,y:d.y-p/m*230},g=a===6||a===`planar`,_=g?Math.max(0,I.indexOf(l)):Math.floor(b(0,20)),v=g?ce(c*1.25,a===`planar`):ae(c,a,l,_),y=L(v.faces[_]??{out:new r(0,0,1),up:new r(0,1,0)},b(-.25,.25)),x=new r(p/m,f/m,0).normalize(),S=new n;R(e,v,c,s+u*.07,t=>{let n=1-(1-t)**2.2,r=t<.4?90*(1-((t-.05)/.35)**2):t<.68?34*(1-((t-.54)/.14)**2):t<.84?9*(1-((t-.76)/.08)**2):0;return S.setFromAxisAngle(x,-(1-n)*11),{x:h.x+(d.x-h.x)*n,y:h.y+(d.y-h.y)*n,z:Math.max(0,r)*e.scale,turn:S.clone().multiply(y)}},[.4,.68,.84])})}function B(e,t,a,o,s){let c=32*Math.max(.8,e.scale);o.forEach((l,u)=>{let d={x:a.x+(u-(o.length-1)/2)*c*2.5,y:a.y},f=le(c),p=f.faces[+!l];if(!p)return;let m=L(p,b(-.3,.3)),h={x:d.x+(t.x-d.x)*.7,y:d.y+(t.y-d.y)*.7},g=new r(1,b(-.25,.25),0).normalize(),_=new n;R(e,f,c,s+u*.09,t=>{let n=Math.min(1,t/D),r=Math.max(0,(t-D)/.21999999999999997),a=1720*n*(1-n)+(r?56*r*(1-r):0),o=(1-n)*i*4+Math.sin(r*16)*.22*(1-r);return _.setFromAxisAngle(g,o),{x:h.x+(d.x-h.x)*n,y:h.y+(d.y-h.y)*n,z:a*e.scale,turn:_.clone().multiply(m)}},[D])})}var V=`
varying vec2 vMat;
void main() {
  vec4 at = modelMatrix * vec4(position, 1.0);
  vMat = at.xy;
  gl_Position = projectionMatrix * viewMatrix * at;
}`,H=`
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
}`,U={water:{kind:0,ramp:`water`,smoke:`water`,long:420},fire:{kind:1,ramp:`fire`,smoke:`soot`,long:250},rot:{kind:2,ramp:`blight`,smoke:`murk`,long:460},light:{kind:3,ramp:`light`,smoke:`light`,long:420},dusk:{kind:4,ramp:`soot`,smoke:`soot`,long:1},sun:{kind:5,ramp:`light`,smoke:`light`,long:1}},W=e=>e in U;function G(t,n,r,{size:i,reach:a,wait:o,ramp:c,course:l}){let u=U[r],d={x:0,y:1,z:1},f={value:0},p=new e({vertexShader:V,fragmentShader:H,transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,premultipliedAlpha:!0,uniforms:{uNoise:t.shared.uNoise,uRamps:t.shared.uRamps,uKind:{value:u.kind},uRows:{value:new C(h(c??u.ramp),h(u.smoke))},uFrom:{value:new C(n.x,-n.y)},uFront:{value:d},uReach:{value:a},uTime:f,uScale:{value:t.scale}}}),m=new s(new w(1,1),p);m.renderOrder=20,m.visible=!1,m.position.set(n.x,-n.y,2),m.scale.setScalar(i),t.scene.add(m);let g=-o;t.start({step:e=>{if(g+=e,g<0)return!0;m.visible=!0,f.value=g;let n=l(g);return d.x=n.front,d.y=Math.min(d.x+1,u.long*t.scale+d.x*.25),d.z=n.left,n.left>0},end:()=>{t.scene.remove(m),m.geometry.dispose(),p.dispose()}})}var K=(e,t)=>n=>({front:n*t,left:Math.max(0,1-Math.max(0,n-e/t*.7)/.5)});function q(e,t,n,r,i,a){G(e,t,n,{size:r*2.4,reach:1e6,wait:a,course:K(r,i)})}function ue(e,t,n,r,i){G(e,t,`light`,{size:r*2,reach:r,wait:0,ramp:n,course:K(r,i)})}function de(e,t,n,r){G(e,t,`dusk`,{size:n*2,reach:n,wait:0,course:e=>({front:n*(1-Math.max(0,1-e/r)**2),left:Math.max(0,1-Math.max(0,e-r-.5)/.6)})})}function fe(e,t,n,r){G(e,t,`sun`,{size:n*2,reach:n,wait:0,course:e=>({front:n,left:e>=r?0:Math.max(.001,Math.min(1,e/.35)*Math.min(1,(r-e)/.9))})})}function pe(e,t){switch(e){case`fire`:return{kind:`flame`,size:b(22,32)*t,grow:8,life:.26,long:1.4};case`rot`:return Math.random()<.35?{kind:`flame`,size:b(16,24)*t,grow:10,life:.3,long:1.4,alpha:.5}:{kind:`smoke`,ramp:`murk`,size:b(20,30)*t,grow:40*t,life:.5,alpha:.85};case`water`:return{kind:`water`,size:b(17,25)*t,grow:6,life:.3,long:1.6};case`root`:return{kind:`leaf`,size:b(11,16)*t,life:.45,long:1.9,fall:60};default:return{kind:`glow`,size:b(28,38)*t,grow:8,life:.28}}}function me(e,n,r,a,{n:o,wait:s,time:c,ramp:l=t[a],hit:u}){let d=e.scale,f=Array.from({length:o},(e,t)=>({late:t/Math.max(1,o)*.45,side:(t%2?1:-1)*b(.05,.17),was:n})),p=-s/c,m=!1;e.start({step:t=>{p+=t/c;let o=r(),[s,h]=[o.x-n.x,o.y-n.y];for(let t of f){let r=p-t.late;if(r<=0||r>1)continue;let o=r*r*(3-2*r),c=Math.sin(Math.PI*o)*t.side,u={x:n.x+s*o-h*c,y:n.y+h*o+s*c},f=Math.hypot(u.x-t.was.x,u.y-t.was.y),m=Math.atan2(-(u.y-t.was.y),u.x-t.was.x),g=Math.min(12,Math.max(1,Math.round(f/(9*d))));for(let n=1;n<=g;n++)e.bits.add({ramp:l,x:t.was.x+(u.x-t.was.x)*n/g,y:t.was.y+(u.y-t.was.y)*n/g,z:14+Math.sin(Math.PI*o)*40,turn:a===`root`?b(0,i):m,alpha:.85,...pe(a,d)});t.was=u}return!m&&p>=1&&(m=!0,u?.()),p<1.45},end:()=>{m||u?.()}})}var J=e=>({x:e.x+b(0,e.w),y:e.y+e.h*b(.35,1)}),Y=e=>({x:e.x+e.w/2,y:e.y+e.h/2});function he(e,n,r,a){e.flare(Y(n),r,n.w*(.8+a*.5),.35+a*.4,.8),e.many(8+a*26,()=>({kind:r===`root`?`leaf`:r===`water`?`water`:Math.random()<.4?`glow`:`spark`,ramp:r===`steel`?`light`:t[r],...J(n),z:6,vx:b(-10,10),vy:b(-95,-35),vz:b(10,70),drag:.8,size:(r===`root`?b(8,12):r===`water`?b(6,11):b(4,9))*e.scale,long:r===`root`?1.9:1.7,turn:r===`root`?b(0,i):Math.PI/2,spin:r===`root`?b(-3,3):0,life:b(.55,1.1),wait:b(.001,.25),alpha:.9}))}function ge(e,t,n){let r=Y(t);e.many(7+n*24,()=>{let a=b(0,i),o=b(30,120+n*160);return{kind:`water`,ramp:`wine`,x:r.x+b(-.3,.3)*t.w,y:r.y+b(-.2,.3)*t.h,z:6,vx:Math.cos(a)*o,vy:Math.sin(a)*o*.6+40,vz:b(60,260),fall:900,size:b(5,11+n*8)*e.scale,grow:b(5,9),turn:b(0,i),life:b(.35,.75)}}),n>.4&&e.shake(n*.5)}function X(e,n,r,a,o){let s=r/84;if(o)e.flare(n,`steel`,200*s,.9,.4),e.ring(n,`steel`,190*s,0,.6),e.many(30,()=>{let t=e.rim(n,r),[i,a]=[t.x-n.x,t.y-n.y];return{kind:`spark`,ramp:`fire`,...t,z:8,vx:i*b(1,4),vy:a*b(1,4),vz:b(60,260),fall:1300,bounce:.3,size:b(3,5)*s,life:b(.25,.6),streak:!0}});else{e.flare(n,a,220*s,.6,.9);for(let[r,o]of[250,190].entries())e.bits.add({kind:`ring`,ramp:t[a],...n,z:2,size:o*s,grow:96*s,turn:b(0,i),life:.5,wait:.001+r*.12,alpha:.9});Z(e,n,r,a,.7,.3)}}function Z(e,n,r,a,o,s=0,c=12+o*34,l=t[a]){let u=r/84,d=a===`fire`||a===`rot`;e.many(c,()=>({kind:d?`flame`:a===`root`?`leaf`:a===`water`?`water`:`spark`,ramp:l,...e.rim(n,r),z:6,vx:b(-8,8),vy:b(-120,-50)*u,vz:b(20,90),drag:.7,size:(d?b(14,24):a===`root`?b(8,13):a===`water`?b(8,14):4.5)*u,long:a===`root`?1.9:1.7,turn:a===`root`?b(0,i):Math.PI/2,spin:a===`root`?b(-3,3):0,life:b(.35,.8),wait:s+b(.001,.3),alpha:.9}))}function _e(e,t,n,r,a,o){let s=n/84;r?(e.flare(t,a,180*s,.25+o*.4,.7),Z(e,t,n,a,o)):e.many(6+o*12,()=>({kind:`smoke`,ramp:`murk`,...e.rim(t,n),z:8,vx:b(-14,14),vy:b(18,60)*s,drag:.8,size:b(16,28)*s,grow:b(30,46)*s,turn:b(0,i),spin:b(-1.5,1.5),life:b(.5,1),wait:b(.001,.2),alpha:.8}))}function ve(e,n,r,a,o){let s=r/84,c=Math.min(1,Math.abs(o)/8);c>.6&&(e.dim(.5,.7),e.shake(c*.7)),e.flare(n,a,(240+c*260)*s,.6+c*.4,.9),e.ring(n,t[a],(210+c*240)*s,0,.8);let l=28+Math.round(c*22);e.many(l,e=>{let r=e/l*i,u=(o>0?118:74)*s,d=(o>0?-52:90+c*170)*s,f=190*s;return{kind:`spark`,ramp:t[a],x:n.x+Math.cos(r)*u,y:n.y+Math.sin(r)*u,z:6,vx:Math.cos(r)*d-Math.sin(r)*f,vy:Math.sin(r)*d+Math.cos(r)*f,drag:1.4,size:b(4,6.5)*s,life:b(.45,.8),streak:!0}}),Z(e,n,r,a,.35+c*.6,.1)}var Q=1050;function ye(e,n,r,a,o){let s=e.scale;e.dim(.55,o+.35);let c=W(r);c&&q(e,n,r,a,Q,o);let l=-o*Q,u=!1;e.start({step:o=>{let d=Math.max(0,l);if(l+=o*Q,l<=0)return!0;u||(u=!0,e.shake(1),e.flare(n,r,a*1.1,1,a/Q+.5),c||e.ring(n,`dust`,a*1.7,0,.6));let f=Math.min(c?7:44,Math.round(i*l/(26*s)));return e.many(f,()=>{let e=b(0,i),a=b(d,l),o={ramp:t[r],x:n.x+Math.cos(e)*a,y:n.y+Math.sin(e)*a,z:b(4,20),vx:Math.cos(e)*260,vy:Math.sin(e)*260,vz:b(20,120),drag:3,turn:-e};return r===`fire`||r===`rot`||r===`light`?{...o,kind:r===`rot`?`chip`:r===`fire`?`spark`:`glow`,x:n.x+Math.cos(e)*l,y:n.y+Math.sin(e)*l,size:(r===`light`?b(14,30):b(5,11))*s,vx:Math.cos(e)*b(200,700),vy:Math.sin(e)*b(200,700),vz:b(120,380),streak:r===`fire`,alpha:r===`light`?.5:1,life:b(.4,.9)}:r===`water`?{...o,kind:`water`,x:n.x+Math.cos(e)*l,y:n.y+Math.sin(e)*l,size:b(5,12)*s,vx:Math.cos(e)*Q*1.2,vy:Math.sin(e)*Q*1.2,vz:b(120,380),fall:1200,life:b(.25,.45)}:r===`root`?{...o,kind:`leaf`,size:b(10,17)*s,long:1.9,spin:b(-6,6),fall:200,life:b(.5,1)}:{...o,kind:Math.random()<.35?`glow`:`spark`,size:b(6,12)*s,streak:!0,life:b(.25,.5)}}),l<a}})}function be(e,t,n,r,i){let a=Math.hypot(n,r);i?(e.dim(.45,2.4),e.flare(t,`light`,Math.max(n,r)*.75,1,3.2),q(e,t,`light`,a,780,0),fe(e,t,a,2.9),e.many(46,()=>({kind:`glow`,ramp:`light`,x:b(0,n),y:r*b(.3,1.05),z:10,vx:b(-14,14),vy:b(-90,-30),vz:b(0,30),drag:.2,size:b(8,24)*e.scale,life:b(1.1,2.3),wait:b(.15,1.1),alpha:.6}))):(e.dim(.5,2.2),de(e,t,a,1.15))}function xe(e,n,r,a){e.flare(n,a,r,.8,.8);let o=620*Math.max(.7,e.scale);ue(e,n,t[a],r*.85,o),a===`root`&&e.many(26,()=>{let t=b(0,i),r=o*b(.7,1.05);return{kind:`leaf`,ramp:`leaf`,x:n.x+Math.cos(t)*24,y:n.y+Math.sin(t)*24,z:12,vx:Math.cos(t)*r,vy:Math.sin(t)*r,vz:b(20,90),drag:1.1,fall:120,size:b(9,16)*e.scale,long:1.9,turn:-t,spin:b(-5,5),life:b(.5,.95)}})}function Se(e,t,n,r,a){let o=n/84;a?(e.dim(.45,.5),e.flare(t,`rot`,300*o,.8,1),e.many(20,()=>{let r=e.rim(t,n),[a,s]=[r.x-t.x,r.y-t.y];return{kind:`smoke`,ramp:`murk`,...r,z:2,vx:a*b(.6,1.6),vy:s*b(.6,1.6),drag:2.4,size:b(34,58)*o,grow:b(26,44)*o,turn:b(0,i),spin:b(-.8,.8),life:b(.7,1.3),alpha:.85}}),Z(e,t,n,`rot`,.9,0,34,`murk`),r!==`rot`&&Z(e,t,n,r,.3,.35)):X(e,t,n,`light`,!1)}function $(e,t,n,r){let a=n/84;e.flare(t,r,130*a,.5,.3),e.sparks(t,`light`,14,300),e.many(9,()=>{let e=b(0,i),n=b(60,230)*a;return{kind:`spark`,ramp:`light`,...t,z:8,vx:Math.cos(e)*n,vy:Math.sin(e)*n,vz:b(90,260),fall:1e3,bounce:.4,size:b(5,9)*a,life:b(.35,.7)}})}function Ce(e,n,r,i){let a=r/84;e.flare(n,i,260*a,.7,.7),e.ring(n,t[i],230*a,0,.7),Z(e,n,r,i,.5)}function we(e,t,n,{from:r,fan:i,to:a,wide:o},s){let c=n.length,l=n.map((e,n)=>{let r=document.createElement(`img`);r.className=`spilled`,r.alt=``,r.src=e,r.referrerPolicy=`no-referrer`,r.style.width=`${o}px`,r.style.opacity=`0`,t.append(r);let a=n-(c-1)/2;return{el:r,late:n*.07,done:!1,lies:{x:i.x+a*o*.72,y:i.y+a*a*o*.035,rot:a*5}}}),u=.26,d=a?.26:0,f=0;e.start({step:e=>{f+=e;let t=!1;return l.forEach(({el:e,late:n,lies:i,...o},c)=>{let p=f-n,m=1-(1-Math.min(1,Math.max(0,p/u)))**3,h=a?Math.min(1,Math.max(0,(p-u-.5)/d))**2:0,g=a??i,_=r.x+(i.x-r.x)*m+(g.x-i.x)*h,v=r.y+(i.y-r.y)*m+(g.y-i.y)*h,y=(.4+.6*m)*(1-.65*h);if(e.style.transform=`translate(${_}px, ${v}px) translate(-50%, -50%) rotate(${i.rot*m}deg) scale(${y})`,e.style.opacity=String(Math.min(1,m*3)*(1-h*h)),p<.76+d){t=!0;return}e.style.opacity=`0`;let b=l[c];!o.done&&b&&(b.done=!0,s?.(c,i))}),t},end:()=>{for(let{el:e}of l)e.remove()}})}function Te(e,t,n){let r=12+n*26;e.many(r,()=>({kind:`water`,ramp:`bile`,...J(t),z:6,vx:b(-8,8),vy:b(14,70),size:b(7,13)*e.scale,grow:-3,long:1.8,turn:Math.PI/2,life:b(.5,1),wait:b(.001,.3)})),e.smoke(Y(t),`rot`,8,40*e.scale,{ramp:`bile`,alpha:.55,life:1})}function Ee(e,t,n,r){let i={x:t/2,y:n/2},a=Math.max(t,n);r?(e.dim(.5,1.3),e.flare({x:t*.8,y:n*.12},`water`,a*.7,.55,1.8)):e.flare({x:i.x,y:n*.1},`light`,a*.95,.9,1.8)}function De(e,t,n,r){e.dim(.35+r*.25,.55);let i=0,a=0,o=!1;e.start({step:s=>{i+=s;let c=t();if(!c||i>.95)return!1;if(i<.18)return!0;for(o||(o=!0,e.flare(c,n,c.w*(2.6+r),.5+r*.4,.9)),a+=s*(50+r*70);a>=1;a--)Z(e,c,c.w,n,0,0,1);return!0}})}function Oe(e,t){let n=Y(t);e.dim(.35,.8),e.flare(n,`light`,t.w*1.5,.9,1.5),e.ring(n,`light`,t.w*1.3,.25,.6),e.many(34,()=>({kind:Math.random()<.3?`glow`:`spark`,ramp:`light`,x:t.x+b(0,t.w),y:t.y-b(30,90)*e.scale,z:10,vx:b(-8,8),vy:b(50,120)*e.scale,size:b(5,10)*e.scale,long:1.6,turn:-Math.PI/2,life:b(.5,1),wait:b(.001,.5)}))}function ke(e,t,n){e.flare(Y(t),`water`,t.w*1.3,.8+n*.2,.7),e.ring(Y(t),`frost`,t.w*.9,0,.6),e.many(40+n*40,()=>{let n=J(t),r=b(0,i),a=b(90,260)*e.scale;return{kind:`spark`,ramp:`frost`,...n,z:8,vx:Math.cos(r)*a,vy:Math.sin(r)*a,drag:4,size:b(6,11)*e.scale,life:b(.2,.5),wait:b(.001,.35),streak:!0}})}function Ae(e,t,n,r){let a=Y(t),o=Math.min(Math.max(n,r)*.55,620);e.dim(.4,.8),e.flare(a,`water`,o,.7,1.3),e.many(90,t=>{let n=t/90*i*3,r=o*(.45+.55*t/90),s=.8;return{kind:`spark`,ramp:`frost`,x:a.x+Math.cos(n)*r,y:a.y+Math.sin(n)*r,z:8,vx:(-Math.cos(n)*r*.9-Math.sin(n)*220)/s,vy:(-Math.sin(n)*r*.9+Math.cos(n)*220)/s,size:b(5,9)*e.scale,life:s,wait:.001+t/90*.3,streak:!0}})}export{te as COIN_LANDS,E as THROW,Q as WAVE,Ae as again,X as bind,_e as change,ke as charge,g as claim,$ as crack,Oe as crown,be as ending,y as freeze,p as ground,o as guard,ge as harm,he as heal,ve as invoke,De as loom,Te as poison,Se as raise,xe as rally,_ as rift,z as rollDice,x as rush,c as scar,m as sign,Ee as sky,S as slash,l as soul,we as spill,me as stream,B as tossCoins,Ce as turned,u as ward,ye as wave,v as wound};