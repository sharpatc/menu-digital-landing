const {test}=require("node:test");
const assert=require("node:assert/strict");
const vm=require("node:vm");
const fs=require("node:fs");

// Simulación mínima del DOM para probar eventos sin instalar dependencias.
// La guía del README cubre además la prueba visual real en navegador.
class El {
  constructor(tag="div"){this.tag=tag;this.children=[];this.dataset={};this.attrs={};this.events={};this.disabled=false;this.hidden=false;this.textContent="";}
  append(...nodes){this.children.push(...nodes)}
  replaceChildren(){this.children=[]}
  setAttribute(k,v){this.attrs[k]=v}
  addEventListener(k,fn){this.events[k]=fn}
  click(){if(!this.disabled)this.events.click?.()}
  focus(){}
}
function setup(){
  const ids=Object.fromEntries(["brand","items","cart","total","review","reset","preview","draft","preview-title"].map(id=>[id,new El()]));
  ids.preview.hidden=true;
  const retiro=new El("input"), entrega=new El("input"); retiro.value="Retiro"; retiro.checked=true; entrega.value="Entrega";
  let selected=retiro;
  const doc={getElementById:id=>ids[id],createElement:tag=>new El(tag),
    querySelectorAll:()=>[retiro,entrega],
    querySelector:selector=>selector.includes("checked")?(retiro.checked?retiro:entrega):retiro};
  vm.runInNewContext(fs.readFileSync(require("node:path").join(__dirname,"menu.js"),"utf8"),{document:doc});
  const btn=(n,k)=>ids.items.children[n].children[2].children[k];
  const changeToEntrega=()=>{retiro.checked=false;entrega.checked=true;entrega.events.change()};
  return {ids,retiro,entrega,btn,changeToEntrega};
}
test("inicio sin pedido y controles desactivados",()=>{
  const {ids,btn}=setup();
  assert.equal(ids.total.textContent,"B/. 0.00");
  assert.equal(ids.review.disabled,true);
  assert.equal(btn(0,0).disabled,true);
});
test("selección, modalidad, vista previa, cambio y reset",()=>{
  const {ids,btn,changeToEntrega,retiro}=setup();
  btn(0,2).click();btn(0,2).click();btn(3,2).click();
  assert.equal(ids.total.textContent,"B/. 15.00");
  changeToEntrega();ids.review.click();
  assert.equal(ids.preview.hidden,false);
  assert.match(ids.draft.textContent,/Modalidad: Entrega/);
  assert.match(ids.draft.textContent,/B\/\. 15\.00/);
  btn(0,0).click();
  assert.equal(ids.total.textContent,"B/. 8.50");
  assert.equal(ids.preview.hidden,true);
  assert.equal(ids.draft.textContent,"");
  ids.reset.click();
  assert.equal(ids.total.textContent,"B/. 0.00");
  assert.equal(ids.review.disabled,true);
  assert.equal(retiro.checked,true);
});
test("límite de 20 unidades sin valores negativos",()=>{
  const {ids,btn}=setup();
  for(let i=0;i<30;i++)btn(0,2).click();
  assert.equal(ids.total.textContent,"B/. 130.00");
  assert.equal(btn(0,2).disabled,true);
  for(let i=0;i<30;i++)btn(0,0).click();
  assert.equal(ids.total.textContent,"B/. 0.00");
  assert.equal(btn(0,0).disabled,true);
});
