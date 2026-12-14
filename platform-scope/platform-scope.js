const tag='mica-platform-scope';
const platforms=[['A',1,'#a4d6b1'],['B',2,'#aebde1'],['C',4,'#efc0a0']];
export class MicaPlatformScope extends HTMLElement{
 #state=7;#plate;#input;#output;
 constructor(){
  super();
  const r=this.attachShadow({mode:'open'});
  const map=platforms.map(([name,index,color],i)=>'<g class="line" data-lane="'+index+'" style="--line:'+color+'" transform="translate(0 '+i*43+')"><path class="track" d="M44 54H385l62-15h77"/><circle cx="446" cy="39" r="5"/><text x="544" y="44">'+name+'</text></g>').join('');
  const choices=platforms.map(([name,index])=>'<label><input type="checkbox" value="'+index+'" checked>Platform '+name+'</label>').join('');
  r.innerHTML=`<style>
   :host{display:block;color:#e8f0f2;font:14px/1.5 system-ui,sans-serif}section{border:1px solid #607480;border-radius:15px;padding:clamp(13px,4vw,26px);background:linear-gradient(149deg,#374554,#192835);box-shadow:inset 0 0 0 4px #8fa6a921,0 10px 32px #090e1b8a}
   header{display:flex;justify-content:space-between;gap:.4rem;flex-wrap:wrap;color:#bdd4df;font:750 .73rem ui-monospace,monospace;letter-spacing:.09em}output{color:#f1eed9}svg{display:block;width:100%;margin:13px 0;border:1px solid #8baaae73;border-radius:10px;background:#1c303d}
   .line{opacity:.28;transition:opacity 350ms}.line[data-live]{opacity:1}.track{fill:none;stroke:var(--line);stroke-width:3.4;stroke-dasharray:510;stroke-dashoffset:65;transition:stroke-dashoffset 620ms cubic-bezier(.15,.7,.24,1)}.line[data-live] .track{stroke-dashoffset:0}circle{fill:var(--line)}text{font:700 13px ui-monospace,monospace;fill:var(--line)}
   fieldset{padding:0;margin:0;border:0;display:flex;flex-wrap:wrap;gap:.35rem}legend{font-weight:700;margin-bottom:.45rem}label{display:flex;align-items:center;gap:.4em;min-height:44px;padding:0 .67em;border:1px solid #94aaba;border-radius:6px;cursor:pointer}label:has(:checked){background:#92aebc;color:#172835}label:has(:focus-visible){outline:2px solid #fff;outline-offset:3px}input{margin:0;accent-color:#425d68}
   @media(prefers-reduced-motion:reduce){.line,.track{transition:none}}
   </style><section><header><span>MR / 03 · PLATFORM SCOPE</span><output aria-live="polite"></output></header><svg viewBox="0 0 576 174" aria-hidden="true"><defs><pattern id="grid" width="21" height="13" patternUnits="userSpaceOnUse"><path d="M0 0h21v13" fill="none" stroke="#8fb4b7" stroke-width=".45" opacity=".35"/></pattern></defs><rect width="576" height="174" fill="url(#grid)"/><path d="M36 15v142m6-142v142" stroke="#92a6b1" stroke-width="1.1" opacity=".46"/>${map}</svg><fieldset><legend>Platforms to show</legend>${choices}</fieldset></section>`;
  this.#plate=r.querySelector('section');this.#input=[...r.querySelectorAll('input')];this.#output=r.querySelector('output');
  for(const box of this.#input)box.addEventListener('input',()=>{this.value=this.value^+box.value;this.dispatchEvent(new CustomEvent('mica-change',{detail:{platforms:this.#selected(),mask:this.value},bubbles:true,composed:true}));});
 }
 connectedCallback(){this.value=this.getAttribute('value')??this.#state;}
 get value(){return this.#state;}
 set value(raw){
  const n=Number(raw);if(!Number.isFinite(n))return;
  this.#state=Math.max(0,Math.min(7,Math.round(n)));
  for(const box of this.#input)box.checked=Boolean(this.#state&+box.value);
  for(const line of this.#plate.querySelectorAll('[data-lane]'))line.toggleAttribute('data-live',Boolean(this.#state&+line.dataset.lane));
  const chosen=this.#selected();this.#output.value=chosen.length?'Showing '+chosen.join(', '):'No platforms selected';
 }
 #selected(){return platforms.filter(e=>e[1]&this.#state).map(e=>e[0]);}
}
if(!customElements.get(tag))customElements.define(tag,MicaPlatformScope);
