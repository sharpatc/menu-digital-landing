const {test}=require("node:test");
const assert=require("node:assert/strict");
const {business,money,sum,buildDraft}=require("./menu.js");
test("subtotal vacío",()=>assert.equal(sum(business.items,{}),0));
test("centavos exactos",()=>assert.equal(money(sum(business.items,{pollo:2,limonada:1})),"B/. 15.00"));
test("borrador solo trae los platos seleccionados y modalidad",()=>{
  const txt=buildDraft(business,{pollo:2,limonada:1},"Entrega");
  for(const expected of ["2 × Pollo al fogón","1 × Limonada fresca","B/. 15.00","Modalidad: Entrega"]) assert.ok(txt.includes(expected));
  assert.ok(!txt.includes("Patacones")); assert.ok(!txt.includes("https://"));
});
