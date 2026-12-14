const tag='mica-last-train';
export class MicaLastTrain extends HTMLElement{
 #last=false;#plate;#button;#output;
 constructor(){
  super();
  const r=this.attachShadow({mode:'open'});
  r.innerHTML=`<style>
   :host{display:block;color:#eaeff4;font:14px/1.5 system-ui,sans-serif}section{border:1px solid #74788e;border-radius:16px;padding:clamp(13px,4vw,26px);background:linear-gradient(148deg,#48445a,#252d3b 58%,#1b2634);box-shadow:inset 0 0 0 4px #a193a121,0 10px 32px #090e1b8a}
   header{display:flex;justify-content:space-between;gap:.4rem;flex-wrap:wrap;color:#d1cfe4;font:750 .73rem ui-monospace,monospace;letter-spacing:.09em}output{color:#f2e5d4}svg{display:block;width:100%;margin:13px 0;border:1px solid #aaa5bf73;border-radius:10px;background:#232635}
   .routine{opacity:1;transform:translateY(0);transition:opacity 440ms ease,transform 450ms cubic-bezier(.19,.65,.18,1)}.mask{transform:translateY(-45px);transition:transform 420ms cubic-bezier(.21,.69,.24,1.2)}.warm{opacity:.27;transition:opacity 440ms 150ms}[data-last] .routine{opacity:.17;transform:translateY(11px)}[data-last] .mask{transform:translateY(0)}[data-last] .warm{opacity:1}
   button{min-height:44px;padding:0 .72em;background:#46475d;color:#fff0df;border:1px solid #bdadcb;border-radius:7px;font:650 1rem system-ui,sans-serif;cursor:pointer}button[aria-pressed=true]{background:#d6ad94;color:#2b2431}button:focus-visible{outline:2px solid #fff;outline-offset:3px}p{margin:.52em 0 0;color:#d0cdde}
   @media(prefers-reduced-motion:reduce){.routine,.mask,.warm{transition:none}}
   </style><section><header><span>MR / 04 · LAST TRAIN</span><output aria-live="polite"></output></header>
   <svg viewBox="0 0 576 166" aria-hidden="true"><defs><linearGradient id="rail"><stop stop-color="#c2acb8"/><stop offset=".37" stop-color="#555673"/><stop offset="1" stop-color="#282e42"/></linearGradient><radialGradient id="lamp"><stop stop-color="#f7d292" stop-opacity=".78"/><stop offset="1" stop-color="#e48673" stop-opacity="0"/></radialGradient><clipPath id="entry"><rect x="38" y="33" width="498" height="109" rx="9"/></clipPath></defs><rect x="29" y="23" width="518" height="129" rx="18" fill="url(#rail)" stroke="#c6b5bd"/><g clip-path="url(#entry)"><rect x="36" y="32" width="501" height="111" rx="10" fill="#202e41"/><g class="routine" font-family="ui-monospace,monospace" fill="#bbcde5" font-size="13"><text x="63" y="60">22:58</text><text x="226" y="60">RIVERSIDE</text><text x="63" y="84">23:06</text><text x="226" y="84">GARDEN LOOP</text><path d="M59 67h451m-451 24h451" stroke="#9eafbc" opacity=".44"/></g><g class="mask"><path d="M46 76h482v17H46Z" fill="#73768f" stroke="#c4afbc"/><path d="M53 80h468" stroke="#d8c4bf" opacity=".7"/></g><ellipse class="warm" cx="389" cy="122" rx="146" ry="45" fill="url(#lamp)"/><g fill="#f0dab6" font-family="ui-monospace,monospace" font-weight="700" font-size="15"><text x="63" y="122">23:42</text><text x="226" y="122">LAST TRAIN</text></g></g></svg>
   <button type="button" aria-pressed="false">Show last train only</button><p>Illustrative stop and time, not live departure information.</p></section>`;
  this.#plate=r.querySelector('section');this.#button=r.querySelector('button');this.#output=r.querySelector('output');
  this.#button.addEventListener('click',()=>{this.value=!this.value;this.dispatchEvent(new CustomEvent('mica-change',{detail:{lastOnly:this.value},bubbles:true,composed:true}));});
 }
 connectedCallback(){this.value=this.hasAttribute('last-only')||this.value;}
 get value(){return this.#last;}
 set value(raw){this.#last=Boolean(raw);this.#plate.toggleAttribute('data-last',this.#last);this.#button.setAttribute('aria-pressed',String(this.#last));this.#output.value=this.#last?'Last departure only':'All example departures';}
}
if(!customElements.get(tag))customElements.define(tag,MicaLastTrain);
