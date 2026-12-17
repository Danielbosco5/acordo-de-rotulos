'use strict';

function exigir(condicao, mensagem) {
  if (!condicao) throw Error(mensagem);
}

function lista(valor, nome, limite = 1000) {
  exigir(Array.isArray(valor) && valor.length > 0 && valor.length <= limite,
    nome + ' deve ter de 1 a ' + limite + ' itens.');
  return valor;
}

function texto(valor) {
  return typeof valor === 'string' && valor.trim().length > 0;
}

function porcentagem(valor) {
  return (100 * valor).toLocaleString('pt-BR', { maximumFractionDigits: 2 }) + '%';
}

function arredondar(valor) {
  return Number(valor.toFixed(5));
}

function analisar({itens}) {
  const aTotal = new Map();
  const bTotal = new Map();
  const conflitos = new Map();
  let acordos = 0;
  const linhas = lista(itens,'Itens',20000).map(({id,a,b}) => {
    exigir([id,a,b].every(texto),'Use texto para o ID e os dois rótulos.');
    aTotal.set(a,(aTotal.get(a) || 0) + 1);
    bTotal.set(b,(bTotal.get(b) || 0) + 1);
    if (a === b) acordos++;
    else {
      const chave = a + ' → ' + b;
      conflitos.set(chave,(conflitos.get(chave) || 0) + 1);
    }
    return [id,a,b,a === b ? 'Acordo' : 'Revisar'];
  });
  const n = itens.length;
  const esperado = [...aTotal].reduce((s,[classe,qtd]) => s + qtd * (bTotal.get(classe) || 0),0) / n ** 2;
  const observado = acordos / n;
  const kappa = esperado === 1 ? 'Indefinido' : arredondar((observado - esperado) / (1 - esperado));
  return {
    indicadores:[['Kappa',kappa],['Acordo',porcentagem(observado)],['Esperado',porcentagem(esperado)]],
    barras:[...conflitos].sort((a,b) => b[1] - a[1]).slice(0,6),
    colunas:['ID','Avaliador A','Avaliador B','Situação'],
    linhas:linhas.sort((a,b) => Number(a[1] === a[2]) - Number(b[1] === b[2]))
  };
}

if (typeof module !== 'undefined') module.exports = analisar;
