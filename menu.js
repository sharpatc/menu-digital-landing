"use strict";
// Personaliza aquí la marca y la carta; precios en centavos enteros.
const business = {name: "Fogón de Bahía", items: [
  {id:"pollo", name:"Pollo al fogón", detail:"Con arroz y ensalada", cents:650, kind:"plato", symbol:"P"},
  {id:"bowl", name:"Bowl de la bahía", detail:"Vegetales, frijoles y arroz", cents:575, kind:"plato", symbol:"B"},
  {id:"patacones", name:"Patacones", detail:"Crujientes, para compartir", cents:250, kind:"acompañante", symbol:"T"},
  {id:"limonada", name:"Limonada fresca", detail:"Vaso de 12 oz", cents:200, kind:"bebida", symbol:"L"}
]};
const MAX_QTY = 20;
const money = cents => "B/. " + (cents / 100).toFixed(2);
const sum = (items, quantities) => items.reduce((acc, item) => acc + item.cents * (quantities[item.id] || 0), 0);
const buildDraft = (business, quantities, method) => [
  "Hola, quisiera consultar este pedido:",
  ...business.items.filter(i => quantities[i.id] > 0).map(i => `${quantities[i.id]} × ${i.name} — ${money(i.cents * quantities[i.id])}`),
  "Subtotal de platos: " + money(sum(business.items, quantities)),
  "Modalidad: " + method,
  "¿Podrían confirmar disponibilidad y total final?"
].join("\n");
if (typeof module !== "undefined") module.exports = {business, money, sum, buildDraft};
if (typeof document !== "undefined") {
  const $ = id => document.getElementById(id);
  const quantities = Object.fromEntries(business.items.map(i => [i.id, 0]));
  $("brand").textContent = business.name;
  const nodes = new Map();
  function element(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  }
  function invalidate(){ $("preview").hidden = true; $("draft").textContent = ""; }
  function render() {
    for (const i of business.items) {
      const {minus, plus, qty} = nodes.get(i.id);
      qty.textContent = quantities[i.id];
      minus.disabled = quantities[i.id] === 0;
      plus.disabled = quantities[i.id] >= MAX_QTY;
    }
    $("cart").replaceChildren();
    const selected = business.items.filter(i => quantities[i.id] > 0);
    if (!selected.length) $("cart").append(element("p","empty","Tu pedido está vacío. Agrega algo de la carta."));
    selected.forEach(i => {
      const line = element("div","line");
      line.append(element("span",null,`${quantities[i.id]} × ${i.name}`),element("strong",null,money(i.cents * quantities[i.id])));
      $("cart").append(line);
    });
    $("total").textContent = money(sum(business.items,quantities));
    $("review").disabled = $("reset").disabled = !selected.length;
  }
  for (const i of business.items) {
    const row = element("article","product");
    const tile = element("div","tile",i.symbol);
    tile.dataset.kind = i.kind; tile.setAttribute("aria-hidden","true");
    const info = element("div");
    info.append(element("h3",null,i.name),element("p",null,i.detail),element("span","price",money(i.cents)));
    const stepper = element("div","stepper");
    const minus = element("button",null,"−"), plus = element("button",null,"+"), qty = element("output",null,"0");
    minus.type = plus.type = "button";
    minus.setAttribute("aria-label","Quitar " + i.name);
    plus.setAttribute("aria-label","Agregar " + i.name);
    qty.setAttribute("aria-label","Cantidad de " + i.name);
    const change = delta => { quantities[i.id] = Math.max(0,Math.min(MAX_QTY,quantities[i.id]+delta)); invalidate(); render(); };
    minus.addEventListener("click",()=>change(-1));
    plus.addEventListener("click",()=>change(1));
    stepper.append(minus,qty,plus); row.append(tile,info,stepper); $("items").append(row);
    nodes.set(i.id,{minus,plus,qty});
  }
  document.querySelectorAll('input[name="method"]').forEach(r => r.addEventListener("change",invalidate));
  $("review").addEventListener("click",()=>{
    $("draft").textContent = buildDraft(business,quantities,document.querySelector('input[name="method"]:checked').value);
    $("preview").hidden = false;
    $("preview-title").focus();
  });
  $("reset").addEventListener("click",()=>{
    for (const i of business.items) quantities[i.id] = 0;
    document.querySelector('input[value="Retiro"]').checked = true;
    invalidate(); render(); nodes.get(business.items[0].id).plus.focus();
  });
  render();
}
