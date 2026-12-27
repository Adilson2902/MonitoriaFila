const { test } = require("node:test");
const assert = require("node:assert/strict");
const { run, spec, csv, select } = require("./atendimento.js");

test("cenário inicial e exportação do recorte", () => {
  const data=run();
  assert.equal(Object.keys(data.metrics).length,6);
  assert.ok(data.rows.some(row=>typeof row[spec.measure]==="number"));
  const original=structuredClone(data.rows);
  const sorted=select(data.rows,"",0,-1);
  assert.deepEqual(data.rows,original);
  assert.equal(sorted.length,original.length);
  assert.ok(csv(data.cols,sorted).startsWith("\uFEFF"));
  assert.match(csv(["A"],[["=teste"]]), /'=teste/);
  assert.deepEqual(select([["Árvore"],["Lago"]],"arvo"),[["Árvore"]]);
  assert.throws(()=>run(""));
});
test("ordem estável, lotação, vaga liberada e fechamento",()=>{
  const r=run("B;0;3\nA;0;2\nC;1;1\nD;3;2\nE;5;2",{desk:1,cap:1,close:5});
  assert.deepEqual(r.rows.map(x=>x[4]),[0,3,"—",2,"—"]);
  assert.equal(r.metrics["Recusados"],2);
  assert.equal(r.metrics["Hora extra (min)"],2);
  assert.equal(r.metrics["P90 (min)"],3);
});
test("guichês paralelos e nenhum lugar de espera",()=>{
  const r=run("A;0;2\nB;0;2\nC;0;2",{cap:0});
  assert.equal(r.rows[2][7],"Lotado");
  assert.equal(r.metrics["Uso (%)"],100);
  assert.throws(()=>run("A;2;0"));
});
