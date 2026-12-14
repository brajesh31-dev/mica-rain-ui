const tag = 'mica-direction-shutter';
const clamp = (v,a=0,b=1) => Math.min(b,Math.max(a,v));
const lerp = (a,b,t) => a + (b-a)*t;
const smooth = t => t*t*(3-2*t);
const step = (t,a,b) => smooth(clamp((t-a)/(b-a)));
const directions = ['inbound','outbound'];

export class MicaDirectionShutter extends HTMLElement {
  #root; #scene; #rail; #wet; #blade; #latch; #contact; #input; #output; #motion;
  #value = 'inbound'; #visual = 0; #frame = 0; #pointer = null;

  constructor() {
    super();
    const root=this.attachShadow({mode:'open'});
    const rain=Array.from({length:85},(_,i)=>{
      const x=20+i*179%555,y=16+(i*i*41+i*17)%209, h=3+i%9;
      return '<path d="M'+x+' '+y+'l'+(-h*.27)+' '+h+'" opacity="'+(.14+i%6*.12)+'"/>';
    }).join('');
    const screw=Array.from({length:12},(_,i)=>'<g transform="translate('+(28+i*51)+' 289)"><circle r="3.2" fill="#9a9d8f"/><path d="m-1.5 1.5 3-3" stroke="#243238" opacity=".68"/></g>').join('');
    root.innerHTML=`<style>
      :host{display:block;color:#e4f3f1;font:15px/1.5 system-ui,sans-serif}
      .hull{overflow:hidden;position:relative;border:1px solid #596b70;border-radius:17px;background:linear-gradient(143deg,#263239,#152128 62%,#151c24);box-shadow:0 18px 52px #060b13af,inset 0 0 0 4px #242f34,inset 0 0 0 5px #75848365;padding:clamp(13px,4vw,27px)}
      .plate{display:flex;justify-content:space-between;align-items:baseline;gap:.3em .7em;flex-wrap:wrap;color:#aad5cf;font:700 .72rem/1.5 ui-monospace,monospace;letter-spacing:.11em}.plate output{font-size:.94rem;letter-spacing:.055em;color:#eaf7dc}
      .drag{touch-action:pan-y;cursor:grab;position:relative;margin:12px 0;isolation:isolate;border-radius:12px;overflow:hidden;user-select:none;border:1px solid #718c87;background:#16272e}.drag[data-grabbed]{cursor:grabbing}
      svg{display:block;width:100%;height:auto}.rain{will-change:transform}.caption{margin:.3rem 0 .8rem;color:#b8c5c2;font-size:.86rem}
      fieldset{padding:0;margin:0;border:0;display:flex;flex-wrap:wrap;gap:.45rem;align-items:center}legend{margin-bottom:.45rem;font-weight:700}
      label{display:flex;align-items:center;gap:.43em;min-height:44px;padding:0 .78em;border-radius:7px;border:1px solid #9bb6aa;color:#e0f1eb;cursor:pointer}label:has(:checked){background:#9ec3b5;color:#172a2a}label:has(:focus-visible){outline:2px solid #fff;outline-offset:3px}input{accent-color:#284843;margin:0}
      .pulse{opacity:0}.date{font-weight:650}
    </style><section class="hull"><header class="plate"><span>MR / 01 · DIRECTION SHUTTER</span><output aria-live="polite">Inbound selected</output></header>
    <div class="drag" aria-hidden="true"><svg viewBox="0 0 620 306" focusable="false"><defs>
      <linearGradient id="platform" x2=".82" y2="1"><stop stop-color="#273d43"/><stop offset=".55" stop-color="#131f2a"/><stop offset="1" stop-color="#0c151e"/></linearGradient>
      <linearGradient id="steel" x2=".80" y2="1"><stop stop-color="#bac5ac"/><stop offset=".16" stop-color="#626d66"/><stop offset=".39" stop-color="#252e3a"/><stop offset=".76" stop-color="#3c525a"/><stop offset="1" stop-color="#909e8e"/></linearGradient>
      <linearGradient id="laminate" x2=".87" y2="1"><stop stop-color="#8fb9ad" stop-opacity=".44"/><stop offset=".28" stop-color="#385c65" stop-opacity=".32"/><stop offset=".44" stop-color="#122735" stop-opacity=".58"/><stop offset=".79" stop-color="#153544" stop-opacity=".46"/><stop offset="1" stop-color="#1a2d39" stop-opacity=".66"/></linearGradient>
      <radialGradient id="lamp"><stop stop-color="#ebf5c3" stop-opacity=".84"/><stop offset=".28" stop-color="#addbb7" stop-opacity=".42"/><stop offset="1" stop-color="#78abaa" stop-opacity="0"/></radialGradient>
      <pattern id="beads" width="15" height="18" patternUnits="userSpaceOnUse"><circle cx="4" cy="7" r=".63" fill="#a5ced0" opacity=".44"/><circle cx="10" cy="12" r=".81" fill="#e0eec5" opacity=".28"/></pattern>
      <clipPath id="glass"><rect x="36" y="36" width="550" height="212" rx="12"/></clipPath>
      <clipPath id="gasket"><rect x="38" y="39" width="545" height="206" rx="10"/></clipPath>
      <filter id="cast" x="-16%" y="-24%" width="135%" height="155%"><feDropShadow dx="0" dy="7" stdDeviation="7" flood-color="#000c17" flood-opacity=".82"/></filter>
    </defs>
    <rect width="620" height="306" fill="url(#platform)"/><rect x="20" y="19" width="580" height="246" rx="17" fill="url(#steel)" stroke="#a6ada1"/>
    <rect x="30" y="29" width="560" height="226" rx="13" fill="#172630" stroke="#95aea0" stroke-width="1.4"/>
    <g clip-path="url(#glass)">
      <rect x="35" y="34" width="553" height="216" fill="url(#platform)"/>
      <path d="M28 78 287 40 590 72M29 91 288 52 592 86M32 199l260-28 301 32m-564 16 265-33 305 38" fill="none" stroke="#95ccc458" stroke-width="2"/>
      <path d="M75 38v182m71-186v188m302-192v190m79-187v187" fill="none" stroke="#667f7e" stroke-width="7" opacity=".52"/>
      <ellipse cx="161" cy="93" rx="132" ry="75" fill="url(#lamp)"/><ellipse cx="461" cy="94" rx="135" ry="76" fill="url(#lamp)"/>
      <path d="M104 81h115m184 0h115" fill="none" stroke="#f1f5c1" stroke-width="3.2" stroke-linecap="round"/>
      <g fill="#192831" stroke="#8aaca6">
        <path d="M92 117h148v55H92zM383 117h148v55H383z"/>
      </g>
      <g font-family="ui-monospace,monospace" font-weight="700" letter-spacing="3" font-size="15" fill="#def6db">
        <text x="109" y="140">INBOUND</text><text x="400" y="140">OUTBOUND</text>
      </g>
      <g font-family="ui-monospace,monospace" font-size="9" fill="#c4e2d9" letter-spacing="1.65"><text x="110" y="158">MICA STATION</text><text x="400" y="158">NIGHT SERVICE</text></g>
      <g fill="none" stroke="#75b6c3" stroke-width="1" opacity=".63">${rain}</g>
      <g class="blade" filter="url(#cast)">
        <path d="M57 45 304 42v203L57 243Z" fill="url(#laminate)" stroke="#a9c7bd" stroke-width="1.3"/>
        <path d="M62 49 300 46v193L62 237Z" fill="url(#beads)"/>
        <path d="M59 52 299 48m3 4v183M63 69l234-12" fill="none" stroke="#cae6d39a" stroke-width="1"/>
        <path d="M64 173 235 48l39-1L86 188Zm22 22 206-144 6 12L107 213Z" fill="#d4f1d4" opacity=".14"/>
        <g class="rain" clip-path="url(#gasket)" fill="none" stroke="#c0e4d3" stroke-width="1.3">${rain}</g>
        <path d="M289 47h18v194h-18Z" fill="#233b44" stroke="#719592"/><path d="M294 50h3v182h-3Z" fill="#abc1a3a5"/>
      </g>
      <g class="latch"><path d="M272 225h77l-8 18h-61Z" fill="#536e68" stroke="#a8beac"/><path d="M301 228h19v10h-19Z" fill="#27343b"/><path d="M304 229h13" stroke="#d9ebca" opacity=".66"/></g>
      <g class="pulse"><ellipse cx="310" cy="234" rx="30" ry="8" fill="url(#lamp)"/><path d="M292 234h37" stroke="#f2f9c5" stroke-width="2.2"/></g>
    </g>
    <g class="rail"><rect x="43" y="267" width="534" height="10" rx="5" fill="#15232a" stroke="#79958b"/><path d="M50 272h520" stroke="#a2c1b0" opacity=".6"/></g>
    <g class="marker"><path d="M166 263h15v18h-15Z" fill="#86b5aa" stroke="#e2f5d8"/><path d="M173.5 265v13" stroke="#284c4d"/></g>
    <g>${screw}</g></svg></div>
    <p class="caption" id="guidance">Drag the glass left or right, or choose a direction. Selection changes when you release across the midpoint.</p>
    <fieldset aria-describedby="guidance"><legend>Travel direction</legend><label><input type="radio" name="direction" value="inbound" checked>Inbound</label><label><input type="radio" name="direction" value="outbound">Outbound</label></fieldset>
    </section>`;
    this.#root=root;
    this.#scene=root.querySelector('.drag');this.#rail=root.querySelector('.marker');this.#wet=root.querySelector('.rain');this.#blade=root.querySelector('.blade');
    this.#latch=root.querySelector('.latch');this.#contact=root.querySelector('.pulse');this.#output=root.querySelector('output');this.#input=[...root.querySelectorAll('input')];
    this.#motion=matchMedia('(prefers-reduced-motion: reduce)');
    for(const input of this.#input) input.addEventListener('change',()=>{if(input.checked)this.#choose(input.value,true);});
    for(const type of ['pointerdown','pointermove','pointerup','pointercancel','lostpointercapture'])this.#scene.addEventListener(type,e=>this.#gesture(e));
  }
  connectedCallback(){
    const initial=this.getAttribute('value');if(directions.includes(initial))this.#value=initial;
    this.#sync();this.#paint(directions.indexOf(this.#value));
  }
  disconnectedCallback(){
    cancelAnimationFrame(this.#frame);this.#frame=0;this.#pointer=null;
    this.#scene.removeAttribute('data-grabbed');
  }
  get value(){return this.#value;}
  set value(value){this.#choose(value,false);}
  #sync(){
    for(const input of this.#input)input.checked=input.value===this.#value;
    const state=this.#value==='inbound'?'Inbound selected':'Outbound selected';
    if(this.#output.value!==state)this.#output.value=state;
  }
  #gesture(e){
    const type=e.type;
    if(type==='pointerdown'){
      if(!e.isPrimary||e.button!==0||this.#pointer)return;
      cancelAnimationFrame(this.#frame);this.#frame=0;
      this.#pointer={id:e.pointerId,origin:e.clientX,base:this.#visual,last:e.clientX,time:e.timeStamp,velocity:0};
      this.#scene.dataset.grabbed='';
      this.#scene.setPointerCapture(e.pointerId);
      return;
    }
    const drag=this.#pointer;
    if(!drag||drag.id!==e.pointerId)return;
    const scale=Math.max(80,this.#scene.getBoundingClientRect().width*.47);
    if(type==='pointermove'){
      const step=e.timeStamp-drag.time;
      if(step>0){drag.velocity=clamp((e.clientX-drag.last)/step,-2.7,2.7);drag.last=e.clientX;drag.time=e.timeStamp;}
      const p=clamp(drag.base+(e.clientX-drag.origin)/scale);
      if(!this.#motion.matches)this.#paint(p,drag.velocity*.16,0);
      return;
    }
    this.#pointer=null;this.#scene.removeAttribute('data-grabbed');
    if(this.#scene.hasPointerCapture(e.pointerId))this.#scene.releasePointerCapture(e.pointerId);
    if(type!=='pointerup'){
      this.#animate(directions.indexOf(this.#value),0,false);
      return;
    }
    const gap=e.clientX-drag.origin;
    if(Math.abs(gap)<6){this.#animate(directions.indexOf(this.#value),0,false);return;}
    const current=clamp(drag.base+gap/scale);
    const speed=e.timeStamp-drag.time<75?drag.velocity:0;
    const target=current+speed*.095>=.5?1:0;
    this.#choose(directions[target],true,speed,true);
  }
  #choose(value,user,speed=0,dragged=false){
    if(!directions.includes(value))return;
    const changed=value!==this.#value;this.#value=value;this.#sync();
    if(user)this.#animate(directions.indexOf(value),speed,changed&&!dragged);
    else{
      cancelAnimationFrame(this.#frame);this.#frame=0;
      this.#paint(directions.indexOf(value));
    }
    if(user&&changed)this.dispatchEvent(new CustomEvent('mica-change',{detail:{direction:this.#value},bubbles:true,composed:true}));
  }
  #animate(target,speed=0,primed=true){
    cancelAnimationFrame(this.#frame);this.#frame=0;
    const from=this.#visual;
    if(this.#motion.matches||!this.isConnected||Math.abs(target-from)<.001){this.#paint(target);return;}
    const sign=Math.sign(target-from), start=performance.now();
    const duration=(primed?620:330)+Math.abs(target-from)*78, magnitude=Math.min(.14,Math.abs(speed)*.035+.047);
    const draw=now=>{
      const t=clamp((now-start)/duration);
      if(!this.isConnected)return;
      if(t>=1||this.#motion.matches){this.#frame=0;this.#paint(target);return;}
      const spring=(step(t,.72,.83)-step(t,.83,.98))*magnitude*sign;
      const p=lerp(from,target,step(t,primed?.16:0,.74))+spring;
      const takeup=primed?Math.sin(Math.PI*clamp(t/.26))*sign:0;
      const water=sign*(step(t,.18,.47)-step(t,.58,.98));
      const hit=step(t,.67,.75)-step(t,.76,.88);
      this.#paint(p,water,takeup,hit);
      this.#frame=requestAnimationFrame(draw);
    };
    this.#frame=requestAnimationFrame(draw);
  }
  #paint(p,water=0,takeup=0,hit=0){
    this.#visual=p;
    const settle=clamp(p);
    this.#blade.setAttribute('transform','translate('+(p*257-takeup*7)+' '+(takeup*2)+') skewY('+(-water*1.2)+')');
    this.#wet.setAttribute('transform','translate('+(-water*36)+' '+(water*9)+')');
    this.#rail.setAttribute('transform','translate('+(settle*274)+' 0)');
    this.#latch.setAttribute('transform','translate('+(p*42)+' '+(takeup*3+hit*2)+')');
    this.#contact.setAttribute('transform','translate('+(settle*42)+' 0)');
    this.#contact.style.opacity=String(hit*.95);
  }
}
if(!customElements.get(tag))customElements.define(tag,MicaDirectionShutter);
