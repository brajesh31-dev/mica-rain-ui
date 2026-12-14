const tag='mica-headway-window';
const departures=[4,9,16,24,31,43,54];
export class MicaHeadwayWindow extends HTMLElement{
 #value=20;#range;#ticks;#mask;#read;
 constructor(){
  super();
  const r=this.attachShadow({mode:'open'});
  const marks=departures.map((t,i)=>'<g data-minute="'+t+'" transform="translate('+(44+t*8.1)+' 0)"><path d="M0 53v38" stroke="#7b8c8e" stroke-width="1"/><circle cy="'+(i%2?71:63)+'" r="4.8"/><text y="108" text-anchor="middle">'+t+'</text></g>').join('');
  r.innerHTML=`<style>
   :host{display:block;color:#e8f3ed;font:14px/1.5 system-ui,sans-serif}.module{border:1px solid #536f70;border-radius:16px;padding:clamp(13px,4vw,26px);background:linear-gradient(138deg,#314046,#162831 70%);box-shadow:inset 0 0 0 4px #84968819,0 10px 30px #090e1b8a}.plate{display:flex;justify-content:space-between;gap:.4rem;flex-wrap:wrap;color:#bee4d7;font:700 .73rem ui-monospace,monospace;letter-spacing:.08em}output{color:#f4f8db}
   svg{width:100%;display:block;margin:13px 0;border:1px solid #7c999385;border-radius:10px;background:#16262e}text{font:700 13px ui-monospace,monospace;fill:#aabcb7}circle{fill:#657d7d;transition:fill .25s}.active circle{fill:#dbea9b}.track{transform-origin:45px 0;transform:scaleX(var(--width,.3333));transition:transform 525ms cubic-bezier(.13,.65,.25,1.16)}.tip{transform:translateX(calc(var(--width,.333)*486px));transition:transform 525ms cubic-bezier(.13,.65,.25,1.16)}label{display:block;font-weight:650}input{display:block;width:100%;height:44px;margin:0;accent-color:#c7e297}input:focus-visible{outline:2px solid #fff;outline-offset:2px}small{color:#b5cdc7}
   @media(prefers-reduced-motion:reduce){.track,.tip,circle{transition:none}}
   </style><section class="module"><header class="plate"><span>MR / 02 · HEADWAY WINDOW</span><output aria-live="polite"></output></header>
   <svg viewBox="0 0 576 143" aria-hidden="true"><defs><pattern id="dots" width="15" height="15" patternUnits="userSpaceOnUse"><path d="M8 3v8M3 7h10" stroke="#8db1ab" stroke-width=".45" opacity=".23"/></pattern><linearGradient id="range"><stop stop-color="#7eac99" stop-opacity=".75"/><stop offset="1" stop-color="#d5e490" stop-opacity=".48"/></linearGradient></defs><rect width="576" height="143" fill="url(#dots)"/><path d="M44 53h488v37H44Z" fill="#293f47" stroke="#72968b"/><path class="track" d="M45 54h485v35H45Z" fill="url(#range)"/><g>${marks}</g><path class="tip" d="m39 46 6 6 6-6v-9H39Z" fill="#e6eda3" stroke="#dcf4c3"/></svg>
   <label for="window">Departure time window</label><input id="window" type="range" min="5" max="60" step="1" value="20" aria-describedby="hint"><small id="hint">An example timetable, not live rail data. Changing the window filters the seven marked departures.</small></section>`;
  this.#range=r.querySelector('input');this.#ticks=[...r.querySelectorAll('[data-minute]')];this.#mask=r.querySelector('section');this.#read=r.querySelector('output');
  this.#range.addEventListener('input',()=>{const prev=this.value;this.value=+this.#range.value;if(prev!==this.value)this.dispatchEvent(new CustomEvent('mica-change',{detail:{minutes:this.value,matches:this.#matches()},bubbles:true,composed:true}));});
 }
 connectedCallback(){this.value=this.getAttribute('value')??this.#value;}
 get value(){return this.#value;}
 set value(raw){
  const n=Number(raw);if(!Number.isFinite(n))return;
  this.#value=Math.max(5,Math.min(60,Math.round(n)));this.#range.value=String(this.#value);this.#range.setAttribute('aria-valuetext',this.#value+' minutes');
  this.#mask.style.setProperty('--width',String(this.#value/60));
  for(const dot of this.#ticks)dot.classList.toggle('active',+dot.dataset.minute<=this.value);
  this.#read.value=this.#matches().length+' departures within '+this.value+' min';
 }
 #matches(){return departures.filter(t=>t<=this.value);}
}
if(!customElements.get(tag))customElements.define(tag,MicaHeadwayWindow);
