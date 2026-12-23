import{RAMP as e,TAU as t,a as n,c as r,d as i,f as a,i as o,l as s,n as c,o as l,p as u,r as d,rnd as f,s as p,u as m}from"./layer-jvx-nBAV.js";var h=.95,g=.78,_=h*g,v=1.15,y=.3,b=`#e9e0cb`,x=`#2a211a`,S=`#b9ad92`,C=`
varying vec2 vUv;
varying vec3 vN;
varying vec3 vAt;
void main() {
  vUv = uv;
  vN = normalize(mat3(modelMatrix) * normal);
  vec4 at = modelMatrix * vec4(position, 1.0);
  vAt = at.xyz;
  gl_Position = projectionMatrix * viewMatrix * at;
}`,ee=`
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
}`,w=`
precision highp float;
uniform float uShown;
varying vec2 vUv;
void main() {
  float r = length(vUv - 0.5) * 2.0;
  gl_FragColor = vec4(0.0, 0.0, 0.0, uShown * 0.62 * smoothstep(1.0, 0.25, r));
}`,T={transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,premultipliedAlpha:!0};function E(e,t,n){let r=document.createElement(`canvas`);r.width=e*96,r.height=t*96;let i=r.getContext(`2d`);if(i){i.fillStyle=b,i.fillRect(0,0,r.width,r.height),i.textAlign=`center`,i.textBaseline=`middle`;for(let r=0;r<e*t;r++)i.save(),i.translate(r%e*96+48,Math.floor(r/e)*96+48),n(i,r,96),i.restore()}let a=new o(r);return a.colorSpace=``,a}var D=(e,t)=>new u().fromBufferAttribute(e.getAttribute(`position`),t);function te(e,n,r,i){let a=new l(e,0),o=a.getAttribute(`uv`),[s,c]=[5,4],d=Array.from({length:20},(e,n)=>{let[r,i,l]=[0,1,2].map(e=>D(a,n*3+e)),d=new u().add(r).add(i).add(l).divideScalar(3);return[0,1,2].forEach(e=>{let r=t/4+e*t/3;o.setXY(n*3+e,(n%s+.5+Math.cos(r)*.5)/s,1-(Math.floor(n/s)+.56-Math.sin(r)*.5)/c)}),{out:d.clone().normalize(),up:r.clone().sub(d).normalize()}});return{geo:a,skin:E(s,c,(e,a,o)=>{let s=a===i?r:(a*7+3)%n+1;e.translate(0,o*.06),e.strokeStyle=S,e.lineWidth=o*.07,e.beginPath();for(let n=0;n<3;n++){let r=-t/4+n*t/3;e.lineTo(Math.cos(r)*o*.5,Math.sin(r)*o*.5)}e.closePath(),e.stroke(),e.fillStyle=x,e.font=`700 ${o*(s>99?.24:s>9?.34:.4)}px "Barlow Condensed", "Barlow", sans-serif`,e.fillText(String(s),0,o*.02),(s===6||s===9)&&e.fillRect(-o*.09,o*.17,o*.18,o*.03)}),faces:d}}var ne=[[[0,0]],[[-1,-1],[1,1]],[[-1,-1],[0,0],[1,1]],[[-1,-1],[1,1],[-1,1],[1,-1]],[[-1,-1],[1,1],[-1,1],[1,-1],[0,0]],[[-1,-1],[1,1],[-1,1],[1,-1],[-1,0],[1,0]]],O=[1,6,2,5,3,4];function re(e,n,r){if(n===1){e.beginPath();for(let n=0;n<8;n++){let i=n*t/8-t/4,a=r*(n%2?.1:.34);e.lineTo(Math.cos(i)*a,Math.sin(i)*a)}e.fill()}else if(n===2){e.strokeStyle=x,e.lineWidth=r*.075,e.lineCap=`round`;for(let n of[0,t/2]){e.beginPath();for(let i=0;i<=1;i+=.05){let a=n+i*t*.8;e.lineTo(Math.cos(a)*r*.33*i,Math.sin(a)*r*.33*i)}e.stroke()}}}function k(e,n){let r=new d(e,e,e),i=r.getAttribute(`uv`),a=Array.from({length:6},(e,t)=>{let n=[0,1,2,3].map(e=>D(r,t*4+e)),a=new u;for(let e of n)a.add(e);let o=new u().subVectors(n[0],n[2]).normalize();for(let e=0;e<4;e++)i.setX(t*4+e,(i.getX(t*4+e)+t)/6);return{out:a.normalize(),up:o}});return{geo:r,skin:E(6,1,(e,r,i)=>{if(e.strokeStyle=S,e.lineWidth=i*.08,e.strokeRect(-i/2,-i/2,i,i),e.fillStyle=x,n)re(e,O[r]??0,i);else for(let[n,a]of ne[(O[r]??1)-1]??[])e.beginPath(),e.arc(n*i*.25,a*i*.25,i*.085,0,t),e.fill()}),faces:a}}function A(e){let r=new n(e,e,e*.16,40),i=r.getAttribute(`uv`),a=r.getAttribute(`normal`);for(let e=0;e<i.count;e++){let t=a.getY(e);Math.abs(t)<.5?i.setXY(e,2.5/3,.5):i.setX(e,(i.getX(e)+(t>0?0:1))/3)}let o=E(3,1,(e,n,r)=>{if(e.strokeStyle=x,e.fillStyle=x,n===2){e.fillStyle=S,e.fillRect(-r/2,-r/2,r,r);return}let i=e.createRadialGradient(-r*.08,-r*.1,r*.05,0,0,r*.5);i.addColorStop(0,`#efe7d4`),i.addColorStop(.72,`#d3c7ab`),i.addColorStop(.8,`#8f8264`),i.addColorStop(.84,`#e6dcc4`),i.addColorStop(1,`#b5a888`),e.fillStyle=i,e.fillRect(-r/2,-r/2,r,r),e.fillStyle=x,e.rotate(t/4),n===0?(e.beginPath(),e.moveTo(0,-r*.27),e.lineTo(r*.18,0),e.lineTo(0,r*.27),e.lineTo(-r*.18,0),e.fill()):(e.lineWidth=r*.09,e.beginPath(),e.arc(0,0,r*.18,0,t),e.stroke())}),s=new u(0,0,-1);return{geo:r,skin:o,faces:[{out:new u(0,1,0),up:s},{out:new u(0,-1,0),up:s}]}}function j({out:e,up:t},n){let r=new u().crossVectors(t,e),i=new p().makeBasis(r,t,e),a=new m().setFromRotationMatrix(i.transpose());return new m().setFromAxisAngle(new u(0,0,1),n).multiply(a)}function M(e,t,n,a,o,c){let l={value:0},u=new i({...T,vertexShader:C,fragmentShader:ee,uniforms:{uSkin:{value:t.skin},uShown:l}}),d=new i({...T,vertexShader:C,fragmentShader:w,uniforms:{uShown:l}}),f=new r(t.geo,u),p=new r(new s(1,1),d);f.renderOrder=61,p.renderOrder=60,f.visible=p.visible=!1,e.scene.add(p,f);let m=-a,g=[...c];e.start({step:t=>{if(m+=t,m<0)return!0;let r=Math.min(1,m/h),{x:i,y:a,z:s,turn:c}=o(r);f.visible=p.visible=!0,f.position.set(i,-a,s+n*.6),f.quaternion.copy(c),p.position.set(i+n*.12+s*.28,-(a+n*.2+s*.42),1),p.scale.setScalar(n*3+s*.5);let u=Math.max(0,(m-h-v)/y);for(l.value=Math.min(1,m*14)*Math.max(0,1-u);g.length&&r>=(g[0]??1);){g.shift();let t=g.length?.5:.25;e.smoke({x:i,y:a+n*.4},`steel`,3,26*e.scale,{alpha:t,life:.5})}return u<1},end:()=>{e.scene.remove(f,p),t.geo.dispose(),t.skin.dispose(),p.geometry.dispose(),u.dispose(),d.dispose()}})}function N(e,t,n,r,i,a){let o=34*Math.max(.8,e.scale);i.forEach((s,c)=>{let l={x:n.x+(c-(i.length-1)/2)*o*2.6,y:n.y},[d,p]=[l.x-t.x,l.y-t.y],h=Math.hypot(d,p)||1,g={x:l.x-d/h*230,y:l.y-p/h*230},_=r===6||r===`planar`,v=_?Math.max(0,O.indexOf(s)):Math.floor(f(0,20)),y=_?k(o*1.25,r===`planar`):te(o,r,s,v),b=j(y.faces[v]??{out:new u(0,0,1),up:new u(0,1,0)},f(-.25,.25)),x=new u(p/h,d/h,0).normalize(),S=new m;M(e,y,o,a+c*.07,t=>{let n=1-(1-t)**2.2,r=t<.4?90*(1-((t-.05)/.35)**2):t<.68?34*(1-((t-.54)/.14)**2):t<.84?9*(1-((t-.76)/.08)**2):0;return S.setFromAxisAngle(x,-(1-n)*11),{x:g.x+(l.x-g.x)*n,y:g.y+(l.y-g.y)*n,z:Math.max(0,r)*e.scale,turn:S.clone().multiply(b)}},[.4,.68,.84])})}function P(e,n,r,i,a){let o=32*Math.max(.8,e.scale);i.forEach((s,c)=>{let l={x:r.x+(c-(i.length-1)/2)*o*2.5,y:r.y},d=A(o),p=d.faces[+!s];if(!p)return;let h=j(p,f(-.3,.3)),_={x:l.x+(n.x-l.x)*.7,y:l.y+(n.y-l.y)*.7},v=new u(1,f(-.25,.25),0).normalize(),y=new m;M(e,d,o,a+c*.09,n=>{let r=Math.min(1,n/g),i=Math.max(0,(n-g)/.21999999999999997),a=1720*r*(1-r)+(i?56*i*(1-i):0),o=(1-r)*t*4+Math.sin(i*16)*.22*(1-i);return y.setFromAxisAngle(v,o),{x:_.x+(l.x-_.x)*r,y:_.y+(l.y-_.y)*r,z:a*e.scale,turn:y.clone().multiply(h)}},[g])})}var F=`
varying vec2 vMat;
void main() {
  vec4 at = modelMatrix * vec4(position, 1.0);
  vMat = at.xy;
  gl_Position = projectionMatrix * viewMatrix * at;
}`,ie=`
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
}`,I={water:{kind:0,ramp:`water`,smoke:`water`,long:420},fire:{kind:1,ramp:`fire`,smoke:`soot`,long:250},rot:{kind:2,ramp:`blight`,smoke:`murk`,long:460},light:{kind:3,ramp:`light`,smoke:`light`,long:420},dusk:{kind:4,ramp:`soot`,smoke:`soot`,long:1},sun:{kind:5,ramp:`light`,smoke:`light`,long:1}},L=e=>e in I;function R(e,t,n,{size:o,reach:l,wait:u,ramp:d,course:f}){let p=I[n],m={x:0,y:1,z:1},h={value:0},g=new i({vertexShader:F,fragmentShader:ie,transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,premultipliedAlpha:!0,uniforms:{uNoise:e.shared.uNoise,uRamps:e.shared.uRamps,uKind:{value:p.kind},uRows:{value:new a(c(d??p.ramp),c(p.smoke))},uFrom:{value:new a(t.x,-t.y)},uFront:{value:m},uReach:{value:l},uTime:h,uScale:{value:e.scale}}}),_=new r(new s(1,1),g);_.renderOrder=20,_.visible=!1,_.position.set(t.x,-t.y,2),_.scale.setScalar(o),e.scene.add(_);let v=-u;e.start({step:t=>{if(v+=t,v<0)return!0;_.visible=!0,h.value=v;let n=f(v);return m.x=n.front,m.y=Math.min(m.x+1,p.long*e.scale+m.x*.25),m.z=n.left,n.left>0},end:()=>{e.scene.remove(_),_.geometry.dispose(),g.dispose()}})}var z=(e,t)=>n=>({front:n*t,left:Math.max(0,1-Math.max(0,n-e/t*.7)/.5)});function B(e,t,n,r,i,a){R(e,t,n,{size:r*2.4,reach:1e6,wait:a,course:z(r,i)})}function V(e,t,n,r,i){R(e,t,`light`,{size:r*2,reach:r,wait:0,ramp:n,course:z(r,i)})}function H(e,t,n,r){R(e,t,`dusk`,{size:n*2,reach:n,wait:0,course:e=>({front:n*(1-Math.max(0,1-e/r)**2),left:Math.max(0,1-Math.max(0,e-r-.5)/.6)})})}function U(e,t,n,r){R(e,t,`sun`,{size:n*2,reach:n,wait:0,course:e=>({front:n,left:e>=r?0:Math.max(.001,Math.min(1,e/.35)*Math.min(1,(r-e)/.9))})})}function W(e,t){switch(e){case`fire`:return{kind:`flame`,size:f(22,32)*t,grow:8,life:.26,long:1.4};case`rot`:return Math.random()<.35?{kind:`flame`,size:f(16,24)*t,grow:10,life:.3,long:1.4,alpha:.5}:{kind:`smoke`,ramp:`murk`,size:f(20,30)*t,grow:40*t,life:.5,alpha:.85};case`water`:return{kind:`water`,size:f(17,25)*t,grow:6,life:.3,long:1.6};case`root`:return{kind:`leaf`,size:f(11,16)*t,life:.45,long:1.9,fall:60};default:return{kind:`glow`,size:f(28,38)*t,grow:8,life:.28}}}function G(n,r,i,a,{n:o,wait:s,time:c,ramp:l=e[a],hit:u}){let d=n.scale,p=Array.from({length:o},(e,t)=>({late:t/Math.max(1,o)*.45,side:(t%2?1:-1)*f(.05,.17),was:r})),m=-s/c,h=!1;n.start({step:e=>{m+=e/c;let o=i(),[s,g]=[o.x-r.x,o.y-r.y];for(let e of p){let i=m-e.late;if(i<=0||i>1)continue;let o=i*i*(3-2*i),c=Math.sin(Math.PI*o)*e.side,u={x:r.x+s*o-g*c,y:r.y+g*o+s*c},p=Math.hypot(u.x-e.was.x,u.y-e.was.y),h=Math.atan2(-(u.y-e.was.y),u.x-e.was.x),_=Math.min(12,Math.max(1,Math.round(p/(9*d))));for(let r=1;r<=_;r++)n.bits.add({ramp:l,x:e.was.x+(u.x-e.was.x)*r/_,y:e.was.y+(u.y-e.was.y)*r/_,z:14+Math.sin(Math.PI*o)*40,turn:a===`root`?f(0,t):h,alpha:.85,...W(a,d)});e.was=u}return!h&&m>=1&&(h=!0,u?.()),m<1.45},end:()=>{h||u?.()}})}var K=e=>({x:e.x+f(0,e.w),y:e.y+e.h*f(.35,1)}),q=e=>({x:e.x+e.w/2,y:e.y+e.h/2});function J(n,r,i,a){n.flare(q(r),i,r.w*(.8+a*.5),.35+a*.4,.8),n.many(8+a*26,()=>({kind:i===`root`?`leaf`:i===`water`?`water`:Math.random()<.4?`glow`:`spark`,ramp:i===`steel`?`light`:e[i],...K(r),z:6,vx:f(-10,10),vy:f(-95,-35),vz:f(10,70),drag:.8,size:(i===`root`?f(8,12):i===`water`?f(6,11):f(4,9))*n.scale,long:i===`root`?1.9:1.7,turn:i===`root`?f(0,t):Math.PI/2,spin:i===`root`?f(-3,3):0,life:f(.55,1.1),wait:f(.001,.25),alpha:.9}))}function Y(e,n,r){let i=q(n);e.many(7+r*24,()=>{let a=f(0,t),o=f(30,120+r*160);return{kind:`water`,ramp:`wine`,x:i.x+f(-.3,.3)*n.w,y:i.y+f(-.2,.3)*n.h,z:6,vx:Math.cos(a)*o,vy:Math.sin(a)*o*.6+40,vz:f(60,260),fall:900,size:f(5,11+r*8)*e.scale,grow:f(5,9),turn:f(0,t),life:f(.35,.75)}}),r>.4&&e.shake(r*.5)}function X(n,r,i,a,o){let s=i/84;if(o)n.flare(r,`steel`,200*s,.9,.4),n.ring(r,`steel`,190*s,0,.6),n.many(30,()=>{let e=n.rim(r,i),[t,a]=[e.x-r.x,e.y-r.y];return{kind:`spark`,ramp:`fire`,...e,z:8,vx:t*f(1,4),vy:a*f(1,4),vz:f(60,260),fall:1300,bounce:.3,size:f(3,5)*s,life:f(.25,.6),streak:!0}});else{n.flare(r,a,220*s,.6,.9);for(let[i,o]of[250,190].entries())n.bits.add({kind:`ring`,ramp:e[a],...r,z:2,size:o*s,grow:96*s,turn:f(0,t),life:.5,wait:.001+i*.12,alpha:.9});Z(n,r,i,a,.7,.3)}}function Z(n,r,i,a,o,s=0,c=12+o*34,l=e[a]){let u=i/84,d=a===`fire`||a===`rot`;n.many(c,()=>({kind:d?`flame`:a===`root`?`leaf`:a===`water`?`water`:`spark`,ramp:l,...n.rim(r,i),z:6,vx:f(-8,8),vy:f(-120,-50)*u,vz:f(20,90),drag:.7,size:(d?f(14,24):a===`root`?f(8,13):a===`water`?f(8,14):4.5)*u,long:a===`root`?1.9:1.7,turn:a===`root`?f(0,t):Math.PI/2,spin:a===`root`?f(-3,3):0,life:f(.35,.8),wait:s+f(.001,.3),alpha:.9}))}function ae(e,n,r,i,a,o){let s=r/84;i?(e.flare(n,a,180*s,.25+o*.4,.7),Z(e,n,r,a,o)):e.many(6+o*12,()=>({kind:`smoke`,ramp:`murk`,...e.rim(n,r),z:8,vx:f(-14,14),vy:f(18,60)*s,drag:.8,size:f(16,28)*s,grow:f(30,46)*s,turn:f(0,t),spin:f(-1.5,1.5),life:f(.5,1),wait:f(.001,.2),alpha:.8}))}function oe(n,r,i,a,o){let s=i/84,c=Math.min(1,Math.abs(o)/8);c>.6&&(n.dim(.5,.7),n.shake(c*.7)),n.flare(r,a,(240+c*260)*s,.6+c*.4,.9),n.ring(r,e[a],(210+c*240)*s,0,.8);let l=28+Math.round(c*22);n.many(l,n=>{let i=n/l*t,u=(o>0?118:74)*s,d=(o>0?-52:90+c*170)*s,p=190*s;return{kind:`spark`,ramp:e[a],x:r.x+Math.cos(i)*u,y:r.y+Math.sin(i)*u,z:6,vx:Math.cos(i)*d-Math.sin(i)*p,vy:Math.sin(i)*d+Math.cos(i)*p,drag:1.4,size:f(4,6.5)*s,life:f(.45,.8),streak:!0}}),Z(n,r,i,a,.35+c*.6,.1)}var Q=1050;function se(n,r,i,a,o){let s=n.scale;n.dim(.55,o+.35);let c=L(i);c&&B(n,r,i,a,Q,o);let l=-o*Q,u=!1;n.start({step:o=>{let d=Math.max(0,l);if(l+=o*Q,l<=0)return!0;u||(u=!0,n.shake(1),n.flare(r,i,a*1.1,1,a/Q+.5),c||n.ring(r,`dust`,a*1.7,0,.6));let p=Math.min(c?7:44,Math.round(t*l/(26*s)));return n.many(p,()=>{let n=f(0,t),a=f(d,l),o={ramp:e[i],x:r.x+Math.cos(n)*a,y:r.y+Math.sin(n)*a,z:f(4,20),vx:Math.cos(n)*260,vy:Math.sin(n)*260,vz:f(20,120),drag:3,turn:-n};return i===`fire`||i===`rot`||i===`light`?{...o,kind:i===`rot`?`chip`:i===`fire`?`spark`:`glow`,x:r.x+Math.cos(n)*l,y:r.y+Math.sin(n)*l,size:(i===`light`?f(14,30):f(5,11))*s,vx:Math.cos(n)*f(200,700),vy:Math.sin(n)*f(200,700),vz:f(120,380),streak:i===`fire`,alpha:i===`light`?.5:1,life:f(.4,.9)}:i===`water`?{...o,kind:`water`,x:r.x+Math.cos(n)*l,y:r.y+Math.sin(n)*l,size:f(5,12)*s,vx:Math.cos(n)*Q*1.2,vy:Math.sin(n)*Q*1.2,vz:f(120,380),fall:1200,life:f(.25,.45)}:i===`root`?{...o,kind:`leaf`,size:f(10,17)*s,long:1.9,spin:f(-6,6),fall:200,life:f(.5,1)}:{...o,kind:Math.random()<.35?`glow`:`spark`,size:f(6,12)*s,streak:!0,life:f(.25,.5)}}),l<a}})}function ce(e,t,n,r,i){let a=Math.hypot(n,r);i?(e.dim(.45,2.4),e.flare(t,`light`,Math.max(n,r)*.75,1,3.2),B(e,t,`light`,a,780,0),U(e,t,a,2.9),e.many(46,()=>({kind:`glow`,ramp:`light`,x:f(0,n),y:r*f(.3,1.05),z:10,vx:f(-14,14),vy:f(-90,-30),vz:f(0,30),drag:.2,size:f(8,24)*e.scale,life:f(1.1,2.3),wait:f(.15,1.1),alpha:.6}))):(e.dim(.5,2.2),H(e,t,a,1.15))}function le(n,r,i,a){n.flare(r,a,i,.8,.8);let o=620*Math.max(.7,n.scale);V(n,r,e[a],i*.85,o),a===`root`&&n.many(26,()=>{let e=f(0,t),i=o*f(.7,1.05);return{kind:`leaf`,ramp:`leaf`,x:r.x+Math.cos(e)*24,y:r.y+Math.sin(e)*24,z:12,vx:Math.cos(e)*i,vy:Math.sin(e)*i,vz:f(20,90),drag:1.1,fall:120,size:f(9,16)*n.scale,long:1.9,turn:-e,spin:f(-5,5),life:f(.5,.95)}})}function ue(e,n,r,i,a){let o=r/84;a?(e.dim(.45,.5),e.flare(n,`rot`,300*o,.8,1),e.many(20,()=>{let i=e.rim(n,r),[a,s]=[i.x-n.x,i.y-n.y];return{kind:`smoke`,ramp:`murk`,...i,z:2,vx:a*f(.6,1.6),vy:s*f(.6,1.6),drag:2.4,size:f(34,58)*o,grow:f(26,44)*o,turn:f(0,t),spin:f(-.8,.8),life:f(.7,1.3),alpha:.85}}),Z(e,n,r,`rot`,.9,0,34,`murk`),i!==`rot`&&Z(e,n,r,i,.3,.35)):X(e,n,r,`light`,!1)}function de(e,n,r,i){let a=r/84;e.flare(n,i,130*a,.5,.3),e.sparks(n,`light`,14,300),e.many(9,()=>{let e=f(0,t),r=f(60,230)*a;return{kind:`spark`,ramp:`light`,...n,z:8,vx:Math.cos(e)*r,vy:Math.sin(e)*r,vz:f(90,260),fall:1e3,bounce:.4,size:f(5,9)*a,life:f(.35,.7)}})}function fe(t,n,r,i){let a=r/84;t.flare(n,i,260*a,.7,.7),t.ring(n,e[i],230*a,0,.7),Z(t,n,r,i,.5)}function $(e,t,n,{from:r,fan:i,to:a,wide:o},s){let c=n.length,l=n.map((e,n)=>{let r=document.createElement(`img`);r.className=`spilled`,r.alt=``,r.src=e,r.referrerPolicy=`no-referrer`,r.style.width=`${o}px`,r.style.opacity=`0`,t.append(r);let a=n-(c-1)/2;return{el:r,late:n*.07,done:!1,lies:{x:i.x+a*o*.72,y:i.y+a*a*o*.035,rot:a*5}}}),u=.26,d=a?.26:0,f=0;e.start({step:e=>{f+=e;let t=!1;return l.forEach(({el:e,late:n,lies:i,...o},c)=>{let p=f-n,m=1-(1-Math.min(1,Math.max(0,p/u)))**3,h=a?Math.min(1,Math.max(0,(p-u-.5)/d))**2:0,g=a??i,_=r.x+(i.x-r.x)*m+(g.x-i.x)*h,v=r.y+(i.y-r.y)*m+(g.y-i.y)*h,y=(.4+.6*m)*(1-.65*h);if(e.style.transform=`translate(${_}px, ${v}px) translate(-50%, -50%) rotate(${i.rot*m}deg) scale(${y})`,e.style.opacity=String(Math.min(1,m*3)*(1-h*h)),p<.76+d){t=!0;return}e.style.opacity=`0`;let b=l[c];!o.done&&b&&(b.done=!0,s?.(c,i))}),t},end:()=>{for(let{el:e}of l)e.remove()}})}function pe(e,t,n){let r=12+n*26;e.many(r,()=>({kind:`water`,ramp:`bile`,...K(t),z:6,vx:f(-8,8),vy:f(14,70),size:f(7,13)*e.scale,grow:-3,long:1.8,turn:Math.PI/2,life:f(.5,1),wait:f(.001,.3)})),e.smoke(q(t),`rot`,8,40*e.scale,{ramp:`bile`,alpha:.55,life:1})}function me(e,t,n,r){let i={x:t/2,y:n/2},a=Math.max(t,n);r?(e.dim(.5,1.3),e.flare({x:t*.8,y:n*.12},`water`,a*.7,.55,1.8)):e.flare({x:i.x,y:n*.1},`light`,a*.95,.9,1.8)}function he(e,t,n,r){e.dim(.35+r*.25,.55);let i=0,a=0,o=!1;e.start({step:s=>{i+=s;let c=t();if(!c||i>.95)return!1;if(i<.18)return!0;for(o||(o=!0,e.flare(c,n,c.w*(2.6+r),.5+r*.4,.9)),a+=s*(50+r*70);a>=1;a--)Z(e,c,c.w,n,0,0,1);return!0}})}function ge(e,t){let n=q(t);e.dim(.35,.8),e.flare(n,`light`,t.w*1.5,.9,1.5),e.ring(n,`light`,t.w*1.3,.25,.6),e.many(34,()=>({kind:Math.random()<.3?`glow`:`spark`,ramp:`light`,x:t.x+f(0,t.w),y:t.y-f(30,90)*e.scale,z:10,vx:f(-8,8),vy:f(50,120)*e.scale,size:f(5,10)*e.scale,long:1.6,turn:-Math.PI/2,life:f(.5,1),wait:f(.001,.5)}))}function _e(e,n,r){e.flare(q(n),`water`,n.w*1.3,.8+r*.2,.7),e.ring(q(n),`frost`,n.w*.9,0,.6),e.many(40+r*40,()=>{let r=K(n),i=f(0,t),a=f(90,260)*e.scale;return{kind:`spark`,ramp:`frost`,...r,z:8,vx:Math.cos(i)*a,vy:Math.sin(i)*a,drag:4,size:f(6,11)*e.scale,life:f(.2,.5),wait:f(.001,.35),streak:!0}})}function ve(e,n,r,i){let a=q(n),o=Math.min(Math.max(r,i)*.55,620);e.dim(.4,.8),e.flare(a,`water`,o,.7,1.3),e.many(90,n=>{let r=n/90*t*3,i=o*(.45+.55*n/90),s=.8;return{kind:`spark`,ramp:`frost`,x:a.x+Math.cos(r)*i,y:a.y+Math.sin(r)*i,z:8,vx:(-Math.cos(r)*i*.9-Math.sin(r)*220)/s,vy:(-Math.sin(r)*i*.9+Math.cos(r)*220)/s,size:f(5,9)*e.scale,life:s,wait:.001+n/90*.3,streak:!0}})}export{_ as COIN_LANDS,h as THROW,Q as WAVE,ve as again,X as bind,ae as change,_e as charge,de as crack,ge as crown,ce as ending,Y as harm,J as heal,oe as invoke,he as loom,pe as poison,ue as raise,le as rally,N as rollDice,me as sky,$ as spill,G as stream,P as tossCoins,fe as turned,se as wave};