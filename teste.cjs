const assert = require('node:assert/strict');
const test = require('node:test');
const analisar = require('./analise.js');
const exemplo = require('./exemplo.json');

test('Exemplo reproduzível e validação de entrada', () => {
  const resultado = analisar(exemplo);
  assert.equal(resultado.indicadores.length, 3);
  assert.ok(resultado.linhas.length > 0);
  assert.ok(resultado.linhas.every(linha => linha.length === resultado.colunas.length));
  assert.ok(resultado.barras.every(([, valor]) => Number.isFinite(valor) && valor >= 0));
  assert.throws(() => analisar({}));
});

test('Casos de referência e limites do cálculo', () => {
  const itens = [{id:'1',a:'x',b:'y'},{id:'2',a:'y',b:'x'}];
  assert.equal(analisar({itens}).indicadores[0][1],-1);
  assert.equal(analisar({itens:[{id:'1',a:'x',b:'x'}]}).indicadores[0][1],'Indefinido');
});
