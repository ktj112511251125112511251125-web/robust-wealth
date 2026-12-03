/* ROBUST WEALTH v1.9: hide edit fields without affecting assets or live calculation. */
const RWEditFold=(()=>{
  'use strict';
  const ids=new Map(),objects=new WeakMap();
  function attach(card,{key,head,fields,nameInput,defaultOpen=true}){
    const top=card.querySelector(head);if(!top)return;
    const blocks=[...card.children].filter(el=>el.matches(fields));if(!blocks.length)return;
    const store=typeof key==='object'&&key!==null?objects:ids;
    const remove=top.querySelector('button[data-delete],button[data-rpremove],button[data-delete-irp],button[data-delete-rental]');
    const controls=document.createElement('div');controls.className='rw-fold-tools';
    const toggle=document.createElement('button');toggle.type='button';toggle.className='btn rw-edit-toggle';
    if(remove)controls.append(remove);controls.append(toggle);top.append(controls);
    const bottom=document.createElement('div');bottom.className='rw-fold-bottom';
    const done=document.createElement('button');done.type='button';done.className='btn rw-position-done';done.textContent='완료 · 숨기기';bottom.append(done);blocks.at(-1).after(bottom);
    const name=nameInput?card.querySelector(nameInput):null;
    if(name){const label=document.createElement('span');label.className='rw-fold-name';const updateName=()=>{label.textContent=name.value.trim();};updateName();top.firstElementChild.append(label);name.addEventListener('input',updateName);}
    let opened=store.has(key)?store.get(key):defaultOpen;
    function show(value){opened=value;store.set(key,value);card.dataset.editOpen=String(value);for(const el of [...blocks,bottom,...(remove?[remove]:[])])el.hidden=!value;toggle.textContent=value?'숨기기 ▴':'상세 수정 ▾';toggle.setAttribute('aria-expanded',String(value));}
    toggle.addEventListener('click',()=>show(!opened));done.addEventListener('click',()=>{show(false);toggle.focus({preventScroll:true});toggle.scrollIntoView({block:'nearest'});});show(opened);
  }
  return Object.freeze({attach});
})();
