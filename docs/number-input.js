/* ROBUST WEALTH: group numeric inputs for display; keep stored values unformatted. */
const RWNumbers=(()=>{
  'use strict';
  const strip=v=>String(v??'').replace(/,/g,'');
  const pattern=/^-?(?:\d*(?:\.\d*)?)$/;
  function format(v){const s=strip(v);if(!pattern.test(s))return null;const neg=s.startsWith('-')?'-':'',body=neg?s.slice(1):s,[whole,...fraction]=body.split('.');return neg+whole.replace(/\B(?=(\d{3})+(?!\d))/g,',')+(fraction.length?'.'+fraction[0]:'');}
  function raw(el){if(!el?.hasAttribute?.('data-rw-number'))return el?.value??'';const s=strip(el.value);return /^-?(?:\d+(?:\.\d*)?|\.\d+)$/.test(s)?s:'';}
  function normalized(v){const s=strip(v);if(pattern.test(s))return s;if(/^-?\d+(?:\.\d+)?e[+-]?\d+$/i.test(s)&&Number.isFinite(Number(s))){return Number(s).toLocaleString('en-US',{useGrouping:false,maximumFractionDigits:20});}return '';}
  function set(el,v){if(!el)return;if(el.type==='number')prepare(el);if(el.hasAttribute?.('data-rw-number')){el.value=format(normalized(v))??'';el.dataset.rwPrevious=el.value;}else el.value=v??'';}
  function prepare(el){if(el?.tagName!=='INPUT'||el.type!=='number')return;const value=el.value,step=el.getAttribute('step');el.type='text';el.setAttribute('data-rw-number','');el.inputMode=step==='1'&&Number(el.min)>=0?'numeric':'decimal';el.autocomplete='off';el.spellcheck=false;const hint=el.getAttribute('placeholder');if(hint&&/^-?\d+(?:\.\d+)?$/.test(hint))el.placeholder=format(hint);set(el,value);}
  function scan(root){if(root?.nodeType!==1&&root?.nodeType!==9)return;if(root.matches?.('input[type="number"]'))prepare(root);root.querySelectorAll?.('input[type="number"]').forEach(prepare);}
  function onInput(e){const el=e.target;if(!el?.matches?.('input[data-rw-number]'))return;const cursor=el.selectionStart??el.value.length,offset=strip(el.value.slice(0,cursor)).length,formatted=format(el.value);if(formatted===null){el.value=el.dataset.rwPrevious??'';const at=Math.max(0,Math.min(cursor-1,el.value.length));el.setSelectionRange(at,at);return;}if(formatted!==el.value){el.value=formatted;let at=0,n=0;while(at<formatted.length&&n<offset){if(formatted[at]!==',')n++;at++;}el.setSelectionRange(at,at);}el.dataset.rwPrevious=el.value;}
  if(typeof document!=='undefined'){
    document.addEventListener('input',onInput,true);
    document.addEventListener('focusin',e=>{if(e.target?.type==='number')prepare(e.target);},true);
    // Only scan newly inserted element trees; live interest clock text changes are ignored.
    const observer=new MutationObserver(records=>{for(const r of records)for(const el of r.addedNodes)if(el.nodeType===1)scan(el);});
    observer.observe(document.documentElement,{childList:true,subtree:true});scan(document);
  }
  return Object.freeze({format,raw,set,strip});
})();
if(typeof module!=='undefined'&&module.exports)module.exports=RWNumbers;
