class DCLogic{constructor(){this.props={};}setState(p){const v=typeof p==='function'?p(this.state):p;this.state={...this.state,...v};draw();}}
let tpl,c,root,ime=false;
addEventListener('compositionstart',()=>{ime=true});addEventListener('compositionend',()=>{ime=false;setTimeout(draw)});
const get=(s,p)=>p==='true'?true:p==='false'?false:p.split('.').reduce((o,k)=>o==null?o:o[k],s);
function ren(n,s,out){
 if(n.nodeType===3){out.append(n.data.replace(/\{\{\s*([\w.$]+)\s*\}\}/g,(_,p)=>get(s,p)??''));return}
 if(n.nodeType!==1)return;const t=n.localName,w=a=>get(s,n.getAttribute(a).replace(/[{}\s]/g,''));
 if(t==='helmet')return;
 if(t==='sc-if'){if(w('value'))n.childNodes.forEach(x=>ren(x,s,out));return}
 if(t==='sc-for'){w('list').forEach((it,i)=>n.childNodes.forEach(x=>ren(x,{...s,[n.getAttribute('as')]:it,$index:i},out)));return}
 const e=n.cloneNode(false);
 for(const a of [...n.attributes]){const m=a.value.match(/^\{\{\s*([\w.]+)\s*\}\}$/);
  if(m){const v=get(s,m[1]);if(a.name.startsWith('on')){e.removeAttribute(a.name);e.addEventListener(a.name==='onchange'?'input':a.name.slice(2),v)}
   else if(a.name==='disabled'){v?0:e.removeAttribute('disabled')}else e.setAttribute(a.name,v)}
  else if(a.value.includes('{{'))e.setAttribute(a.name,a.value.replace(/\{\{\s*([\w.$]+)\s*\}\}/g,(_,p)=>get(s,p)))}
 n.childNodes.forEach(x=>ren(x,s,e));if(t==='textarea')e.value=e.getAttribute('value')||'';out.append(e)}
function draw(){if(ime)return;const F='a,button,input,textarea,select,summary',o=document.activeElement,k=root.contains(o)?[...root.querySelectorAll(F)].indexOf(o):-1,p=k>=0&&'selectionStart' in o?[o.selectionStart,o.selectionEnd]:null;const f=document.createDocumentFragment(),s=c.renderVals();tpl.childNodes.forEach(x=>ren(x,s,f));root.replaceChildren(f);const n=k>=0?root.querySelectorAll(F)[k]:null;if(n&&n.localName===o.localName){n.focus({preventScroll:true});if(p&&p[0]!=null)n.setSelectionRange(p[0],p[1])}}
addEventListener('DOMContentLoaded',()=>{tpl=document.querySelector('x-dc');tpl.querySelectorAll('helmet > *').forEach(e=>document.head.append(e));tpl.remove();root=document.createElement('div');document.body.append(root);
const K=(new Function('DCLogic',document.querySelector('[data-dc-script]').textContent+';return Component'))(DCLogic);c=new K();draw();document.getElementById(location.hash.slice(1))?.scrollIntoView()});
