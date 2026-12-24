import{C as e,D as t,E as n,RAMP as r,S as i,T as a,TAU as o,_ as s,a as c,b as l,c as u,d,f,g as p,h as m,i as h,l as g,m as _,n as v,o as y,p as b,r as ee,rnd as x,s as te,u as ne,v as re,w as S,x as ie,y as ae}from"./layer-CgC84KvS.js";var C=.95,w=.78,T=C*w,E=1.15,D=.3,oe=`#e9e0cb`,O=`#2a211a`,k=`#b9ad92`,A=`
varying vec2 vUv;
varying vec3 vN;
varying vec3 vAt;
void main() {
  vUv = uv;
  vN = normalize(mat3(modelMatrix) * normal);
  vec4 at = modelMatrix * vec4(position, 1.0);
  vAt = at.xyz;
  gl_Position = projectionMatrix * viewMatrix * at;
}`,se=`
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
}`,ce=`
precision highp float;
uniform float uShown;
varying vec2 vUv;
void main() {
  float r = length(vUv - 0.5) * 2.0;
  gl_FragColor = vec4(0.0, 0.0, 0.0, uShown * 0.62 * smoothstep(1.0, 0.25, r));
}`,j={transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,premultipliedAlpha:!0};function M(e,t,n){let r=document.createElement(`canvas`);r.width=e*96,r.height=t*96;let i=r.getContext(`2d`);if(i){i.fillStyle=oe,i.fillRect(0,0,r.width,r.height),i.textAlign=`center`,i.textBaseline=`middle`;for(let r=0;r<e*t;r++)i.save(),i.translate(r%e*96+48,Math.floor(r/e)*96+48),n(i,r,96),i.restore()}let a=new re(r);return a.colorSpace=``,a}var N=(e,n)=>new t().fromBufferAttribute(e.getAttribute(`position`),n);function le(e,n,r,i){let a=new l(e,0),s=a.getAttribute(`uv`),[c,u]=[5,4],d=Array.from({length:20},(e,n)=>{let[r,i,l]=[0,1,2].map(e=>N(a,n*3+e)),d=new t().add(r).add(i).add(l).divideScalar(3);return[0,1,2].forEach(e=>{let t=o/4+e*o/3;s.setXY(n*3+e,(n%c+.5+Math.cos(t)*.5)/c,1-(Math.floor(n/c)+.56-Math.sin(t)*.5)/u)}),{out:d.clone().normalize(),up:r.clone().sub(d).normalize()}});return{geo:a,skin:M(c,u,(e,t,a)=>{let s=t===i?r:(t*7+3)%n+1;e.translate(0,a*.06),e.strokeStyle=k,e.lineWidth=a*.07,e.beginPath();for(let t=0;t<3;t++){let n=-o/4+t*o/3;e.lineTo(Math.cos(n)*a*.5,Math.sin(n)*a*.5)}e.closePath(),e.stroke(),e.fillStyle=O,e.font=`700 ${a*(s>99?.24:s>9?.34:.4)}px "Barlow Condensed", "Barlow", sans-serif`,e.fillText(String(s),0,a*.02),(s===6||s===9)&&e.fillRect(-a*.09,a*.17,a*.18,a*.03)}),faces:d}}var ue=[[[0,0]],[[-1,-1],[1,1]],[[-1,-1],[0,0],[1,1]],[[-1,-1],[1,1],[-1,1],[1,-1]],[[-1,-1],[1,1],[-1,1],[1,-1],[0,0]],[[-1,-1],[1,1],[-1,1],[1,-1],[-1,0],[1,0]]],P=[1,6,2,5,3,4];function F(e,t,n){if(t===1){e.beginPath();for(let t=0;t<8;t++){let r=t*o/8-o/4,i=n*(t%2?.1:.34);e.lineTo(Math.cos(r)*i,Math.sin(r)*i)}e.fill()}else if(t===2){e.strokeStyle=O,e.lineWidth=n*.075,e.lineCap=`round`;for(let t of[0,o/2]){e.beginPath();for(let r=0;r<=1;r+=.05){let i=t+r*o*.8;e.lineTo(Math.cos(i)*n*.33*r,Math.sin(i)*n*.33*r)}e.stroke()}}}function I(e,n){let r=new s(e,e,e),i=r.getAttribute(`uv`),a=Array.from({length:6},(e,n)=>{let a=[0,1,2,3].map(e=>N(r,n*4+e)),o=new t;for(let e of a)o.add(e);let s=new t().subVectors(a[0],a[2]).normalize();for(let e=0;e<4;e++)i.setX(n*4+e,(i.getX(n*4+e)+n)/6);return{out:o.normalize(),up:s}});return{geo:r,skin:M(6,1,(e,t,r)=>{if(e.strokeStyle=k,e.lineWidth=r*.08,e.strokeRect(-r/2,-r/2,r,r),e.fillStyle=O,n)F(e,P[t]??0,r);else for(let[n,i]of ue[(P[t]??1)-1]??[])e.beginPath(),e.arc(n*r*.25,i*r*.25,r*.085,0,o),e.fill()}),faces:a}}function L(e){let n=new ae(e,e,e*.16,40),r=n.getAttribute(`uv`),i=n.getAttribute(`normal`);for(let e=0;e<r.count;e++){let t=i.getY(e);Math.abs(t)<.5?r.setXY(e,2.5/3,.5):r.setX(e,(r.getX(e)+(t>0?0:1))/3)}let a=M(3,1,(e,t,n)=>{if(e.strokeStyle=O,e.fillStyle=O,t===2){e.fillStyle=k,e.fillRect(-n/2,-n/2,n,n);return}let r=e.createRadialGradient(-n*.08,-n*.1,n*.05,0,0,n*.5);r.addColorStop(0,`#efe7d4`),r.addColorStop(.72,`#d3c7ab`),r.addColorStop(.8,`#8f8264`),r.addColorStop(.84,`#e6dcc4`),r.addColorStop(1,`#b5a888`),e.fillStyle=r,e.fillRect(-n/2,-n/2,n,n),e.fillStyle=O,e.rotate(o/4),t===0?(e.beginPath(),e.moveTo(0,-n*.27),e.lineTo(n*.18,0),e.lineTo(0,n*.27),e.lineTo(-n*.18,0),e.fill()):(e.lineWidth=n*.09,e.beginPath(),e.arc(0,0,n*.18,0,o),e.stroke())}),s=new t(0,0,-1);return{geo:n,skin:a,faces:[{out:new t(0,1,0),up:s},{out:new t(0,-1,0),up:s}]}}function R({out:e,up:n},r){let i=new t().crossVectors(n,e),a=new ie().makeBasis(i,n,e),o=new S().setFromRotationMatrix(a.transpose());return new S().setFromAxisAngle(new t(0,0,1),r).multiply(o)}function z(t,n,r,o,s,c){let l={value:0},u=new a({...j,vertexShader:A,fragmentShader:se,uniforms:{uSkin:{value:n.skin},uShown:l}}),d=new a({...j,vertexShader:A,fragmentShader:ce,uniforms:{uShown:l}}),f=new i(n.geo,u),p=new i(new e(1,1),d);f.renderOrder=61,p.renderOrder=60,f.visible=p.visible=!1,t.scene.add(p,f);let m=-o,h=[...c];t.start({step:e=>{if(m+=e,m<0)return!0;let n=Math.min(1,m/C),{x:i,y:a,z:o,turn:c}=s(n);f.visible=p.visible=!0,f.position.set(i,-a,o+r*.6),f.quaternion.copy(c),p.position.set(i+r*.12+o*.28,-(a+r*.2+o*.42),1),p.scale.setScalar(r*3+o*.5);let u=Math.max(0,(m-C-E)/D);for(l.value=Math.min(1,m*14)*Math.max(0,1-u);h.length&&n>=(h[0]??1);){h.shift();let e=h.length?.5:.25;t.smoke({x:i,y:a+r*.4},`steel`,3,26*t.scale,{alpha:e,life:.5})}return u<1},end:()=>{t.scene.remove(f,p),n.geo.dispose(),n.skin.dispose(),p.geometry.dispose(),u.dispose(),d.dispose()}})}function B(e,n,r,i,a,o){let s=34*Math.max(.8,e.scale);a.forEach((c,l)=>{let u={x:r.x+(l-(a.length-1)/2)*s*2.6,y:r.y},[d,f]=[u.x-n.x,u.y-n.y],p=Math.hypot(d,f)||1,m={x:u.x-d/p*230,y:u.y-f/p*230},h=i===6||i===`planar`,g=h?Math.max(0,P.indexOf(c)):Math.floor(x(0,20)),_=h?I(s*1.25,i===`planar`):le(s,i,c,g),v=R(_.faces[g]??{out:new t(0,0,1),up:new t(0,1,0)},x(-.25,.25)),y=new t(f/p,d/p,0).normalize(),b=new S;z(e,_,s,o+l*.07,t=>{let n=1-(1-t)**2.2,r=t<.4?90*(1-((t-.05)/.35)**2):t<.68?34*(1-((t-.54)/.14)**2):t<.84?9*(1-((t-.76)/.08)**2):0;return b.setFromAxisAngle(y,-(1-n)*11),{x:m.x+(u.x-m.x)*n,y:m.y+(u.y-m.y)*n,z:Math.max(0,r)*e.scale,turn:b.clone().multiply(v)}},[.4,.68,.84])})}function V(e,n,r,i,a){let s=32*Math.max(.8,e.scale);i.forEach((c,l)=>{let u={x:r.x+(l-(i.length-1)/2)*s*2.5,y:r.y},d=L(s),f=d.faces[+!c];if(!f)return;let p=R(f,x(-.3,.3)),m={x:u.x+(n.x-u.x)*.7,y:u.y+(n.y-u.y)*.7},h=new t(1,x(-.25,.25),0).normalize(),g=new S;z(e,d,s,a+l*.09,t=>{let n=Math.min(1,t/w),r=Math.max(0,(t-w)/.21999999999999997),i=1720*n*(1-n)+(r?56*r*(1-r):0),a=(1-n)*o*4+Math.sin(r*16)*.22*(1-r);return g.setFromAxisAngle(h,a),{x:m.x+(u.x-m.x)*n,y:m.y+(u.y-m.y)*n,z:i*e.scale,turn:g.clone().multiply(p)}},[w])})}var H=`
varying vec2 vMat;
void main() {
  vec4 at = modelMatrix * vec4(position, 1.0);
  vMat = at.xy;
  gl_Position = projectionMatrix * viewMatrix * at;
}`,U=`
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
}`,W={water:{kind:0,ramp:`water`,smoke:`water`,long:420},fire:{kind:1,ramp:`fire`,smoke:`soot`,long:250},rot:{kind:2,ramp:`blight`,smoke:`murk`,long:460},light:{kind:3,ramp:`light`,smoke:`light`,long:420},dusk:{kind:4,ramp:`soot`,smoke:`soot`,long:1},sun:{kind:5,ramp:`light`,smoke:`light`,long:1}},de=e=>e in W;function G(t,r,o,{size:s,reach:c,wait:l,ramp:u,course:d}){let f=W[o],m={x:0,y:1,z:1},h={value:0},g=new a({vertexShader:H,fragmentShader:U,transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,premultipliedAlpha:!0,uniforms:{uNoise:t.shared.uNoise,uRamps:t.shared.uRamps,uKind:{value:f.kind},uRows:{value:new n(p(u??f.ramp),p(f.smoke))},uFrom:{value:new n(r.x,-r.y)},uFront:{value:m},uReach:{value:c},uTime:h,uScale:{value:t.scale}}}),_=new i(new e(1,1),g);_.renderOrder=20,_.visible=!1,_.position.set(r.x,-r.y,2),_.scale.setScalar(s),t.scene.add(_);let v=-l;t.start({step:e=>{if(v+=e,v<0)return!0;_.visible=!0,h.value=v;let n=d(v);return m.x=n.front,m.y=Math.min(m.x+1,f.long*t.scale+m.x*.25),m.z=n.left,n.left>0},end:()=>{t.scene.remove(_),_.geometry.dispose(),g.dispose()}})}var K=(e,t)=>n=>({front:n*t,left:Math.max(0,1-Math.max(0,n-e/t*.7)/.5)});function q(e,t,n,r,i,a){G(e,t,n,{size:r*2.4,reach:1e6,wait:a,course:K(r,i)})}function fe(e,t,n,r,i){G(e,t,`light`,{size:r*2,reach:r,wait:0,ramp:n,course:K(r,i)})}function pe(e,t,n,r){G(e,t,`dusk`,{size:n*2,reach:n,wait:0,course:e=>({front:n*(1-Math.max(0,1-e/r)**2),left:Math.max(0,1-Math.max(0,e-r-.5)/.6)})})}function me(e,t,n,r){G(e,t,`sun`,{size:n*2,reach:n,wait:0,course:e=>({front:n,left:e>=r?0:Math.max(.001,Math.min(1,e/.35)*Math.min(1,(r-e)/.9))})})}function he(e,t){switch(e){case`fire`:return{kind:`flame`,size:x(22,32)*t,grow:8,life:.26,long:1.4};case`rot`:return Math.random()<.35?{kind:`flame`,size:x(16,24)*t,grow:10,life:.3,long:1.4,alpha:.5}:{kind:`smoke`,ramp:`murk`,size:x(20,30)*t,grow:40*t,life:.5,alpha:.85};case`water`:return{kind:`water`,size:x(17,25)*t,grow:6,life:.3,long:1.6};case`root`:return{kind:`leaf`,size:x(11,16)*t,life:.45,long:1.9,fall:60};default:return{kind:`glow`,size:x(28,38)*t,grow:8,life:.28}}}function ge(e,t,n,i,{n:a,wait:s,time:c,ramp:l=r[i],hit:u}){let d=e.scale,f=Array.from({length:a},(e,n)=>({late:n/Math.max(1,a)*.45,side:(n%2?1:-1)*x(.05,.17),was:t})),p=-s/c,m=!1;e.start({step:r=>{p+=r/c;let a=n(),[s,h]=[a.x-t.x,a.y-t.y];for(let n of f){let r=p-n.late;if(r<=0||r>1)continue;let a=r*r*(3-2*r),c=Math.sin(Math.PI*a)*n.side,u={x:t.x+s*a-h*c,y:t.y+h*a+s*c},f=Math.hypot(u.x-n.was.x,u.y-n.was.y),m=Math.atan2(-(u.y-n.was.y),u.x-n.was.x),g=Math.min(12,Math.max(1,Math.round(f/(9*d))));for(let t=1;t<=g;t++)e.bits.add({ramp:l,x:n.was.x+(u.x-n.was.x)*t/g,y:n.was.y+(u.y-n.was.y)*t/g,z:14+Math.sin(Math.PI*a)*40,turn:i===`root`?x(0,o):m,alpha:.85,...he(i,d)});n.was=u}return!m&&p>=1&&(m=!0,u?.()),p<1.45},end:()=>{m||u?.()}})}var J=e=>({x:e.x+x(0,e.w),y:e.y+e.h*x(.35,1)}),Y=e=>({x:e.x+e.w/2,y:e.y+e.h/2});function _e(e,t,n,i){e.flare(Y(t),n,t.w*(.8+i*.5),.35+i*.4,.8),e.many(8+i*26,()=>({kind:n===`root`?`leaf`:n===`water`?`water`:Math.random()<.4?`glow`:`spark`,ramp:n===`steel`?`light`:r[n],...J(t),z:6,vx:x(-10,10),vy:x(-95,-35),vz:x(10,70),drag:.8,size:(n===`root`?x(8,12):n===`water`?x(6,11):x(4,9))*e.scale,long:n===`root`?1.9:1.7,turn:n===`root`?x(0,o):Math.PI/2,spin:n===`root`?x(-3,3):0,life:x(.55,1.1),wait:x(.001,.25),alpha:.9}))}function ve(e,t,n){let r=Y(t);e.many(7+n*24,()=>{let i=x(0,o),a=x(30,120+n*160);return{kind:`water`,ramp:`wine`,x:r.x+x(-.3,.3)*t.w,y:r.y+x(-.2,.3)*t.h,z:6,vx:Math.cos(i)*a,vy:Math.sin(i)*a*.6+40,vz:x(60,260),fall:900,size:x(5,11+n*8)*e.scale,grow:x(5,9),turn:x(0,o),life:x(.35,.75)}}),n>.4&&e.shake(n*.5)}function X(e,t,n,i,a){let s=n/84;if(a)e.flare(t,`steel`,200*s,.9,.4),e.ring(t,`steel`,190*s,0,.6),e.many(30,()=>{let r=e.rim(t,n),[i,a]=[r.x-t.x,r.y-t.y];return{kind:`spark`,ramp:`fire`,...r,z:8,vx:i*x(1,4),vy:a*x(1,4),vz:x(60,260),fall:1300,bounce:.3,size:x(3,5)*s,life:x(.25,.6),streak:!0}});else{e.flare(t,i,220*s,.6,.9);for(let[n,a]of[250,190].entries())e.bits.add({kind:`ring`,ramp:r[i],...t,z:2,size:a*s,grow:96*s,turn:x(0,o),life:.5,wait:.001+n*.12,alpha:.9});Z(e,t,n,i,.7,.3)}}function Z(e,t,n,i,a,s=0,c=12+a*34,l=r[i]){let u=n/84,d=i===`fire`||i===`rot`;e.many(c,()=>({kind:d?`flame`:i===`root`?`leaf`:i===`water`?`water`:`spark`,ramp:l,...e.rim(t,n),z:6,vx:x(-8,8),vy:x(-120,-50)*u,vz:x(20,90),drag:.7,size:(d?x(14,24):i===`root`?x(8,13):i===`water`?x(8,14):4.5)*u,long:i===`root`?1.9:1.7,turn:i===`root`?x(0,o):Math.PI/2,spin:i===`root`?x(-3,3):0,life:x(.35,.8),wait:s+x(.001,.3),alpha:.9}))}function ye(e,t,n,r,i,a){let s=n/84;r?(e.flare(t,i,180*s,.25+a*.4,.7),Z(e,t,n,i,a)):e.many(6+a*12,()=>({kind:`smoke`,ramp:`murk`,...e.rim(t,n),z:8,vx:x(-14,14),vy:x(18,60)*s,drag:.8,size:x(16,28)*s,grow:x(30,46)*s,turn:x(0,o),spin:x(-1.5,1.5),life:x(.5,1),wait:x(.001,.2),alpha:.8}))}function be(e,t,n,i,a){let s=n/84,c=Math.min(1,Math.abs(a)/8);c>.6&&(e.dim(.5,.7),e.shake(c*.7)),e.flare(t,i,(240+c*260)*s,.6+c*.4,.9),e.ring(t,r[i],(210+c*240)*s,0,.8);let l=28+Math.round(c*22);e.many(l,e=>{let n=e/l*o,u=(a>0?118:74)*s,d=(a>0?-52:90+c*170)*s,f=190*s;return{kind:`spark`,ramp:r[i],x:t.x+Math.cos(n)*u,y:t.y+Math.sin(n)*u,z:6,vx:Math.cos(n)*d-Math.sin(n)*f,vy:Math.sin(n)*d+Math.cos(n)*f,drag:1.4,size:x(4,6.5)*s,life:x(.45,.8),streak:!0}}),Z(e,t,n,i,.35+c*.6,.1)}var Q=1050;function xe(e,t,n,i,a){let s=e.scale;e.dim(.55,a+.35);let c=de(n);c&&q(e,t,n,i,Q,a);let l=-a*Q,u=!1;e.start({step:a=>{let d=Math.max(0,l);if(l+=a*Q,l<=0)return!0;u||(u=!0,e.shake(1),e.flare(t,n,i*1.1,1,i/Q+.5),c||e.ring(t,`dust`,i*1.7,0,.6));let f=Math.min(c?7:44,Math.round(o*l/(26*s)));return e.many(f,()=>{let e=x(0,o),i=x(d,l),a={ramp:r[n],x:t.x+Math.cos(e)*i,y:t.y+Math.sin(e)*i,z:x(4,20),vx:Math.cos(e)*260,vy:Math.sin(e)*260,vz:x(20,120),drag:3,turn:-e};return n===`fire`||n===`rot`||n===`light`?{...a,kind:n===`rot`?`chip`:n===`fire`?`spark`:`glow`,x:t.x+Math.cos(e)*l,y:t.y+Math.sin(e)*l,size:(n===`light`?x(14,30):x(5,11))*s,vx:Math.cos(e)*x(200,700),vy:Math.sin(e)*x(200,700),vz:x(120,380),streak:n===`fire`,alpha:n===`light`?.5:1,life:x(.4,.9)}:n===`water`?{...a,kind:`water`,x:t.x+Math.cos(e)*l,y:t.y+Math.sin(e)*l,size:x(5,12)*s,vx:Math.cos(e)*Q*1.2,vy:Math.sin(e)*Q*1.2,vz:x(120,380),fall:1200,life:x(.25,.45)}:n===`root`?{...a,kind:`leaf`,size:x(10,17)*s,long:1.9,spin:x(-6,6),fall:200,life:x(.5,1)}:{...a,kind:Math.random()<.35?`glow`:`spark`,size:x(6,12)*s,streak:!0,life:x(.25,.5)}}),l<i}})}function Se(e,t,n,r,i){let a=Math.hypot(n,r);i?(e.dim(.45,2.4),e.flare(t,`light`,Math.max(n,r)*.75,1,3.2),q(e,t,`light`,a,780,0),me(e,t,a,2.9),e.many(46,()=>({kind:`glow`,ramp:`light`,x:x(0,n),y:r*x(.3,1.05),z:10,vx:x(-14,14),vy:x(-90,-30),vz:x(0,30),drag:.2,size:x(8,24)*e.scale,life:x(1.1,2.3),wait:x(.15,1.1),alpha:.6}))):(e.dim(.5,2.2),pe(e,t,a,1.15))}function Ce(e,t,n,i){e.flare(t,i,n,.8,.8);let a=620*Math.max(.7,e.scale);fe(e,t,r[i],n*.85,a),i===`root`&&e.many(26,()=>{let n=x(0,o),r=a*x(.7,1.05);return{kind:`leaf`,ramp:`leaf`,x:t.x+Math.cos(n)*24,y:t.y+Math.sin(n)*24,z:12,vx:Math.cos(n)*r,vy:Math.sin(n)*r,vz:x(20,90),drag:1.1,fall:120,size:x(9,16)*e.scale,long:1.9,turn:-n,spin:x(-5,5),life:x(.5,.95)}})}function $(e,t,n,r,i){let a=n/84;i?(e.dim(.45,.5),e.flare(t,`rot`,300*a,.8,1),e.many(20,()=>{let r=e.rim(t,n),[i,s]=[r.x-t.x,r.y-t.y];return{kind:`smoke`,ramp:`murk`,...r,z:2,vx:i*x(.6,1.6),vy:s*x(.6,1.6),drag:2.4,size:x(34,58)*a,grow:x(26,44)*a,turn:x(0,o),spin:x(-.8,.8),life:x(.7,1.3),alpha:.85}}),Z(e,t,n,`rot`,.9,0,34,`murk`),r!==`rot`&&Z(e,t,n,r,.3,.35)):X(e,t,n,`light`,!1)}function we(e,t,n,r){let i=n/84;e.flare(t,r,130*i,.5,.3),e.sparks(t,`light`,14,300),e.many(9,()=>{let e=x(0,o),n=x(60,230)*i;return{kind:`spark`,ramp:`light`,...t,z:8,vx:Math.cos(e)*n,vy:Math.sin(e)*n,vz:x(90,260),fall:1e3,bounce:.4,size:x(5,9)*i,life:x(.35,.7)}})}function Te(e,t,n,i){let a=n/84;e.flare(t,i,260*a,.7,.7),e.ring(t,r[i],230*a,0,.7),Z(e,t,n,i,.5)}function Ee(e,t,n,{from:r,fan:i,to:a,wide:o},s){let c=n.length,l=n.map((e,n)=>{let r=document.createElement(`img`);r.className=`spilled`,r.alt=``,r.src=e,r.referrerPolicy=`no-referrer`,r.style.width=`${o}px`,r.style.opacity=`0`,t.append(r);let a=n-(c-1)/2;return{el:r,late:n*.07,done:!1,lies:{x:i.x+a*o*.72,y:i.y+a*a*o*.035,rot:a*5}}}),u=.26,d=a?.26:0,f=0;e.start({step:e=>{f+=e;let t=!1;return l.forEach(({el:e,late:n,lies:i,...o},c)=>{let p=f-n,m=1-(1-Math.min(1,Math.max(0,p/u)))**3,h=a?Math.min(1,Math.max(0,(p-u-.5)/d))**2:0,g=a??i,_=r.x+(i.x-r.x)*m+(g.x-i.x)*h,v=r.y+(i.y-r.y)*m+(g.y-i.y)*h,y=(.4+.6*m)*(1-.65*h);if(e.style.transform=`translate(${_}px, ${v}px) translate(-50%, -50%) rotate(${i.rot*m}deg) scale(${y})`,e.style.opacity=String(Math.min(1,m*3)*(1-h*h)),p<.76+d){t=!0;return}e.style.opacity=`0`;let b=l[c];!o.done&&b&&(b.done=!0,s?.(c,i))}),t},end:()=>{for(let{el:e}of l)e.remove()}})}function De(e,t,n){let r=12+n*26;e.many(r,()=>({kind:`water`,ramp:`bile`,...J(t),z:6,vx:x(-8,8),vy:x(14,70),size:x(7,13)*e.scale,grow:-3,long:1.8,turn:Math.PI/2,life:x(.5,1),wait:x(.001,.3)})),e.smoke(Y(t),`rot`,8,40*e.scale,{ramp:`bile`,alpha:.55,life:1})}function Oe(e,t,n,r){let i={x:t/2,y:n/2},a=Math.max(t,n);r?(e.dim(.5,1.3),e.flare({x:t*.8,y:n*.12},`water`,a*.7,.55,1.8)):e.flare({x:i.x,y:n*.1},`light`,a*.95,.9,1.8)}function ke(e,t,n,r){e.dim(.35+r*.25,.55);let i=0,a=0,o=!1;e.start({step:s=>{i+=s;let c=t();if(!c||i>.95)return!1;if(i<.18)return!0;for(o||(o=!0,e.flare(c,n,c.w*(2.6+r),.5+r*.4,.9)),a+=s*(50+r*70);a>=1;a--)Z(e,c,c.w,n,0,0,1);return!0}})}function Ae(e,t){let n=Y(t);e.dim(.35,.8),e.flare(n,`light`,t.w*1.5,.9,1.5),e.ring(n,`light`,t.w*1.3,.25,.6),e.many(34,()=>({kind:Math.random()<.3?`glow`:`spark`,ramp:`light`,x:t.x+x(0,t.w),y:t.y-x(30,90)*e.scale,z:10,vx:x(-8,8),vy:x(50,120)*e.scale,size:x(5,10)*e.scale,long:1.6,turn:-Math.PI/2,life:x(.5,1),wait:x(.001,.5)}))}function je(e,t,n){e.flare(Y(t),`water`,t.w*1.3,.8+n*.2,.7),e.ring(Y(t),`frost`,t.w*.9,0,.6),e.many(40+n*40,()=>{let n=J(t),r=x(0,o),i=x(90,260)*e.scale;return{kind:`spark`,ramp:`frost`,...n,z:8,vx:Math.cos(r)*i,vy:Math.sin(r)*i,drag:4,size:x(6,11)*e.scale,life:x(.2,.5),wait:x(.001,.35),streak:!0}})}function Me(e,t,n,r){let i=Y(t),a=Math.min(Math.max(n,r)*.55,620);e.dim(.4,.8),e.flare(i,`water`,a,.7,1.3),e.many(90,t=>{let n=t/90*o*3,r=a*(.45+.55*t/90),s=.8;return{kind:`spark`,ramp:`frost`,x:i.x+Math.cos(n)*r,y:i.y+Math.sin(n)*r,z:8,vx:(-Math.cos(n)*r*.9-Math.sin(n)*220)/s,vy:(-Math.sin(n)*r*.9+Math.cos(n)*220)/s,size:x(5,9)*e.scale,life:s,wait:.001+t/90*.3,streak:!0}})}export{T as COIN_LANDS,C as THROW,Q as WAVE,Me as again,X as bind,ye as change,je as charge,v as claim,we as crack,Ae as crown,Se as ending,ee as fog,h as freeze,c as ground,y as guard,ve as harm,_e as heal,be as invoke,ke as loom,De as poison,$ as raise,Ce as rally,te as rift,B as rollDice,u as rush,g as scar,ne as sign,Oe as sky,d as slash,f as soul,Ee as spill,b as stamp,ge as stream,V as tossCoins,Te as turned,_ as ward,xe as wave,m as wound};