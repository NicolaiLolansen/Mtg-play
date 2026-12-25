import{RAMP as e,TAU as t,_ as n,a as r,b as i,c as a,d as o,f as s,g as c,h as l,i as u,l as d,m as f,n as p,o as m,p as h,r as g,rnd as _,s as v,u as y,v as b,y as x}from"./layer-CqmPAHOj.js";var S=.95,C=.78,w=S*C,ee=1.15,te=.3,T=`#e9e0cb`,E=`#2a211a`,D=`#b9ad92`,O=`
varying vec2 vUv;
varying vec3 vN;
varying vec3 vAt;
void main() {
  vUv = uv;
  vN = normalize(mat3(modelMatrix) * normal);
  vec4 at = modelMatrix * vec4(position, 1.0);
  vAt = at.xyz;
  gl_Position = projectionMatrix * viewMatrix * at;
}`,ne=`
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
}`,re=`
precision highp float;
uniform float uShown;
varying vec2 vUv;
void main() {
  float r = length(vUv - 0.5) * 2.0;
  gl_FragColor = vec4(0.0, 0.0, 0.0, uShown * 0.62 * smoothstep(1.0, 0.25, r));
}`,k={transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,premultipliedAlpha:!0};function A(e,t,n){let i=document.createElement(`canvas`);i.width=e*96,i.height=t*96;let a=i.getContext(`2d`);if(a){a.fillStyle=T,a.fillRect(0,0,i.width,i.height),a.textAlign=`center`,a.textBaseline=`middle`;for(let r=0;r<e*t;r++)a.save(),a.translate(r%e*96+48,Math.floor(r/e)*96+48),n(a,r,96),a.restore()}let o=new r(i);return o.colorSpace=``,o}var ie=(e,t)=>new x().fromBufferAttribute(e.getAttribute(`position`),t);function ae(e,n,r,i){let o=new a(e,0),s=o.getAttribute(`uv`),[c,l]=[5,4],u=Array.from({length:20},(e,n)=>{let[r,i,a]=[0,1,2].map(e=>ie(o,n*3+e)),u=new x().add(r).add(i).add(a).divideScalar(3);return[0,1,2].forEach(e=>{let r=t/4+e*t/3;s.setXY(n*3+e,(n%c+.5+Math.cos(r)*.5)/c,1-(Math.floor(n/c)+.56-Math.sin(r)*.5)/l)}),{out:u.clone().normalize(),up:r.clone().sub(u).normalize()}});return{geo:o,skin:A(c,l,(e,a,o)=>{let s=a===i?r:(a*7+3)%n+1;e.translate(0,o*.06),e.strokeStyle=D,e.lineWidth=o*.07,e.beginPath();for(let n=0;n<3;n++){let r=-t/4+n*t/3;e.lineTo(Math.cos(r)*o*.5,Math.sin(r)*o*.5)}e.closePath(),e.stroke(),e.fillStyle=E,e.font=`700 ${o*(s>99?.24:s>9?.34:.4)}px "Barlow Condensed", "Barlow", sans-serif`,e.fillText(String(s),0,o*.02),(s===6||s===9)&&e.fillRect(-o*.09,o*.17,o*.18,o*.03)}),faces:u}}var oe=[[[0,0]],[[-1,-1],[1,1]],[[-1,-1],[0,0],[1,1]],[[-1,-1],[1,1],[-1,1],[1,-1]],[[-1,-1],[1,1],[-1,1],[1,-1],[0,0]],[[-1,-1],[1,1],[-1,1],[1,-1],[-1,0],[1,0]]],j=[1,6,2,5,3,4];function se(e,n,r){if(n===1){e.beginPath();for(let n=0;n<8;n++){let i=n*t/8-t/4,a=r*(n%2?.1:.34);e.lineTo(Math.cos(i)*a,Math.sin(i)*a)}e.fill()}else if(n===2){e.strokeStyle=E,e.lineWidth=r*.075,e.lineCap=`round`;for(let n of[0,t/2]){e.beginPath();for(let i=0;i<=1;i+=.05){let a=n+i*t*.8;e.lineTo(Math.cos(a)*r*.33*i,Math.sin(a)*r*.33*i)}e.stroke()}}}function ce(e,n){let r=new u(e,e,e),i=r.getAttribute(`uv`),a=Array.from({length:6},(e,t)=>{let n=[0,1,2,3].map(e=>ie(r,t*4+e)),a=new x;for(let e of n)a.add(e);let o=new x().subVectors(n[0],n[2]).normalize();for(let e=0;e<4;e++)i.setX(t*4+e,(i.getX(t*4+e)+t)/6);return{out:a.normalize(),up:o}});return{geo:r,skin:A(6,1,(e,r,i)=>{if(e.strokeStyle=D,e.lineWidth=i*.08,e.strokeRect(-i/2,-i/2,i,i),e.fillStyle=E,n)se(e,j[r]??0,i);else for(let[n,a]of oe[(j[r]??1)-1]??[])e.beginPath(),e.arc(n*i*.25,a*i*.25,i*.085,0,t),e.fill()}),faces:a}}function le(e){let n=new m(e,e,e*.16,40),r=n.getAttribute(`uv`),i=n.getAttribute(`normal`);for(let e=0;e<r.count;e++){let t=i.getY(e);Math.abs(t)<.5?r.setXY(e,2.5/3,.5):r.setX(e,(r.getX(e)+(t>0?0:1))/3)}let a=A(3,1,(e,n,r)=>{if(e.strokeStyle=E,e.fillStyle=E,n===2){e.fillStyle=D,e.fillRect(-r/2,-r/2,r,r);return}let i=e.createRadialGradient(-r*.08,-r*.1,r*.05,0,0,r*.5);i.addColorStop(0,`#efe7d4`),i.addColorStop(.72,`#d3c7ab`),i.addColorStop(.8,`#8f8264`),i.addColorStop(.84,`#e6dcc4`),i.addColorStop(1,`#b5a888`),e.fillStyle=i,e.fillRect(-r/2,-r/2,r,r),e.fillStyle=E,e.rotate(t/4),n===0?(e.beginPath(),e.moveTo(0,-r*.27),e.lineTo(r*.18,0),e.lineTo(0,r*.27),e.lineTo(-r*.18,0),e.fill()):(e.lineWidth=r*.09,e.beginPath(),e.arc(0,0,r*.18,0,t),e.stroke())}),o=new x(0,0,-1);return{geo:n,skin:a,faces:[{out:new x(0,1,0),up:o},{out:new x(0,-1,0),up:o}]}}function ue({out:e,up:t},n){let r=new x().crossVectors(t,e),i=new s().makeBasis(r,t,e),a=new l().setFromRotationMatrix(i.transpose());return new l().setFromAxisAngle(new x(0,0,1),n).multiply(a)}function M(e,t,n,r,i,a){let o={value:0},s=new c({...k,vertexShader:O,fragmentShader:ne,uniforms:{uSkin:{value:t.skin},uShown:o}}),l=new c({...k,vertexShader:O,fragmentShader:re,uniforms:{uShown:o}}),u=new h(t.geo,s),d=new h(new f(1,1),l);u.renderOrder=61,d.renderOrder=60,u.visible=d.visible=!1,e.scene.add(d,u);let p=-r,m=[...a];e.start({step:t=>{if(p+=t,p<0)return!0;let r=Math.min(1,p/S),{x:a,y:s,z:c,turn:l}=i(r);u.visible=d.visible=!0,u.position.set(a,-s,c+n*.6),u.quaternion.copy(l),d.position.set(a+n*.12+c*.28,-(s+n*.2+c*.42),1),d.scale.setScalar(n*3+c*.5);let f=Math.max(0,(p-S-ee)/te);for(o.value=Math.min(1,p*14)*Math.max(0,1-f);m.length&&r>=(m[0]??1);){m.shift();let t=m.length?.5:.25;e.smoke({x:a,y:s+n*.4},`steel`,3,26*e.scale,{alpha:t,life:.5})}return f<1},end:()=>{e.scene.remove(u,d),t.geo.dispose(),t.skin.dispose(),d.geometry.dispose(),s.dispose(),l.dispose()}})}function de(e,t,n,r,i,a){let o=34*Math.max(.8,e.scale);i.forEach((s,c)=>{let u={x:n.x+(c-(i.length-1)/2)*o*2.6,y:n.y},[d,f]=[u.x-t.x,u.y-t.y],p=Math.hypot(d,f)||1,m={x:u.x-d/p*230,y:u.y-f/p*230},h=r===6||r===`planar`,g=h?Math.max(0,j.indexOf(s)):Math.floor(_(0,20)),v=h?ce(o*1.25,r===`planar`):ae(o,r,s,g),y=ue(v.faces[g]??{out:new x(0,0,1),up:new x(0,1,0)},_(-.25,.25)),b=new x(f/p,d/p,0).normalize(),S=new l;M(e,v,o,a+c*.07,t=>{let n=1-(1-t)**2.2,r=t<.4?90*(1-((t-.05)/.35)**2):t<.68?34*(1-((t-.54)/.14)**2):t<.84?9*(1-((t-.76)/.08)**2):0;return S.setFromAxisAngle(b,-(1-n)*11),{x:m.x+(u.x-m.x)*n,y:m.y+(u.y-m.y)*n,z:Math.max(0,r)*e.scale,turn:S.clone().multiply(y)}},[.4,.68,.84])})}function fe(e,n,r,i,a){let o=32*Math.max(.8,e.scale);i.forEach((s,c)=>{let u={x:r.x+(c-(i.length-1)/2)*o*2.5,y:r.y},d=le(o),f=d.faces[+!s];if(!f)return;let p=ue(f,_(-.3,.3)),m={x:u.x+(n.x-u.x)*.7,y:u.y+(n.y-u.y)*.7},h=new x(1,_(-.25,.25),0).normalize(),g=new l;M(e,d,o,a+c*.09,n=>{let r=Math.min(1,n/C),i=Math.max(0,(n-C)/.21999999999999997),a=1720*r*(1-r)+(i?56*i*(1-i):0),o=(1-r)*t*4+Math.sin(i*16)*.22*(1-i);return g.setFromAxisAngle(h,o),{x:m.x+(u.x-m.x)*r,y:m.y+(u.y-m.y)*r,z:a*e.scale,turn:g.clone().multiply(p)}},[C])})}var N=16,pe=`
varying vec2 vP;
uniform float uSize;
void main() {
  vP = position.xy * uSize;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,me=`
precision highp float;
uniform sampler2D uNoise;
uniform sampler2D uRamps;
uniform sampler2D uMap;
uniform sampler2D uBack;
uniform float uHasBack;
uniform float uHasMap;
uniform vec2 uRows;
/** 0 to 1 over its whole life, and the seconds it has lasted. */
uniform float uT;
uniform float uTime;
uniform float uSeed;
/** How big one pixel is. */
uniform float uPx;
/** The card's own turn, for one that lies tapped. */
uniform float uTurn;
/** Which way it goes, for what goes somewhere: turned so that up is there. */
uniform float uAim;
/** Points of a sign, and how many each of its lines skips. */
uniform vec2 uStar;
uniform float uPower;
/** The cards around it, which lie on what is on the mat: middle and half size. */
uniform vec4 uCards[${N}];
varying vec2 vP;

const float PI = 3.14159265;
float cloud(vec2 p) { return texture2D(uNoise, p + uSeed).r; }
vec3 ramp(float h) { return texture2D(uRamps, vec2(clamp(h, 0.01, 0.99), uRows.x)).rgb; }
vec3 other(float h) { return texture2D(uRamps, vec2(clamp(h, 0.01, 0.99), uRows.y)).rgb; }
vec2 turned(vec2 p, float a) { float c = cos(a), s = sin(a); return vec2(c * p.x - s * p.y, s * p.x + c * p.y); }
vec2 hash(vec2 c) { return fract(sin(vec2(dot(c, vec2(127.1, 311.7)), dot(c, vec2(269.5, 183.3))) + uSeed) * 43758.5453); }
/** Distance to the card's edge; less than 0 on the card. */
float edge(vec2 p) {
  vec2 q = abs(p) - vec2(0.46, 0.66);
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - 0.04;
}
/** 0 where another card lies. */
float bare(vec2 p) {
  float m = 1.0;
  for (int i = 0; i < ${N}; i++) {
    vec4 c = uCards[i];
    if (c.z <= 0.0) break;
    vec2 q = abs(p - c.xy) - c.zw + 0.03;
    m *= smoothstep(-uPx * 0.5, uPx * 0.5, length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - 0.03);
  }
  return m;
}
/** In over the first part of its life, out over the last. */
float span(float a, float b) { return smoothstep(0.0, a, uT) * (1.0 - smoothstep(b, 1.0, uT)); }
/** What a land does to the mat: on it, so under the card and under the others. */
vec4 land(vec4 o, float d) { return o * step(0.0, d) * bare(vP); }

// Rings running out from under the card over still water.
vec4 island(vec2 p, float d) {
  float wob = (cloud(p * 0.21 + uTime * 0.02) - 0.5) * 0.12;
  // As square as the card at first, then round.
  float r = mix(d, length(p / vec2(1.0, 1.2)) - 0.56, smoothstep(0.0, 0.3, d)) + wob;
  float run = 1.0 - (1.0 - uT) * (1.0 - uT);
  float slope = 0.0, near = 0.0;
  for (int i = 0; i < 3; i++) {
    float x = (r - run * 0.95 + float(i) * 0.19) / 0.075;
    float g = exp(-x * x) * (1.0 - float(i) * 0.24);
    slope += -x * g;
    near += g;
  }
  vec2 out_ = normalize(p / vec2(1.0, 1.25) + 1e-4);
  float lit = slope * dot(out_, vec2(-0.5, 0.86)) * 1.5;
  float film = (1.0 - smoothstep(run * 0.5, run * 0.95 + 0.02, r));
  float caustic = smoothstep(0.09, 0.0, abs(cloud(p * 0.34 + vec2(uTime * 0.05, 0.0)) - 0.5)) * film;
  float a = clamp(film * 0.36 + near * 0.3 + caustic * 0.12, 0.0, 0.8);
  a *= (1.0 - smoothstep(0.35, 1.0, uT)) * (1.0 - smoothstep(0.5, 0.95, d));
  vec3 c = ramp(0.27 + lit * 0.5 + caustic * 0.16) + max(0.0, lit - 0.4) * 0.3;
  return vec4(c * a, a);
}

// The mat cracks around it, glows from below and cools.
vec4 mountain(vec2 p, float d) {
  vec2 q = p * 0.23;
  q += (vec2(cloud(p * 0.5), cloud(p * 0.5 + 0.37)) - 0.5) * 0.07;
  float n = abs(cloud(q) - 0.5);
  float m = abs(cloud(q * 1.9 + 0.3) - 0.5);
  float front = smoothstep(0.0, 0.22, uT) * (0.62 + (cloud(p * 0.12 + 0.6) - 0.5) * 0.9);
  float in_ = 1.0 - smoothstep(front * 0.45, front, d);
  float wide = 0.034 * in_;
  float vein = max(1.0 - smoothstep(wide * 0.3, wide + 0.001, n), (1.0 - smoothstep(wide * 0.2, wide * 0.8 + 0.001, m)) * 0.75) * step(0.001, in_);
  float heat = in_ * (1.0 - smoothstep(0.12, 0.95, uT + d * 0.35));
  float glow = (1.0 - smoothstep(0.0, 0.12, n)) * heat * 0.4;
  float crust = in_ * (1.0 - smoothstep(0.03, 0.1, n)) * 0.5 * (1.0 - smoothstep(0.6, 1.0, uT));
  vec3 hot = ramp(0.2 + heat * 0.72);
  float a = vein * (1.0 - smoothstep(0.62, 1.0, uT));
  vec4 o = vec4(hot * a, a);
  o += vec4(ramp(0.42) * glow, glow * 0.25) * (1.0 - a);
  return o + vec4(other(0.08) * crust, crust) * (1.0 - o.a);
}

// Leaves come up along its edge, stand a moment and lie down again.
vec4 forest(vec2 p, float d) {
  if (d > 0.62) discard;
  const float CELL = 0.125;
  vec2 cell = floor(p / CELL);
  vec4 o = vec4(0.0);
  for (int j = -1; j <= 1; j++)
    for (int i = -1; i <= 1; i++) {
      vec2 id = cell + vec2(float(i), float(j));
      vec2 h = hash(id);
      vec2 at = (id + 0.5 + (h - 0.5) * 0.8) * CELL;
      float far = edge(at);
      if (far < -0.09 || far > 0.34 + h.x * 0.14) continue;
      float up = smoothstep(0.0, 0.2, uT - far * 0.55 - h.y * 0.08);
      up *= 1.0 - smoothstep(0.62, 0.95, uT + far * 0.35 + h.y * 0.05);
      up *= 1.0 - far * 1.2;
      vec2 out_ = at / vec2(1.0, 1.3);
      float a = atan(out_.y, out_.x) + (h.x - 0.5) * 1.7 + sin(uTime * 2.4 + h.y * 6.0) * 0.07;
      vec2 q = turned(p - at, -a) / (CELL * (0.72 + h.y * 0.35) * max(up, 0.01));
      // A leaf: two arcs meeting in a point at either end.
      float leaf = (1.0 - q.x * q.x) * 0.42 * (1.0 - q.x * 0.35) - abs(q.y);
      float in_ = smoothstep(0.0, 0.09, leaf) * step(abs(q.x), 1.0) * step(0.02, up);
      float shade = smoothstep(-0.28, 0.12, leaf) * step(abs(q.x), 1.15) * step(0.02, up) * 0.28;
      float rib = smoothstep(0.07, 0.0, abs(q.y)) * 0.12;
      float side = q.y > 0.0 ? 0.1 : -0.04;
      vec3 c = ramp(0.3 + h.x * 0.3 + side + rib + q.x * 0.07);
      o = vec4(c * in_, max(in_, shade * (1.0 - in_))) + o * (1.0 - max(in_, shade));
    }
  return o;
}

// Mist off black water, rolling out low and thinning away.
vec4 swamp(vec2 p, float d) {
  vec2 out_ = normalize(p + 1e-4);
  vec2 bend = vec2(cloud(p * 0.13 + uTime * 0.03), cloud(p * 0.13 + 0.5 - uTime * 0.02)) - 0.5;
  float n = cloud(p * 0.15 - out_ * uTime * 0.05 + bend * 0.22);
  float fine = cloud(p * 0.42 - out_ * uTime * 0.09 + bend * 0.35);
  float run = 1.0 - (1.0 - uT) * (1.0 - uT);
  float body = 1.0 - smoothstep(0.0, 0.2 + run * 0.75, d + (n - 0.5) * 0.75 + (fine - 0.5) * 0.2);
  float a = body * span(0.14, 0.3) * 0.9;
  float lit = smoothstep(0.42, 0.75, fine + (n - 0.5) * 0.6);
  vec3 c = mix(other(0.2 + n * 0.45), ramp(0.55 + fine * 0.2), lit * 0.8);
  return vec4(c * a, a);
}

// The sun finds the place: slanting light with the cloud's edge going over it.
vec4 plains(vec2 p, float d) {
  vec2 slant = turned(p, 0.5);
  float shaft = cloud(vec2(slant.x * 0.42 + uTime * 0.035, slant.y * 0.025));
  float broad = cloud(vec2(slant.x * 0.15 - uTime * 0.02, 0.4));
  float pool = 1.0 - smoothstep(0.0, 0.85, d + (broad - 0.5) * 0.35);
  float a = pool * span(0.3, 0.4) * (0.34 + smoothstep(0.33, 0.66, shaft) * 0.9);
  vec3 c = ramp(0.34 + a * 0.55);
  return vec4(c * a * 0.4, a * 0.12);
}

// A line of light runs around the card both ways, closes above it, and holds.
vec4 ward(vec2 p, float d) {
  float s = abs(atan(p.x, -p.y / 1.4)) / PI;
  float run = smoothstep(0.0, 0.34, uT) * 1.08;
  float drawn = smoothstep(run, run - 0.05, s);
  float w = max(0.012, uPx * 0.8);
  float line = exp(-pow((d - 0.045) / w, 2.0));
  float fine = exp(-pow((d - 0.135) / (w * 0.7), 2.0)) * 0.7;
  // Between the two, marks like the ones cut into a rim.
  float cut = fract(s * 17.0);
  float tall = fract(floor(s * 17.0) * 0.618);
  float mark = smoothstep(0.5 - 0.17, 0.5 - 0.1, cut) * smoothstep(0.5 + 0.17, 0.5 + 0.1, cut);
  mark *= smoothstep(0.066, 0.074, d) * smoothstep(0.09 + tall * 0.026, 0.082 + tall * 0.026, d) * 0.85;
  float tip = exp(-pow((s - run) / 0.035, 2.0)) * step(uT, 0.33);
  float shut = exp(-pow((uT - 0.36) / 0.07, 2.0));
  float halo = exp(-abs(d - 0.045) * 11.0) * (0.16 + shut * 0.4);
  // Then the light goes over the card itself, as over glass.
  float pass = p.x * 0.6 + p.y * 0.8 + 1.1 - (uT - 0.34) * 4.6;
  float sheen = exp(-pow(pass / 0.13, 2.0)) * 0.5 + exp(-pow((pass - 0.3) / 0.04, 2.0)) * 0.3;
  sheen *= step(d, 0.0) * step(0.3, uT);
  float a = (line + fine + mark + halo) * drawn + tip * line * 0.8;
  a = min(1.0, a + sheen) * (1.0 - smoothstep(0.62, 1.0, uT));
  vec3 c = ramp(0.4 + line * 0.4 + tip * 0.3 + shut * 0.2 + sheen * 0.4);
  return vec4(c * a, a * 0.62);
}

// The card freezes over: hoar on its edges, then a sheet of clear ice with cracks in it.
vec4 frost(vec2 p, float d) {
  float f1 = 9.0, f2 = 9.0;
  vec2 who = vec2(0.0), to1 = vec2(0.0);
  vec2 q = p / 0.36 + (vec2(cloud(p * 0.2), cloud(p * 0.2 + 0.4)) - 0.5) * 0.5;
  vec2 cell = floor(q);
  for (int j = -1; j <= 1; j++)
    for (int i = -1; i <= 1; i++) {
      vec2 id = cell + vec2(float(i), float(j));
      vec2 h = hash(id);
      vec2 to = id + 0.5 + (h - 0.5) * 0.95 - q;
      float far = length(to);
      if (far < f1) { f2 = f1; f1 = far; who = h; to1 = to; } else f2 = min(f2, far);
    }
  float fine = cloud(p * 0.55);
  float hair = cloud(p * 1.7 + 0.3);
  // In from the edges, in tongues; the middle last.
  float deep = max(0.0, -d);
  float grown = smoothstep(0.0, 0.3, uT) * 0.85;
  float ice = grown - deep - (fine - 0.35) * 0.5 - (who.x - 0.5) * 0.12;
  float body = smoothstep(0.0, 0.05, ice) * smoothstep(0.075 + (fine - 0.5) * 0.08, 0.04 + (fine - 0.5) * 0.08, d);
  float melt = smoothstep(0.62, 1.0, uT);
  body *= 1.0 - smoothstep(0.0, 0.3, melt * 1.3 - deep * 0.6 - fine * 0.3);
  // Each face of the ice leans its own way and takes the lamp differently.
  float lean = dot(to1, vec2(who.x - 0.5, who.y - 0.5)) * 0.9 + (who.y - 0.5) * 0.4;
  float crack = smoothstep(0.045 + uPx, 0.0, f2 - f1) * smoothstep(0.3, 0.6, fine + who.x * 0.3);
  float hoar = smoothstep(0.2, 0.0, deep + (hair - 0.5) * 0.3) * (0.55 + hair * 0.7);
  float front = smoothstep(0.07, 0.0, ice) * step(uT, 0.4);
  float glint = exp(-pow((p.x * 0.7 + p.y * 0.7 + 1.0 - (uT - 0.3) * 4.6) / 0.14, 2.0)) * (0.35 + who.y * 0.5);
  float white = clamp(max(max(hoar, front), crack * 0.8) + glint * 0.6, 0.0, 1.0);
  float a = body * clamp(0.4 + lean * 0.35 + white * 0.6, 0.0, 0.95);
  vec3 c = ramp(0.42 + lean * 0.5 + white * 0.5);
  // The cold lies on the mat around it.
  float cold = exp(-max(d, 0.0) * 7.0) * step(0.0, d) * span(0.3, 0.6) * 0.35;
  return vec4(c * a, a) + vec4(ramp(0.45) * cold, cold * 0.6) * (1.0 - a);
}

float ring(float r, float at, float w) { return exp(-pow((r - at) / w, 2.0)); }

// A sign drawn in light on the mat: rings, marks and a star of its color's own number.
vec4 sign_(vec2 p, float d) {
  float r = length(p);
  float a = atan(p.y, p.x);
  float w = max(0.011, uPx * 0.75);
  float turn = uTime * 0.22;
  // Each part is drawn along its own way around.
  float round_ = fract(a / (2.0 * PI) + 0.25);
  float open = smoothstep(0.0, 0.36, uT);
  float one = smoothstep(open * 1.1, open * 1.1 - 0.08, round_);
  float two = smoothstep(open * 1.1, open * 1.1 - 0.08, 1.0 - round_);
  float g = (ring(r, 1.52, w) + ring(r, 1.0, w * 0.8) * 0.8) * one + ring(r, 1.36, w * 0.7) * 0.75 * two;
  // Marks between the outer rings, long and short.
  float n = uStar.x * 6.0;
  float k = (a + turn) / (2.0 * PI) * n;
  float which = mod(floor(k), 6.0);
  float mid = abs(fract(k) - 0.5) * 2.0 * PI * r / n;
  float long_ = which < 0.5 ? 0.1 : which > 2.5 && which < 3.5 ? 0.07 : 0.035;
  g += exp(-pow(mid / w, 2.0)) * smoothstep(1.375, 1.39, r) * smoothstep(1.4 + long_, 1.385 + long_, r) * 0.9 * two;
  // The star.
  vec2 q = turned(p, -turn * 0.6 + PI * 0.5);
  float star = 9.0;
  float in_ = 1.36 * cos(PI * uStar.y / uStar.x);
  for (int i = 0; i < 12; i++) {
    if (float(i) >= uStar.x) break;
    float b = (float(i) + uStar.y * 0.5) * 2.0 * PI / uStar.x;
    star = min(star, abs(dot(q, vec2(cos(b), sin(b))) - in_));
  }
  float draw = smoothstep(0.18, 0.5, uT);
  g += exp(-pow(star / w, 2.0)) * step(r, 1.36) * smoothstep(1.4 - draw * 1.5, 1.45 - draw * 1.5, r) * 0.85;
  // A small round at each point of it.
  float sector = 2.0 * PI / uStar.x;
  float qa = mod(atan(q.y, q.x) + sector * 0.5, sector) - sector * 0.5;
  vec2 tip = r * vec2(cos(qa), sin(qa)) - vec2(1.36, 0.0);
  float dot_ = length(tip);
  g = mix(g, 0.0, smoothstep(0.062, 0.055, dot_)) + ring(dot_, 0.055, w * 0.8) * draw;
  float flash = exp(-pow((uT - 0.42) / 0.09, 2.0));
  float worn = 0.72 + cloud(p * 0.35) * 0.56;
  float glow = (ring(r, 1.52, 0.09) + ring(r, 1.0, 0.1) * 0.6 + exp(-star * 13.0) * step(r, 1.5) * 0.6) * open * (0.13 + flash * 0.3);
  float body = min(1.0, g * worn);
  float out_ = 1.0 - smoothstep(0.62, 1.0, uT + (cloud(p * 0.3 + 0.2) - 0.5) * 0.3);
  float all = (body + glow) * out_ * smoothstep(-0.005, 0.02, d);
  vec3 c = ramp(0.42 + body * 0.32 + flash * 0.25);
  return vec4(c * all, all * 0.55);
}

// A small mark pressed onto the card: it burns bright, then sinks in.
vec4 stamp(vec2 p, float d) {
  vec2 q = p * mix(1.9, 3.1, 1.0 - pow(1.0 - min(uT / 0.22, 1.0), 3.0));
  vec4 o = sign_(q, 1.0);
  float r = length(q);
  float hot = exp(-uT * 5.0);
  float glow = exp(-r * r * 0.9) * hot * 0.8;
  float dark = (1.0 - smoothstep(1.2, 1.75, r)) * 0.42 * (1.0 - smoothstep(0.55, 1.0, uT)) * smoothstep(0.0, 0.15, uT);
  return o + vec4(ramp(0.75) * glow, glow * 0.4 + dark * (1.0 - o.a));
}

// Fog: it rolls in over the whole table, hangs there and thins out.
vec4 fog(vec2 p) {
  vec2 q = p * uStar;
  vec2 bend = vec2(cloud(q * 0.16 + uTime * 0.02), cloud(q * 0.16 + 0.5)) - 0.5;
  float n = cloud(q * vec2(0.2, 0.34) + vec2(uTime * 0.075, 0.0) + bend * 0.2);
  float fine = cloud(q * vec2(0.55, 0.8) + vec2(uTime * 0.13, uTime * 0.02) + bend * 0.35);
  float bank = smoothstep(0.24, 0.72, n * 0.75 + fine * 0.35);
  // From the left edge, in banks.
  float in_ = smoothstep(0.0, 0.5, uT * 4.2 - (p.x + 0.5) * 1.1 + (n - 0.5) * 0.8);
  float a = bank * in_ * (1.0 - smoothstep(0.52, 1.0, uT + (fine - 0.5) * 0.25)) * 0.82;
  vec3 c = ramp(0.45 + fine * 0.42 + (n - 0.5) * 0.3);
  return vec4(c * a, a);
}

// Someone else takes hold of it: bands close around the card and pull tight.
vec4 claim(vec2 p, float d) {
  float r = length(p / vec2(1.0, 1.22));
  float a = atan(p.y, p.x) / (2.0 * PI);
  float shut = 1.0 - pow(1.0 - smoothstep(0.0, 0.5, uT), 2.0);
  float at = mix(1.35, 0.0, shut);
  float x = max(d, 0.0) - at * 0.75;
  float arm = fract(a * 4.0 + r * 1.1 + uTime * 0.9);
  float taper = smoothstep(0.0, 0.75, arm) * smoothstep(1.0, 0.94, arm);
  float fine = cloud(vec2(a * 3.0, r * 0.4 - uTime * 0.3));
  float w = mix(0.09, 0.03, shut) * (0.3 + taper) * (0.7 + fine * 0.6);
  float band = exp(-pow((x - (arm - 0.5) * 0.24 * (1.0 - shut * 0.8)) / w, 2.0)) * mix(taper, 1.0, shut * 0.7);
  float grip = exp(-pow((uT - 0.5) / 0.08, 2.0));
  float halo = exp(-abs(d) * 9.0) * grip * 0.7;
  float o = (band + halo) * smoothstep(0.0, 0.08, uT) * (1.0 - smoothstep(0.55, 1.0, uT)) * smoothstep(-0.02, 0.01, d);
  vec3 c = ramp(0.4 + band * 0.4 + grip * 0.2);
  return vec4(c * o, o * 0.75);
}

// What leaves a creature that dies: a torn veil drawn out along its way, thin at both ends. It
// moves toward up, here.
vec4 soul(vec2 p) {
  float back = 0.55 - p.y;
  if (back < 0.0 || back > 1.6) discard;
  float x = back / 1.6;
  float sway = (cloud(vec2(0.2, back * 0.17 + uTime * 0.4)) - 0.5) * smoothstep(0.0, 0.6, x) * 0.75;
  float off = p.x - sway;
  float w = 0.3 * pow(x, 0.55) * pow(1.0 - x, 0.8) * 1.5;
  float in_ = 1.0 - smoothstep(0.1, 1.0, abs(off) / max(w, 0.001));
  // Long folds, running back as it goes.
  float fold = cloud(vec2(off * 0.75 + 0.3, back * 0.16 + uTime * 0.35));
  float fray = cloud(vec2(off * 1.6, back * 0.3 + uTime * 0.6));
  float strand = smoothstep(0.3, 0.72, fold * 0.7 + fray * 0.35 + (1.0 - x) * 0.12);
  float a = in_ * (0.12 + strand * 0.85) * (1.0 - smoothstep(0.45, 1.0, x + (fray - 0.5) * 0.5));
  a *= span(0.22, 0.8) * 0.9;
  vec3 c = ramp(0.38 + strand * 0.4 + in_ * 0.1);
  return vec4(c * a, a * 0.55);
}

// The rift: the table opens behind the card, turns it in on itself and closes.
vec4 rift(vec2 p) {
  float r = length(p);
  float open = smoothstep(0.0, 0.34, uT) * (1.0 - pow(smoothstep(0.5, 0.97, uT), 1.6));
  float n = cloud(vec2(atan(p.y, p.x) / (2.0 * PI) * 2.0 + uTime * 0.12, r * 0.18 - uTime * 0.5));
  float swirl = cloud(turned(p, 2.2 / (r + 0.25) + uTime * 3.0) * 0.36);
  float hole = 0.64 * open + (n - 0.5) * 0.2 * open;
  float inside = smoothstep(hole + 0.03, hole - 0.12, r) * step(0.01, open);
  float rim = exp(-pow((r - hole) / (0.014 + 0.02 * n), 2.0)) * step(0.02, open) * (0.55 + n * 0.7);
  // Threads of light drawn round and in.
  float thread = smoothstep(0.56, 0.8, swirl) * inside * smoothstep(0.0, 0.5, r / max(hole, 0.01));
  vec4 o = vec4(other(0.03 + swirl * 0.12) * inside, inside * 0.94);
  o.rgb += other(0.45 + swirl * 0.6) * thread * 0.85;
  // The card, turned further the nearer the middle.
  float go = smoothstep(0.08, 0.8, uT);
  float small = 1.0 - go * go * 0.985;
  float twist = go * go * (2.2 + 5.5 * (1.0 - smoothstep(0.0, 0.8 * small + 0.02, r)));
  vec2 q = turned(p, -twist) / small;
  float e = edge(q);
  float on = smoothstep(uPx / small, -uPx / small, e);
  vec3 face = uHasMap > 0.5 ? texture2D(uMap, vec2(q.x + 0.5, q.y / 1.4 + 0.5)).rgb : ramp(0.5);
  float burn = smoothstep(-0.09, 0.0, e) * smoothstep(0.02, 0.2, uT);
  face = mix(face * (1.0 - go * 0.45), ramp(0.86), burn * 0.8 + go * go * 0.08);
  o = vec4(face * on, on) + o * (1.0 - on);
  float light = rim * 0.8 + exp(-abs(r - hole) * 9.0) * step(hole, r) * open * 0.22;
  o += vec4(ramp(0.3 + rim * 0.5) * light, light * 0.5) * (1.0 - on * 0.8);
  // The last of it: one point of light.
  float last = exp(-pow((uT - 0.93) / 0.045, 2.0)) * (exp(-r * r / 0.006) + exp(-abs(p.y) * 60.0) * exp(-abs(p.x) * 5.0));
  return o + vec4(ramp(0.9) * last, last * 0.5);
}

// A cut through the air: one to three curved strokes, bright at the head. It strikes toward up.
vec4 slash(vec2 p) {
  float all = 0.0, core = 0.0;
  float head = -1.0 + 2.3 * (1.0 - pow(1.0 - min(uT / 0.4, 1.0), 2.0));
  float tail = -1.0 + 2.2 * smoothstep(0.12, 1.0, uT);
  for (int i = 0; i < 3; i++) {
    if (float(i) >= uStar.x) break;
    float k = float(i) - (uStar.x - 1.0) * 0.5;
    vec2 q = p - vec2(k * 0.07, k * 0.2);
    float x = q.x / (0.95 - abs(k) * 0.16);
    float in_ = step(abs(x), 1.0) * smoothstep(head, head - 0.12, x) * smoothstep(tail - 0.1, tail + 0.45, x);
    float y = q.y - 0.16 * (1.0 - x * x) + 0.08;
    float w = (0.075 + uPx) * (1.0 - x * x) * (0.6 + 0.4 * smoothstep(-1.0, 0.6, x));
    // Sharp on the side it cuts with, drawn out on the other.
    float side = y > 0.0 ? 1.0 - smoothstep(0.0, w * 0.35 + 0.001, y) : 1.0 - smoothstep(0.0, w * 1.9 + 0.001, -y);
    all = max(all, side * in_);
    core = max(core, (1.0 - smoothstep(0.0, w * 0.4 + 0.001, abs(y))) * in_);
  }
  float a = all * (0.55 + cloud(vec2(p.x * 0.25, p.y * 1.6)) * 0.6);
  a = min(1.0, max(a, core)) * (1.0 - smoothstep(0.7, 1.0, uT));
  return vec4(ramp(0.4 + all * 0.25 + core * 0.45) * a, a * 0.7);
}

// A blocker's guard: a rim of steel raised on the side the blow will come from (up).
vec4 guard(vec2 p, float d) {
  p = turned(vP, uAim);
  float a = atan(p.x, p.y);
  float give = exp(-pow((uT - 0.3) / 0.12, 2.0)) * 0.05;
  float out_ = 0.24 * smoothstep(0.0, 0.22, uT) + give;
  float wide = 0.95 * smoothstep(0.0, 0.25, uT);
  float in_ = 1.0 - smoothstep(wide * 0.7, wide + 0.01, abs(a));
  float w = max(0.02, uPx) * (0.5 + in_);
  float line = exp(-pow((d - out_) / w, 2.0));
  float inner = exp(-pow((d - out_ + 0.075) / (w * 0.5), 2.0)) * 0.6;
  float fill = smoothstep(out_ - 0.24, out_, d) * step(d, out_) * 0.3;
  float stud = smoothstep(0.045, 0.02, length(vec2((fract(a * 3.2 + 0.5) - 0.5) / 3.2 * 0.9, d - out_ + 0.038))) * 0.8;
  float gleam = exp(-pow((a + 1.1 - uT * 3.4) / 0.2, 2.0));
  float o = (line + inner + stud + fill * (0.6 + gleam)) * in_ * smoothstep(-0.01, 0.02, d) * (1.0 - smoothstep(0.5, 1.0, uT));
  o = min(o * (0.75 + gleam * 0.6), 1.0);
  return vec4(ramp(0.45 + line * 0.25 + gleam * 0.35) * o, o * 0.75);
}

// The rush of an attacker: its color streaming back from its edges as it goes (up).
vec4 rush(vec2 p, float d) {
  p = turned(vP, uAim);
  // Half as wide and as high as the card lies, seen this way.
  vec2 own = abs(turned(vec2(0.5, 0.7), uTurn - uAim));
  float back = -p.y + own.y - 0.15;
  float bend = (cloud(vec2(p.x * 0.3, back * 0.14 - uTime * 0.7)) - 0.5) * 0.28 * max(back, 0.0);
  float x = p.x + bend;
  float n = cloud(vec2(x * 0.85, back * 0.17 - uTime * 1.5));
  float fine = cloud(vec2(x * 1.9, back * 0.34 - uTime * 2.3));
  float wide = own.x + 0.16 + 0.1 * smoothstep(0.2, 0.8, n) - max(back, 0.0) * 0.17;
  float in_ = 1.0 - smoothstep(wide - 0.34, wide, abs(x));
  // Strongest just off its edge.
  in_ *= mix(1.0, 0.55, smoothstep(0.35, 0.0, abs(x)));
  float reach = 0.1 + 2.3 * smoothstep(0.0, 0.35, uT);
  float left = 1.0 - smoothstep(0.0, reach, back - 0.2);
  float lick = smoothstep(0.36, 0.72, n * 0.65 + fine * 0.4 + left * 0.18 - 0.04);
  float a = lick * in_ * sqrt(left) * smoothstep(-0.1, 0.2, back) * span(0.12, 0.5);
  a *= smoothstep(-0.01, 0.02, d) * 0.9;
  return vec4(ramp(0.3 + lick * left * 0.55) * a, a * 0.7);
}

// Where a creature that stood was hit: a mark that glows at its rim, cools and fades.
vec4 scar(vec2 p, float d) {
  float r = length(p);
  float n = cloud(p * 0.42), fine = cloud(p * 1.25 + 0.4);
  float size = (0.2 + uPower * 0.3) * (1.0 - pow(1.0 - min(uT / 0.3, 1.0), 2.0));
  float in_ = size - r + (n - 0.5) * 0.3 + (fine - 0.5) * 0.14;
  float body = smoothstep(0.0, 0.05, in_) * step(d, 0.0);
  float hot = 1.0 - smoothstep(0.08, 0.62, uT);
  float rim = exp(-pow((in_ - 0.02) / 0.03, 2.0)) * step(d, 0.0);
  float vein = smoothstep(0.07, 0.0, abs(fine - 0.5)) * body;
  float left = 1.0 - smoothstep(0.55, 1.0, uT + (fine - 0.5) * 0.25);
  float a = body * 0.78 * left;
  vec3 c = other(0.06 + fine * 0.2) * a;
  float glow = (rim + vein * 0.7) * hot;
  return vec4(c + ramp(0.3 + hot * 0.5) * glow, min(1.0, a + glow * 0.6));
}

// You are hurt: the edges of the table darken with it and clear again.
vec4 wound(vec2 p) {
  vec2 q = p * uStar;
  vec2 to = uStar * 0.5 - abs(q);
  float n = cloud(q * 0.35 + uTime * 0.03), fine = cloud(q * 1.1 - uTime * 0.05);
  float near = -log(exp(-to.x * 7.0) + exp(-to.y * 7.0)) / 7.0;
  float beat = exp(-uT * 3.2) + 0.45 * exp(-pow((uT - 0.42) / 0.1, 2.0));
  float a = 1.0 - smoothstep(0.0, 0.05 + 0.3 * uPower, near + (n - 0.5) * 0.16 + (fine - 0.5) * 0.07);
  a *= beat * smoothstep(0.0, 0.05, uT) * (1.0 - smoothstep(0.8, 1.0, uT)) * 0.85;
  vec3 c = ramp(0.2 + a * 0.32 + (fine - 0.5) * 0.25);
  return vec4(c * a, a);
}

/** A creature grows: the force of it runs up through the card and off its edge. Or down, and dark. */
vec4 swell(vec2 p, float d) {
  float up = uStar.x;
  vec2 q = vec2(p.x, p.y * up);
  float t = uT;
  float life = smoothstep(0.0, 0.08, t) * (1.0 - smoothstep(0.55, 1.0, t));
  // Streaks along the sides, longest where they leave the card.
  float n = cloud(vec2(q.x * 1.1, q.y * 0.22 - uTime * 0.75));
  float fine = cloud(vec2(q.x * 2.7 + 0.3, q.y * 0.4 - uTime * 1.25));
  float out_ = max(d, 0.0);
  float tall = smoothstep(-1.0, 0.75, q.y) * (1.0 - smoothstep(0.85, 1.35 + uPower * 0.2, q.y));
  float streak = smoothstep(0.42, 0.74, n * 0.62 + fine * 0.5) * exp(-out_ * (6.5 - uPower * 2.5)) * tall;
  float rim = exp(-abs(d) * 34.0) * 0.9;
  // Its outline lets go of it, twice.
  float k1 = t * 0.5, k2 = max(0.0, t - 0.16) * 0.5;
  if (up < 0.0) { k1 = 0.3 * (1.0 - min(1.0, t * 1.8)); k2 = 0.3 * (1.0 - min(1.0, max(0.0, t - 0.14) * 1.8)); }
  float shell = exp(-abs(d - k1) * 26.0) * (1.0 - smoothstep(0.1, 0.62, t)) + exp(-abs(d - k2) * 26.0) * (1.0 - smoothstep(0.25, 0.78, t)) * step(0.16, t) * 0.7;
  float outside = smoothstep(-0.02, 0.0, d);
  // And one band of it crosses the card itself.
  float band = exp(-pow((q.y - mix(-1.0, 1.1, smoothstep(0.0, 0.5, t))) * 4.2, 2.0)) * (1.0 - outside) * 0.5;
  float g = (streak * 1.5 + rim * life) * life * outside + shell * outside * 0.75 + band;
  g *= 0.42 + uPower * 0.4;
  if (up > 0.0) return vec4(ramp(0.38 + min(g, 1.0) * 0.5) * g, g * 0.22);
  float a = min(1.0, g * 1.15);
  return vec4(ramp(0.25 + fine * 0.4) * a * 0.8, a);
}

/** How far to the side a bolt runs at height y; still at both ends. */
float jag(float y, float k) {
  float n = (cloud(vec2(y * 0.55 + k * 1.7, k * 0.61)) - 0.5) * 0.62
    + (cloud(vec2(y * 1.9 + k * 2.3, k * 0.37 + 0.2)) - 0.5) * 0.26
    + (cloud(vec2(y * 6.0 + k * 0.7, k * 0.83 + 0.5)) - 0.5) * 0.09;
  return n * smoothstep(0.5, 0.36, abs(y));
}

/** Lightning from the bottom of the quad to its top: uStar.x is its width over its length. */
vec4 bolt(vec2 p) {
  // A new path for every flash.
  float flash = floor(uTime * 11.0);
  float k = fract(flash * 0.137 + uSeed);
  float x = p.x * uStar.x;
  float px = uPx * uStar.x;
  float dim_ = exp(-uT * 2.6) * (0.55 + 0.45 * step(0.35, fract(flash * 0.618 + 0.4)));
  float main_ = abs(x - jag(p.y, k) * 0.55);
  float w = max(0.0062, px * 1.4) * (0.8 + uPower * 0.7);
  float inside = smoothstep(0.5, 0.485, abs(p.y));
  float core = w / (main_ + w * 0.35);
  float g = core * core * 0.55 + core * 0.12;
  // Branches leave it and thin out.
  for (int i = 0; i < 5; i++) {
    float f = float(i);
    float from = -0.34 + f * 0.15 + (fract(k * 7.3 + f * 0.37) - 0.5) * 0.1;
    float run = p.y - from;
    float len = 0.12 + 0.16 * fract(k * 3.1 + f * 0.71);
    float side = mod(f, 2.0) < 0.5 ? 1.0 : -1.0;
    float at = jag(from, k) * 0.55 + side * run * (0.45 + 0.5 * fract(k * 5.0 + f * 0.53)) + jag(p.y * 1.7 + f, k + f * 0.2) * 0.12 * smoothstep(0.0, 0.05, run);
    float on = step(0.0, run) * (1.0 - smoothstep(len * 0.3, len, run));
    float b = w * 0.55 / (abs(x - at) + w * 0.3);
    g += (b * b * 0.5 + b * 0.07) * on;
  }
  g *= dim_ * inside;
  vec3 c = mix(vec3(0.36, 0.5, 1.0), vec3(1.0), smoothstep(0.35, 1.2, g)) * min(g, 1.7);
  return vec4(c, min(1.0, g) * 0.3);
}

/** Night falls: the moon comes up over the middle of the table. */
vec4 moon(vec2 p) {
  float up = 1.0 - pow(1.0 - min(1.0, uT / 0.38), 3.0);
  float life = smoothstep(0.0, 0.2, uT) * (1.0 - smoothstep(0.72, 1.0, uT));
  vec2 q = (p - vec2(0.0, mix(-0.24, 0.0, up))) / 0.21;
  float r = length(q);
  float disc = 1.0 - smoothstep(0.985, 1.015, r);
  vec3 face = vec3(q, sqrt(max(0.0, 1.0 - r * r)));
  float lit = smoothstep(-0.25, 0.75, dot(face, normalize(vec3(-0.55, 0.42, 0.62))));
  // Seas and craters.
  float seas = smoothstep(0.4, 0.62, cloud(q * 0.2 + 0.13));
  float rough = cloud(q * 0.62 + 0.4) * 0.6 + cloud(q * 1.5) * 0.4;
  float ground = mix(0.95, 0.52, seas) * (0.72 + rough * 0.5);
  vec3 c = vec3(0.86, 0.9, 1.0) * ground * (0.05 + lit) * disc;
  float halo = (exp(-max(r - 1.0, 0.0) * 1.9) * 0.34 + exp(-max(r - 1.0, 0.0) * 9.0) * 0.4) * (1.0 - disc);
  c += vec3(0.42, 0.6, 1.0) * halo;
  // Stars, further out.
  vec2 cell = floor(p * 17.0);
  vec2 h = hash(cell);
  float dot_ = length(fract(p * 17.0) - 0.25 - h * 0.5);
  float star = step(0.72, h.x) * exp(-dot_ * dot_ * 260.0) * (0.55 + 0.45 * sin(uTime * 5.0 + h.y * 40.0));
  c += vec3(0.8, 0.88, 1.0) * star * smoothstep(1.3, 1.9, r) * (1.0 - smoothstep(0.32, 0.5, length(p)));
  return vec4(c, disc * 0.96 + halo * 0.12) * life;
}

/** Day breaks. */
vec4 sun(vec2 p) {
  float up = 1.0 - pow(1.0 - min(1.0, uT / 0.38), 3.0);
  float life = smoothstep(0.0, 0.2, uT) * (1.0 - smoothstep(0.68, 1.0, uT));
  vec2 q = (p - vec2(0.0, mix(-0.24, 0.0, up))) / 0.19;
  float r = length(q);
  float a = atan(q.y, q.x) / (2.0 * PI);
  float disc = 1.0 - smoothstep(0.96, 1.03, r);
  float boil = cloud(q * 0.42 + uTime * 0.03) * 0.6 + cloud(q * 1.1 - uTime * 0.05) * 0.4;
  float flame = cloud(vec2(a * 3.0, r * 0.22 - uTime * 0.16));
  float corona = exp(-max(r - 1.0, 0.0) * mix(4.6, 1.5, smoothstep(0.35, 0.7, flame))) * (1.0 - disc);
  float ray = pow(abs(cos(a * PI * 12.0 + uTime * 0.12)), 14.0) * exp(-max(r - 1.0, 0.0) * 1.15) * smoothstep(1.05, 1.25, r) * 0.4;
  float g = disc * (0.72 + boil * 0.36) + corona * 0.75 + ray;
  vec3 c = ramp(0.45 + min(g, 1.0) * 0.5) * g;
  c *= mix(vec3(1.0, 0.62, 0.22), vec3(1.0, 0.9, 0.6), disc * (1.1 - r * 0.7));
  return vec4(c, disc * 0.9 + corona * 0.25) * life;
}

/**
 * The turn passes: light runs along the rings of the rose on the table to the next player, and its
 * needle lights up. Here the rose is 1 wide; uStar is where the light starts and how far it goes.
 */
vec4 pass(vec2 p) {
  float r = length(p);
  float a = atan(p.x, p.y);
  float go = smoothstep(0.02, 0.5, uT);
  float side = uStar.y < 0.0 ? -1.0 : 1.0;
  float behind = mod((uStar.x + uStar.y * go - a) * side, 2.0 * PI);
  float tail = exp(-behind * 2.2) * step(behind, abs(uStar.y) * go + 0.5);
  float gone = 1.0 - smoothstep(0.62, 1.0, uT);
  float w = max(0.0035, uPx * 0.9);
  float rings = ring(r, 0.4675, w) + ring(r, 0.485, w) * 0.7 + ring(r, 0.3875, w) * 0.8;
  float haze = exp(-abs(r - 0.436) * 26.0) * 0.4;
  float g = (rings + haze) * tail;
  // The needle, when it gets there.
  float there = smoothstep(0.38, 0.56, uT);
  vec2 q = turned(p, uAim);
  float reach = 0.37 * there;
  float thin = 0.026 * (1.0 - clamp(q.y / 0.37, 0.0, 1.0)) + 0.002;
  float needle = (1.0 - smoothstep(thin * 0.55, thin + w, abs(q.x))) * smoothstep(0.0, 0.05, q.y) * step(q.y, reach);
  needle += exp(-abs(q.x) * 30.0) * smoothstep(0.02, 0.2, q.y) * (1.0 - smoothstep(reach * 0.8, reach * 1.25 + 0.01, q.y)) * 0.28;
  float off = acos(clamp(q.y / max(r, 0.001), -1.0, 1.0));
  g += needle * there * 0.8 + (rings * 0.8 + haze) * exp(-off * off * 7.0) * there;
  g *= gone;
  return vec4(ramp(0.4 + min(g, 1.0) * 0.45) * g, g * 0.25);
}

/** Its ability goes on the stack: light runs once around the card and lets go of it. */
vec4 stir(vec2 p, float d) {
  float way = atan(p.x, p.y * 0.74) / (2.0 * PI);
  float behind = fract((uT * 0.95 - way) * 2.0);
  float tail = pow(1.0 - behind, 3.5);
  float on = smoothstep(0.0, 0.08, uT) * (1.0 - smoothstep(0.6, 0.95, uT));
  float line_ = exp(-abs(d - 0.012) * 42.0) + exp(-max(d, 0.0) * 13.0) * 0.32 * step(0.0, d);
  float shell = exp(-abs(d - uT * 0.42) * 24.0) * pow(1.0 - uT, 2.2) * step(0.0, d) * 0.45;
  float a = line_ * tail * on + shell;
  vec3 c = ramp(0.45 + tail * 0.5) * a * 1.25;
  return vec4(c, a * 0.3);
}

/** One letter of a script nobody reads, in a cell from 0 to 1: a stem and two strokes off it. */
float stroke(vec2 p, vec2 a, vec2 b) {
  vec2 q = p - a, w = b - a;
  return length(q - w * clamp(dot(q, w) / dot(w, w), 0.0, 1.0));
}
float rune(vec2 p, float id) {
  vec2 h = hash(vec2(id, 3.0)), k = hash(vec2(id, 11.0));
  float x = 0.26 + step(0.6, h.x) * 0.24;
  float m = stroke(p, vec2(x, 0.12), vec2(x, 0.88));
  float side = k.x > 0.75 && x > 0.4 ? 0.2 : 0.78;
  m = min(m, stroke(p, vec2(x, 0.86 - floor(h.y * 3.0) * 0.13), vec2(side, 0.6 - floor(k.x * 3.0) * 0.12)));
  m = min(m, stroke(p, vec2(x, 0.5 - floor(k.y * 3.0) * 0.14), vec2(0.78, 0.3 + floor(h.x * 3.0) * 0.2)));
  return m;
}

/** An enchantment closes around it: two bands of runes turn about the card and draw tight. */
vec4 band(vec2 p, float d) {
  float in_ = 1.0 - pow(1.0 - min(1.0, uT / 0.42), 3.0);
  float tight = smoothstep(0.42, 0.66, uT);
  float on = smoothstep(0.0, 0.14, uT) * (1.0 - smoothstep(0.72, 1.0, uT));
  float on_ = 1.0 - smoothstep(-uPx * 0.5, uPx * 0.5, d);
  vec4 o = vec4(0.0);
  for (int i = 0; i < 2; i++) {
    float way = i == 0 ? 1.0 : -1.0;
    vec2 q = turned(p, way * mix(0.62, 0.3, in_));
    q.y -= way * mix(0.95, 0.27, in_);
    // It lies around the card, a little wider than it, seen from above and in front.
    float a = mix(mix(1.15, 0.8, in_), 0.57, tight), b = a * mix(0.3, 0.12, tight);
    float x = q.x / a;
    if (abs(x) > 1.0) continue;
    float bow = b * sqrt(1.0 - x * x), high = 0.105;
    for (int k = 0; k < 2; k++) {
      bool front = k == 0;
      float v = (q.y + (front ? bow : -bow)) / high;
      float u = (front ? asin(x) : PI - asin(x)) / (2.0 * PI) + way * uTime * 0.24;
      float px = uPx / high;
      float cloth = 1.0 - smoothstep(1.0 - px, 1.0 + px, abs(v));
      if (cloth <= 0.0) continue;
      float cells = 22.0;
      float cell = floor(u * cells);
      vec2 in01 = vec2(fract(u * cells), (v / 0.68) * 0.5 + 0.5);
      float r = rune(in01, mod(cell, cells) + float(i) * 40.0);
      float ink = (1.0 - smoothstep(0.05, 0.13, r)) * step(abs(v), 0.7);
      float hem = smoothstep(0.78, 0.86, abs(v));
      float round_ = 0.45 + 0.55 * sqrt(1.0 - x * x);
      float glow = max(ink, hem * 0.85);
      vec3 c = ramp(0.22) * 0.55 * round_ + ramp(0.62 + 0.3 * tight) * glow * (front ? 1.15 : 0.5) * round_;
      float w = cloth * on * (front ? 1.0 : (1.0 - on_) * 0.8);
      float a_ = w * mix(0.62, 0.95, glow);
      o = front ? vec4(c * w, a_) + o * (1.0 - a_) : o + vec4(c * w, a_) * (1.0 - o.a);
    }
  }
  // Tight: the light goes into the card.
  float snap = exp(-pow((uT - 0.66) / 0.09, 2.0));
  float rim = exp(-abs(d) * 26.0) * snap;
  o += vec4(ramp(0.7) * rim * 0.9, rim * 0.2);
  return o;
}

/**
 * Charge jumps around a plate. uStar is half the plate's size; the middle stays clear, since the
 * numbers are there.
 */
vec4 arcs(vec2 p) {
  vec2 q = abs(p) - uStar + 0.02;
  float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - 0.02;
  float thick = max(uPx, 0.003);
  float on = smoothstep(0.0, 0.05, uT) * (1.0 - smoothstep(0.55, 1.0, uT));
  float g = 0.0, core = 0.0;
  for (int i = 0; i < 3; i++) {
    float f = float(i);
    // A new path a few times a second.
    float beat = floor(uTime * 13.0 + f * 0.33);
    vec2 h = hash(vec2(beat, f));
    float wild = (cloud(p * 0.9 / max(uStar.y * 4.0, 0.3) + h) - 0.5) * 0.7 + (cloud(p * 3.0 / max(uStar.y * 4.0, 0.3) + h.yx) - 0.5) * 0.3;
    float off = abs(d - uStar.y * (0.1 + f * 0.12) - wild * uStar.y * 1.3);
    // Not all the way around at once.
    float part = smoothstep(0.5, 0.6, cloud(p * 0.34 + h * 3.0 + 0.2) + uPower * 0.04);
    float lit = part * (0.6 + 0.4 * h.x);
    core += (1.0 - smoothstep(thick * 0.2, thick * 1.2, off)) * lit;
    g += exp(-off / (uStar.y * 0.16)) * lit * 0.34;
  }
  float hush = mix(0.1, 1.0, smoothstep(-uStar.y * 0.5, 0.0, d));
  float a = min(1.0, core) * on * hush;
  g *= on * hush;
  // And one wide breath of light when it comes.
  float breath = exp(-abs(d - uT * uStar.y * 2.6) / (uStar.y * 0.3)) * pow(1.0 - uT, 3.0) * step(0.0, d) * 0.4;
  return vec4(ramp(0.95) * a + ramp(0.6) * (g + breath), a * 0.8 + g * 0.25);
}

/**
 * A planeswalker acts: a wheel of runes opens on the mat around it, with one light for each point
 * of loyalty. They go in to it when it gains them, and out from it when it spends them.
 */
vec4 wheel(vec2 p) {
  float r = length(p);
  float a = atan(p.x, p.y) / (2.0 * PI);
  float open = 1.0 - pow(1.0 - min(1.0, uT / 0.3), 3.0);
  float gone = 1.0 - smoothstep(0.7, 1.0, uT);
  float R = mix(0.62, 1.12, open);
  float w = max(0.006, uPx * 0.8);
  float sway = (1.0 - open) * 0.3 + uTime * 0.035;
  float lines = ring(r, R, w) + ring(r, R - 0.185, w * 0.8) * 0.8 + ring(r, R + 0.035, w * 0.6) * 0.5;
  float cells = 24.0;
  float u = fract(a + sway) * cells;
  vec2 in01 = vec2(fract(u), (r - (R - 0.155)) / 0.125);
  float ink = in01.y > 0.0 && in01.y < 1.0 ? 1.0 - smoothstep(0.06, 0.14, rune(in01, floor(u))) : 0.0;
  // Light runs around it as it opens.
  float run = fract(a - uT * 1.1);
  float bright = 0.5 + 0.6 * pow(run, 5.0) + 0.35 * exp(-pow((uT - 0.42) / 0.12, 2.0));
  float g = (lines + ink * 0.85) * bright;
  float haze = exp(-abs(r - R + 0.09) * 9.0) * 0.2;
  // Its loyalty.
  float n = max(1.0, uStar.x);
  float slot = (floor(fract(a) * n) + 0.5) / n * 2.0 * PI;
  float go = smoothstep(0.34, 0.72, uT);
  go = uStar.y > 0.0 ? go * go : 1.0 - pow(1.0 - go, 2.0);
  float at = uStar.y > 0.0 ? mix(R, 0.45, go) : mix(R, R + 0.55, go);
  vec2 q = turned(p, slot);
  q.y -= at;
  float gem = abs(q.x) * 1.5 + abs(q.y);
  float shown = step(0.5, uStar.x) * smoothstep(0.1, 0.3, uT) * (1.0 - smoothstep(0.66, 0.78, uT));
  float pip = ((1.0 - smoothstep(0.05, 0.05 + uPx * 2.0, gem)) + exp(-gem * 13.0) * 0.55) * shown;
  float tail = uStar.y > 0.0 ? q.y : -q.y;
  pip += exp(-abs(q.x) * 60.0) * smoothstep(0.0, 0.02, tail) * exp(-tail * 7.0) * step(0.02, go) * shown * 0.6;
  float under_ = exp(-pow(max(gem - 0.03, 0.0) * 14.0, 2.0)) * shown;
  float all = (g + haze) * gone * (1.0 - under_ * 0.7);
  vec3 c = ramp(0.35 + min(1.0, g) * 0.4) * all * 1.15 + ramp(0.92) * min(pip, 1.3);
  float shade = smoothstep(R + 0.06, R - 0.02, r) * smoothstep(R - 0.3, R - 0.16, r) * 0.34 * gone * open;
  return vec4(c, min(1.0, all * 0.4 + pip * 0.5 + shade));
}

/** The poison on a plate: a film along its lower edge, and drops that swell and run down from it. */
float film(vec2 p) {
  float h = uStar.y;
  float wide = uStar.x * (0.25 + 0.75 * smoothstep(0.0, 0.3, uT));
  float wave = (cloud(vec2(p.x * 0.8 / h * 0.12, 0.3)) - 0.5) * h * 0.5;
  vec2 q = abs(vec2(p.x, p.y + h)) - vec2(wide, h * 0.05 + wave * 0.5);
  float m = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - h * 0.07;
  float each = h * 0.72;
  float c = floor(p.x / each);
  for (int i = -1; i <= 1; i++) {
    vec2 k = hash(vec2(c + float(i), 5.0));
    if (k.x > 0.42 + uPower * 0.45) continue;
    float x = (c + float(i) + 0.3 + k.y * 0.4) * each;
    if (abs(x) > uStar.x * 0.95) continue;
    float t = clamp((uT - 0.08 - k.x * 0.3) / 0.6, 0.0, 1.0);
    float len = h * (0.5 + k.y * 2.1) * t * t * (3.0 - 2.0 * t);
    float fat = h * (0.13 + k.y * 0.09) * smoothstep(0.0, 0.2, t);
    float along_ = clamp((-h - p.y) / max(len, 0.001), 0.0, 1.0);
    vec2 v = vec2(p.x - x, p.y + h + along_ * len);
    // Thin where it hangs, round at its end.
    float drop = length(v) - fat * mix(0.42, 1.0, along_ * along_ * along_);
    float blend = h * 0.14;
    float s = clamp(0.5 + 0.5 * (m - drop) / blend, 0.0, 1.0);
    m = mix(m, drop, s) - blend * s * (1.0 - s);
  }
  return m;
}
vec4 drip(vec2 p) {
  float h = uStar.y;
  float m = film(p);
  float on = smoothstep(0.0, 0.06, uT) * (1.0 - smoothstep(0.72, 1.0, uT));
  float a = 1.0 - smoothstep(-uPx, uPx, m);
  float glow = exp(-max(m, 0.0) / (h * 0.22)) * 0.3 * on;
  if (a <= 0.0) return vec4(ramp(0.5) * glow, glow * 0.4);
  // It stands up from the table, wet, with the lamp above it.
  float e = h * 0.05;
  vec2 n = vec2(film(p + vec2(e, 0.0)) - m, film(p + vec2(0.0, e)) - m) / e;
  float dome = clamp(-m / (h * 0.13), 0.0, 1.0);
  n *= 1.0 - dome * dome;
  float lit = dot(n, normalize(vec2(-0.55, 0.85)));
  float shine = smoothstep(0.55, 0.85, lit) * smoothstep(0.1, 0.5, dome);
  vec3 c = ramp(0.36 + lit * 0.2 + dome * 0.14) + shine * vec3(0.55, 0.62, 0.4);
  a *= on * 0.93;
  return vec4(c * a + ramp(0.5) * glow * (1.0 - a), a);
}

/** How far along the edge of a box this is, from the middle of its lower side up to its top: 0 to 1. */
float along(vec2 p, vec2 box) {
  vec2 q = abs(p) - box;
  float x = min(abs(p.x), box.x);
  float way = q.x > q.y ? box.x + clamp(p.y + box.y, 0.0, 2.0 * box.y) : p.y < 0.0 ? x : 2.0 * (box.x + box.y) - x;
  return way / (2.0 * (box.x + box.y));
}

/** Life comes back to a plate: light runs up both its sides, meets at the top and shines out. */
vec4 bless(vec2 p) {
  float h = uStar.y;
  vec2 q = abs(p) - uStar;
  float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
  float head = smoothstep(-0.05, 0.32, uT) * 1.02;
  float behind = head - along(p, uStar);
  float drawn = smoothstep(-0.01, 0.01, behind);
  float gone = 1.0 - smoothstep(0.55, 1.0, uT);
  float hot = drawn * exp(-max(behind, 0.0) * 5.0) * (1.0 - smoothstep(0.32, 0.5, uT));
  float line_ = exp(-pow(d / max(uPx * 1.2, h * 0.045), 2.0));
  float met = smoothstep(0.2, 0.36, uT) * gone;
  float shaft = cloud(vec2(p.x * 0.55 / max(h * 6.0, 0.2), uTime * 0.05)) * 0.6 + cloud(vec2(p.x * 1.7 / max(h * 6.0, 0.2) + 0.4, uTime * -0.07)) * 0.4;
  shaft = smoothstep(0.42, 0.68, shaft);
  float out_ = step(0.0, d) * exp(-max(d, 0.0) / (h * (0.45 + shaft * 1.7 + uPower * 0.6)));
  float halo = out_ * (0.2 + shaft * 0.75) * (0.65 + 0.35 * uPower);
  halo *= 1.0 - smoothstep(uStar.x * 0.7, uStar.x + h * 1.6, abs(p.x));
  float inner = exp(min(d, 0.0) / (h * 0.16)) * step(d, 0.0) * 0.35;
  float g = line_ * (drawn * 0.55 * gone + hot) + (halo + inner) * met + exp(-abs(d) / (h * 0.25)) * hot * 0.5;
  return vec4(ramp(0.5 + min(g, 1.0) * 0.4) * g, g * 0.3);
}

/** Fire stands around a card, licking up over its edges: real flames, or the dark's own. */
vec4 pyre(vec2 p, float d) {
  float on = smoothstep(0.0, 0.16, uT) * (1.0 - smoothstep(0.45, 1.0, uT));
  float up = smoothstep(-0.8, 0.9, vP.y);
  vec2 q = vP;
  q.x += (cloud(vec2(q.x * 0.3, q.y * 0.22 - uTime * 0.34)) - 0.5) * 0.42 * (0.25 + up);
  float n = cloud(vec2(q.x * 0.52, q.y * 0.2 - uTime * 0.62)) * 0.62 + cloud(vec2(q.x * 1.25 + 0.3, q.y * 0.5 - uTime * 1.05)) * 0.38;
  float reach = mix(0.13, 0.62, up * up) * (0.35 + 0.65 * on) * (0.75 + 0.35 * uPower);
  float d_ = edge(turned(q, uTurn));
  float heat = d_ > 0.0 ? 1.0 - d_ / reach : 1.0 + d_ * 6.5;
  float f = heat * 0.95 + (n - 0.5) * 2.1 - (1.0 - on) * 0.9;
  float body = smoothstep(0.42, 0.74, f);
  float a = body * smoothstep(0.0, 0.12, on);
  float h_ = clamp(0.3 + (f - 0.42) * 0.62, 0.0, 0.96);
  float glow = exp(-max(d, 0.0) * 5.0) * on * 0.24 * step(0.0, d);
  float pool = (1.0 - smoothstep(0.0, 0.42, d)) * step(0.0, d) * on * 0.4;
  vec3 c = ramp(h_) * a * 0.95;
  return vec4(c + ramp(0.5) * glow * (1.0 - a), max(a * 0.6, pool * (1.0 - a)));
}

/** Gear is strapped on: four iron clasps shut on the card's corners, struck hot, and cool. */
vec4 clasp(vec2 p, float d) {
  float in_ = smoothstep(0.0, 0.2, uT);
  in_ *= in_;
  float away = 1.0 - in_;
  float hit = max(0.0, uT - 0.2) / 0.8;
  float on = smoothstep(0.0, 0.07, uT) * (1.0 - smoothstep(0.6, 1.0, uT));
  vec2 side = vec2(p.x < 0.0 ? -1.0 : 1.0, p.y < 0.0 ? -1.0 : 1.0);
  vec2 c = abs(p) - vec2(0.5, 0.7) - away * 0.42;
  // An L around the corner, cut off at a slant at both ends.
  float outer = max(c.x, c.y) - 0.055;
  float inner = -0.052 - max(c.x, c.y);
  float reach = -min(c.x, c.y) - 0.27 + 0.5 * abs(max(c.x, c.y));
  float round_ = length(max(c + 0.02, 0.0)) - 0.085;
  float m = max(max(max(outer, inner), reach), round_);
  float a = 1.0 - smoothstep(-uPx, uPx, m);
  float bevel = 1.0 - smoothstep(0.0, 0.028, -m);
  vec2 n = c.x > c.y ? vec2(side.x, 0.0) : vec2(0.0, side.y);
  float edge_ = max(outer, inner) > reach ? (outer > inner ? 1.0 : -1.0) : 0.0;
  float lit = dot(n, vec2(-0.5, 0.86)) * edge_;
  float grain = cloud(c.x > c.y ? vec2(p.x * 2.6, p.y * 0.3) : vec2(p.x * 0.3, p.y * 2.6));
  vec3 iron = vec3(0.4, 0.42, 0.45) * (0.45 + grain * 0.65 + lit * bevel * 0.75);
  // A rivet in the corner and one at each end.
  float at = -min(c.x, c.y);
  float line_ = max(c.x, c.y);
  vec2 v = vec2(at - (at > 0.11 ? 0.2 : 0.0), line_ - 0.002);
  float rivet = length(v) - 0.019;
  iron += (1.0 - smoothstep(-uPx, uPx, rivet)) * (0.18 + 0.5 * smoothstep(0.01, -0.014, v.y));
  float heat = max(0.0, exp(-hit * 4.6) * 1.14 - 0.14) * step(0.2, uT);
  vec3 hot = other(clamp(0.24 + heat * 0.72 + (grain - 0.5) * 0.3, 0.0, 0.97)) * heat;
  float shade = exp(-max(m, 0.0) * 26.0) * 0.45 * (1.0 - a);
  float glow = exp(-max(m, 0.0) * 13.0) * heat * 0.6;
  // The blow rings once through the card's edge.
  float rim = exp(-abs(d) * 30.0) * exp(-hit * 9.0) * step(0.2, uT);
  vec4 o = vec4((iron + hot * 1.25) * a, a);
  o += vec4(other(0.6) * glow, shade) * (1.0 - a);
  return o * on + vec4(vec3(1.0, 0.9, 0.75) * rim * 0.8, rim * 0.2);
}

/** Life goes out of a plate: it cracks, and shows red through the cracks until they close. */
vec4 crack(vec2 p) {
  float h = uStar.y;
  vec2 q = abs(p) - uStar;
  float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
  vec2 k = p / h * 0.115;
  k += (vec2(cloud(k * 1.7), cloud(k * 1.7 + 0.41)) - 0.5) * 0.1;
  float a = abs(cloud(k) - 0.5), b = abs(cloud(k * 1.8 + 0.33) - 0.5);
  float go = smoothstep(0.0, 0.16, uT);
  // From where it was hit, along the plate; further the more it lost.
  float far = length(vec2((p.x - (hash(vec2(1.0)).x - 0.5) * uStar.x) / (uStar.x * 1.9), p.y / (h * 2.4)));
  float in_ = 1.0 - smoothstep(go * (0.3 + uPower * 0.85) * 0.6, go * (0.3 + uPower * 0.85) + 0.02, far);
  in_ *= 1.0 - smoothstep(-0.02 * h, 0.1 * h, d);
  float shut = 1.0 - smoothstep(0.35, 1.0, uT);
  float wide = (0.012 + 0.022 * uPower) * in_ * shut;
  float line_ = max(1.0 - smoothstep(wide * 0.4, wide + 0.002, a), (1.0 - smoothstep(wide * 0.25, wide * 0.7 + 0.002, b)) * 0.8) * step(0.0015, wide);
  float near_ = (1.0 - smoothstep(0.0, wide * 3.6 + 0.004, a)) * step(0.0015, wide);
  // A quiet strip where the name and the number stand.
  float hush = mix(0.42, 1.0, smoothstep(0.1, 0.75, abs(p.y) / h));
  float beat = 0.75 + 0.25 * sin(uTime * 17.0);
  vec3 red = mix(vec3(0.75, 0.06, 0.05), vec3(1.0, 0.45, 0.3), line_ * exp(-uT * 5.0));
  float flash = exp(-abs(d) / (h * 0.12)) * exp(-uT * 9.0) * (0.4 + 0.6 * uPower);
  float g = (line_ * 0.95 + near_ * 0.32 * beat) * hush * shut;
  return vec4(red * g + vec3(0.9, 0.16, 0.12) * flash, line_ * 0.85 * hush * shut + near_ * 0.25 * shut);
}

/** Growing things climb the card from below, both sides, and wither. */
vec4 vine(vec2 p, float d) {
  float way = along(p, vec2(0.5, 0.7));
  float side = p.x < 0.0 ? -1.0 : 1.0;
  float head = smoothstep(-0.04, 0.5, uT) * 1.02;
  float grown = head - way;
  float dry = smoothstep(0.62, 1.0, uT);
  float total = 2.4, l = way * total;
  vec4 o = vec4(0.0);
  float ends = smoothstep(0.0, 0.02, grown);
  for (int i = 0; i < 2; i++) {
    float f = float(i);
    float off = d - 0.012 - sin(l * (9.0 + f * 3.0) + f * 2.4 + side * 0.8 + uSeed * 6.0) * 0.042;
    // Leaves first, then the stem over them.
    float each = 0.17;
    float cell = floor(l / each + f * 0.5);
    for (int j = -1; j <= 1; j++) {
      float c = cell + float(j);
      vec2 r_ = hash(vec2(c + f * 31.0, side));
      float at = (c + 0.5 - f * 0.5) * each + (r_.x - 0.5) * 0.06;
      if (at < 0.0 || at > total) continue;
      float size = (0.085 + r_.y * 0.05) * smoothstep(0.0, 0.13, head - at / total) * (1.0 - dry * 0.6);
      if (size < 0.004) continue;
      float out_ = mod(c, 2.0) < 1.0 ? 1.0 : -0.7;
      float bend = sin(at * (9.0 + f * 3.0) + f * 2.4 + side * 0.8 + uSeed * 6.0) * 0.042 + 0.012;
      vec2 q = turned(vec2(l - at, (d - bend) * out_), -0.85 + (r_.x - 0.5) * 0.7 + sin(uTime * 5.0 + c) * 0.06);
      q.x -= size;
      float x = q.x / size;
      float half_ = 0.46 * size * (1.0 - x * x) * (1.0 - x * 0.35);
      float leaf = (1.0 - smoothstep(-uPx, uPx, abs(q.y) - half_)) * step(abs(x), 1.0);
      float vein = 1.0 - smoothstep(0.0, uPx * 1.3 + 0.003, abs(q.y));
      vec3 green = ramp(0.36 + r_.y * 0.2 + (q.y > 0.0 ? 0.13 : 0.0) + vein * 0.12 - dry * 0.12);
      float a = leaf * (1.0 - smoothstep(0.75, 1.0, uT));
      o = vec4(green * a, a) + o * (1.0 - a);
    }
    float wide = 0.013 * smoothstep(0.0, 0.25, grown) + 0.004;
    float stem = (1.0 - smoothstep(wide - uPx, wide + uPx, abs(off))) * ends * (1.0 - smoothstep(0.75, 1.0, uT));
    vec3 bark = ramp(0.3 + 0.22 * smoothstep(-wide, wide, off));
    o = vec4(bark * stem, stem) + o * (1.0 - stem);
  }
  float tip = exp(-abs(d) * 16.0) * exp(-abs(grown) * 26.0) * (1.0 - smoothstep(0.45, 0.6, uT));
  float glow = exp(-abs(d) * 9.0) * ends * (1.0 - smoothstep(0.3, 0.8, uT)) * 0.22;
  return o + vec4(ramp(0.8) * (tip * 0.7 + glow), 0.0) * (1.0 - o.a * 0.7);
}

/** Water runs in a ring about the card, up it and over. */
vec4 swirl(vec2 p, float d) {
  float up = smoothstep(0.0, 1.0, uT);
  float on = smoothstep(0.0, 0.14, uT) * (1.0 - smoothstep(0.7, 1.0, uT));
  float off_ = smoothstep(-uPx, uPx, d);
  vec4 o = vec4(0.0);
  for (int i = 0; i < 2; i++) {
    float f = float(i);
    vec2 q = turned(p, 0.16 - f * 0.34);
    q.y -= mix(-0.78, 0.62, up) + f * 0.26;
    float a = 0.8 - f * 0.08 - 0.06 * sin(uT * 3.1), b = a * 0.27;
    float x = q.x / a;
    if (abs(x) >= 1.0) continue;
    float bow = b * sqrt(1.0 - x * x);
    for (int k = 0; k < 2; k++) {
      bool front = k == 0;
      float u = (front ? asin(x) : PI - asin(x)) / (2.0 * PI) + uTime * 0.85 + f * 0.37;
      float n = cloud(vec2(u * 1.0, 0.2 + f * 0.3)), m = cloud(vec2(u * 3.0, 0.7 - uTime * 0.2));
      float high = (0.055 + 0.075 * n) * (0.45 + 0.55 * on);
      float v = (q.y + (front ? bow : -bow) - (n - 0.5) * 0.14) / high;
      float w = (1.0 - smoothstep(0.8, 1.0 + uPx / high, abs(v))) * on * (front ? 1.0 : off_ * 0.75);
      if (w <= 0.0) continue;
      float body = sqrt(max(0.0, 1.0 - v * v));
      float streak = smoothstep(0.5, 0.62, cloud(vec2(u * 2.0, v * 0.12 + f * 0.5)));
      float foam = smoothstep(0.62, 0.95, v + (m - 0.5) * 0.9);
      float shine = exp(-pow((v - 0.38) / 0.16, 2.0)) * (0.35 + 0.65 * smoothstep(0.4, 0.6, m));
      vec3 c = ramp(0.26 + body * 0.2 + streak * 0.14 + shine * 0.3) + foam * 0.5 + shine * 0.18;
      float a_ = w * (0.55 + 0.3 * foam + 0.12 * shine);
      o = front ? vec4(c * w * 0.9, a_) + o * (1.0 - a_) : o + vec4(c * w * 0.6, a_) * (1.0 - o.a);
    }
  }
  return o;
}

/** Turned over: the old side swings up on its long edge, and the new one comes down. */
vec4 flip(vec2 p) {
  float go = smoothstep(0.02, 0.78, uT);
  float turn = PI * go;
  float up = sin(turn);
  // The light in it while it is off the table.
  vec4 o = vec4(ramp(0.55), 0.0) * exp(-max(edge(p), 0.0) * 5.5) * up * 0.42;
  float below = smoothstep(uPx, -uPx, edge(p)) * smoothstep(0.0, 0.03, uT) * (1.0 - smoothstep(0.8, 0.86, uT));
  o = o * (1.0 - below) + vec4(other(0.05) * 0.5, 1.0) * below * 0.92;
  vec2 q = p / (1.0 + 0.16 * up);
  float c = cos(turn), k = 0.55 * up;
  float u = q.x / (abs(c) < 0.002 ? 0.002 : c + q.x * k);
  float near = 1.0 - k * u;
  if (near < 0.25 || abs(u) > 0.6) return o;
  float v = q.y * near;
  float d = edge(vec2(u, v));
  float on = smoothstep(uPx, -uPx, d) * (1.0 - smoothstep(0.86, 1.0, uT));
  vec2 at = vec2((c > 0.0 ? u : -u) + 0.5, v / 1.4 + 0.5);
  vec3 face = c > 0.0 ? texture2D(uMap, at).rgb : texture2D(uBack, at).rgb;
  if ((c > 0.0 ? uHasMap : uHasBack) < 0.5) face = ramp(0.35);
  float sheen = exp(-pow((u * 0.8 + v * 0.35 - (go * 3.2 - 1.6)) / 0.2, 2.0));
  face = face * (1.0 - up * 0.3) + ramp(0.85) * (sheen * 0.45 * up + smoothstep(-0.05, 0.0, d) * up * 0.8);
  return vec4(face * on, on) + o * (1.0 - on);
}

/** Won: two branches of laurel grow up from below and close into a wreath. */
vec4 laurel(vec2 p) {
  vec2 q = vec2(abs(p.x), p.y);
  float r = length(q);
  if (r < 0.52 || r > 1.02) return vec4(0.0);
  float side = p.x < 0.0 ? 0.0 : 40.0;
  // 0 at the bottom, 1 at the top.
  float a = atan(q.x, -q.y) / PI;
  float grown = (1.0 - pow(1.0 - min(1.0, uT / 0.45), 2.5)) * 0.93;
  float on = 1.0 - smoothstep(0.84, 1.0, uT);
  vec4 o = vec4(0.0);
  float stem = abs(r - 0.78 - sin(a * 40.0) * 0.004) - 0.0065 * (1.2 - a);
  float s_ = smoothstep(uPx, -uPx, stem) * step(a, grown) * step(0.03, a);
  o = vec4(ramp(0.36) * s_, s_);
  float at = floor(a * 15.0);
  for (int j = -1; j <= 1; j++)
    for (int i = 0; i < 2; i++) {
      float n = at + float(j);
      if (n < 0.0 || n > 13.0) continue;
      vec2 h = hash(vec2(n + side, float(i)));
      float out_ = i == 0 ? 1.0 : -1.0;
      float b = (n + 0.45 + (i == 0 ? 0.0 : 0.3)) / 15.0;
      float up = smoothstep(b, b + 0.1, grown);
      if (up <= 0.0) continue;
      float th = b * PI;
      vec2 root = vec2(sin(th), -cos(th)) * 0.78;
      // It leans off the branch and lies along it.
      vec2 along_ = vec2(cos(th), sin(th));
      vec2 away = vec2(sin(th), -cos(th)) * out_;
      vec2 dir = normalize(along_ + away * (0.62 + h.x * 0.25));
      vec2 w = q - root;
      float l = dot(w, dir) / ((0.2 + h.y * 0.03) * up);
      float x = dot(w, vec2(-dir.y, dir.x)) / (0.2 * up);
      if (l < 0.0 || l > 1.0) continue;
      float wide = 0.21 * pow(sin(PI * pow(l, 0.72)), 0.9);
      float leaf = smoothstep(uPx * 9.0, -uPx * 9.0, abs(x) - wide);
      float vein = exp(-abs(x) * 70.0) * (1.0 - l);
      float half_ = x * out_ > 0.0 ? 0.14 : 0.0;
      // Light runs round it once it is whole.
      float shine = exp(-pow((b - (uT - 0.36) * 2.6) / 0.09, 2.0));
      vec3 c = ramp(0.36 + half_ + l * 0.12 + h.x * 0.08) * (0.72 + 0.28 * smoothstep(0.0, 0.3, l)) + ramp(0.85) * (vein * 0.22 + shine * 0.55);
      o = vec4(c, 1.0) * leaf + o * (1.0 - leaf);
    }
  return o * on;
}

/** The table answers a finger on it, each in its own way: uStar.x says which. */
vec4 answer(vec2 p) {
  float r = length(p);
  if (r > 1.0) return vec4(0.0);
  float edge_ = 1.0 - smoothstep(0.7, 1.0, r);
  float run = 1.0 - pow(1.0 - uT, 2.2);
  // Water: three rings, lit from above.
  if (uStar.x < 0.5) {
    float slope = 0.0;
    for (int i = 0; i < 3; i++) {
      float x = (r - run * 0.92 + float(i) * 0.15) / 0.05;
      slope += -x * exp(-x * x) * (1.0 - float(i) * 0.28) * step(0.0, run * 0.92 - float(i) * 0.15);
    }
    float lit = slope * dot(p / max(r, 0.001), vec2(-0.5, 0.86)) * 2.2;
    float a = min(abs(lit), 1.0) * 0.62 * edge_ * (1.0 - smoothstep(0.4, 1.0, uT));
    return vec4(ramp(lit > 0.0 ? 0.85 : 0.08) * a, a);
  }
  // Ember rock: it splits, glows and cools.
  if (uStar.x < 1.5) {
    vec2 q = p * 0.26;
    q += (vec2(cloud(p * 0.5), cloud(p * 0.5 + 0.37)) - 0.5) * 0.08;
    float n = abs(cloud(q) - 0.5);
    float in_ = 1.0 - smoothstep(0.2, 0.85, r / max(smoothstep(0.0, 0.2, uT), 0.01));
    float heat = in_ * (1.0 - smoothstep(0.1, 0.9, uT));
    float vein = 1.0 - smoothstep(0.012 * in_, 0.036 * in_ + 0.001, n);
    float a = vein * in_ * (1.0 - smoothstep(0.55, 1.0, uT));
    float glow = (1.0 - smoothstep(0.0, 0.13, n)) * heat * 0.45;
    return vec4(ramp(0.12 + heat * 0.8) * a + ramp(0.45) * glow, a + glow * 0.2);
  }
  // A map: someone draws a small compass there.
  if (uStar.x < 2.5) {
    float w = max(0.012, uPx * 0.8);
    float a = atan(p.x, p.y);
    float drawn = smoothstep(0.0, 0.4, uT);
    float pen = smoothstep(0.02, -0.02, fract(a / (2.0 * PI) + 1.0) - drawn * 1.05);
    float g = (ring(r, 0.5, w) + ring(r, 0.43, w * 0.7) * 0.7) * pen;
    // Four long points and four short, each with one side in shade.
    float b = mod(a + PI * 0.25, PI * 0.5) - PI * 0.25;
    float c = mod(a, PI * 0.5) - PI * 0.25;
    vec2 u = r * vec2(cos(b), sin(b)), v = r * vec2(cos(c), sin(c));
    float grow = smoothstep(0.12, 0.5, uT);
    float big = abs(u.y) - (0.78 * grow - u.x) * 0.15;
    float small = abs(v.y) - (0.42 * grow - v.x) * 0.17;
    float in_ = smoothstep(uPx, -uPx, big), in2 = smoothstep(uPx, -uPx, small) * (1.0 - in_);
    g = max(g * (1.0 - in_), in_ * (u.y > 0.0 ? 0.95 : 0.4));
    g = max(g, in2 * (v.y > 0.0 ? 0.75 : 0.3));
    g *= (0.75 + cloud(p * 0.6) * 0.4) * (1.0 - smoothstep(0.55, 1.0, uT)) * 0.72;
    return vec4(ramp(0.55) * g, g);
  }
  // The rest: the dust on it is pushed out in a ring.
  float n = cloud(p * 0.35 + uTime * 0.03) * 0.65 + cloud(p * 1.1) * 0.35;
  float x = r - run * 0.72 + (n - 0.5) * 0.14;
  float ring_ = exp(-pow(x / 0.05, 2.0)) + exp(-max(-x, 0.0) * 5.0) * step(x, 0.0) * 0.32;
  float a = ring_ * (0.35 + 0.65 * smoothstep(0.3, 0.65, n)) * 0.62 * edge_ * (1.0 - uT) * smoothstep(0.0, 0.06, uT);
  return vec4(ramp(0.55 + n * 0.3) * a, a * 0.7);
}

/** A spell is cast: two rings of runes turn against each other around it, then close on it. */
vec4 chant(vec2 p, float d) {
  if (d < 0.0) return vec4(0.0);
  float r = length(p);
  float open = 1.0 - pow(1.0 - min(1.0, uT / 0.34), 3.0);
  float shut = smoothstep(0.62, 1.0, uT);
  float wide = mix(0.8, 1.0, open) * (1.0 - shut * 0.22);
  float w = max(0.0085, uPx * 0.7);
  float a = atan(p.y, p.x) / (2.0 * PI);
  // Of the ring outside and the one inside, each in its own color.
  vec2 both = vec2(0.0);
  for (int i = 0; i < 2; i++) {
    float out_ = i == 0 ? 1.0 : 0.0;
    float way = i == 0 ? 1.0 : -1.0;
    float high = mix(0.105, 0.135, out_);
    float at = mix(0.9, 1.08, out_) * wide;
    // The letters are written one after the other.
    float n = mix(30.0, 26.0, out_);
    float x = fract(a * way + uTime * 0.05) * n;
    float id = floor(x);
    float there = smoothstep(id / n, id / n + 0.12, open * 1.15);
    vec2 cell = vec2((fract(x) - 0.5) * 1.5 + 0.5, (r - at) / high + 0.5);
    float m = cell.y > 0.0 && cell.y < 1.0 && cell.x > -0.1 && cell.x < 1.1 ? rune(cell, id + out_ * 50.0) * high : 9.0;
    float g = exp(-pow(m / (w * 0.95), 2.0)) * there * 0.95;
    g += ring(r, at + high * 0.68, w * 0.75) * smoothstep(0.0, 0.5, open) * 0.8;
    if (i == 0) both.x = g;
    else both.y = g;
  }
  both.y += ring(r, 0.815 * wide, w * 0.6) * open * 0.7;
  float glow = (exp(-abs(r - 0.99 * wide) * 9.0) * 0.16) * open;
  float out_ = smoothstep(0.97, 1.01, r / wide);
  float fade = 1.0 - smoothstep(0.7, 1.0, uT);
  float all = (min(both.x, 1.0) + glow * out_) * fade;
  float in_ = (min(both.y, 1.0) + glow * (1.0 - out_) + shut * exp(-d * 16.0) * 0.5) * fade;
  vec3 c = ramp(0.4 + min(all, 1.0) * 0.32) * all + other(0.4 + min(in_, 1.0) * 0.32) * in_;
  return vec4(c, (all + in_) * 0.45);
}

// ---------- What a creature brings with it ----------

/** How far around the card, 0 to 1, clockwise from the bottom. */
float round_(vec2 p) { return fract(atan(-p.x, -p.y / 1.3) / (2.0 * PI)); }
/** A round body seen from above: its light, by how far across it one is (-1 to 1). */
float dome(float x) { return 0.62 + 0.38 * sqrt(max(0.0, 1.0 - x * x)) - x * 0.2; }

/** A spider's web is spun over the mat: first the spokes, then thread after thread between them. */
vec4 web(vec2 p, float d) {
  if (d < 0.0) return vec4(0.0);
  const float N = 15.0;
  float r = length(p);
  float a = (atan(p.y, p.x) / (2.0 * PI) + 0.5) * N;
  float n = floor(a), x = fract(a) - 0.5;
  // No two sectors are as wide or reach as far.
  float reach = mix(1.18 + hash(vec2(n, 1.0)).x * 0.3, 1.18 + hash(vec2(mod(n + 1.0, N), 1.0)).x * 0.3, x + 0.5);
  float w = max(0.0065, uPx * 0.6);
  float spoke = (0.5 - abs(x)) * 2.0 * PI * r / N;
  float out_ = smoothstep(0.0, 0.25, uT) * 1.6;
  float g = exp(-pow(spoke / w, 2.0)) * step(r, min(out_, reach + 0.02)) * 0.9;
  // The threads hang a little between the spokes.
  float hang = r * (1.0 + 0.22 * (0.25 - x * x));
  float k = hang / reach * 9.0;
  float spun = smoothstep(0.16, 0.6, uT) * 10.5;
  float which = floor(k + 0.5);
  float there = step(which + (n + x + 0.5) / N, spun) * step(which, 9.0);
  g += exp(-pow((k - which) * reach / 9.0 / w, 2.0)) * there * (0.55 + 0.35 * hash(vec2(n, which)).x);
  // Dew on it.
  vec2 h = hash(vec2(n, which + 20.0));
  float dew = length(vec2((x - (h.x - 0.5) * 0.7) * 2.0 * PI * r / N, (k - which) * reach / 9.0));
  g += smoothstep(0.02, 0.008, dew) * step(0.6, h.y) * there * (0.6 + 0.4 * sin(uTime * 5.0 + h.x * 20.0));
  g = min(g, 1.0) * (1.0 - smoothstep(0.76, 1.0, uT + (cloud(p * 0.4) - 0.5) * 0.2)) * 0.82;
  float shade = 0.2 * smoothstep(1.4, 0.5, r) * smoothstep(0.1, 0.4, uT) * (1.0 - smoothstep(0.8, 1.0, uT));
  return vec4(ramp(0.72) * g, g + shade * (1.0 - g));
}

/** A snake comes out from under the card, winds once around it and goes back. */
vec4 snake(vec2 p, float d) {
  if (d < 0.0 || d > 0.55) return vec4(0.0);
  const float LONG = 0.52;
  float head = uT * (1.12 + LONG + 0.06);
  vec4 o = vec4(0.0);
  for (int i = 0; i < 2; i++) {
    float s = round_(p) + float(i);
    float behind = (head - s) / LONG;
    if (behind < -0.02 || behind > 1.0) continue;
    float in_ = smoothstep(0.0, 0.1, s) * (1.0 - smoothstep(1.02, 1.12, s));
    float mid = mix(-0.16, 0.23, in_) + sin(s * 2.0 * PI * 8.0) * 0.055;
    float b = max(behind, 0.0);
    float thick = 0.07 * (1.0 - smoothstep(0.55, 1.0, b)) + 0.008;
    // Neck and head.
    thick *= 0.78 + 0.45 * exp(-pow((b - 0.035) / 0.028, 2.0)) + 0.22 * smoothstep(0.08, 0.3, b);
    thick *= smoothstep(-0.02, 0.012, behind);
    float x = (d - mid) / max(thick, 0.001);
    float on = smoothstep(uPx, -uPx, abs(d - mid) - thick);
    float shade = smoothstep(0.09, 0.0, abs(d - mid + 0.02) - thick) * 0.4;
    // Diamonds down its back, scales between them.
    float row = s * 74.0;
    float mark = smoothstep(0.1, -0.05, abs(fract(row / 2.6) - 0.5) * 1.5 + abs(x) * 0.8 - 0.62) * smoothstep(0.07, 0.12, b);
    float scale = abs(sin((row * 1.6 + x * 2.0) * PI)) * abs(sin((row * 1.6 - x * 2.0) * PI));
    vec3 c = mix(ramp(0.52), other(0.14), mark * 0.85) * (0.8 + scale * 0.3) * dome(x) * 1.15;
    c += ramp(0.95) * pow(max(0.0, 1.0 - abs(x + 0.35) * 2.2), 3.0) * 0.3;
    float eye = smoothstep(0.24, 0.12, length(vec2((b - 0.035) * 32.0, abs(x) - 0.55)));
    c = mix(c, vec3(1.0, 0.82, 0.2), eye);
    vec4 one = vec4(c * on, on) + vec4(0.0, 0.0, 0.0, shade) * (1.0 - on);
    o = one + o * (1.0 - one.a);
  }
  return o;
}

/** Spirits circle the card, each a pale flame with hollow eyes, and are gone. */
vec4 ghosts(vec2 p, float d) {
  if (d < -0.02 || d > 0.75) return vec4(0.0);
  vec4 o = vec4(0.0);
  float s = round_(p);
  for (int i = 0; i < 5; i++) {
    float n = float(i);
    vec2 h = hash(vec2(n, 4.0));
    float head = n / 5.0 + h.x * 0.06 + uT * (0.62 + h.y * 0.2);
    // Around the card in card widths, ahead of the eyes and behind them.
    float ahead = (fract(s - head + 0.5) - 0.5) * 4.6;
    float mid = 0.3 + sin(uTime * 2.4 + n * 2.1) * 0.07 + uT * uT * 0.12;
    float wave = (cloud(vec2(ahead * 0.35 + uTime * 0.5, n * 0.17)) - 0.5) * 0.3 * smoothstep(0.0, -0.4, ahead);
    float y = d - mid - wave;
    float long_ = clamp(-ahead / 0.62, 0.0, 1.0);
    float thick = ahead > 0.0 ? sqrt(max(0.0, 0.0144 - ahead * ahead)) : 0.12 * pow(1.0 - long_, 0.75);
    float body = smoothstep(0.03, -0.05, abs(y) - thick) * step(ahead, 0.12) * step(-0.62, ahead);
    float wisp = 0.45 + 0.75 * cloud(vec2(ahead * 0.8 + uTime * 0.9, y * 1.2 + n * 0.3));
    float a = body * wisp * (1.0 - long_ * 0.75);
    float glow = exp(-length(vec2(max(abs(ahead + 0.1) - 0.1, 0.0), y)) * 9.0) * 0.3;
    float eyes = smoothstep(0.034, 0.02, length(vec2((ahead - 0.03) * 0.8, abs(y) - 0.045)));
    float mouth = smoothstep(0.03, 0.018, length(vec2(ahead - 0.085, y * 0.8)));
    vec3 c = ramp(0.62 + 0.3 * (1.0 - long_) * wisp);
    float dark = max(eyes, mouth) * body;
    vec4 one = vec4(c * a * (1.0 - dark * 0.92) + ramp(0.55) * glow, min(1.0, a * 0.62 + dark * 0.5 + glow * 0.2));
    o = one + o * (1.0 - one.a);
  }
  return o * smoothstep(0.0, 0.18, uT) * (1.0 - smoothstep(0.68, 1.0, uT)) * smoothstep(-0.02, 0.05, d);
}

/** Arms with suckers feel their way out from under the card, curl and are drawn back. */
vec4 tentacles(vec2 p, float d) {
  if (d < 0.0 || d > 0.8) return vec4(0.0);
  vec4 o = vec4(0.0);
  for (int i = 0; i < 9; i++) {
    float n = float(i);
    vec2 h = hash(vec2(n, 6.0)), k = hash(vec2(n, 12.0));
    float a = (n + 0.2 + h.x * 0.6) / 9.0 * 2.0 * PI;
    vec2 way = vec2(cos(a), sin(a));
    vec2 root = way * min(0.46 / max(abs(way.x), 0.01), 0.66 / max(abs(way.y), 0.01));
    float up = smoothstep(h.y * 0.14, 0.42 + h.y * 0.1, uT) * (1.0 - smoothstep(0.66 + k.x * 0.08, 0.98, uT));
    float far = (0.42 + k.y * 0.24) * up;
    vec2 q = p - root + way * 0.1;
    float l = dot(q, way);
    if (l < 0.0 || l > far + 0.12) continue;
    float t = clamp(l / (far + 0.1), 0.0, 1.0);
    float side = h.y > 0.5 ? 1.0 : -1.0;
    float bend = side * (t * t * 0.3 * up + sin(t * 6.5 - uTime * 3.2 + n) * 0.05 * t);
    float x = dot(q, vec2(-way.y, way.x)) - bend;
    float thick = 0.088 * pow(1.0 - t, 0.62) + 0.004;
    float on = smoothstep(uPx, -uPx, abs(x) - thick) * step(0.02, up);
    float shade = smoothstep(0.08, 0.0, abs(x + 0.02) - thick) * 0.42 * step(0.02, up);
    float u = x / thick * side;
    // Two rows of suckers on the inner side.
    float cell = fract(l * 15.0) - 0.5;
    float ring_ = length(vec2(cell * 0.75, (u - 0.45) * 0.9));
    float sucker = smoothstep(0.34, 0.26, ring_) - smoothstep(0.2, 0.12, ring_) * 0.75;
    vec3 c = ramp(0.36 + t * 0.12) * dome(u) * (0.8 + cloud(q * 1.4) * 0.45);
    c += ramp(0.78) * max(0.0, sucker) * 0.55 * smoothstep(1.0, 0.6, t);
    c += ramp(0.85) * pow(max(0.0, 1.0 - abs(u + 0.55) * 2.4), 2.0) * 0.4;
    vec4 one = vec4(c * on, on) + vec4(0.0, 0.0, 0.0, shade) * (1.0 - on);
    o = one + o * (1.0 - one.a);
  }
  return o;
}

/** Leaves out of a spellbook whirl up around the card, written over with runes that glow. */
vec4 pages(vec2 p, float d) {
  vec4 o = vec4(0.0);
  float out_ = 1.0 - pow(1.0 - min(1.0, uT * 1.25), 2.2);
  for (int i = 0; i < 9; i++) {
    float n = float(i);
    vec2 h = hash(vec2(n, 7.0)), k = hash(vec2(n, 13.0));
    float a = (n + h.x * 0.6) / 9.0 * 2.0 * PI + out_ * (1.5 + k.x * 0.7);
    vec2 at = vec2(cos(a), sin(a) * 1.25) * (0.4 + out_ * (0.38 + h.y * 0.3));
    vec2 q = turned(p - at, a * 0.8 + k.y * 5.0 + sin(uTime * 2.0 + n) * 0.3);
    // It turns over in the air.
    float flat_ = cos(uTime * (2.2 + k.x * 1.6) + k.y * 6.0);
    q.x /= sign(flat_) * max(abs(flat_), 0.12);
    float size = 1.05 + h.y * 0.4;
    q /= size;
    q.y += q.x * q.x * 0.5;
    float e = max(abs(q.x) - 0.115, abs(q.y) - 0.155);
    float on = smoothstep(uPx, -uPx, e * size * max(abs(flat_), 0.3));
    vec2 cell = vec2(q.x / 0.052 + 2.0, q.y / 0.075 + 2.0);
    float m = rune(fract(cell), dot(floor(cell), vec2(1.0, 7.0)) + n * 31.0);
    float ink = smoothstep(0.13, 0.05, m) * step(abs(q.x), 0.1) * step(abs(q.y), 0.14);
    vec3 paper = other(0.62 + cloud(q * 1.3) * 0.25) * (0.66 + 0.34 * abs(flat_)) * (1.0 - smoothstep(-0.03, 0.0, e) * 0.25);
    vec3 c = mix(paper, ramp(0.24), ink * 0.9);
    float shade = smoothstep(0.05, -0.03, max(abs(q.x + 0.03) - 0.115, abs(q.y - 0.05) - 0.155)) * 0.32;
    vec4 one = vec4(c * on, on) + vec4(0.0, 0.0, 0.0, shade) * (1.0 - on);
    one *= smoothstep(0.0, 0.1, uT) * (1.0 - smoothstep(0.6 + h.x * 0.15, 0.85 + h.x * 0.15, uT));
    o = one + o * (1.0 - one.a);
  }
  return o * smoothstep(-0.03, 0.03, d);
}

/** Daggers out of the dark, one after the other, stand in the table around the card. */
vec4 daggers(vec2 p) {
  vec4 o = vec4(0.0);
  for (int i = 0; i < 5; i++) {
    float n = float(i);
    vec2 h = hash(vec2(n, 8.0));
    float start = 0.02 + n * 0.055;
    float t = (uT - start) / 0.09;
    if (t < 0.0) continue;
    float a = (n * 2.0 + 0.3 + h.x * 0.5) / 5.0 * 2.0 * PI;
    vec2 way = vec2(cos(a), sin(a));
    vec2 tip = way * min(0.62 / max(abs(way.x), 0.01), 0.84 / max(abs(way.y), 0.01));
    float fly = 1.0 - min(t, 1.0);
    // It shivers where it struck.
    float shiver = sin((t - 1.0) * 9.0) * exp(-max(t - 1.0, 0.0) * 1.1) * step(1.0, t) * 0.16;
    vec2 q = turned(p - tip - way * fly * 1.1, -a + PI * 0.5 + shiver + (h.y - 0.5) * 0.5);
    float gone = 1.0 - smoothstep(0.72, 0.95, uT);
    // Its point is at 0, the handle up from there.
    float y = q.y, x = abs(q.x);
    float blade = max(x - 0.042 * smoothstep(0.0, 0.12, y), max(-y, y - 0.27));
    float guard_ = max(x - 0.095, abs(y - 0.285) - 0.018);
    float grip = max(x - 0.024, abs(y - 0.36) - 0.07);
    float knob = length(vec2(x, y - 0.445)) - 0.034;
    float metal = min(guard_, knob);
    float e = min(min(blade, grip), metal);
    float on = smoothstep(uPx, -uPx, e);
    vec3 c = blade < 0.0 ? ramp(q.x > 0.0 ? 0.78 : 0.45) : metal < grip ? other(0.5 + (0.3 - x * 2.0) * 0.4) : vec3(0.13, 0.075, 0.05) * (1.4 + sin(y * 190.0) * 0.5);
    vec2 u = q + vec2(0.05, 0.03) * (1.0 + fly * 3.0);
    float shade = smoothstep(0.05, -0.02, max(abs(u.x) - 0.045, max(-u.y, u.y - 0.45))) * 0.42;
    float hit = exp(-max(t - 1.0, 0.0) * 2.2) * step(1.0, t) * exp(-length(p - tip) * 26.0);
    vec4 one = (vec4(c * on, on) + vec4(0.0, 0.0, 0.0, shade) * (1.0 - on)) * gone + vec4(ramp(0.95) * hit, hit * 0.3);
    o = one + o * (1.0 - min(one.a, 1.0));
  }
  return o;
}

/** A fuse is laid around the card and lit: the spark runs along it, and at its end it goes off. */
vec4 fuse(vec2 p, float d) {
  float s = round_(p);
  const float BURN = 0.7;
  float head = 0.02 + smoothstep(0.0, 1.0, uT / BURN) * 0.95;
  float mid = 0.13 + sin(s * 2.0 * PI * 7.0) * 0.022;
  float x = (d - mid) / 0.021;
  float rope = smoothstep(1.0 + uPx * 40.0, 1.0 - uPx * 40.0, abs(x)) * step(head, s) * step(s, 0.97);
  float twist = 0.55 + 0.45 * sin((s * 230.0 + x * 1.2));
  vec4 o = vec4(vec3(0.62, 0.48, 0.3) * twist * dome(x) * rope, rope) * smoothstep(0.0, 0.05, uT);
  // Scorched where it burned.
  float black = exp(-x * x * 0.3) * step(s, head) * step(0.02, s) * 0.45 * (1.0 - smoothstep(0.8, 1.0, uT));
  o += vec4(0.0, 0.0, 0.0, black) * (1.0 - o.a);
  // The spark, throwing off smaller ones.
  float ahead = (s - head) * 4.6;
  vec2 q = vec2(ahead, d - mid);
  float r = length(q);
  float ray = pow(cloud(vec2(atan(q.y, q.x) / (2.0 * PI) * 3.0, uTime * 7.0)), 2.0);
  float lit = (exp(-r * 22.0) * 1.5 + exp(-r * 8.0) * 0.4 + exp(-r * (34.0 - ray * 24.0)) * 0.7) * step(uT, BURN);
  // And then.
  float after = max(uT - BURN, 0.0) / (1.0 - BURN);
  vec2 c = p - vec2(-0.05, -0.84);
  float far = length(c);
  float big = 0.75 * (1.0 - pow(1.0 - after, 3.5));
  float lump = cloud(c * 0.55 + after * 0.12) * 0.6 + cloud(c * 1.5 - after * 0.2) * 0.4;
  float ball = smoothstep(0.1, -0.12, far - big * (0.55 + lump * 0.9)) * step(BURN, uT);
  // Fire inside, eaten up by smoke from its edge.
  float heat = clamp(1.35 - after * 1.5 - far / max(big, 0.01) * 0.75 + (lump - 0.5) * 1.6, 0.0, 1.0);
  float smoke_ = ball * (1.0 - smoothstep(0.45, 1.0, after));
  vec4 bang = vec4(mix(other(0.35 + lump * 0.5), ramp(0.35 + heat * 0.62) * 1.1, smoothstep(0.05, 0.4, heat)) * smoke_, smoke_ * 0.92);
  float flash = exp(-after * 9.0) * step(BURN, uT) * exp(-far * 3.5);
  // The fuse lies under the other cards; what goes off stands over them.
  o = bang + o * bare(vP) * (1.0 - bang.a);
  return o + vec4(ramp(0.55 + min(lit, 1.0) * 0.45) * lit, lit * 0.35) + vec4(ramp(0.85) * flash, flash * 0.3);
}

/** Slime wells up from under the card, swells and trembles, and draws back. */
vec4 ooze(vec2 p, float d) {
  if (d < 0.0 || d > 0.75) return vec4(0.0);
  float up = smoothstep(0.0, 0.4, uT) * (1.0 - smoothstep(0.66, 1.0, uT));
  // Its height, and the slope of it: three looks at the same field.
  float h[3];
  for (int k = 0; k < 3; k++) {
    vec2 q = p + (k == 1 ? vec2(0.012, 0.0) : k == 2 ? vec2(0.0, 0.012) : vec2(0.0));
    float f = (cloud(q * 0.42 + vec2(uTime * 0.03, 0.0)) - 0.5) * 0.85;
    // Lobes that run out further than the rest.
    float lobe = sin(round_(q) * 2.0 * PI * 9.0 + uSeed * 6.0) * 0.5 + 0.5;
    float x = edge(q) - (0.15 + lobe * lobe * 0.13) * up + f * 0.22 * up;
    float v = (1.0 - exp(min(x, 0.0) * 9.0)) * 0.95 + (cloud(q * 0.9 + uTime * 0.02) - 0.5) * 0.35 * smoothstep(0.0, -0.1, x);
    // Bubbles that rise in it.
    for (int i = 0; i < 7; i++) {
      vec2 e = hash(vec2(float(i), 15.0)), g = hash(vec2(float(i), 21.0));
      float a = (float(i) + e.x) / 7.0 * 2.0 * PI;
      vec2 way = vec2(cos(a), sin(a));
      vec2 at = way * (min(0.5 / max(abs(way.x), 0.01), 0.7 / max(abs(way.y), 0.01)) + 0.04 + e.y * 0.14);
      float life = fract(uTime * (0.55 + g.x * 0.4) + g.y);
      float size = 0.085 * smoothstep(0.0, 0.8, life) * step(life, 0.93);
      v += smoothstep(size, size * 0.2, length(q - at)) * 0.35 * smoothstep(0.02, -0.08, x);
    }
    h[k] = v;
  }
  float on = smoothstep(0.03, 0.09, h[0]) * step(0.02, up);
  vec2 slope = vec2(h[0] - h[1], h[0] - h[2]) / 0.012;
  float lit = dot(slope, vec2(-0.5, 0.86)) * 0.09;
  float shine = smoothstep(0.52, 0.72, lit) + smoothstep(0.2, 0.26, lit) * smoothstep(0.34, 0.28, lit) * 0.25;
  vec3 c = ramp(0.2 + h[0] * 0.2 + lit * 0.42) + vec3(shine * 0.6);
  float shade = smoothstep(0.0, 0.06, h[0]) * 0.35;
  return vec4(c * on, on * 0.94) + vec4(0.0, 0.0, 0.0, shade * (1.0 - on));
}

/** Stones push up through the table and stand around the card like a wall. */
vec4 stones(vec2 p, float d) {
  if (d < -0.02 || d > 0.34) return vec4(0.0);
  float s = round_(p);
  vec4 o = vec4(0.0);
  for (int row = 0; row < 2; row++) {
    float y0 = 0.07 + float(row) * 0.125;
    float n = 22.0 + float(row) * 4.0;
    float x = s * n + float(row) * 0.5;
    vec2 h = hash(vec2(mod(floor(x), n), 30.0 + float(row)));
    // They come up one after the other, from below the card to above it on both sides.
    float turn = abs(s - 0.5) * -2.0 + 1.0;
    float start = turn * 0.24 + h.x * 0.06 + float(row) * 0.05;
    float up = smoothstep(start, start + 0.1, uT) * (1.0 - smoothstep(0.72 + h.y * 0.1, 0.9 + h.y * 0.1, uT));
    if (up <= 0.0) continue;
    // Each a block with worn corners.
    vec2 q = vec2((fract(x) - 0.5) * 4.6 / n, d - y0);
    q = turned(q, (h.x - 0.5) * 0.3);
    vec2 half_ = vec2(0.085 + h.y * 0.012, 0.05) * mix(0.55, 1.0, up);
    vec2 b = abs(q) - half_ + 0.02;
    float e = length(max(b, 0.0)) + min(max(b.x, b.y), 0.0) - 0.02 + (cloud(p * 1.3) - 0.5) * 0.022;
    float on = smoothstep(uPx, -uPx, e);
    float grain = cloud(p * 1.1 + h) * 0.6 + cloud(p * 2.7) * 0.4;
    float rim = smoothstep(-0.028, 0.0, e);
    // Lit from the top of the table, wherever it stands.
    vec2 out_ = normalize(p + 1e-4);
    float top = dot(b.x > b.y ? vec2(-out_.y, out_.x) * sign(-q.x) : out_ * sign(q.y), vec2(-0.4, 0.92));
    vec3 c = ramp(0.2 + grain * 0.42 + h.y * 0.1 + rim * top * 0.3) * mix(0.55, 1.0, up);
    float shade = smoothstep(0.06, -0.01, e) * 0.5 * up;
    float dust = exp(-pow((uT - start - 0.06) / 0.05, 2.0)) * exp(-max(e, 0.0) * 18.0) * 0.3;
    float seen = smoothstep(0.0, 0.25, up);
    vec4 one = (vec4(c * on, on) + vec4(0.0, 0.0, 0.0, shade) * (1.0 - on)) * seen + vec4(ramp(0.8) * dust, dust * 0.8);
    o = one + o * (1.0 - min(one.a, 1.0));
  }
  return o * smoothstep(-0.02, 0.0, d);
}

/** Arrows come down out of the sky and stand in the table, quivering. */
vec4 arrows(vec2 p) {
  vec4 o = vec4(0.0);
  for (int i = 0; i < 8; i++) {
    float n = float(i);
    vec2 h = hash(vec2(n, 41.0)), k = hash(vec2(n, 43.0));
    float t = (uT - 0.02 - n * 0.032) / 0.075;
    if (t < 0.0) continue;
    float a = (mod(n * 3.0, 8.0) + h.x * 0.7) / 8.0 * 2.0 * PI;
    vec2 way = vec2(cos(a), sin(a));
    vec2 tip = way * (min(0.5 / max(abs(way.x), 0.01), 0.7 / max(abs(way.y), 0.01)) + 0.12 + h.y * 0.22);
    float fly = 1.0 - min(t, 1.0);
    float shiver = sin((t - 1.0) * 8.0) * exp(-max(t - 1.0, 0.0) * 0.9) * step(1.0, t) * 0.12;
    // All from about the same side, as from one volley.
    vec2 q = turned(p - tip - vec2(-0.45, 0.9) * fly * 1.6, -0.46 + (k.x - 0.5) * 0.35 + shiver);
    float gone = 1.0 - smoothstep(0.7, 0.95, uT);
    float y = q.y, x = abs(q.x);
    float shaft = max(x - 0.0085, max(-y, y - 0.36));
    float feather = max(x - 0.03 * smoothstep(0.22, 0.26, y), max(0.22 - y - x * 0.9, y - 0.37 - x * 1.1));
    float e = min(shaft, feather);
    float on = smoothstep(uPx, -uPx, e);
    vec3 c = shaft < feather && x < 0.0085 ? vec3(0.42, 0.29, 0.16) * (1.2 - q.x * 40.0) : mix(ramp(0.6), vec3(0.93, 0.9, 0.82), step(0.32, y) * 0.8) * ((q.x > 0.0 ? 1.0 : 0.7) + sin(y * 260.0 - x * 150.0) * 0.12);
    // Its shadow lies on the table, longer than it is.
    vec2 u = turned(p - tip, -1.05 + (k.x - 0.5) * 0.35);
    float shade = smoothstep(0.02, -0.01, max(abs(u.x) - 0.008 - step(0.22, u.y) * 0.02, max(-u.y, u.y - 0.36))) * 0.42 * step(1.0, t);
    float hole = smoothstep(0.03, 0.005, length(p - tip)) * 0.7 * step(1.0, t);
    float hit = exp(-max(t - 1.0, 0.0) * 1.6) * step(1.0, t) * exp(-length(p - tip) * 20.0) * 0.6;
    vec4 one = (vec4(c * on, on) + vec4(0.0, 0.0, 0.0, max(shade, hole)) * (1.0 - on)) * gone + vec4(other(0.8) * hit, hit * 0.6);
    o = one + o * (1.0 - min(one.a, 1.0));
  }
  return o;
}

/** A song: a staff of light winds around the card and its notes dance along it. */
vec4 song(vec2 p, float d) {
  if (d < 0.0 || d > 0.66) return vec4(0.0);
  float s = round_(p);
  float drawn = smoothstep(0.0, 0.4, uT) * 1.1;
  float on = step(s, drawn) * (1.0 - smoothstep(0.7, 1.0, uT));
  float mid = 0.3 + sin(s * 2.0 * PI * 3.0 - uTime * 1.6) * 0.075;
  float w = max(0.0055, uPx * 0.55);
  float g = 0.0;
  for (int i = -2; i <= 2; i++) g += exp(-pow((d - mid - float(i) * 0.045) / w, 2.0)) * 0.42;
  g += exp(-pow((d - mid) / 0.16, 2.0)) * 0.07;
  const float N = 15.0;
  float x = s * N - uTime * 0.35;
  float n = floor(x);
  vec2 h = hash(vec2(mod(n, 60.0), 51.0));
  vec2 q = vec2((fract(x) - 0.5) * 4.6 / N, d - mid - (floor(h.x * 5.0) - 2.0) * 0.0225);
  q.y -= abs(sin(uTime * 5.0 + n * 1.7)) * 0.02;
  // Seen from outside the card, upright: head, stem and flag.
  vec2 e = turned(q, 0.45);
  float note = length(e / vec2(1.35, 0.92)) - 0.027;
  float stem = max(abs(q.x - 0.03) - 0.005, abs(q.y - 0.062) - 0.062);
  float flag = h.y > 0.45 ? max(abs(q.y - 0.115 + (q.x - 0.03) * 0.8) - 0.012, abs(q.x - 0.052) - 0.024) : 9.0;
  float body = smoothstep(uPx, -uPx, min(note, min(stem, flag))) * step(0.12, h.x);
  float glow = exp(-max(length(q) - 0.02, 0.0) * 26.0) * 0.3;
  vec3 c = ramp(0.55) * g + ramp(0.88) * body + ramp(0.6) * glow;
  return vec4(c, g * 0.35 + body * 0.9) * on;
}

// ---------- What a spell throws ----------
// It flies toward up; uStar.x is the part of its life it is in the air, y how high it is for its width.

/** A burning rock out of the sky. */
vec4 meteor(vec2 v) {
  vec2 q = vec2(v.x, v.y * uStar.y);
  float fall = min(1.0, uT / uStar.x), after = max(0.0, uT - uStar.x) / (1.0 - uStar.x);
  vec2 c = q - vec2(0.0, uStar.y * 0.5 - 0.3);
  float grow = mix(1.35, 0.9, fall);
  c /= grow;
  // The flames stream off behind it.
  float back = max(-c.y, 0.0);
  float n = cloud(vec2(c.x * 0.8, c.y * 0.32 + uTime * 2.6)) * 0.6 + cloud(vec2(c.x * 2.0, c.y * 0.8 + uTime * 4.2)) * 0.4;
  float wide = 0.27 * (1.0 - smoothstep(0.0, 1.6, back) * 0.75);
  float flame = smoothstep(1.0, 0.15, abs(c.x + (n - 0.5) * 0.2 * back) / wide) * (1.0 - smoothstep(0.35, 1.5, back + (n - 0.5) * 1.3));
  flame *= smoothstep(0.3, 0.12, c.y > 0.0 ? length(c) : 0.0);
  float heat = flame * (0.5 + n * 0.75) * (1.0 - back * 0.3);
  // Tumbling, lit by its own fire.
  vec2 k = turned(c, uTime * 7.0);
  float lump = 0.185 + (cloud(vec2(atan(k.y, k.x) / (2.0 * PI) * 2.0, 0.7)) - 0.5) * 0.09;
  float rock = smoothstep(uPx, -uPx, length(c) - lump);
  float grain = cloud(k * 1.5) * 0.6 + cloud(k * 4.0) * 0.4;
  float crack_ = smoothstep(0.05, 0.0, abs(cloud(k * 0.9 + 0.4) - 0.5));
  float front = smoothstep(-0.12, 0.2, c.y);
  vec3 stone = other(0.2 + grain * 0.4) * 0.8 + ramp(0.62) * (crack_ * 0.9 + front * 0.65 * grain + smoothstep(0.1, 0.19, length(c)) * 0.5);
  float gone = step(after, 0.001);
  vec4 o = vec4(ramp(0.3 + min(heat, 1.0) * 0.68) * min(heat * 1.5, 1.2), min(heat, 1.0) * 0.75);
  o = vec4(stone * rock, rock) + o * (1.0 - rock);
  o *= gone;
  return o + vec4(ramp(0.6), 0.2) * exp(-length(c) * 5.0) * 0.35 * gone;
}

/** A sword made of light, or of the dark, that goes in to the hilt's shine and fades there. */
vec4 sword(vec2 v) {
  vec2 q = vec2(v.x, uStar.y * 0.5 - v.y * uStar.y);
  float after = max(0.0, uT - uStar.x) / (1.0 - uStar.x);
  float shiver = sin(after * 42.0) * exp(-after * 9.0) * 0.045 * step(0.001, after);
  q.x += shiver * q.y;
  // From its point, at 0, back to the pommel.
  float y = q.y + smoothstep(0.0, 0.08, after) * 0.32, x = abs(q.x);
  float edge_ = 0.1 * smoothstep(0.0, 0.3, y) + 0.012;
  float blade = max(x - edge_, max(-y, y - 1.32));
  float guard_ = length(max(abs(vec2(x, y - 1.36 - x * x * 0.7)) - vec2(0.27, 0.022), 0.0)) - 0.022;
  float grip = max(x - 0.038, abs(y - 1.53) - 0.15);
  float knob = length(vec2(x, y - 1.73)) - 0.06;
  float metal = min(guard_, knob);
  float e = min(min(blade, grip), metal);
  float on = smoothstep(uPx, -uPx, e) * step(0.0, q.y);
  float fuller = smoothstep(0.03, 0.02, x) * step(0.22, y) * step(y, 1.2);
  float side = q.x > 0.0 ? 0.85 : 0.5;
  vec3 c = blade < 0.0 ? ramp(side - fuller * 0.22 + smoothstep(0.012, 0.0, edge_ - x) * 0.3) : metal < grip ? other(0.55 + (0.12 - x) * 0.9 + (q.x > 0.0 ? 0.12 : 0.0)) : vec3(0.12, 0.08, 0.07) * (1.3 + 0.6 * sin((y + q.x) * 130.0));
  // Light runs up it as it strikes.
  c += ramp(0.95) * exp(-pow((y - after * 3.4) / 0.13, 2.0)) * step(0.001, after) * 0.8;
  float glow = exp(-max(e, 0.0) * 17.0) * 0.5;
  float streak = exp(-x * 16.0) * smoothstep(1.4, 2.1, y) * (1.0 - smoothstep(2.1, uStar.y, y)) * (1.0 - after);
  float seen = smoothstep(0.0, 0.05, uT) * (1.0 - smoothstep(0.45, 1.0, after));
  return (vec4(c * on, on) + vec4(ramp(0.62), 0.25) * (glow + streak * 0.5) * (1.0 - on) * step(0.0, q.y + 0.1)) * seen;
}

/** An eye opens on the mat, looks about, and shuts: more is known now. */
vec4 eye(vec2 v) {
  vec2 q = v * 2.0;
  float open = smoothstep(0.0, 0.2, uT) * (1.0 - smoothstep(0.8, 0.97, uT));
  // It blinks once.
  open *= 1.0 - 0.92 * exp(-pow((uT - 0.52) / 0.035, 2.0));
  float seen = smoothstep(0.0, 0.06, uT) * (1.0 - smoothstep(0.88, 1.0, uT));
  float along = clamp(1.0 - q.x * q.x / 0.58, 0.0, 1.0);
  float top = 0.36 * pow(along, 0.85) * open, low = -0.25 * pow(along, 1.15) * open;
  float in_ = min(top - q.y, q.y - low);
  float inside = smoothstep(0.0, uPx * 3.0, in_) * step(0.0005, along);
  // Where it looks: to one side, to the other, then at you.
  float look = 0.13 * (smoothstep(0.24, 0.3, uT) * -1.0 + smoothstep(0.38, 0.44, uT) * 2.0 - smoothstep(0.56, 0.62, uT));
  vec2 c = q - vec2(look, 0.03);
  float r = length(c), a = atan(c.y, c.x);
  float R = 0.25;
  float iris = smoothstep(R, R - uPx * 3.0, r);
  float fiber = cloud(vec2(a / PI * 1.5 + 3.0, r * 0.35)) * 0.6 + cloud(vec2(a / PI * 5.0, r * 0.9 + 0.3)) * 0.4;
  float wide = 0.075 + 0.045 * smoothstep(0.62, 0.8, uT) + 0.008 * sin(uTime * 7.0);
  float pupil = smoothstep(wide + 0.012, wide, r);
  vec3 eyeball = mix(vec3(0.05, 0.05, 0.07), ramp(0.35) * 0.35, 0.5) * (0.5 + smoothstep(0.0, 0.16, in_) * 0.8);
  vec3 col = ramp(0.38 + fiber * 0.55 + ring(r, wide + 0.03, 0.03) * 0.35) * (0.45 + 0.9 * fiber) * smoothstep(R + 0.02, R - 0.07, r);
  col = mix(col, vec3(0.01, 0.01, 0.02), pupil);
  col = mix(eyeball, col, iris);
  // The upper lid throws its shadow; the lamp shows in it.
  col *= 0.45 + 0.55 * smoothstep(0.0, 0.12, top - q.y);
  col += vec3(1.0) * smoothstep(0.034, 0.018, length(c - vec2(-0.075, 0.085))) * 0.9;
  col += vec3(1.0) * smoothstep(0.018, 0.008, length(c - vec2(0.07, -0.08))) * 0.4;
  // The lids are drawn as lines of light, heavier above.
  float reach = step(abs(q.x), 0.775);
  float up = abs(q.y - top) / (0.011 + 0.012 * along), down = abs(q.y - low) / (0.006 + 0.006 * along);
  float line = max(smoothstep(1.5, 0.7, up), smoothstep(1.5, 0.7, down)) * reach;
  float fold = smoothstep(1.6, 0.6, abs(q.y - (0.36 * pow(along, 0.8) * (0.35 + 0.65 * open) + 0.085)) / 0.007) * step(abs(q.x), 0.62) * 0.55;
  // Rays stand round it like lashes, long and short by turns.
  vec2 e = vec2(q.x / 1.25, q.y * (q.y > 0.0 ? 1.45 : 1.8));
  float er = length(e), ea = atan(e.y, e.x) / (2.0 * PI) * 28.0;
  float n = floor(ea + 0.5), far = mod(n, 2.0) < 0.5 ? 0.25 : 0.14;
  float grown = far * smoothstep(0.08, 0.3, uT) * (0.25 + 0.75 * open);
  float d2 = (er - 0.67) / max(grown, 0.001);
  float lash = smoothstep(0.12, 0.05, abs(ea - n) / max(1.0 - d2, 0.05)) * step(0.0, d2) * step(d2, 1.0);
  float lit = max(max(line, fold), lash * 0.85);
  float haze = exp(-max(-in_, 0.0) * 9.0) * 0.28 * open * (1.0 - inside) * smoothstep(1.0, 0.6, length(q));
  vec4 o = vec4(col, 1.0) * inside;
  o = o * (1.0 - lit) + vec4(ramp(0.82) * lit, lit);
  return (o + vec4(ramp(0.55), 0.3) * haze) * seen;
}

/** One row of a beast's teeth, their points toward y = 0, the gum gap away. x: how solid, y: how lit. */
vec2 teeth(vec2 q, float gap, float shift) {
  const float N = 9.0;
  float bend = q.x * q.x * 0.36;
  float y = q.y - gap + bend;
  float k = clamp(floor((q.x + 0.7) / 1.4 * N + shift), 0.0, N - 1.0);
  float x = ((q.x + 0.7) / 1.4 * N + shift - k - 0.5) * 2.0;
  float from = abs(k - (N - 1.0) * 0.5);
  // Fangs near the front, small ones between and behind.
  float tall = from == 2.0 ? 0.52 : from < 2.0 ? 0.26 : 0.36 - (from - 3.0) * 0.07;
  float up = clamp((y + tall) / tall, 0.0, 1.0);
  float wide = pow(up, 0.62) * 0.94;
  float lean = x + (1.0 - up) * 0.35 * sign(q.x);
  float tooth = smoothstep(1.0, 0.86, abs(lean) / max(wide, 0.001)) * step(-tall, y) * step(y, 0.02);
  float light = (0.45 + 0.5 * up) * (1.0 - 0.55 * smoothstep(-0.2, 1.0, lean / max(wide, 0.001)));
  float gum = smoothstep(-0.05, 0.0, y + abs(x) * 0.05) * smoothstep(0.42, 0.08, y) * smoothstep(0.82, 0.62, abs(q.x));
  return vec2(max(tooth, gum * 0.8), tooth > 0.5 ? light : -gum);
}
/** A beast's jaws close on it; uStar.x is when they meet. */
vec4 jaws(vec2 v) {
  vec2 q = v * 2.0;
  float shut = smoothstep(0.0, 1.0, uT / uStar.x);
  shut = shut * shut * shut;
  float after = max(0.0, uT - uStar.x) / (1.0 - uStar.x);
  float gap = mix(0.98, 0.17, shut) + exp(-after * 16.0) * sin(after * 60.0) * 0.03 * step(0.001, after) + smoothstep(0.35, 1.0, after) * 0.45;
  vec2 hi = teeth(q, gap, 0.0), lo = teeth(vec2(q.x, -q.y), gap, 0.5);
  vec2 t = hi.x > lo.x * 0.999 ? hi : lo;
  float n = cloud(q * 0.35 + vec2(0.0, uTime * 0.12));
  vec3 c = t.y > 0.0 ? mix(ramp(0.5), vec3(1.0, 0.97, 0.86), 0.72) * t.y * 1.15 : ramp(0.16 + n * 0.3) * 0.8;
  float solid = t.x * (t.y > 0.0 ? 0.97 : 0.92 * smoothstep(0.2, 0.5, n + 0.18));
  float seen = smoothstep(0.0, 0.3, uT / uStar.x) * (1.0 - smoothstep(0.4, 1.0, after));
  float bite = exp(-abs(q.y) * 16.0) * exp(-after * 7.0) * step(0.001, after) * smoothstep(0.75, 0.2, abs(q.x));
  return (vec4(c * solid, solid) + vec4(ramp(0.9), 0.4) * bite * 0.7) * seen;
}

float oval(vec2 p, vec2 r) { return (length(p / r) - 1.0) * min(r.x, r.y); }
float box_(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
float melt(float a, float b, float k) { float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0); return mix(b, a, h) - k * h * (1.0 - h); }

/** A skull comes up out of the mat and laughs: something is taken out of a hand. */
vec4 skull(vec2 v) {
  vec2 q = v * 2.0;
  float seen = smoothstep(0.0, 0.2, uT) * (1.0 - smoothstep(0.72, 1.0, uT));
  // Three laughs, each smaller.
  float laugh = abs(sin(clamp((uT - 0.28) / 0.4, 0.0, 1.0) * PI * 3.0)) * 0.1 * (1.0 - uT * 0.6);
  q.y -= laugh * 0.25;
  float x = abs(q.x);
  vec2 m = vec2(x, q.y);
  float head = oval(m - vec2(0.0, 0.2), vec2(0.5, 0.47));
  head = melt(head, box_(m - vec2(0.0, -0.13), vec2(0.35, 0.18), 0.1), 0.12);
  // The hollows of the temples and the cheeks.
  head = max(head, -(length(m - vec2(0.62, -0.09)) - 0.19));
  float teeth_ = box_(m - vec2(0.0, -0.345), vec2(0.225, 0.075), 0.03);
  float jaw = q.y + laugh;
  float chin = melt(oval(vec2(x, jaw + 0.55), vec2(0.27, 0.15)), box_(vec2(x - 0.27, jaw + 0.42), vec2(0.045, 0.17), 0.04), 0.09);
  float lower = box_(vec2(x, jaw + 0.475), vec2(0.2, 0.055), 0.025);
  float sockets = oval(turned(m - vec2(0.2, 0.05), 0.22), vec2(0.145, 0.125));
  float nose = max(abs(x - 0.035) * 1.4 + (q.y + 0.13) * 0.55 - 0.045, -(q.y + 0.215));
  float bone = min(min(head, teeth_), min(chin, lower));
  float hole = min(sockets, nose);
  float on = smoothstep(uPx * 2.0, 0.0, bone);
  // Lit from above, by its own rounding.
  float round1 = smoothstep(0.0, 0.3, -min(head, chin));
  float n = cloud(q * 0.45) * 0.65 + cloud(q * 1.7) * 0.35;
  float light = 0.2 + round1 * 0.42 + (q.y + 0.25) * 0.34 + (n - 0.5) * 0.35;
  light -= smoothstep(0.09, 0.0, hole) * 0.25;
  // A crack over the brow, and the gaps between the teeth.
  float crackline = abs(q.x - 0.15 - (cloud(vec2(q.y * 0.8, 0.3)) - 0.5) * 0.3 - (q.y - 0.4) * 0.25);
  light -= smoothstep(0.014, 0.004, crackline) * smoothstep(0.27, 0.4, q.y) * 0.4;
  float rows = min(teeth_, lower) < 0.0 ? smoothstep(0.35, 0.49, abs(fract(q.x / 0.092) - 0.5)) : 0.0;
  light = min(teeth_, lower) < 0.0 ? 0.72 - rows * 0.6 - smoothstep(0.03, 0.0, -min(teeth_, lower)) * 0.25 : light;
  vec3 c = mix(ramp(clamp(light, 0.05, 0.98)), vec3(0.94, 0.88, 0.76) * light, 0.55);
  // Cold lights in its eyes, brighter as it laughs.
  float dark = smoothstep(uPx * 2.0, -uPx * 2.0, hole);
  float ember = exp(-length(m - vec2(0.19, 0.035)) * 17.0) * smoothstep(0.16, 0.34, uT);
  c = mix(c, ramp(0.1) * 0.25, dark) + ramp(0.85) * ember * (1.1 + laugh * 6.0);
  // It rises from the chin up and goes the way smoke does.
  float torn = smoothstep(0.0, 0.18, uT * 5.2 - 0.1 - (q.y * -0.4 + 0.5) - n * 0.3) * smoothstep(0.0, 0.16, 1.22 - uT + n * 0.35 - 0.42);
  float rim = exp(-max(bone, 0.0) * 13.0) * (1.0 - on);
  float smoke_ = cloud(q * 0.5 + vec2(uTime * 0.05, -uTime * 0.22)) ;
  return (vec4(c * on, on) * torn + vec4(ramp(0.55), 0.35) * rim * (0.35 + smoke_ * 0.7) * smoothstep(1.0, 0.7, length(q))) * seen;
}

/** A tree grows out of the mat, bough from bough, and comes into leaf: a land is sought. */
vec4 tree(vec2 v) {
  vec2 q = v * 2.0 + vec2(0.0, 0.94);
  float grow = smoothstep(0.0, 0.5, uT) * 5.6;
  // It leans a little, as if there were a wind.
  q.x += (sin(uTime * 1.6 + q.y * 1.8) * 0.018 + (cloud(vec2(q.y * 0.35, 0.2)) - 0.5) * 0.22) * q.y;
  vec2 p = q;
  float len = 0.5, wide = 0.062;
  float line = 0.0, young = 0.0, shade_ = 0.5, glow = 0.0;
  for (int i = 0; i < 6; i++) {
    float there = clamp(grow - float(i), 0.0, 1.0);
    float h = clamp(p.y, 0.0, len * there);
    float w = wide * (1.0 - 0.34 * h / len) + (i == 0 ? 0.05 * exp(-h * 16.0) : 0.0);
    float d = length(p - vec2(0.0, h));
    float s = smoothstep(w + uPx * 1.5, w - uPx, d) * step(0.001, there);
    if (s > 0.5) { shade_ = 0.5 - p.x / w * 0.5; young = float(i) / 5.0; }
    line = max(line, s);
    glow = max(glow, exp(-max(d - w, 0.0) * 22.0) * there);
    p.y -= len * 0.94;
    // No two forks alike, and one bough of each is longer.
    float to = p.x > 0.0 ? 1.0 : -1.0;
    p.x = abs(p.x);
    p = turned(p, 0.5 + 0.13 * to * (mod(float(i), 2.0) < 0.5 ? 1.0 : -1.0));
    len *= 0.72 + 0.06 * to;
    wide *= 0.62;
  }
  // The crown: leaves in clumps over the ends of the boughs, darker below.
  vec2 k = q - vec2(0.0, 1.17);
  float lobes = 0.0;
  for (int i = 0; i < 7; i++) {
    float a = float(i) * 0.898 + 0.4;
    vec2 at = i == 6 ? vec2(0.0) : vec2(cos(a) * 0.43, sin(a) * 0.3 + 0.02);
    lobes = max(lobes, 1.0 - length((k - at) / vec2(0.36, 0.3)));
  }
  float leafing = smoothstep(0.34, 0.62, uT);
  float leaves = 0.0, lit = 0.0;
  // Three layers of leaves, each out of step with the one below it and lighter.
  for (int i = 0; i < 3; i++) {
    float z = float(i);
    vec2 cell = turned(q, 0.5 + z * 1.1) * (9.0 + z * 0.8) + z * 3.7;
    vec2 id = hash(floor(cell));
    vec2 l = turned(fract(cell) - 0.5 + (id - 0.5) * 0.4, id.x * 6.28 + sin(uTime * 2.4 + id.y * 9.0) * 0.25);
    float big = smoothstep(id.y * 0.55, id.y * 0.55 + 0.45, leafing) * smoothstep(0.04, 0.24, lobes + (id.x - 0.5) * 0.2 - z * 0.05);
    float leaf = 1.0 - (abs(l.x) * 2.4 + l.y * l.y * 3.4) / max(big, 0.001);
    float s = smoothstep(0.0, 0.12, leaf) * step(0.3, big);
    lit = mix(lit, 0.12 + z * 0.13 + 0.22 * id.x + (l.x > 0.0 ? 0.12 : 0.0) + 0.3 * (k.y + 0.3) - 0.1 * smoothstep(0.03, 0.0, abs(l.x)), s);
    leaves = max(leaves, s);
  }
  float n = cloud(q * vec2(1.4, 0.35));
  vec3 bark = other(0.18 + shade_ * 0.42 + n * 0.22) * mix(1.0, 1.25, young) + ramp(0.8) * smoothstep(0.9, 0.0, abs(grow - young * 5.0 - 0.5)) * 0.5;
  // The deep of the crown, so the leaves stand off from the mat.
  float deep = smoothstep(0.02, 0.3, lobes) * leafing * 0.5;
  vec4 o = vec4(ramp(0.08) * 0.35 * deep, deep);
  o = o * (1.0 - line) + vec4(bark * line, line);
  o = o * (1.0 - leaves) + vec4(ramp(clamp(lit, 0.1, 0.95)) * leaves, leaves);
  // It goes leaf by leaf, from the edge of the crown inward and down the trunk.
  float gone = smoothstep(0.78, 1.0, uT);
  float stays = smoothstep(0.0, 0.2, 1.2 - gone * 1.45 - cloud(q * 0.8) * 0.4 + 0.1);
  return (o + vec4(ramp(0.5), 0.2) * glow * 0.22 * (1.0 - o.a)) * stays * (1.0 - smoothstep(0.93, 1.0, uT));
}

/** A war banner is planted and flies: an army is made or rallied. */
vec4 banner(vec2 v) {
  vec2 q = v * 2.0;
  float drop = 1.0 - pow(1.0 - min(1.0, uT / 0.13), 3.0);
  float after = max(0.0, uT - 0.13);
  float shake_ = exp(-after * 16.0) * sin(after * 95.0) * 0.05;
  q.y -= (1.0 - drop) * 0.7;
  q.x -= shake_ * (q.y + 0.9);
  float pole = max(abs(q.x + 0.5) - 0.024, abs(q.y) - 0.86);
  float tip = max(abs(q.x + 0.5) * 2.3 + abs(q.y - 0.88) - 0.13, 0.8 - q.y);
  float bar = max(abs(q.y - 0.7) - 0.018, abs(q.x + 0.02) - 0.52);
  // The cloth rolls down from its bar and the wind takes it, more the further down.
  float down = (0.68 - q.y) / 1.12;
  float free = down * down * 0.5 + down * 0.3;
  float phase = down * 6.5 - uTime * 5.2 + q.x * 1.6;
  float sway = sin(phase) * 0.11 * free + sin(uTime * 1.9) * 0.05 * free;
  float cx = q.x - sway - 0.02;
  float roll = smoothstep(0.08, 0.3, uT);
  float bottom = mix(0.66, -0.44, roll);
  float tail = (0.24 - abs(abs(cx) - 0.22) * 1.05) * roll;
  float cloth = max(abs(cx) - 0.44, max(q.y - 0.69, bottom - tail - q.y));
  float on = smoothstep(uPx * 2.0, 0.0, cloth);
  float fold = cos(phase) * free * 1.5 + 0.08 * sin(cx * 13.0 + sin(down * 5.0));
  float weave = cloud(vec2(cx * 1.3, q.y * 1.3)) - 0.5;
  float lit = 0.44 + fold * 0.3 + weave * 0.14 - down * 0.05;
  vec3 c = ramp(clamp(lit, 0.05, 0.9)) * 0.92;
  // A border sewn on it, and a rising sun between two bars.
  vec2 e = vec2(cx, q.y - 0.2);
  float er = length(e), ea = atan(e.y, e.x);
  float sun = min(er - 0.12, max(abs(er - 0.225) - 0.055, (abs(fract(ea / PI * 6.0) - 0.5) - 0.24 + er * 0.4) * 0.12));
  float bars = max(abs(abs(e.y + 0.02) - 0.36) - 0.016, abs(cx) - 0.3);
  float sewn = max(max(smoothstep(0.018, 0.008, abs(cloth + 0.055)), smoothstep(0.012, 0.0, sun)), smoothstep(0.01, 0.0, bars));
  c = mix(c, other(clamp(0.62 + fold * 0.32 + weave * 0.2, 0.1, 1.0)), sewn);
  vec4 o = vec4(c * on, on);
  float w = smoothstep(uPx * 2.0, 0.0, min(pole, bar));
  float round1 = pole < bar ? 1.0 - abs(q.x + 0.51) / 0.03 : 1.0 - abs(q.y - 0.705) / 0.025;
  o = o * (1.0 - w) + vec4(mix(vec3(0.13, 0.08, 0.05), vec3(0.52, 0.36, 0.22), clamp(round1, 0.0, 1.0)) * w, w);
  float m = smoothstep(uPx * 2.0, 0.0, min(tip, length(vec2(abs(q.x + 0.02) - 0.53, q.y - 0.7)) - 0.032));
  o = o * (1.0 - m) + vec4(other(0.75 + (q.x + 0.5) * 3.0) * m, m);
  // Dust where it was driven in.
  vec2 g = q - vec2(-0.5, -0.86);
  float puff = smoothstep(0.32, 0.0, length(g * vec2(0.55, 1.6)) - after * 0.35 + cloud(g * 0.8) * 0.2) * exp(-after * 9.0) * step(0.001, after) * 0.5;
  o += vec4(vec3(0.55, 0.5, 0.42) * puff, puff) * (1.0 - o.a);
  float stays = smoothstep(0.0, 0.16, 1.16 - smoothstep(0.78, 1.0, uT) * 1.35 - cloud(q * 0.7) * 0.2 - down * 0.1);
  return o * smoothstep(0.0, 0.05, uT) * stays * step(-0.93, q.y);
}

/** Straight above, two arcs that meet in a point below. */
float heater(vec2 p) {
  float x = abs(p.x);
  float arcs = length(vec2(x + 0.52, p.y - 0.12)) - 1.06;
  return max(p.y > 0.12 ? x - 0.54 : arcs, p.y - 0.56);
}
/** A shield is set down before them: nothing is to happen to someone's own. */
vec4 shield(vec2 v) {
  vec2 q = v * 2.0;
  float come = 1.0 - pow(1.0 - min(1.0, uT / 0.16), 3.0);
  float after = max(0.0, uT - 0.16);
  q /= mix(1.35, 0.98, come) + exp(-after * 18.0) * sin(after * 70.0) * 0.03;
  vec2 p = q - vec2(0.0, 0.08);
  float d = heater(p), in_ = -d;
  float on = smoothstep(uPx * 2.0, 0.0, d);
  // Domed, with a rim of metal.
  float light = 0.36 + smoothstep(0.0, 0.5, in_) * 0.2 + (p.y - p.x) * 0.24;
  float n = cloud(p * 0.5) * 0.6 + cloud(p * vec2(3.0, 0.4)) * 0.4;
  float quarter = p.x * (p.y - 0.06) > 0.0 ? 0.0 : 1.0;
  vec3 c = mix(ramp(clamp(light + (n - 0.5) * 0.25, 0.05, 0.95)), other(clamp(light - 0.08 + (n - 0.5) * 0.2, 0.05, 0.9)), quarter);
  float bevel = smoothstep(0.0, 0.035, in_) - smoothstep(0.035, 0.07, in_);
  float cross_ = min(abs(p.x), abs(p.y - 0.06)) - 0.036;
  float metal = max(smoothstep(0.075, 0.062, in_), smoothstep(0.01, 0.0, cross_));
  float shine = 0.42 + bevel * 0.25 + (p.y - p.x) * 0.38 + (n - 0.5) * 0.2;
  float shadow_ = smoothstep(0.05, 0.0, cross_) * (1.0 - metal);
  c = mix(c * (1.0 - shadow_ * 0.45), vec3(0.93, 0.92, 0.9) * shine * 1.15 + other(0.6) * 0.12, metal);
  vec2 bn = (p - vec2(0.0, 0.06)) / 0.135;
  float br = length(bn);
  float bl = 0.35 + 0.4 * dot(bn, vec2(-0.53, 0.85)) + 0.45 * exp(-pow(length(bn - vec2(-0.3, 0.42)) * 3.4, 2.0));
  c = mix(c * (1.0 - smoothstep(1.5, 0.95, br) * 0.4), other(clamp(bl + 0.2, 0.05, 1.0)), smoothstep(1.03, 0.98, br));
  for (int i = 0; i < 4; i++) {
    float a = float(i) * PI * 0.5;
    vec2 at = p - vec2(0.0, 0.06) - vec2(cos(a), sin(a)) * (i == 3 ? 0.55 : 0.41);
    c = mix(c, vec3(0.95) * (0.55 + (at.y - at.x) * 9.0), smoothstep(0.028, 0.02, length(at)));
  }
  // A glint runs over it.
  float run = p.x + p.y * 0.6 + 1.1 - (uT - 0.26) * 5.2;
  c += vec3(1.0) * exp(-run * run * 60.0) * 0.55;
  // What it turns away breaks on it as rings.
  float ringed = 0.0;
  for (int i = 0; i < 2; i++) {
    float t = clamp((uT - 0.13 - float(i) * 0.09) / 0.35, 0.0, 1.0);
    ringed += ring(d, t * 0.45, 0.018 + t * 0.03) * (1.0 - t) * step(0.001, t) * step(0.0, d);
  }
  float halo = exp(-max(d, 0.0) * 11.0) * 0.32;
  float seen = smoothstep(0.0, 0.07, uT) * (1.0 - smoothstep(0.8, 1.0, uT)) * smoothstep(1.0, 0.85, length(v * 2.0));
  return (vec4(c * on, on) + vec4(ramp(0.7), 0.35) * (ringed * 0.8 + halo) * (1.0 - on)) * seen;
}

/** A key comes out of the dark and turns, and light falls through the lock: any one card is sought. */
vec4 key(vec2 v) {
  vec2 q = v * 2.0;
  float slide = 1.0 - pow(1.0 - min(1.0, uT / 0.2), 3.0);
  // It turns about its own length.
  float c1 = cos(smoothstep(0.26, 0.46, uT) * PI);
  vec2 k = turned(q, 0.62);
  k.y -= (1.0 - slide) * 0.5 - 0.02;
  vec2 p = vec2(k.x / max(abs(c1), 0.16) * (c1 < 0.0 ? -1.0 : 1.0), k.y);
  // The bow: three rings in a clover, and a collar below them.
  float bow = length(p - vec2(0.0, 0.47)) - 0.12, hole = 9.0;
  for (int i = 0; i < 3; i++) {
    float a = PI * 0.5 + (float(i) - 1.0) * 1.9;
    float r = length(p - vec2(0.0, 0.47) - vec2(cos(a), sin(a)) * 0.165);
    bow = min(bow, r - 0.165);
    hole = min(hole, r - 0.088);
  }
  bow = max(bow, -hole);
  float shaft = max(abs(p.x) - 0.045, max(p.y - 0.36, -0.74 - p.y));
  float collar = min(box_(p - vec2(0.0, 0.24), vec2(0.1, 0.028), 0.02), box_(p - vec2(0.0, 0.16), vec2(0.075, 0.018), 0.015));
  float bit = box_(p - vec2(0.16, -0.58), vec2(0.13, 0.125), 0.01);
  bit = max(bit, -box_(p - vec2(0.2, -0.58), vec2(0.045, 0.028), 0.005));
  bit = max(bit, -box_(vec2(p.x - 0.29, abs(p.y + 0.58) - 0.08), vec2(0.04, 0.022), 0.005));
  float d = min(min(bow, shaft), min(collar, bit));
  float on = smoothstep(uPx * 2.5, 0.0, d);
  float n = cloud(p * 0.9) - 0.5;
  float light = 0.5 - p.x * (shaft < bow ? 3.4 : 0.8) * c1 + (p.y - 0.2) * 0.22 + n * 0.35 + smoothstep(0.045, 0.0, -d) * 0.12;
  vec3 c = other(clamp(light, 0.08, 1.0)) * (0.75 + 0.25 * abs(c1));
  c += vec3(1.0) * exp(-pow((k.y - 0.9 + (uT - 0.2) * 5.0) / 0.09, 2.0)) * 0.6;
  // Once it has turned, light comes through the lock in rays.
  float open = smoothstep(0.42, 0.6, uT) * (1.0 - smoothstep(0.74, 1.0, uT));
  vec2 g = k - vec2(0.0, -0.74);
  float r = length(g), rays = 0.35 + 0.65 * cloud(vec2(atan(g.y, g.x) / PI * 2.0 + uTime * 0.05, 0.4));
  float glow = (exp(-r * 5.0) * 1.3 + rays * rays * 1.4 * smoothstep(0.62, 0.05, r)) * open;
  float lock_ = min(r - 0.075, max(abs(g.x) - 0.03 + g.y * 0.12, max(g.y, -0.2 - g.y)));
  float white = smoothstep(0.02, 0.0, lock_) * open;
  float halo = exp(-max(d, 0.0) * 16.0) * 0.3 * (1.0 - on);
  float seen = smoothstep(0.0, 0.12, uT) * (1.0 - smoothstep(0.8, 1.0, uT));
  vec4 o = vec4(c * on, on) + vec4(ramp(0.7), 0.3) * (glow + halo) * (1.0 - on * 0.6);
  o = o * (1.0 - white) + vec4(ramp(0.97) * white, white * 0.9);
  return o * seen * smoothstep(1.0, 0.85, length(q));
}

/** A stone rises over a grave and light breaks out before it: something comes back out of there. */
vec4 grave(vec2 v) {
  vec2 q = v * 2.0;
  float up = 1.0 - pow(1.0 - min(1.0, uT / 0.24), 3.0);
  float shake_ = sin(uT * 190.0) * 0.012 * (1.0 - up) + sin(uTime * 46.0) * 0.006 * smoothstep(0.34, 0.42, uT) * (1.0 - smoothstep(0.55, 0.7, uT));
  float floor_ = -0.5;
  vec2 p = q - vec2(shake_, (up - 1.0) * 1.35 + 0.06);
  // Leaning a little; a round head, a step at its foot.
  p = turned(p - vec2(0.0, floor_), 0.05) + vec2(0.0, floor_);
  float x = abs(p.x);
  float head = p.y > 0.28 ? length(vec2(p.x, p.y - 0.28)) - 0.4 : max(x - 0.4, -0.56 - p.y);
  float chips_ = (cloud(p * 1.6) - 0.5) * 0.035;
  head += chips_;
  float side = p.y > 0.28 ? length(vec2(p.x - 0.07, p.y - 0.33)) - 0.4 : max(abs(p.x - 0.07) - 0.4, -0.56 - p.y);
  float above = step(floor_, q.y);
  float on = smoothstep(uPx * 2.0, 0.0, head) * above;
  float back = smoothstep(uPx * 2.0, 0.0, side + chips_) * above;
  float n = cloud(p * 0.7) * 0.6 + cloud(p * 2.6) * 0.4;
  float in_ = -head;
  float light = 0.4 + (n - 0.5) * 0.7 + (p.y - p.x) * 0.16 + smoothstep(0.06, 0.0, in_) * 0.2 * sign(p.y - p.x - 0.1);
  // A line cut round it, a cross, and rows of worn letters.
  float cut = smoothstep(0.016, 0.006, abs(in_ - 0.075));
  vec2 k = p - vec2(0.0, 0.3);
  float sign_ = min(max(abs(k.x) - 0.026, abs(k.y) - 0.18), max(abs(k.x) - 0.115, abs(k.y - 0.05) - 0.026));
  cut = max(cut, smoothstep(0.01, 0.0, sign_));
  float row = fract((p.y + 0.36) / 0.115), r = floor((p.y + 0.36) / 0.115);
  float letters = step(0.35, row) * step(row, 0.78) * step(0.36, hash(vec2(floor(p.x / 0.032), r)).x) * step(-0.01, r) * step(r, 2.5) * step(x, 0.25 - 0.05 * mod(r, 2.0));
  cut = max(cut, letters * 0.7);
  float crackline = smoothstep(0.012, 0.003, abs(p.x + 0.2 + (p.y - 0.1) * 0.3 + (cloud(vec2(p.y * 1.2, 0.6)) - 0.5) * 0.3)) * step(0.02, p.y);
  light -= max(cut * 0.3, crackline * 0.4);
  float moss = smoothstep(0.5, 0.75, cloud(p * 1.1 + 0.4) + smoothstep(0.1, -0.5, p.y) * 0.3);
  vec3 stone = mix(vec3(0.62, 0.62, 0.6) * light * 1.45, vec3(0.28, 0.36, 0.16) * (light + 0.35), moss * 0.7);
  // The letters fill with light, and the ground before it opens.
  float wake = smoothstep(0.28, 0.5, uT) * (1.0 - smoothstep(0.78, 1.0, uT));
  stone += ramp(0.8) * cut * wake * 1.1;
  vec4 o = vec4(vec3(0.2, 0.2, 0.2) * (0.6 + n * 0.6) * back, back);
  o = o * (1.0 - on) + vec4(stone * on, on);
  // Earth heaped at the foot, split along the middle.
  vec2 g = q - vec2(0.0, floor_ - 0.03);
  float lumps = cloud(vec2(q.x * 1.3, 0.2)) * 0.16 + cloud(q * 2.4) * 0.07;
  float heap = length(g / vec2(0.6, 0.19)) - 1.0 - lumps;
  float earth = smoothstep(0.04, 0.0, heap) * smoothstep(0.0, 0.1, uT);
  float crumb = cloud(q * 2.8) * 0.6 + cloud(q * 6.0) * 0.4;
  vec3 soil = vec3(0.3, 0.2, 0.13) * (0.4 + crumb * 1.1 + g.y * 1.2);
  float gape = 0.075 * wake * smoothstep(0.46, 0.1, abs(g.x));
  float split = smoothstep(0.016, 0.0, abs(g.y + 0.02 + (cloud(vec2(q.x * 2.2, 0.8)) - 0.5) * 0.1) - gape) * step(0.004, gape);
  soil = mix(soil, ramp(0.95), split);
  o = o * (1.0 - earth) + vec4(soil * earth, earth);
  // Light stands up out of it, in wisps that turn as they climb.
  float h = q.y - floor_;
  float wind = sin(h * 6.0 - uTime * 4.0) * 0.09 * h + sin(h * 11.0 - uTime * 6.5) * 0.03;
  float beam = exp(-pow((q.x - wind) / (0.13 + h * 0.2), 2.0)) * smoothstep(-0.02, 0.08, h) * smoothstep(1.5, 0.3, h);
  float wisps = cloud(vec2((q.x - wind) * 1.5, h * 0.7 - uTime * 0.55));
  float shine = beam * (0.15 + 1.1 * smoothstep(0.42, 0.75, wisps)) * wake;
  o += vec4(ramp(0.45 + wisps * 0.5) * shine, shine * 0.45);
  float seen = smoothstep(0.0, 0.05, uT) * smoothstep(0.0, 0.16, 1.2 - smoothstep(0.76, 1.0, uT) * 1.4 - n * 0.2);
  return o * seen * smoothstep(1.0, 0.86, length(q * vec2(1.0, 0.98)));
}

/** Half the width of a goblet at a height: foot, stem with a knob, bowl. */
float goblet(float y) {
  float foot = mix(0.36, 0.055, smoothstep(-0.74, -0.52, y)) + 0.02 * step(y, -0.7);
  float knob = 0.115 * exp(-pow((y + 0.3) / 0.055, 2.0));
  float b = clamp((y + 0.14) / 0.56, 0.0, 1.0);
  float bowl = y > -0.14 ? 0.43 * pow(b, 0.42) * (1.0 - 0.1 * smoothstep(0.55, 1.0, b)) + 0.03 * smoothstep(0.93, 1.0, b) : 0.0;
  return max(max(foot, 0.05) + knob, bowl);
}
/** A goblet fills with light until it runs over: life is given. */
vec4 chalice(vec2 v) {
  vec2 q = v * 2.0;
  float up = 1.0 - pow(1.0 - min(1.0, uT / 0.18), 3.0);
  q.y += (1.0 - up) * 0.25 + 0.06;
  float top = 0.42;
  float w = goblet(q.y);
  // Seen a little from above: the rim and the foot are ovals.
  vec2 rim = vec2(q.x, (q.y - top) / 0.26);
  float mouth = length(rim) - 0.408;
  float footed = length(vec2(q.x, (q.y + 0.74) / 0.26)) - 0.38;
  float body = max(abs(q.x) - w, max(q.y - top, -0.74 - q.y));
  float d = min(min(body, mouth * 0.5), footed * 0.4);
  float on = smoothstep(uPx * 2.0, 0.0, d);
  float across = clamp(q.x / max(w, 0.05), -1.0, 1.0);
  float n = cloud(vec2(across * 0.4, q.y * 1.2)) - 0.5;
  // Polished metal: a bright band, a dark one beside it, light thrown back at the far edge.
  float light = 0.38 + 0.5 * exp(-pow((across + 0.42) * 3.6, 2.0)) - 0.3 * exp(-pow((across - 0.18) * 2.4, 2.0)) + 0.26 * exp(-pow((across - 0.82) * 5.0, 2.0)) + n * 0.14;
  light += 0.16 * exp(-pow((q.y + 0.3) / 0.03, 2.0)) - 0.2 * smoothstep(0.12, 0.0, q.y + 0.14) * step(-0.14, q.y);
  // Two lines round the bowl and stones between them.
  float curve_ = q.y + 0.055 * sqrt(max(0.0, 1.0 - across * across));
  float lines = smoothstep(0.014, 0.004, abs(abs(curve_ - 0.24) - 0.062)) * step(0.0, q.y);
  light -= lines * 0.32;
  vec3 c = other(clamp(light, 0.04, 1.0));
  float turn = asin(across) / PI * 5.0 + 0.5;
  vec2 st = vec2((fract(turn) - 0.5) * 1.1, (curve_ - 0.24) / 0.05);
  float gem = smoothstep(0.42, 0.34, length(st * vec2(1.0, 0.5))) * step(0.0, q.y) * step(abs(across), 0.94);
  c = mix(c, ramp(0.5 + 0.4 * exp(-pow(length(st - vec2(-0.12, 0.3)) * 4.0, 2.0)) - st.y * 0.12), gem);
  // The inside of it, and what it holds, rising.
  float fill = smoothstep(0.16, 0.5, uT);
  float in_ = smoothstep(uPx * 2.0, 0.0, mouth + 0.035);
  float lip = smoothstep(uPx * 2.0, 0.0, mouth) * (1.0 - in_);
  c = mix(c, other(0.7 + 0.28 * sin(atan(rim.y, rim.x) * 2.0 + 0.8)), lip);
  float level = length(vec2(q.x, (q.y - top + 0.2 * (1.0 - fill)) / 0.26)) - 0.37;
  float ripple = cloud(rim * 0.7 + vec2(0.0, uTime * 0.25));
  vec3 deep = other(0.14 + 0.2 * rim.y);
  vec3 drink = ramp(0.55 + ripple * 0.45 + 0.15 * sin(length(rim) * 34.0 - uTime * 9.0) * smoothstep(0.4, 0.0, length(rim)));
  c = mix(c, mix(deep, drink, smoothstep(0.02, -0.02, level) * step(0.001, fill)), in_);
  vec4 o = vec4(c * on, on);
  // It runs over: threads of light down the bowl.
  float over = smoothstep(0.46, 0.62, uT) * (1.0 - smoothstep(0.8, 0.98, uT));
  float along_ = asin(across) * 3.4 + 0.3 + (cloud(vec2(across * 0.5, q.y * 0.8)) - 0.5) * 1.1;
  float lane = floor(along_), id = hash(vec2(lane, 3.0)).x;
  float end_ = top - 0.09 - (0.12 + id * 0.6) * smoothstep(0.46 + id * 0.12, 0.8, uT);
  // Thin where it runs, a drop at its end.
  float fat = 0.1 + 0.07 * id + 0.13 * exp(-pow((q.y - end_ - 0.03) / 0.035, 2.0));
  float at_ = abs(fract(along_) - 0.5);
  float thread = smoothstep(fat, fat * 0.45, at_) * step(0.3, id) * smoothstep(-0.015, 0.02, q.y - end_) * step(q.y, top - 0.05) * step(body, 0.01);
  float wet = thread * over * (1.0 - max(in_, lip)) * 0.88;
  o = o * (1.0 - wet) + vec4(ramp(0.62 + 0.36 * smoothstep(fat, 0.0, at_)) * wet, wet);
  // And stands over it as a glow with motes going up.
  float h = q.y - top;
  float glow = exp(-length(vec2(q.x * 1.3, h * 1.2)) * 3.6) * smoothstep(0.2, 0.55, uT) * (1.0 - smoothstep(0.78, 1.0, uT));
  vec2 cell = vec2(q.x * 9.0 + sin(h * 7.0 + uTime) * 0.4, h * 7.0 - uTime * 2.6);
  vec2 r = hash(floor(cell));
  float mote = smoothstep(0.2, 0.0, length(fract(cell) - 0.3 - r * 0.4)) * step(0.62, r.x) * smoothstep(-0.03, 0.05, h) * smoothstep(0.6, 0.1, h) * smoothstep(0.42, 0.2, abs(q.x));
  o += vec4(ramp(0.75), 0.25) * (glow * 0.8 + mote * smoothstep(0.35, 0.55, uT) * 1.2) * (1.0 - on * 0.65);
  float seen = smoothstep(0.0, 0.14, uT) * (1.0 - smoothstep(0.82, 1.0, uT));
  return o * seen * smoothstep(1.0, 0.86, length(v * 2.0));
}

/** An iron bowl on three feet catches fire: red gathers, or lets go. */
vec4 brazier(vec2 v) {
  vec2 q = v * 2.0;
  q.x += sin(uT * 170.0) * 0.012 * smoothstep(0.1, 0.0, uT);
  float x = abs(q.x);
  // The bowl, its lip, the ring under it and the legs.
  vec2 b = q - vec2(0.0, -0.2);
  float bowl = max(length(b * vec2(1.0, 1.25)) - 0.44, b.y);
  float lip = box_(b, vec2(0.49, 0.036), 0.03);
  float leg = max(abs(x - 0.27 + (q.y + 0.52) * 0.42 - 0.05 * sin((q.y + 0.9) * 8.0)) - 0.03, max(q.y + 0.42, -0.92 - q.y));
  float mid = max(x - 0.024, max(q.y + 0.5, -0.86 - q.y));
  float ringed = box_(q - vec2(0.0, -0.72), vec2(0.31, 0.02), 0.015);
  float feet = length(vec2(x - 0.44, q.y + 0.9)) - 0.045;
  float d = min(min(min(bowl, lip), min(leg, mid)), min(ringed, feet));
  float on = smoothstep(uPx * 2.0, 0.0, d);
  float n = cloud(q * 0.9) * 0.6 + cloud(q * 3.2) * 0.4;
  // How high the fire stands: it takes, roars up, settles, goes out.
  float t1 = smoothstep(0.08, 0.24, uT), roar = exp(-pow((uT - 0.28) / 0.09, 2.0));
  float fire = t1 * (1.0 - smoothstep(0.76, 0.98, uT)) * (0.72 + roar * 0.42);
  float round1 = 1.0 - smoothstep(0.0, 0.2, -d);
  float under = smoothstep(-0.6, 0.0, b.y);
  vec3 iron = vec3(0.17, 0.165, 0.17) * (0.5 + n * 0.9 + round1 * 0.4) + ramp(0.55) * fire * (0.12 + 0.5 * smoothstep(0.05, 0.0, abs(b.y - 0.02)) + 0.14 * under);
  // Slits in the bowl with the coals behind them.
  float slit = abs(fract((b.x / (0.62 + b.y * 0.2)) * 7.0 + 0.5) - 0.5) - 0.17;
  float slits = smoothstep(0.03, 0.0, slit) * step(bowl, -0.03) * smoothstep(-0.25, -0.22, b.y) * smoothstep(-0.07, -0.1, b.y);
  iron = mix(iron, ramp(0.35 + n * 0.6) * (0.25 + fire), slits);
  vec4 o = vec4(iron * on, on);
  // Coals heaped over the lip.
  float heap = b.y - 0.03 - 0.1 * (1.0 - pow(min(x / 0.42, 1.0), 2.0)) - (cloud(vec2(q.x * 3.0, 0.4)) - 0.5) * 0.08;
  float coal = smoothstep(0.01, -0.01, heap) * step(0.0, b.y) * step(x, 0.43);
  float cr = cloud(q * 3.5 + uTime * 0.04);
  vec3 cc = mix(vec3(0.07, 0.05, 0.05), ramp(0.75), smoothstep(0.44, 0.66, cr) * (0.2 + fire));
  o = o * (1.0 - coal) + vec4(cc * coal, coal);
  // The flames: tongues that lick up and tear off.
  float h = (q.y + 0.17) / (0.98 * max(fire, 0.02));
  float bend = (cloud(vec2(q.x * 0.35, q.y * 0.42 - uTime * 0.95)) - 0.5) * 0.75 * h;
  float fx_ = q.x + bend;
  float lick = cloud(vec2(fx_ * 1.0, q.y * 0.42 - uTime * 1.35)) * 0.62 + cloud(vec2(fx_ * 2.3, q.y * 0.9 - uTime * 2.3)) * 0.38;
  float shape = 1.0 - pow(abs(fx_) / (0.41 * (1.0 - h * 0.62) + 0.02), 2.0) - h * 0.85 + (lick - 0.5) * 1.9 * (0.3 + h);
  float hot = smoothstep(0.0, 0.95, shape) * smoothstep(-0.05, 0.06, h) * step(0.03, fire);
  float al = smoothstep(0.02, 0.3, shape) * smoothstep(-0.05, 0.06, h) * step(0.03, fire);
  vec4 f = vec4(ramp(0.28 + hot * 0.72) * al * (0.75 + hot * 0.5), al * 0.85);
  o = o * (1.0 - f.a) + f;
  // Sparks fly out of it as it roars.
  vec2 cell = vec2(q.x * 8.0 + sin(q.y * 5.0 + uTime * 2.0) * 0.6, q.y * 6.0 - uTime * 5.0);
  vec2 r = hash(floor(cell));
  float spark = smoothstep(0.13, 0.0, length(fract(cell) - 0.25 - r * 0.5)) * step(0.7, r.y) * smoothstep(0.0, 0.3, h) * smoothstep(0.62, 0.3, x) * fire;
  float halo = exp(-length((q - vec2(0.0, 0.1)) * vec2(1.1, 0.9)) * 2.8) * fire * 0.4;
  o += vec4(ramp(0.85) * spark * 1.3 + ramp(0.5) * halo * (1.0 - o.a * 0.7), spark * 0.5 + halo * 0.15);
  float seen = smoothstep(0.0, 0.08, uT) * (1.0 - smoothstep(0.86, 1.0, uT));
  return o * seen * smoothstep(1.02, 0.88, length(q * vec2(1.0, 0.96)));
}

/** The mat turns to water where a card lay and drains after it: it was sent home. */
vec4 whirl(vec2 v) {
  vec2 q = v * 2.0;
  q.y *= 1.16;
  float open = 1.0 - pow(1.0 - min(1.0, uT / 0.24), 3.0);
  float shut = smoothstep(0.55, 1.0, uT);
  float r = length(q), a = atan(q.y, q.x);
  float R = 0.86 * open * (1.0 - shut * shut * 0.98);
  float edge1 = R + (cloud(vec2(a / (2.0 * PI) * 3.0, 0.3 + uTime * 0.12)) - 0.5) * 0.17 * open;
  float in_ = edge1 - r;
  float on = smoothstep(0.0, 0.03, in_);
  float k = clamp(r / max(edge1, 0.05), 0.0, 1.0);
  // The nearer the middle, the faster it goes round and the steeper it falls.
  float swirl_ = a + 2.6 * log(max(k, 0.04)) + uTime * 5.5 + uT * 3.0;
  vec2 w1 = vec2(cos(swirl_), sin(swirl_));
  float n = cloud(w1 * (0.22 + k * 0.5) + vec2(0.3)) * 0.6 + cloud(w1 * (0.6 + k * 1.3) + vec2(0.7, 0.1)) * 0.4;
  float arms = 0.5 + 0.5 * cos(swirl_ * 3.0 + n * 5.0);
  float foam = smoothstep(0.62, 0.95, arms * 0.6 + n * 0.62) * smoothstep(0.12, 0.45, k);
  float rim = exp(-pow((in_ - 0.035) / 0.035, 2.0));
  float deep = smoothstep(0.0, 0.62, k);
  float tilt = dot(q / max(r, 0.001), vec2(-0.55, 0.83));
  float light = 0.08 + deep * 0.3 + arms * 0.14 * deep + (n - 0.5) * 0.3 - tilt * 0.13 * (1.0 - k);
  vec3 c = ramp(clamp(light, 0.03, 0.8)) * (0.35 + 0.65 * deep);
  c = mix(c, ramp(0.97), clamp(foam * 0.5 + rim * 0.6, 0.0, 1.0));
  float glint = pow(max(0.0, 1.0 - abs(arms - 0.93) * 9.0), 2.0) * smoothstep(0.3, 0.6, k) * max(0.0, tilt);
  c += vec3(1.0) * glint * 0.45;
  // Its wash on the mat round it.
  float wash = exp(-max(-in_, 0.0) * 14.0) * 0.3 * (1.0 - on);
  float seen = smoothstep(0.0, 0.05, uT) * (1.0 - smoothstep(0.93, 1.0, uT));
  return (vec4(c * on, on) * 0.96 + vec4(ramp(0.6), 0.4) * wash) * seen * smoothstep(1.0, 0.9, r);
}

/**
 * Two lights climb the sides of a legendary card from below and leave gold filigree behind them; where
 * they meet over it, a crown opens.
 */
vec4 regalia(vec2 p, float d) {
  float climb = 1.0 - pow(1.0 - min(1.0, uT / 0.36), 2.0);
  float fade = 1.0 - smoothstep(0.72, 1.0, uT);
  // How far round it is from the foot, 0, to the head, 1: along the edge itself.
  vec2 q = abs(p);
  float side = 0.5, head = 0.7;
  float way = p.y < -head + 0.02 || (q.x < side && p.y < 0.0 && head - q.y < side - q.x) ? q.x
    : (q.x < side && head - q.y < side - q.x) ? side + 2.0 * head + side - q.x : side + p.y + head;
  way /= 2.0 * side + 2.0 * head;
  float drawn = smoothstep(climb + 0.01, climb - 0.01, way);
  float w = max(0.009, uPx * 0.7);
  float x = way * 19.0;
  // A plain line and, outside it, tendrils that curl over one another.
  float line = smoothstep(w * 1.7, w * 0.5, abs(d - 0.035));
  float curl = sin(x * PI) * 0.03;
  line = max(line, smoothstep(w * 1.6, w * 0.4, abs(d - 0.088 - curl)));
  line = max(line, smoothstep(w * 1.6, w * 0.4, abs(d - 0.088 + curl)) * 0.8);
  vec2 bead = vec2((fract(x) - 0.5) * 0.126, d - 0.088);
  line = max(line, smoothstep(0.021, 0.011, length(bead)));
  line *= drawn * step(0.0, d);
  float fresh = exp(-max(climb - way, 0.0) * 9.0) * (1.0 - smoothstep(0.34, 0.5, uT));
  float gleam = 0.5 + 0.35 * sin(way * 9.0 - uTime * 4.0) + fresh * 0.5;
  // The crown: five points over a band, with stones.
  float open = smoothstep(0.33, 0.52, uT);
  vec2 c = p - vec2(0.0, 0.9);
  c /= 0.35 + 0.65 * open;
  float cx = abs(c.x) / 0.27;
  float tooth = abs(fract(c.x / 0.135 + 0.5) - 0.5) * 2.0;
  float top = 0.035 + 0.055 * cx * cx + (1.0 - tooth) * (0.13 - 0.03 * cx);
  float crown = max(max(c.y - top, -0.075 + 0.03 * cx * cx - c.y), abs(c.x) - 0.27 - c.y * 0.22);
  float on = smoothstep(uPx, -uPx, crown) * smoothstep(0.0, 0.3, open);
  float band = smoothstep(0.012, 0.004, abs(c.y + 0.012 - 0.03 * cx * cx));
  float tip = 9.0;
  for (int i = -2; i <= 2; i++) {
    float t = float(i) * 0.135;
    tip = min(tip, length(c - vec2(t * 1.04, 0.19 + 0.055 * t * t / 0.073 - 0.03 * abs(t) / 0.27)));
  }
  float pearl = smoothstep(0.03, 0.02, tip) * smoothstep(0.0, 0.3, open);
  float metal = 0.52 + c.y * 1.9 + 0.2 * sin(c.x * 40.0 + 0.8) - band * 0.3;
  vec3 gold = other(clamp(metal, 0.12, 0.98));
  float stone = smoothstep(0.026, 0.017, length(vec2((fract(c.x / 0.135 + 0.5) - 0.5) * 0.135, c.y + 0.045 - 0.03 * cx * cx)));
  gold = mix(gold, ramp(0.7) * 1.1, stone);
  vec4 o = vec4(other(clamp(gleam, 0.2, 1.0)) * line, line);
  o = o * (1.0 - on) + vec4(gold * on, on);
  o = o * (1.0 - pearl) + vec4(other(0.97) * pearl, pearl);
  // The lights themselves, and the shine behind it all.
  float spark = exp(-pow((way - climb) * 17.0, 2.0) - pow((d - 0.06) * 13.0, 2.0)) * (1.0 - smoothstep(0.32, 0.4, uT));
  float halo = exp(-abs(d - 0.06) * 13.0) * drawn * 0.22 * step(0.0, d) + exp(-length(c * vec2(1.0, 1.5)) * 7.0) * open * 0.4;
  o += vec4(other(0.92) * spark + ramp(0.65) * halo * (1.0 - o.a), (spark + halo) * 0.35);
  return o * fade;
}

/** Copied: the card comes apart into likenesses of itself, which slide back into one. */
vec4 mirage(vec2 p) {
  float apart = 1.0 - pow(1.0 - min(1.0, uT / 0.4), 3.0);
  apart *= 1.0 - smoothstep(0.42, 0.9, uT);
  vec4 o = vec4(0.0);
  for (int i = 0; i < 4; i++) {
    float side = i < 2 ? -1.0 : 1.0;
    float far = (i == 0 || i == 3) ? 1.0 : 0.5;
    vec2 q = p - vec2(0.24, 0.4) * side * far * apart;
    // Seen as in water.
    q.x += (cloud(vec2(q.y * 0.35, uTime * 0.25 + far)) - 0.5) * 0.16 * apart;
    float d = edge(q);
    float on = smoothstep(uPx, -uPx, d);
    vec3 face = uHasMap > 0.5 ? texture2D(uMap, vec2(q.x + 0.5, q.y / 1.4 + 0.5)).rgb : ramp(0.4);
    float rim = exp(-abs(d) * 38.0);
    float a = on * (0.85 - far * 0.3) * smoothstep(0.0, 0.25, apart);
    vec4 ghost = vec4(mix(face, ramp(0.6) * (0.2 + dot(face, vec3(0.4))), 0.3) * a + ramp(0.8) * rim * 0.7 * apart, a);
    o = ghost + o * (1.0 - ghost.a);
  }
  return o * step(0.0, edge(p));
}

/** Spent: it breaks like a coin under a chisel, and the pieces slide off over the table. */
vec4 chips(vec2 p) {
  vec4 o = vec4(0.0);
  float out_ = 1.0 - pow(1.0 - uT, 3.2);
  float gone = 1.0 - smoothstep(0.4, 0.9, uT);
  for (int i = 0; i < 13; i++) {
    float n = float(i);
    vec2 h = hash(vec2(n, 5.0)), k = hash(vec2(n, 9.0));
    float a = (n + h.x * 0.8) / 13.0 * 2.0 * PI;
    vec2 way = vec2(cos(a), sin(a));
    vec2 q = p - way * (0.14 + out_ * (0.2 + h.y * h.y * 0.85));
    float tumble = k.x * 6.0 + out_ * (5.0 + k.y * 9.0);
    // A wedge of the coin, seen flatter and wider as it tumbles.
    q = turned(q, a + out_ * (k.x - 0.5) * 7.0);
    float flat_ = 0.3 + 0.7 * abs(cos(tumble));
    q.y /= flat_;
    float size = 0.065 + k.y * 0.07;
    float d = max(length(q + vec2(size * 0.8, 0.0)) - size * 1.7, abs(q.y) * 0.86 - (q.x + size * 0.8) * 0.5);
    float on = smoothstep(uPx, -uPx, d * flat_);
    float glint = pow(abs(cos(tumble + 0.7)), 10.0);
    float rim = smoothstep(-0.035, 0.0, d);
    vec3 c = ramp(0.36 + h.y * 0.12 + rim * 0.28) + ramp(0.9) * glint * 0.8;
    float shade = smoothstep(0.06, -0.03, d + 0.02) * 0.35 * (1.0 - on);
    vec4 one = (vec4(c, 1.0) * on + vec4(0.0, 0.0, 0.0, shade)) * gone;
    o = one + o * (1.0 - one.a);
  }
  float snap = exp(-uT * 16.0);
  float r = length(p);
  float star_ = exp(-abs(p.x * p.y) * 90.0) * exp(-r * 2.6) + exp(-r * r * 9.0) * 0.6;
  return o + vec4(ramp(0.9) * star_ * snap, star_ * snap * 0.4);
}

/** Light stands behind a card, in beams that turn slowly. */
vec4 glory(vec2 p, float d) {
  float on = smoothstep(0.0, 0.2, uT) * (1.0 - smoothstep(0.42, 1.0, uT));
  float a = atan(p.y, p.x) / (2.0 * PI);
  // Around twice over, so there is no seam.
  float beam = cloud(vec2(abs(fract(a + uTime * 0.012) - 0.5) * 2.2, 0.15 + uTime * 0.03)) * 0.55 + cloud(vec2(abs(fract(a * 1.0 - uTime * 0.02 + 0.3) - 0.5) * 5.0, 0.6)) * 0.45;
  beam = smoothstep(0.4, 0.66, beam);
  float out_ = max(d, 0.0);
  float reach = 0.07 + (beam * 0.42 + 0.05) * smoothstep(0.0, 0.45, uT) * (0.7 + 0.5 * uPower);
  float g = exp(-out_ / reach) * (0.16 + beam * 0.5) * (1.0 - smoothstep(0.7, 1.05, d)) * step(0.0, d);
  float rim = exp(-abs(d) * 42.0) * 0.7;
  float sweep = exp(-pow((p.x * 0.5 + p.y - mix(-1.3, 1.5, smoothstep(0.02, 0.6, uT))) / 0.12, 2.0)) * step(d, 0.0) * 0.55;
  float all = (g + rim) * on + sweep * (1.0 - smoothstep(0.5, 0.65, uT));
  return vec4(ramp(0.42 + min(all, 1.0) * 0.4) * min(all, 1.1), all * 0.3);
}

/** An artifact is set down: fine lines of metal are laid into the mat around it, turn by turn. */
vec4 inlay(vec2 p, float d) {
  if (d < 0.0 || d > 0.62) return vec4(0.0);
  const float HIGH = 0.098;
  float side = p.x < 0.0 ? -1.0 : 1.0;
  float l = along(p, vec2(0.5, 0.7)) * 2.4;
  float n = 14.0, wide = 2.4 / n;
  float c = floor(l / wide), k = floor(d / HIGH);
  vec2 f = vec2(l - c * wide, d - k * HIGH);
  float w = max(0.0055, uPx * 0.75);
  float line_ = 0.0, near_ = 0.0;
  // A labyrinth: each cell has the line along its near edge or the one across.
  for (int i = 0; i < 2; i++) {
    for (int j = 0; j < 2; j++) {
      vec2 at = vec2(c + float(i), k + float(j));
      bool on = hash(at * vec2(1.7, 2.3) + side * 9.0).x < 0.56;
      if (j == 0 || i == 0) {
        if (i == 0 && on) { float m = abs(d - at.y * HIGH); line_ = max(line_, 1.0 - smoothstep(w * 0.6, w * 1.5, m)); near_ = max(near_, exp(-m * 70.0)); }
        if (j == 0 && !on) { float m = abs(l - at.x * wide); line_ = max(line_, 1.0 - smoothstep(w * 0.6, w * 1.5, m)); near_ = max(near_, exp(-m * 70.0)); }
      }
      vec2 q = vec2(l - at.x * wide, d - at.y * HIGH);
      if (hash(at + side).y > 0.62) line_ = max(line_, 1.0 - smoothstep(w * 1.6, w * 2.8, length(q)));
    }
  }
  float edge_ = 0.2 + 0.36 * hash(vec2(c, side * 3.0)).x;
  float reach = edge_ * smoothstep(0.0, 0.42, uT);
  float in_ = 1.0 - smoothstep(reach - 0.02, reach + 0.01, d);
  float gone = 1.0 - smoothstep(0.55, 1.0, uT + d * 0.3);
  float lit = exp(-pow((d - reach) / 0.05, 2.0)) * (1.0 - smoothstep(0.3, 0.5, uT));
  // The lamp slides over the metal once.
  float shine = exp(-pow((p.x * 0.6 + p.y - mix(-1.6, 1.8, smoothstep(0.2, 0.85, uT))) / 0.24, 2.0));
  vec3 metal = ramp(0.5 + shine * 0.4 + lit * 0.35) * (0.85 + shine * 0.7);
  float a = line_ * in_ * gone * 0.92;
  float glow = near_ * (lit * 0.7 + shine * 0.22) * in_ * gone;
  return vec4(metal * a + ramp(0.8) * glow, a * 0.95);
}

/** Something heavy comes down: the mat breaks away from it, and settles again. */
vec4 crater(vec2 p, float d) {
  if (d < 0.0) return vec4(0.0);
  float a = atan(p.y, p.x * 1.25) / (2.0 * PI) + 0.5;
  const float N = 13.0;
  float c = floor(a * N);
  float go = 1.0 - pow(1.0 - min(1.0, uT / 0.16), 3.0);
  float shut = 1.0 - smoothstep(0.5, 1.0, uT);
  float r = length(p);
  float deep = 0.0, lip = 0.0;
  for (int i = -1; i <= 1; i++) {
    float k = mod(c + float(i), N);
    vec2 h = hash(vec2(k, 21.0));
    float mid = (c + float(i) + 0.25 + h.x * 0.5) / N;
    float off = (cloud(vec2(d * 0.55, k * 0.37)) - 0.5) * 0.36 * smoothstep(0.0, 0.25, d);
    float x = (a - mid) * 2.0 * PI * r + off;
    float long_ = (0.28 + h.y * 0.62) * (0.45 + 0.75 * uPower) * go;
    float wide = 0.03 * (0.5 + h.y * 0.7) * (0.6 + 0.6 * uPower) * max(0.0, 1.0 - d / long_) * shut;
    if (wide < 0.0008) continue;
    deep = max(deep, 1.0 - smoothstep(wide - uPx * 0.6, wide + uPx * 0.6, abs(x)));
    // A second, finer one leaves it part of the way out.
    float y = x - (d - long_ * 0.35) * (h.x > 0.5 ? 0.75 : -0.75);
    float fine = wide * 0.6 * step(long_ * 0.35, d) * step(d, long_ * 0.8);
    deep = max(deep, (1.0 - smoothstep(fine - uPx * 0.5, fine + uPx * 0.6, abs(y))) * step(0.0008, fine) * 0.9);
    // The edge that faces the lamp.
    lip = max(lip, 1.0 - smoothstep(0.0, 0.012, abs(x + wide + 0.006)));
  }
  // Dust goes out over it once.
  float front = 0.75 * (1.0 - pow(1.0 - min(1.0, uT / 0.6), 2.5)) * (0.6 + 0.5 * uPower);
  float n = cloud(p * 0.3 + uTime * 0.04) * 0.6 + cloud(p * 0.8 - uTime * 0.03) * 0.4;
  float dust = exp(-pow((d - front) / 0.16, 2.0)) * smoothstep(0.3, 0.75, n) * (1.0 - smoothstep(0.15, 0.62, uT)) * 0.6;
  float under = exp(-d * 6.0) * 0.4 * shut * go;
  float dark = max(deep * 0.9, under);
  vec3 col = vec3(0.012, 0.01, 0.01) * dark + ramp(0.5) * lip * (1.0 - deep) * 0.16 * shut;
  vec4 o = vec4(col, dark);
  return o * (1.0 - dust) + vec4(ramp(0.55) * dust * 0.75, dust);
}

/** An enchantment is set down: stars come out on the mat around it and are joined into signs. */
vec2 starAt(vec2 c) { return (c + 0.2 + 0.6 * hash(c)) * 0.27; }
vec4 constellation(vec2 p, float d) {
  if (d < 0.0 || d > 0.85) return vec4(0.0);
  vec2 at = floor(p / 0.27);
  float g = 0.0, core = 0.0, joined = 0.0;
  float w = max(0.004, uPx * 0.6);
  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec2 c = at + vec2(float(x), float(y));
      vec2 s = starAt(c);
      vec2 h = hash(c + 17.0);
      float out_ = edge(s);
      float born = 0.05 + out_ * 0.5 + h.x * 0.12;
      float here = step(0.03, out_) * step(out_, 0.62) * step(0.22, h.y) * smoothstep(born, born + 0.1, uT);
      float r = length(p - s);
      float big = 0.5 + h.x * 0.8;
      float twinkle = 0.7 + 0.3 * sin(uTime * (5.0 + h.x * 6.0) + h.y * 30.0);
      vec2 q = abs(p - s);
      float rays = exp(-q.x * 130.0 / big) * exp(-q.y * 24.0 / big) + exp(-q.y * 130.0 / big) * exp(-q.x * 24.0 / big);
      core += (exp(-r * r * 9000.0 / big) + rays * 0.6) * here * twinkle;
      g += exp(-r * 17.0) * 0.2 * here * big;
      // To the next one to the right and the next one up.
      for (int i = 0; i < 2; i++) {
        vec2 e = c + (i == 0 ? vec2(1.0, hash(c + 5.0).x > 0.6 ? 1.0 : 0.0) : vec2(0.0, 1.0));
        vec2 k = hash(c * 1.3 + float(i) * 7.0 + 3.0);
        vec2 to = starAt(e);
        float far = edge(to);
        if (k.x > 0.62 || step(0.22, hash(e + 17.0).y) * step(0.03, far) * step(far, 0.62) < 0.5) continue;
        float drawn = smoothstep(0.24, 0.46, uT - max(out_, far) * 0.3);
        vec2 v = to - s;
        float u = clamp(dot(p - s, v) / dot(v, v), 0.0, 1.0);
        float m = length(p - s - v * u);
        joined = max(joined, (1.0 - smoothstep(w * 0.5, w * 1.6, m)) * step(u, drawn) * smoothstep(0.03, 0.06, min(r, length(p - to))) * step(0.03, out_) * step(out_, 0.62) * step(0.22, h.y));
      }
    }
  }
  float life = (1.0 - smoothstep(0.66, 1.0, uT)) * smoothstep(0.0, 0.03, d);
  float haze = (cloud(p * 0.3 + uTime * 0.02) * 0.5) * exp(-d * 5.0) * smoothstep(0.0, 0.25, uT) * 0.5;
  float all = (min(core, 1.2) + joined * 0.75 + g + haze) * life;
  float night = exp(-d * 3.2) * smoothstep(0.0, 0.2, uT) * 0.42 * life;
  return vec4(ramp(0.62 + min(1.0, core + joined * 0.3) * 0.34) * all, min(1.0, night + core * 0.4 * life));
}

// SIGHT is one of the functions above, set for each sight's own shader: a program with all of them
// in it takes seconds to get ready on a slow device.
void main() {
  vec2 p = turned(vP, uTurn);
  float d = edge(p);
  gl_FragColor = SIGHT;
}`,P={water:{sight:`land(island(p, d), d)`,size:3.2,time:1.25},fire:{sight:`land(mountain(p, d), d)`,size:3,time:1.5},root:{sight:`land(forest(p, d), d)`,size:3,time:1.7},rot:{sight:`land(swamp(p, d), d)`,size:3.6,time:1.6},light:{sight:`land(plains(p, d), d)`,size:3.6,time:1.6},ward:{sight:`ward(p, d)`,size:2.4,time:1.25},frost:{sight:`frost(p, d)`,size:2.4,time:1.7},sign:{sight:`sign_(p, d) * bare(vP)`,size:3.4,time:1.9},claim:{sight:`claim(p, d)`,size:4,time:.95},soul:{sight:`soul(p)`,size:2.4,time:.75},rift:{sight:`rift(p)`,size:2.6,time:1.05},slash:{sight:`slash(p)`,size:2.6,time:.42},guard:{sight:`guard(p, d)`,size:2.8,time:.85},rush:{sight:`rush(p, d) * bare(vP)`,size:5,time:1.15},scar:{sight:`scar(p, d)`,size:1.8,time:2.5},wound:{sight:`wound(vP)`,size:1,time:1.1},stamp:{sight:`stamp(p, d)`,size:1.9,time:1.15},fog:{sight:`fog(vP)`,size:1,time:3},stir:{sight:`stir(p, d)`,size:2.1,time:.8},pass:{sight:`pass(vP) * bare(vP)`,size:1.15,time:1.5},swell:{sight:`swell(p, d)`,size:2.9,time:.95},moon:{sight:`moon(vP) * bare(vP)`,size:1.05,time:2.8},sun:{sight:`sun(vP) * bare(vP)`,size:1.6,time:2.4},bolt:{sight:`bolt(vP)`,size:1,time:.5},band:{sight:`band(p, d)`,size:2.8,time:1.25},arcs:{sight:`arcs(vP)`,size:1.5,time:1.05},wheel:{sight:`wheel(vP) * bare(vP)`,size:3.6,time:1.6},drip:{sight:`drip(vP)`,size:1.7,time:1.7},bless:{sight:`bless(vP)`,size:1.7,time:1.25},pyre:{sight:`pyre(p, d)`,size:2.8,time:1.2},clasp:{sight:`clasp(p, d)`,size:2.6,time:1.3},crack:{sight:`crack(vP)`,size:1.3,time:1.1},vine:{sight:`vine(p, d)`,size:2.3,time:1.5},swirl:{sight:`swirl(p, d)`,size:2.5,time:1.25},crater:{sight:`crater(p, d) * bare(vP)`,size:3.2,time:1.9},inlay:{sight:`inlay(p, d) * bare(vP)`,size:2.6,time:1.6},constellation:{sight:`constellation(p, d) * bare(vP)`,size:3,time:1.9},glory:{sight:`glory(p, d)`,size:3,time:1.25},flip:{sight:`flip(p)`,size:2.4,time:.95},mirage:{sight:`mirage(p) * bare(vP)`,size:2.6,time:1.05},chips:{sight:`chips(p)`,size:3.4,time:.95},laurel:{sight:`laurel(vP)`,size:2.1,time:3},web:{sight:`web(p, d) * bare(vP)`,size:3.1,time:2.4},snake:{sight:`snake(p, d) * bare(vP)`,size:2.6,time:2.6},ghosts:{sight:`ghosts(p, d) * bare(vP)`,size:3,time:2.2},tentacles:{sight:`tentacles(p, d) * bare(vP)`,size:3.1,time:2.3},pages:{sight:`pages(p, d) * bare(vP)`,size:3.2,time:1.9},daggers:{sight:`daggers(p) * bare(vP)`,size:4,time:1.9},fuse:{sight:`fuse(p, d)`,size:3.4,time:1.7},ooze:{sight:`ooze(p, d) * bare(vP)`,size:3,time:2.3},stones:{sight:`stones(p, d) * bare(vP)`,size:2.4,time:2.2},arrows:{sight:`arrows(p) * bare(vP)`,size:3.8,time:2},song:{sight:`song(p, d) * bare(vP)`,size:3,time:2.2},meteor:{sight:`meteor(vP)`,size:1,time:.5},sword:{sight:`sword(vP)`,size:1,time:.9},eye:{sight:`eye(vP) * bare(vP)`,size:1,time:1.9},jaws:{sight:`jaws(vP)`,size:1,time:.95},skull:{sight:`skull(vP) * bare(vP)`,size:1,time:1.9},tree:{sight:`tree(vP) * bare(vP)`,size:1,time:2.1},banner:{sight:`banner(vP) * bare(vP)`,size:1,time:2.2},shield:{sight:`shield(vP) * bare(vP)`,size:1,time:1.8},grave:{sight:`grave(vP) * bare(vP)`,size:1,time:2.2},chalice:{sight:`chalice(vP) * bare(vP)`,size:1,time:2.1},brazier:{sight:`brazier(vP) * bare(vP)`,size:1,time:2.1},whirl:{sight:`whirl(vP) * bare(vP)`,size:1,time:1.5},regalia:{sight:`regalia(p, d) * bare(vP)`,size:2.5,time:2.4},key:{sight:`key(vP) * bare(vP)`,size:1,time:2},chant:{sight:`chant(p, d) * bare(vP)`,size:2.6,time:1.25},answer:{sight:`answer(vP) * bare(vP)`,size:2,time:1.1}},he=new Set(`water.fire.root.rot.light.sign.rush.pass.moon.sun.wheel.inlay.constellation.crater.answer.web.snake.ghosts.tentacles.pages.daggers.fuse.ooze.stones.arrows.song`.split(`.`)),F={light:[8,3],water:[12,5],rot:[7,3],fire:[9,4],root:[8,2],steel:[10,3]};function ge(e,t){return new c({defines:{SIGHT:P[t].sight},vertexShader:pe,fragmentShader:me,transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,premultipliedAlpha:!0,uniforms:{uNoise:e.uNoise,uRamps:e.uRamps,uMap:{value:null},uHasMap:{value:0},uBack:{value:null},uHasBack:{value:0},uRows:{value:new b},uT:{value:0},uTime:{value:0},uSeed:{value:Math.random()},uPx:{value:.02},uTurn:{value:0},uAim:{value:0},uPower:{value:1},uStar:{value:new b(8,3)},uSize:{value:1},uCards:{value:Array.from({length:N},()=>new i)}}})}var _e=[`water`,`fire`,`root`,`rot`,`light`,`regalia`,`stir`,`rush`,`guard`,`slash`,`swell`,`scar`,`sign`,`bless`,`wound`,`soul`,`bolt`,`pyre`,`inlay`,`constellation`,`chant`,`answer`];function ve(e){return[...new Set([..._e,...Object.keys(P)])].map(t=>ge(e.shared,t))}var ye=.66;function I(e,t,r,{ramp:i,under:a=i,time:o=P[r].time,star:s,power:c=1,picture:l,faces:u=[],ends:d,others:p}){let{size:m}=P[r],_=ge(e.shared,r),v=_.uniforms,y=(e,t)=>{let n=v[e];n&&(n.value=t)};y(`uSize`,m),y(`uPower`,c),y(`uRows`,new b(g(i),g(a))),s&&y(`uStar`,new b(...s));let x=[],S=(e,t)=>{let r=new n(t);r.needsUpdate=!0,x.push(r),y(`u${e}`,r),y(`uHas${e}`,1)};l&&S(`Map`,l);let C=u.map((e,t)=>({face:e,name:t?`Back`:`Map`})),w=new h(new f(1,1),_);w.renderOrder=he.has(r)?5:21,e.scene.add(w);let ee=v.uCards?.value,te=e=>{if(!p)return;let t=p().map(t=>({o:t,x:(t.x-e.x)/e.w,y:(e.y-t.y)/e.w})).filter(({o:t,x:n,y:r})=>{let i=Math.max(Math.abs(n),Math.abs(r));return i>.05&&i<m/2+Math.max(t.w,t.h??0)/e.w*.7}).sort((e,t)=>Math.hypot(e.x,e.y)-Math.hypot(t.x,t.y));for(let[n,r]of ee.entries()){let i=t[n];if(!i){r.set(0,0,0,0);continue}let[a,o]=[i.o.w/e.w/2,(i.o.h??i.o.w*1.4)/e.w/2];r.set(i.x,i.y,i.o.rot?o:a,i.o.rot?a:o)}},T=0,E=e=>{T+=e/o,T<ye&&d?.()&&(T=ye);let n=t(Math.min(1,T));te(n);for(let[e,{face:t,name:n}]of C.entries())if(t.image){S(n,t.image),C.splice(e,1);break}return w.position.set(n.x,-n.y,1),w.rotation.z=n.turn??0,w.scale.set(n.w*m,(n.h??n.w)*m,1),y(`uT`,Math.min(1,T)),y(`uTime`,T*o),y(`uPx`,1/n.w),n.half&&y(`uStar`,new b(.5,n.half)),y(`uTurn`,(n.rot??0)*Math.PI/180),y(`uAim`,(n.aim??0)*Math.PI/180),T<1};E(0),e.start({step:E,end:()=>{e.scene.remove(w),w.geometry.dispose(),_.dispose();for(let e of x)e.dispose()}})}function be(e,t,n,r){if(n===`steel`)return;let[i,a]={water:[`water`],fire:[`fire`,`soot`],root:[`leaf`],rot:[`blight`,`murk`],light:[`light`]}[n];I(e,t,n,{ramp:i,under:a,others:r})}function xe(t,n,r,i,a){I(t,n,r===`artifact`?`inlay`:`constellation`,{ramp:e[i],others:a})}function Se(e,t,n,r){I(e,t,`crater`,{ramp:`dust`,power:n,others:r})}function Ce(t,n,r){let i=n();t.flare(i,r,i.w*2.6,.45,1),I(t,n,`ward`,{ramp:e[r]})}function we(e,t){let n=t();e.flare(n,`water`,n.w*2.6,.4,1.1),I(e,t,`frost`,{ramp:`frost`})}function Te(t,n,r,i,a){I(t,n,`sign`,{ramp:e[r],star:F[r],others:i,time:a})}function Ee(t,n,r,i){I(t,n,`regalia`,{ramp:e[r],under:`gold`,others:i})}function De(t,n,r){I(t,n,`claim`,{ramp:e[r]})}function Oe(e,t,n){e.dim(.35,.7),e.flare(t,`light`,t.w*3,.55,1.1),I(e,()=>t,`rift`,{ramp:`light`,under:`blight`,picture:n})}function ke(e,t,n,r=`frost`,i){let[a,o]=[n.x-t.x,n.y-t.y],s=Math.hypot(a,o)||1,c=(Math.random()<.5?-1:1)*Math.min(90,s*.24),l=Math.min(1.25,.6+s/900),u=e=>{let n=e*e*(3-2*e),r=Math.sin(Math.PI*n)*c;return{x:t.x+a*n-o/s*r,y:t.y+o*n+a/s*r}};if(I(e,e=>{let[n,r]=[u(Math.max(0,e-.03)),u(Math.min(1,e+.03))],i=Math.atan2(r.x-n.x,-(r.y-n.y))*180/Math.PI;return{...u(e),w:t.w*(.95-e*.35),rot:i}},`soul`,{ramp:r,time:l}),i){let t=l*.92;e.start({step:e=>(t-=e,t>0),end:i})}}var L=e=>Math.atan2(e.x,-e.y)*180/Math.PI;function Ae(e,t,n,r,i,a){let o=(Math.random()<.5?-1:1)*(18+Math.random()*30),s={...t,w:r*(.75+i*.5),rot:L(n)+o};I(e,()=>s,`slash`,{ramp:a,star:[i>.7?3:i>.35?2:1,0]})}function je(e,t,n){let r=Math.round(L(n)/180)*180;I(e,()=>({...t(),aim:r}),`guard`,{ramp:`steel`})}function Me(t,n,r,i,a){let o=Math.round(L(r)/180)*180;I(t,()=>({...n(),aim:o}),`rush`,{ramp:e[i],others:a})}function Ne(t,n,r,i){(r===`fire`||r===`rot`)&&I(t,n,`scar`,{ramp:e[r],under:r===`fire`?`soot`:`murk`,power:i})}function Pe(e,t,n,r){let i=Math.min(t,n),a={x:t/2,y:n/2,w:t,h:n};I(e,()=>a,`wound`,{ramp:`wine`,star:[t/i,n/i],power:r})}function Fe(t,n,r){I(t,n,`stamp`,{ramp:e[r],star:F[r]})}function Ie(e,t,n){let r=Math.min(t,n),i={x:t/2,y:n/2,w:t,h:n};I(e,()=>i,`fog`,{ramp:`dust`,star:[t/r,n/r]})}function Le(t,n,r){I(t,n,`stir`,{ramp:e[r]})}function Re(e,t,n,r,i){let[a,o]=[Math.atan2(n.x,-n.y),Math.atan2(r.x,-r.y)],s=o-a;s>Math.PI&&(s-=Math.PI*2),s<-Math.PI+.01&&(s+=Math.PI*2),Math.abs(s)<.3&&(s=Math.PI*2);let c={...t,h:t.w,aim:o*180/Math.PI};I(e,()=>c,`pass`,{ramp:`light`,star:[a,s],others:i})}function ze(t,n,r,i,a){I(t,n,`swell`,{ramp:r?e[i]:`murk`,star:[r?1:-1,0],power:a})}function Be(t,n,r,i,a){I(t,n,`flip`,{ramp:e[r],under:`murk`,faces:[i,a]})}function Ve(t,n,r,i,a){I(t,n,`mirage`,{ramp:e[r],faces:[i],others:a})}function He(e,t){I(e,()=>t,`laurel`,{ramp:`gold`})}var Ue={tide:[0,`water`],basalt:[1,`fire`],vellum:[2,`gold`],moss:[3,`leaf`],crypt:[3,`blight`],sandstone:[3,`paper`],castle:[3,`dust`],oak:[3,`paper`],baize:[3,`leaf`]};function We(e,t,n,r){let[i,a]=Ue[n];I(e,()=>t,`answer`,{ramp:a,star:[i,0],others:r})}var Ge={web:[`steel`,`steel`],snake:[`leaf`,`soot`],ghosts:[`frost`,`frost`],tentacles:[`blight`,`murk`],pages:[null,`paper`],daggers:[`steel`,`gold`],fuse:[`fire`,`soot`],ooze:[null,`murk`],stones:[`steel`,`dust`],arrows:[null,`dust`],song:[`gold`,`gold`]},Ke=e=>e in Ge;function qe(t,n,r,i,a,o){let[s,c]=Ge[n];I(t,r,n,{ramp:s??e[i],under:c,others:a,ends:()=>!o()})}function Je(t,n,[r,i=r],a,o){I(t,n,`chant`,{ramp:e[r],under:e[i],others:a,ends:o})}function Ye(t,n,r){I(t,n,`chips`,{ramp:r===`steel`?`gold`:e[r]})}function Xe(e,t,n,r){let i={...t,w:t.w*1.15,h:t.w*1.15};I(e,()=>i,n?`moon`:`sun`,{ramp:`light`,others:r})}function Ze(e,t,n,r){I(e,()=>{let e=n(),[r,i]=[e.x-t.x,e.y-t.y],a=Math.max(60,Math.hypot(r,i)),[o,s]=[(t.x+e.x)/2,(t.y+e.y)/2];return{x:o,y:s,w:a*.8,h:a,turn:Math.atan2(-r,-i)}},`bolt`,{ramp:`frost`,star:[.8,0],power:r})}var Qe={tree:`bark`,banner:`gold`,shield:`gold`,key:`gold`,chalice:`gold`};function $e(t,n,r,i,a){I(t,n,r,{ramp:e[i],under:Qe[r]??e[i],others:a})}function et(t,n,r,i){I(t,n,`whirl`,{ramp:e[r],others:i})}function tt(t,n,r,i){let a=i+.7;I(t,n,`jaws`,{ramp:e[r],star:[i/a,0],time:a})}function nt(t,n,r,i,a,o,s){let c=n===`meteor`,l=s+(c?.02:.55),u=(c?150+o*110:74+o*26)*t.scale,d=c?2.6:2.4,f={x:0,y:-1},p=e=>{let t=i(),n=Math.min(1,e*l/s),a=n*n*.6+n*.4,[o,p]=[t.x-r.x,t.y-r.y],m=Math.hypot(o,p)||1;n<1&&(f={x:o/m,y:p/m});let h=u*d/2-(c?u*.3:0),[g,_]=[r.x+o*a,r.y+p*a],v=Math.atan2(-f.x,-f.y);return{x:g-f.x*h,y:_-f.y*h,w:u,h:u*d,turn:v}},m=c?`soot`:a===`rot`?`steel`:`gold`;I(t,p,n,{ramp:e[a],under:m,star:[s/l,d],power:o,time:l})}function rt(t,n,r){I(t,n,`band`,{ramp:e[r]})}function R(e,t,n,r,i){I(e,()=>{let{x:e,y:n,w:r,h:i}=t();return{x:e+r/2,y:n+i/2,w:r,half:i/r/2}},n,{ramp:r,power:i})}var it=(e,t,n)=>R(e,t,`arcs`,`frost`,n),at=(e,t,n)=>R(e,t,`drip`,`bile`,n),ot=(t,n,r,i)=>R(t,n,`bless`,r===`steel`?`light`:e[r],i),st=(e,t,n)=>R(e,t,`crack`,`wine`,n);function ct(e,t){I(e,t,`clasp`,{ramp:`steel`,under:`fire`})}var lt={root:`vine`,water:`swirl`,light:`glory`,steel:`glory`,fire:`pyre`,rot:`pyre`};function z(t,n,r,i,a){I(t,n,lt[r],{ramp:e[r],power:i,time:a})}function ut(t,n,r,i,a=1.2){I(t,n,`pyre`,{ramp:e[r],power:i,time:a})}function dt(t,n,r,i,a){let o=Math.min(12,Math.abs(i));I(t,n,`wheel`,{ramp:e[r],star:[o,Math.sign(i)],others:a})}var ft=[`feather`,`bat`,`moth`,`rat`,`beetle`,`fish`,`wings`,`hand`,`cog`,`coin`,`blade`,`paw`,`crown`,`hourglass`],B=256,V=4,H=16;function U(e,t){t(),e.save(),e.scale(-1,1),t(),e.restore()}function W(e,t,n){e.fillStyle=n,e.fill(new Path2D(t))}function G(e,t,n,r){e.strokeStyle=n,e.lineWidth=r,e.stroke(new Path2D(t))}var pt={feather(e){W(e,`M4 84 C-26 70 -40 30 -34 -14 C-28 -58 -6 -96 22 -114 C38 -84 42 -38 34 4 C28 40 18 68 4 84 Z`,`#d8d8d8`),W(e,`M4 84 C-26 70 -40 30 -34 -14 C-28 -58 -6 -96 22 -114 C6 -50 2 20 4 84 Z`,`#9a9a9a`);for(let t=0;t<13;t++){let n=66-t*12.5,r=4+t*1.1;G(e,`M${r} ${n} q18 -10 30 -34`,`rgba(90,90,90,.35)`,1.4),G(e,`M${r} ${n} q-22 -6 -40 -26`,`rgba(50,50,50,.35)`,1.4)}e.globalCompositeOperation=`destination-out`,G(e,`M14 24 L50 -10`,`#000`,3),G(e,`M-8 40 L-46 14`,`#000`,4),G(e,`M12 -30 L52 -66`,`#000`,3),e.globalCompositeOperation=`source-over`,G(e,`M0 118 C2 70 2 0 22 -112`,`#fff`,4)},bat(e){U(e,()=>{W(e,`M0 -26 C14 -40 22 -44 34 -46 C40 -62 46 -70 52 -76 C78 -66 106 -34 122 12 C108 4 96 4 88 14 C78 4 64 6 58 20 C48 12 36 16 30 30 C20 22 10 26 0 40 Z`,`#555`),G(e,`M10 -22 L50 -72 L88 12 M50 -72 L58 18 M50 -72 L30 28`,`#9a9a9a`,3),W(e,`M0 -52 L12 -66 L14 -40 L0 -30 Z`,`#444`)}),W(e,`M0 -52 C16 -52 17 -34 14 -14 C12 14 6 34 0 46 C-6 34 -12 14 -14 -14 C-17 -34 -16 -52 0 -52 Z`,`#333`)},moth(e){U(e,()=>{W(e,`M4 -14 C22 -84 76 -104 108 -88 C118 -52 86 -8 4 6 Z`,`#c8c8c8`),W(e,`M4 2 C54 0 82 26 76 62 C64 92 22 70 4 26 Z`,`#8c8c8c`),G(e,`M6 -8 L96 -80 M6 -4 L104 -58 M6 0 L84 -28`,`rgba(40,40,40,.5)`,2),W(e,`M78 -72 a9 9 0 1 0 .1 0 Z M52 36 a8 8 0 1 0 .1 0 Z`,`#fff`),G(e,`M2 -28 Q14 -62 32 -70`,`#777`,2.5)}),W(e,`M0 -34 C8 -30 8 40 0 54 C-8 40 -8 -30 0 -34 Z`,`#333`)},rat(e){G(e,`M0 40 C10 66 -12 82 0 118`,`#8a7a78`,6),U(e,()=>{G(e,`M16 -22 L32 -40 M18 30 L36 44`,`#666`,7),W(e,`M12 -56 a11 11 0 1 0 .1 0 Z`,`#999`)}),W(e,`M0 -92 C10 -84 16 -66 17 -46 C30 -22 30 32 0 46 C-30 32 -30 -22 -17 -46 C-16 -66 -10 -84 0 -92 Z`,`#4c4c4c`),W(e,`M-4 -84 C6 -70 8 -40 14 -10 C16 14 8 34 0 42 C4 10 -10 -40 -4 -84 Z`,`#6e6e6e`)},beetle(e){U(e,()=>{G(e,`M18 -30 L52 -56 L62 -84 M24 0 L64 0 L84 14 M20 30 L54 56 L56 88`,`#333`,7),G(e,`M8 -72 Q14 -98 34 -104`,`#444`,4)}),W(e,`M0 -84 C16 -82 20 -64 18 -52 L-18 -52 C-20 -64 -16 -82 0 -84 Z`,`#333`),W(e,`M0 -56 C34 -54 42 0 34 34 C26 66 10 78 0 80 C-10 78 -26 66 -34 34 C-42 0 -34 -54 0 -56 Z`,`#4a4a4a`),W(e,`M8 -44 C24 -36 28 -4 24 24 C14 10 8 -14 8 -44 Z`,`#a4a4a4`),G(e,`M0 -54 L0 78`,`#222`,4)},fish(e){U(e,()=>{W(e,`M14 -34 C44 -22 62 2 66 24 C46 16 28 10 16 8 Z`,`#555`),W(e,`M0 74 C14 84 34 100 40 120 C24 112 10 104 0 100 Z`,`#555`),W(e,`M10 34 C22 40 30 50 32 60 C20 56 12 52 8 48 Z`,`#555`)}),W(e,`M0 -120 C18 -104 26 -70 24 -30 C22 20 12 60 4 96 L-4 96 C-12 60 -22 20 -24 -30 C-26 -70 -18 -104 0 -120 Z`,`#666`),G(e,`M0 -70 C4 -20 2 30 0 80`,`#999`,6)},hand(e){let t=(t,n)=>{G(e,t,`#6a6a6a`,n),G(e,t,`#d2d2d2`,n*.6)};t(`M-9 120 L-8 34`,13),t(`M10 120 L8 34`,11),W(e,`M-24 34 C-30 12 -26 -10 -20 -18 L22 -16 C28 -4 26 18 20 34 Z`,`#8c8c8c`);for(let[n,r,i]of[[-18,-34,-82],[-6,-10,-106],[8,14,-100],[20,38,-76]]){let[a,o]=[(n+r)/2+(r-n)*.25,(i-16)/2];t(`M${n*.8} 22 L${n} -16`,9),t(`M${n} -20 L${a} ${o}`,10),t(`M${a} ${o-4} L${r} ${i+14}`,8.5),G(e,`M${r} ${i+12} L${r*.94} ${i-6}`,`#e8e8e8`,5)}t(`M-22 18 L-46 -4`,10),t(`M-48 -7 L-52 -32`,8.5)},cog(e){let n=new Path2D;for(let e=0;e<12;e++){let r=e/12*t,i=(e,t)=>[Math.cos(r+e)*t,Math.sin(r+e)*t],a=t/12;e?n.lineTo(...i(0,92)):n.moveTo(...i(0,92)),n.lineTo(...i(a*.12,117)),n.lineTo(...i(a*.42,117)),n.lineTo(...i(a*.54,92))}n.closePath(),e.fillStyle=`#7d7d7d`,e.fill(n),e.lineWidth=4,e.strokeStyle=`#d0d0d0`,e.stroke(n);let r=(n,r,i)=>{e.beginPath(),e.arc(0,0,n,0,t),e.lineWidth=r,e.strokeStyle=i,e.stroke()};r(74,3,`#3c3c3c`),e.globalCompositeOperation=`destination-out`;for(let n=0;n<5;n++){let r=n/5*t;e.beginPath(),e.arc(0,0,64,r+.16,r+t/5-.16),e.arc(0,0,32,r+t/5-.32,r+.32,!0),e.fill()}e.beginPath(),e.arc(0,0,11,0,t),e.fill(),e.globalCompositeOperation=`source-over`,r(24,5,`#c4c4c4`)},coin(e){let n=(n,r,i=0)=>{e.beginPath(),e.arc(i,i,n,0,t),e.fillStyle=r,e.fill()};n(112,`#5a5a5a`),n(104,`#c8c8c8`,-3),n(86,`#8a8a8a`),n(82,`#a8a8a8`,2);let r=new Path2D;for(let e=0;e<16;e++){let n=e/16*t-Math.PI/2,i=e%2?26:e%4?46:70;r.lineTo(Math.cos(n)*i,Math.sin(n)*i)}r.closePath(),e.fillStyle=`#f4f4f4`,e.fill(r)},blade(e){W(e,`M0 -122 L13 -96 L10 62 L0 66 Z`,`#f0f0f0`),W(e,`M0 -122 L-13 -96 L-10 62 L0 66 Z`,`#9c9c9c`),G(e,`M0 -92 L0 44`,`#5c5c5c`,3),W(e,`M-36 58 Q0 70 36 58 L38 70 Q0 82 -38 70 Z`,`#6e6e6e`),W(e,`M-6 76 L6 76 L5 106 L-5 106 Z`,`#3a3a3a`),W(e,`M0 104 a9 9 0 1 0 .1 0 Z`,`#8c8c8c`)},paw(e){e.fillStyle=`#c0c0c0`;for(let[n,r,i,a,o]of[[-52,-14,17,27,-.45],[-20,-52,18,30,-.12],[20,-52,18,30,.12],[52,-14,17,27,.45]])e.beginPath(),e.ellipse(n,r,i,a,o,0,t),e.fill(),e.beginPath(),e.ellipse(n*1.16,r-a-14,3.5,10,o,0,t),e.fill();W(e,`M0 -2 C28 -2 52 30 48 54 C42 78 18 64 0 64 C-18 64 -42 78 -48 54 C-52 30 -28 -2 0 -2 Z`,`#c0c0c0`)},crown(e){W(e,`M-92 52 L-104 -42 L-58 6 L-38 -70 L0 -4 L38 -70 L58 6 L104 -42 L92 52 Z`,`#b4b4b4`),W(e,`M0 -4 L38 -70 L58 6 L104 -42 L92 52 L0 52 Z`,`#8c8c8c`),G(e,`M-92 52 L-104 -42 L-58 6 L-38 -70 L0 -4 L38 -70 L58 6 L104 -42 L92 52`,`#f2f2f2`,5),W(e,`M-94 50 Q0 74 94 50 L92 84 Q0 108 -92 84 Z`,`#d0d0d0`),G(e,`M-94 50 Q0 74 94 50 M-92 84 Q0 108 92 84`,`#fff`,4);for(let[n,r,i]of[[-104,-50,10],[-38,-80,12],[38,-80,12],[104,-50,10]])e.beginPath(),e.arc(n,r,i,0,t),e.fillStyle=`#fff`,e.fill();W(e,`M0 60 L14 78 L0 97 L-14 78 Z M-56 60 L-46 72 L-56 86 L-66 72 Z M56 60 L66 72 L56 86 L46 72 Z`,`#2c2c2c`)},hourglass(e){W(e,`M-56 -92 C-56 -40 -12 -22 -7 0 C-12 22 -56 40 -56 92 L56 92 C56 40 12 22 7 0 C12 -22 56 -40 56 -92 Z`,`rgba(120,120,120,.35)`),W(e,`M-43 -52 C-30 -28 -8 -18 -4 0 L4 0 C8 -18 30 -28 43 -52 Q0 -42 -43 -52 Z`,`#f4f4f4`),W(e,`M-50 90 C-48 66 -22 54 0 46 C22 54 48 66 50 90 Z`,`#f4f4f4`),G(e,`M0 0 L0 50`,`#fff`,4),G(e,`M-56 -92 C-56 -40 -12 -22 -7 0 C-12 22 -56 40 -56 92 M56 -92 C56 -40 12 -22 7 0 C12 22 56 40 56 92`,`#d8d8d8`,4),W(e,`M-76 -114 L76 -114 L70 -92 L-70 -92 Z M-76 114 L76 114 L70 92 L-70 92 Z`,`#8a8a8a`),G(e,`M-74 -112 L74 -112 M-68 94 L68 94`,`#e8e8e8`,4),G(e,`M-68 -92 L-68 92 M68 -92 L68 92`,`#7a7a7a`,7)},wings(e){U(e,()=>{W(e,`M4 -34 C22 -54 40 -60 58 -58 C64 -70 70 -76 78 -78 C98 -66 116 -34 124 8 C110 -4 98 -4 90 6 C80 -6 66 -2 60 14 C48 2 36 6 30 24 C20 14 12 18 6 30 Z`,`#fff`),W(e,`M4 58 C14 66 18 74 16 84 C10 78 6 74 2 72 Z`,`#fff`)}),W(e,`M0 -122 C6 -116 9 -106 8 -96 L15 -88 L6 -88 C5 -74 6 -60 10 -46 C16 -20 12 12 7 36 C5 62 9 84 3 106 L12 120 L0 116 L-10 124 L-3 104 C2 84 -5 62 -7 36 C-12 12 -16 -20 -10 -46 C-6 -60 -5 -74 -6 -88 L-15 -88 L-8 -96 C-9 -106 -6 -116 0 -122 Z`,`#fff`)}};function mt(){let e=document.createElement(`canvas`);e.width=B*4,e.height=B*V;let t=e.getContext(`2d`);t&&(t.lineCap=`round`,t.lineJoin=`round`,ft.forEach((e,n)=>{t.save(),t.translate(n%4*B+B/2,Math.floor(n/4)*B+B/2),t.scale(.86,.86),pt[e](t),t.restore()}));let n=new r(e);return n.minFilter=o,n.premultiplyAlpha=!0,n}var ht=null,gt=()=>ht??=mt(),_t=`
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
}`,vt=`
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
uniform vec4 uCards[${H}];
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
    for (int i = 0; i < ${H}; i++) {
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
}`,yt=e=>bt(e,{shape:`feather`,dark:`#000000`,light:`#ffffff`});function bt(e,t){let n=ft.indexOf(t.shape);return new c({vertexShader:_t,fragmentShader:vt,uniforms:{uSheet:{value:gt()},uCell:{value:[n%4,3-Math.floor(n/4)]},uGrid:{value:[.25,1/V]},uDark:{value:p(t.dark)},uLight:{value:p(t.light)},uGlow:{value:t.glow??0},uNoise:e.shared.uNoise,uSoft:{value:t.soft??0},uRim:{value:t.rim??0},uUnder:{value:+!!t.under},uCards:{value:Array.from({length:H},()=>new i)}},transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:201,blendDst:205})}function K(e,t){let n=t.n*2,r=new y,i=new f(1,1);r.index=i.index,r.setAttribute(`position`,i.getAttribute(`position`));let a=e=>{let t=new d(new Float32Array(n*e),e);return t.setUsage(v),t},[o,s,c]=[a(3),a(4),a(4)];r.setAttribute(`aAt`,o),r.setAttribute(`aForm`,s),r.setAttribute(`aLook`,c);let l=bt(e,t),u=new h(r,l);u.frustumCulled=!1,u.renderOrder=t.under?1:12,e.scene.add(u);let p=l.uniforms.uCards?.value,m=0,g=0,_=()=>{if(!t.under)return;let{at:e,others:n}=t.under,r=n().map(t=>({o:t,d:Math.hypot(t.x-e.x,t.y-e.y)})).sort((e,t)=>e.d-t.d);p.forEach((e,t)=>{let n=r[t]?.o;if(!n){e.set(0,0,0,0);return}let[i,a]=[n.w/2,(n.h??n.w*1.4)/2];e.set(n.x,-n.y,n.rot?a:i,n.rot?i:a)})};_(),e.start({step:e=>{m+=e,g+=e,g>.12&&(g=0,_());let n=[];for(let r=0;r<t.n;r++){let i=t.each(r,m,e);i&&i.alpha>.004&&n.push(i)}let i=0,a=(e,n)=>{let[r,a]=n?[e.z*.22+2,e.z*.34+3]:[0,0];o.setXYZ(i,e.x+r,-(e.y+a),n?1:e.z),s.setXYZW(i,e.size*e.open,e.size,-e.turn,0);let l=t.blur??1.4+Math.min(3,e.z/45);c.setXYZW(i,e.alpha*(n?t.shade:1),n?l:0,e.bend??0,e.stride??0),i++};if(t.shade)for(let e of n)a(e,!0);if(!t.shadeOnly)for(let e of n)a(e,!1);r.instanceCount=i;for(let e of[o,s,c])e.needsUpdate=!0;return m<t.time&&(!t.there||t.there())},end:()=>{e.scene.remove(u),r.dispose(),i.dispose(),l.dispose()}})}var q=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},J=(e,t,n=.2)=>q(0,n,e)*(1-q(t-n*1.8,t,e));function xt(t,n,r,i,a){let o=1.5,s=i,c=Math.atan2(r.x,-r.y);t.dim(.22,o*.8),K(t,{shape:`wings`,n:1,dark:`#000`,light:`#000`,shade:.62,shadeOnly:!0,blur:2.2,time:o,each:(e,t)=>{let i=t/o-.5,a=(i+Math.sin(i*Math.PI*2)*-.06)*s*2.7;return{x:n.x+r.x*a,y:n.y+r.y*a,z:0,turn:c+Math.sin(t*2.1)*.05,size:s,open:1.02-.3*Math.max(0,Math.sin(t*5.4+.6)),alpha:J(t,o,.25)}}});let l=t.scale,u={x:-r.y,y:r.x};t.many(26,t=>{let i=t/26-.5,c=_(-.32,.32)*s;return{kind:`spark`,ramp:e[a],x:n.x+r.x*i*s*1.7+u.x*c,y:n.y+r.y*i*s*1.7+u.y*c,z:_(60,150),vx:r.x*90+_(-30,30),vy:r.y*90+_(-30,30),fall:160,drag:.8,size:_(3,5.5)*l,life:_(.6,1.1),wait:.15+t/26*o*.7,streak:!0}})}var Y={light:[`#a98f63`,`#fff8e4`],water:[`#3d5a70`,`#d4e6ee`],fire:[`#8a2a12`,`#ffc069`],rot:[`#17131c`,`#6d6078`],root:[`#4a4a2c`,`#d6d2a4`],steel:[`#5e6468`,`#e4e6e6`]};function St(e,n,r,i){let[a,o]=Y[r],s=Array.from({length:i},(e,r)=>{let a=r/i*t+_(-.3,.3);return{x:n.x+Math.cos(a)*n.w*_(.35,1.15),y:n.y+Math.sin(a)*n.w*_(.5,1.2)-n.w*.15,wait:_(0,.45),fall:_(1,1.5),sway:_(.16,.3)*n.w,phase:_(0,t),lean:_(-1.4,1.4),size:n.w*_(.42,.62)}});K(e,{shape:`feather`,n:i,dark:a,light:o,glow:r===`light`||r===`fire`?.12:0,shade:.42,time:2.9,each:(e,t)=>{let r=s[e];if(!r)return null;let i=t-r.wait;if(i<0)return null;let a=Math.min(1,i/r.fall),o=(1-a)**1.15,c=Math.sin(r.phase+a*7.5)*o**.4;return{x:r.x+c*r.sway,y:r.y-o*n.w*.5+Math.abs(c)*r.sway*.25,z:2+o*150,turn:r.lean+c*.75,size:r.size,open:1-.55*Math.abs(Math.sin(r.phase+a*5))*o**.5,alpha:q(0,.18,i)*(1-q(r.fall+.35,r.fall+.95,i))}}})}function Ct(e,n,r,i,a){let o=r?2.1:1.5,s=Array.from({length:i},(e,a)=>{let o=a/i*t+_(-.35,.35);return{a:o,x:n.x+Math.cos(o)*n.w*.16,y:n.y+Math.sin(o)*n.w*.22,v:n.w*(r?_(.65,1):_(1.4,2.4)),curl:_(.5,1.5)*(Math.random()<.5?-1:1),wait:_(0,r?.35:.22),beat:r?_(17,22):_(25,32),phase:_(0,t),size:n.w*(r?_(.28,.4):_(.5,.78))}}),[c,l]=r?Y[a===`rot`?`water`:a]:[`#0d0813`,`#8468ad`];K(e,{shape:r?`moth`:`bat`,n:i,dark:c,light:l,glow:r?.15:0,rim:r?0:.75,shade:r?.25:.4,time:o+.4,each:(e,t,n)=>{let i=s[e];if(!i)return null;let a=t-i.wait;if(a<0)return null;let c=Math.sin(a*(r?5:8)+i.phase)*(r?2.4:1.6);i.a+=(i.curl+c)*n;let l=i.v*(r?1:.55+a*.9);return i.x+=Math.cos(i.a)*l*n,i.y+=Math.sin(i.a)*l*n,{x:i.x,y:i.y,z:10+q(0,o,a)*(r?60:170),turn:i.a+Math.PI/2,size:i.size*q(-.12,.2,a),open:.42+.58*Math.abs(Math.sin(a*i.beat*.5+i.phase)),alpha:J(a,o,.14)}}})}function wt(e,n,r,i){let a=r?1.5:1.25,o=Array.from({length:i},(e,a)=>{let o=a/i*t+_(-.25,.25);return{a:o,x:n.x+Math.cos(o)*n.w*.42,y:n.y+Math.sin(o)*n.w*.62,v:n.w*(r?_(1,1.9):_(1.7,2.7)),wait:_(0,.4),phase:_(0,t),size:n.w*(r?_(.24,.34):_(.48,.64))}});K(e,{shape:r?`beetle`:`rat`,n:i,dark:r?`#0a1008`:`#140f0d`,light:r?`#86a45c`:`#a08871`,rim:.7,shade:.6,time:a+.45,each:(e,t,n)=>{let i=o[e];if(!i)return null;let s=t-i.wait;if(s<0)return null;let c=.35+.65*Math.max(0,Math.sin(s*(r?11:7)+i.phase))**.5;return i.a+=Math.sin(s*6+i.phase*3)*(r?3.4:2)*n,i.x+=Math.cos(i.a)*i.v*c*n,i.y+=Math.sin(i.a)*i.v*c*n,{x:i.x,y:i.y,z:2,turn:i.a+Math.PI/2+(r?Math.sin(s*40)*.08:0),size:i.size,open:1,alpha:J(s,a,.12),bend:r?0:.09,stride:s*24}}})}function Tt(e,t,n,r,i,a){let o=2.6,s=Math.atan2(n.x,-n.y),c=e.scale;for(let n=0;n<4;n++)e.ring(t,`water`,(300+n*110)*c,.1+n*.35,.7);e.dim(.18,o*.8),K(e,{shape:`fish`,n:1,dark:`#020d16`,light:`#357f9f`,rim:1.3,soft:1.8,shade:0,time:o,under:{at:t,others:i},there:a,each:(e,i)=>{let a=(i/o-.5)*r*2.3,c=Math.sin(i*2.6)*r*.07;return{x:t.x+n.x*a-n.y*c,y:t.y+n.y*a+n.x*c,z:0,turn:s+Math.cos(i*2.6)*.16,size:r,open:1.05,alpha:J(i,o,.4)*.92,bend:.07,stride:i*5}}})}function Et(e,n,r,i,a){let o=Array.from({length:r},(e,i)=>{let a=(i+.5)/r*t+_(-.12,.12),[o,s]=[Math.cos(a),Math.sin(a)],c=Math.min(.5/Math.max(.01,Math.abs(o)),.7/Math.max(.01,Math.abs(s)));return{x:n.x+o*c*n.w,y:n.y+s*c*n.w,dir:{x:o,y:s},turn:Math.atan2(o,-s)+_(-.3,.3),wait:_(0,.35),size:n.w*_(.62,.84),phase:_(0,t)}}),s=e.scale;for(let t of o)e.smoke({x:t.x+t.dir.x*8,y:t.y+t.dir.y*8},`root`,2,34*s,{wait:t.wait+.01,alpha:.5});K(e,{shape:`hand`,n:r,dark:`#1f2418`,light:`#cfcaa6`,rim:.15,shade:.6,under:{at:n,others:i},there:a,time:2.4,each:(e,t)=>{let n=o[e];if(!n)return null;let r=t-n.wait;if(r<0)return null;let i=q(0,.38,r)*(1-q(1.4,2,r)),a=Math.sin(r*9+n.phase),s=(i-.62)*n.size+a*n.size*.03;return{x:n.x+n.dir.x*s,y:n.y+n.dir.y*s,z:3,turn:n.turn+a*.12,size:n.size,open:.92+.12*Math.sin(r*9+n.phase+1),alpha:q(.02,.2,r)*(1-q(1.75,2,r))}}})}function Dt(e,n,r,i){let a=2.2,o=n.w*.95,s=Math.random()<.5?-1:1,c=_(0,t),l=e.scale;for(let t=0;t<3;t++)e.ring(n,`water`,(270+t*70)*l,.05+t*.4,.6);K(e,{shape:`fish`,n:3,dark:`#04121c`,light:`#4aa3c4`,rim:.8,soft:.4,shade:0,time:a,under:{at:n,others:r},there:i,each:(e,r)=>{let i=c+e/3*t+s*r*2.5,l=1+q(a*.6,a,r)*.7,u=n.w*.95*l,d=n.w*1.12*l,f=Math.cos(i)*u,p=Math.sin(i)*d,m=Math.atan2(-Math.sin(i)*u*s,-Math.cos(i)*d*s);return{x:n.x+f,y:n.y+p,z:0,turn:m,size:o,open:1,alpha:J(r,a,.3)*.95,bend:.12,stride:r*11}}})}function Ot(e,n,r,i){let a=2.1,o=[[-.5,-.62,1.05,1],[.42,-.86,.78,-1],[.66,-.12,.92,1],[.46,.68,.98,-1],[-.4,.82,.72,1],[-.68,.16,.8,-1]];e.dim(.1,a*.7),K(e,{shape:`cog`,n:o.length,dark:`#0d1013`,light:`#aab4ba`,rim:.25,shade:.55,blur:2,under:{at:n,others:r},there:i,time:a,each:(e,r)=>{let i=o[e];if(!i)return null;let[s,c,l,u]=i,d=q(e*.05,.4+e*.05,r)*(1-q(1.6500000000000001,a,r)),f=r*5,p=(Math.floor(f)+q(.35,.9,f%1))*(t/12/l);return{x:n.x+s*n.w*(.55+d*.45),y:n.y+c*n.w*(.55+d*.45),z:2,turn:p*u,size:l*n.w*(.7+d*.3),open:1,alpha:d}}}),e.sparks(n,`fire`,10,300)}function kt(e,n,r,i){let a=Array.from({length:r},(i,a)=>{let o=a/r*t+_(-.4,.4);return{dx:Math.cos(o)*n.w*_(.6,1.15),dy:Math.sin(o)*n.w*_(.75,1.25),wait:_(0,.18),air:_(.42,.6),high:_(70,140)*e.scale,spin:_(9,15),turn:_(0,t),size:n.w*_(.19,.27)}});e.flare(n,`light`,n.w*2.4,.4,.7),K(e,{shape:`coin`,n:r,dark:`#4a2d08`,light:`#ffdd80`,shade:.5,there:i,time:2.2,each:(e,t)=>{let r=a[e];if(!r)return null;let i=t-r.wait;if(i<0)return null;let[o,s,c]=[r.air,r.air*1.5,r.air*1.75],l=(e,t,n)=>{let r=(i-e)/(t-e);return 4*r*(1-r)*n},u=i<o?l(0,o,r.high):i<s?l(o,s,r.high*.22):i<c?l(s,c,r.high*.06):0,d=Math.min(1,i/c)**.8;return{x:n.x+r.dx*d,y:n.y+r.dy*d-u*.35,z:2+u,turn:r.turn+d*2,size:r.size,open:i<c?.2+.8*Math.abs(Math.cos(i*r.spin)):1,alpha:q(0,.06,i)*(1-q(1.6,2,i))}}})}function At(e,t,n,r){let i=1.7;K(e,{shape:`blade`,n:7,dark:`#14181c`,light:`#dfe7ec`,rim:.2,shade:.55,under:{at:t,others:n},there:r,time:i,each:(e,n)=>{let r=e-3,a=Math.abs(r)*.055,o=q(a,.24+a,n)*(1-q(1.38,1.68,n)),s=Math.sin(Math.min(1,Math.max(0,(n-a-.2)/.22))*Math.PI)*.05,c=r*.36*(.55+o*.45),l=t.w*(.2+o*.62+s-Math.abs(r)*.03);return{x:t.x+Math.sin(c)*l,y:t.y-Math.cos(c)*l,z:2,turn:c,size:t.w*(1.24-Math.abs(r)*.07),open:1,alpha:q(0,.1,n-a)*(1-q(1.56,i,n))}}}),e.many(14,n=>{let r=(n%7-3)*.36,i=t.w*_(.9,1.35);return{kind:`spark`,ramp:`steel`,x:t.x+Math.sin(r)*i,y:t.y-Math.cos(r)*i,z:12,vx:Math.sin(r)*120,vy:-Math.cos(r)*120,size:_(2.5,4.5)*e.scale,life:_(.2,.4),wait:.26+Math.abs(n%7-3)*.055,streak:!0}})}function jt(e,t,n,r,i,a){let[o,s]=[t.x-n.x,t.y-n.y],c=Math.hypot(o,s)||1,l={x:o/c,y:s/c};K(e,{shape:`paw`,n:8,dark:`#000`,light:Y[r][1],glow:.3,shade:0,under:{at:t,others:i},there:a,time:2.2,each:(e,n)=>{let r=e*.09;if(n<r)return null;let i=t.w*(.62+(7-e)*.36),a=(e%2?1:-1)*t.w*.2,o=Math.sin(e/8*2.4)*t.w*.3;return{x:t.x-l.x*i-l.y*(a+o),y:t.y-l.y*i+l.x*(a+o),z:0,turn:Math.atan2(l.x,-l.y)+(e%2?.12:-.12),size:t.w*.44*(1+.35*(1-q(0,.12,n-r))),open:1,alpha:q(0,.07,n-r)*(1-q(.75,1.45,n-r))}}})}function Mt(e,n){let r=2.1,i=Math.max(62,Math.min(96,n.h*1.7)),a={x:n.x+i*.32,y:Math.max(i*.5,n.y-i*.22)};e.dim(.4,1.2),e.flare(a,`light`,n.w*1.4,.85,1.9),K(e,{shape:`crown`,n:1,dark:`#4d2f08`,light:`#ffe49a`,rim:.15,shade:.6,time:r,each:(e,t)=>{let n=Math.min(1,t/.42),o=t>.42&&t<.62?Math.sin((t-.42)/.2*Math.PI)*7:0,s=(1-n*n)*170+o;return{x:a.x,y:a.y-s*.25,z:4+s,turn:Math.sin(t*7)*.16*Math.max(0,1-t/.75),size:i,open:1,alpha:q(0,.14,t)*(1-q(1.6500000000000001,r,t))}}}),e.many(18,n=>{let r=n/18*t;return{kind:`spark`,ramp:`light`,x:a.x+Math.cos(r)*i*.4,y:a.y+i*.2+Math.sin(r)*i*.16,z:8,vx:Math.cos(r)*_(90,190),vy:Math.sin(r)*_(40,100),drag:2,size:_(3,5)*e.scale,life:_(.3,.6),wait:.42,streak:!0}})}function Nt(e,t,n){let r=2.1;e.dim(.45,1.5),e.flare(t,`water`,n*2,.45,1.8),K(e,{shape:`hourglass`,n:1,dark:`#0b1c28`,light:`#cfeeff`,glow:.2,rim:.2,shade:.55,time:r,each:(e,i)=>{let a=q(.45,1.05,i);return{...t,z:40+Math.sin(a*Math.PI)*45,turn:a*Math.PI+Math.sin(q(.95,1.5,i)*Math.PI)*.1,size:n*(.85+.15*q(0,.3,i)),open:1,alpha:q(0,.22,i)*(1-q(1.6500000000000001,r,i))}}})}function Pt(e,t,n,r,i,a,o){let s=e.weak?.5:1,c=e=>Math.round(e*(.75+i*.6)*s);Ke(t)?qe(e,t,()=>n,r,a,o):t===`halo`||t===`force`?z(e,()=>n,t===`halo`?`light`:r,.7+i*.3):t===`feathers`?St(e,n,r,c(13)):t===`bats`?Ct(e,n,!1,c(12),r):t===`moths`?Ct(e,n,!0,c(9),r):t===`rats`?wt(e,n,!1,c(9)):t===`beetles`?wt(e,n,!0,c(14)):t===`hands`?Et(e,n,c(8),a,o):t===`cogs`?Ot(e,n,a,o):t===`coins`?kt(e,n,c(10),o):t===`blades`?At(e,n,a,o):t===`paws`?jt(e,n,e.middle,r,a,o):t===`fish`?Dt(e,n,a,o):e.leaves(n,c(20),e.scale)}var Ft=`
varying vec2 vMat;
void main() {
  vec4 at = modelMatrix * vec4(position, 1.0);
  vMat = at.xy;
  gl_Position = projectionMatrix * viewMatrix * at;
}`,It=`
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
}`,Lt={water:{kind:0,ramp:`water`,smoke:`water`,long:420},fire:{kind:1,ramp:`fire`,smoke:`soot`,long:250},rot:{kind:2,ramp:`blight`,smoke:`murk`,long:460},light:{kind:3,ramp:`light`,smoke:`light`,long:420},dusk:{kind:4,ramp:`soot`,smoke:`soot`,long:1},sun:{kind:5,ramp:`light`,smoke:`light`,long:1}},Rt=e=>e in Lt,X=(e,t)=>new c({vertexShader:Ft,fragmentShader:It,transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,premultipliedAlpha:!0,uniforms:{uNoise:e.shared.uNoise,uRamps:e.shared.uRamps,...t}}),zt=e=>X(e,{uKind:{value:0},uRows:{value:new b},uFrom:{value:new b},uFront:{value:{x:0,y:1,z:1}},uReach:{value:1},uTime:{value:0},uScale:{value:1}});function Z(e,t,n,{size:r,reach:i,wait:a,ramp:o,course:s}){let c=Lt[n],l={x:0,y:1,z:1},u={value:0},d=X(e,{uKind:{value:c.kind},uRows:{value:new b(g(o??c.ramp),g(c.smoke))},uFrom:{value:new b(t.x,-t.y)},uFront:{value:l},uReach:{value:i},uTime:u,uScale:{value:e.scale}}),p=new h(new f(1,1),d);p.renderOrder=20,p.visible=!1,p.position.set(t.x,-t.y,2),p.scale.setScalar(r),e.scene.add(p);let m=-a;e.start({step:t=>{if(m+=t,m<0)return!0;p.visible=!0,u.value=m;let n=s(m);return l.x=n.front,l.y=Math.min(l.x+1,c.long*e.scale+l.x*.25),l.z=n.left,n.left>0},end:()=>{e.scene.remove(p),p.geometry.dispose(),d.dispose()}})}var Bt=(e,t)=>n=>({front:n*t,left:Math.max(0,1-Math.max(0,n-e/t*.7)/.5)});function Vt(e,t,n,r,i,a){Z(e,t,n,{size:r*2.4,reach:1e6,wait:a,course:Bt(r,i)})}function Ht(e,t,n,r,i){Z(e,t,`light`,{size:r*2,reach:r,wait:0,ramp:n,course:Bt(r,i)})}function Ut(e,t,n,r){Z(e,t,`dusk`,{size:n*2,reach:n,wait:0,course:e=>({front:n*(1-Math.max(0,1-e/r)**2),left:Math.max(0,1-Math.max(0,e-r-.5)/.6)})})}function Wt(e,t,n,r){Z(e,t,`sun`,{size:n*2,reach:n,wait:0,course:e=>({front:n,left:e>=r?0:Math.max(.001,Math.min(1,e/.35)*Math.min(1,(r-e)/.9))})})}function Gt(e){let t=ve(e);e.ready([...t.splice(0,20),yt(e),zt(e),...t])}function Kt(e,t){switch(e){case`fire`:return{kind:`flame`,size:_(22,32)*t,grow:8,life:.26,long:1.4};case`rot`:return Math.random()<.35?{kind:`flame`,size:_(16,24)*t,grow:10,life:.3,long:1.4,alpha:.5}:{kind:`smoke`,ramp:`murk`,size:_(20,30)*t,grow:40*t,life:.5,alpha:.85};case`water`:return{kind:`water`,size:_(17,25)*t,grow:6,life:.3,long:1.6};case`root`:return{kind:`leaf`,size:_(11,16)*t,life:.45,long:1.9,fall:60};default:return{kind:`glow`,size:_(28,38)*t,grow:8,life:.28}}}function qt(n,r,i,a,{n:o,wait:s,time:c,ramp:l=e[a],hit:u}){let d=n.scale,f=Array.from({length:o},(e,t)=>({late:t/Math.max(1,o)*.45,side:(t%2?1:-1)*_(.05,.17),was:r})),p=-s/c,m=!1;n.start({step:e=>{p+=e/c;let o=i(),[s,h]=[o.x-r.x,o.y-r.y];for(let e of f){let i=p-e.late;if(i<=0||i>1)continue;let o=i*i*(3-2*i),c=Math.sin(Math.PI*o)*e.side,u={x:r.x+s*o-h*c,y:r.y+h*o+s*c},f=Math.hypot(u.x-e.was.x,u.y-e.was.y),m=Math.atan2(-(u.y-e.was.y),u.x-e.was.x),g=Math.min(12,Math.max(1,Math.round(f/(9*d))));for(let r=1;r<=g;r++)n.bits.add({ramp:l,x:e.was.x+(u.x-e.was.x)*r/g,y:e.was.y+(u.y-e.was.y)*r/g,z:14+Math.sin(Math.PI*o)*40,turn:a===`root`?_(0,t):m,alpha:.85,...Kt(a,d)});e.was=u}return!m&&p>=1&&(m=!0,u?.()),p<1.45},end:()=>{m||u?.()}})}var Q=e=>({x:e.x+e.w/2,y:e.y+e.h/2});function Jt(e,t,n,r){let i=t();e.flare(Q(i),n,i.w*(.8+r*.5),.2+r*.3,.8),ot(e,t,n,r)}function Yt(e,t,n){st(e,t,n);let r=Q(t());e.flare(r,`fire`,t().w*.9,.2+n*.3,.5),n>.4&&e.shake(n*.5)}function Xt(e,t,n,r,i){let a=n/84;i?(e.flare(t,`steel`,200*a,.5,.4),e.many(12,()=>{let r=e.rim(t,n),[i,o]=[r.x-t.x,r.y-t.y];return{kind:`spark`,ramp:`fire`,...r,z:8,vx:i*_(1,4),vy:o*_(1,4),vz:_(60,260),fall:1300,bounce:.3,size:_(3,5)*a,life:_(.25,.6),streak:!0}})):e.flare(t,r,220*a,.45,.9)}function Zt(e,n,r,i,a,o){let s=r/84;i?e.flare(n,a,180*s,.25+o*.4,.7):e.many(6+o*12,()=>({kind:`smoke`,ramp:`murk`,...e.rim(n,r),z:8,vx:_(-14,14),vy:_(18,60)*s,drag:.8,size:_(16,28)*s,grow:_(30,46)*s,turn:_(0,t),spin:_(-1.5,1.5),life:_(.5,1),wait:_(.001,.2),alpha:.8}))}function Qt(e,t,n,r,i){let a=n/84,o=Math.min(1,Math.abs(i)/8);o>.6&&(e.dim(.5,.7),e.shake(o*.7)),e.flare(t,r,(240+o*260)*a,.6+o*.4,.9)}var $=1050;function $t(n,r,i,a,o){let s=n.scale;n.dim(.55,o+.35);let c=Rt(i);c&&Vt(n,r,i,a,$,o);let l=-o*$,u=!1;n.start({step:o=>{let d=Math.max(0,l);if(l+=o*$,l<=0)return!0;u||(u=!0,n.shake(1),n.flare(r,i,a*1.1,1,a/$+.5),c||n.ring(r,`dust`,a*1.7,0,.6));let f=Math.min(c?7:44,Math.round(t*l/(26*s)));return n.many(f,()=>{let n=_(0,t),a=_(d,l),o={ramp:e[i],x:r.x+Math.cos(n)*a,y:r.y+Math.sin(n)*a,z:_(4,20),vx:Math.cos(n)*260,vy:Math.sin(n)*260,vz:_(20,120),drag:3,turn:-n};return i===`fire`||i===`rot`||i===`light`?{...o,kind:i===`rot`?`chip`:i===`fire`?`spark`:`glow`,x:r.x+Math.cos(n)*l,y:r.y+Math.sin(n)*l,size:(i===`light`?_(14,30):_(5,11))*s,vx:Math.cos(n)*_(200,700),vy:Math.sin(n)*_(200,700),vz:_(120,380),streak:i===`fire`,alpha:i===`light`?.5:1,life:_(.4,.9)}:i===`water`?{...o,kind:`water`,x:r.x+Math.cos(n)*l,y:r.y+Math.sin(n)*l,size:_(5,12)*s,vx:Math.cos(n)*$*1.2,vy:Math.sin(n)*$*1.2,vz:_(120,380),fall:1200,life:_(.25,.45)}:i===`root`?{...o,kind:`leaf`,size:_(10,17)*s,long:1.9,spin:_(-6,6),fall:200,life:_(.5,1)}:{...o,kind:Math.random()<.35?`glow`:`spark`,size:_(6,12)*s,streak:!0,life:_(.25,.5)}}),l<a}})}function en(e,t,n,r,i){let a=Math.hypot(n,r);i?(e.dim(.45,2.4),e.flare(t,`light`,Math.max(n,r)*.75,1,3.2),Vt(e,t,`light`,a,780,0),Wt(e,t,a,2.9),He(e,{x:n/2,y:r*.46,w:Math.min(n,r*.8)*.44}),e.many(46,()=>({kind:`glow`,ramp:`light`,x:_(0,n),y:r*_(.3,1.05),z:10,vx:_(-14,14),vy:_(-90,-30),vz:_(0,30),drag:.2,size:_(8,24)*e.scale,life:_(1.1,2.3),wait:_(.15,1.1),alpha:.6}))):(e.dim(.5,2.2),Ut(e,t,a,1.15))}function tn(n,r,i,a){n.flare(r,a,i,.8,.8);let o=620*Math.max(.7,n.scale);Ht(n,r,e[a],i*.85,o),a===`root`&&n.many(26,()=>{let e=_(0,t),i=o*_(.7,1.05);return{kind:`leaf`,ramp:`leaf`,x:r.x+Math.cos(e)*24,y:r.y+Math.sin(e)*24,z:12,vx:Math.cos(e)*i,vy:Math.sin(e)*i,vz:_(20,90),drag:1.1,fall:120,size:_(9,16)*n.scale,long:1.9,turn:-e,spin:_(-5,5),life:_(.5,.95)}})}function nn(e,t,n,r){let i=t(),a=i.w/84;r?(e.dim(.45,.5),e.flare(i,`rot`,300*a,.8,1),ut(e,t,`rot`,1,1.35),n!==`rot`&&ze(e,t,!0,n,.6)):(e.flare(i,`light`,220*a,.45,.9),Ce(e,t,`light`))}function rn(e,t,n,{from:r,fan:i,to:a,wide:o},s){let c=n.length,l=n.map((e,n)=>{let r=document.createElement(`img`);r.className=`spilled`,r.alt=``,r.src=e,r.referrerPolicy=`no-referrer`,r.style.width=`${o}px`,r.style.opacity=`0`,t.append(r);let a=n-(c-1)/2;return{el:r,late:n*.07,done:!1,lies:{x:i.x+a*o*.72,y:i.y+a*a*o*.035,rot:a*5}}}),u=.26,d=a?.26:0,f=0;e.start({step:e=>{f+=e;let t=!1;return l.forEach(({el:e,late:n,lies:i,...o},c)=>{let p=f-n,m=1-(1-Math.min(1,Math.max(0,p/u)))**3,h=a?Math.min(1,Math.max(0,(p-u-.5)/d))**2:0,g=a??i,_=r.x+(i.x-r.x)*m+(g.x-i.x)*h,v=r.y+(i.y-r.y)*m+(g.y-i.y)*h,y=(.4+.6*m)*(1-.65*h);if(e.style.transform=`translate(${_}px, ${v}px) translate(-50%, -50%) rotate(${i.rot*m}deg) scale(${y})`,e.style.opacity=String(Math.min(1,m*3)*(1-h*h)),p<.76+d){t=!0;return}e.style.opacity=`0`;let b=l[c];!o.done&&b&&(b.done=!0,s?.(c,i))}),t},end:()=>{for(let{el:e}of l)e.remove()}})}function an(e,t,n,r){let i={x:t/2,y:n/2},a=Math.max(t,n);r?(e.dim(.5,1.3),e.flare({x:t*.8,y:n*.12},`water`,a*.7,.55,1.8)):e.flare({x:i.x,y:n*.1},`light`,a*.95,.9,1.8)}function on(e,t,n,r){e.dim(.35+r*.25,.55);let i=0,a=!1;e.start({step:o=>{i+=o;let s=t();return!s||i>.95?!1:(i<.18||a||(a=!0,e.flare(s,n,s.w*(2.6+r),.5+r*.4,.9),z(e,()=>t()??s,n,r,.95)),!0)}})}function sn(e,t,n){let r=t();e.flare(Q(r),`water`,r.w*1.3,.4+n*.2,.7),it(e,t,n)}export{w as COIN_LANDS,S as THROW,$ as WAVE,We as answer,rt as band,Xt as bind,Ze as bolt,Pt as bring,Zt as change,Je as chant,sn as charge,Ye as chips,De as claim,ct as clasp,xe as craft,Se as crater,Mt as crowned,Tt as deep,at as drip,en as ending,Be as flip,Ie as fog,we as freeze,z as gift,be as ground,je as guard,Yt as harm,Jt as heal,Qt as invoke,tt as jaws,on as loom,Ve as mirage,$e as omen,Re as pass,Gt as prepare,nn as raise,tn as rally,Ee as regalia,Oe as rift,Xe as rises,de as rollDice,Me as rush,Ne as scar,Te as sign,an as sky,Ae as slash,ke as soul,rn as spill,Fe as stamp,Le as stir,qt as stream,ze as swell,nt as thrown,fe as tossCoins,Nt as turnGlass,Ce as ward,$t as wave,dt as wheel,et as whirl,xt as wings,Pe as wound};