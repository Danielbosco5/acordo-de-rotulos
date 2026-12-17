# Acordo de Rótulos

Meça o acordo entre dois avaliadores e identifique os exemplos em que os rótulos divergem.

[**Abrir demonstração**](https://danielbosco5.github.io/acordo-de-rotulos/) · [Ver dados fictícios](exemplo.json) · [Ver algoritmo](analise.js)

## Experimente

Informe o ID e os rótulos a e b de cada exemplo. Use a mesma grafia para a mesma classe. Use **Analisar** para recalcular e **Baixar resultado** para salvar o relatório completo em JSON.

### Resultado do exemplo

Indicador | Valor
---|---:
Kappa | 0.44186
Acordo | 62,5%
Esperado | 32,81%

## Como funciona

O cálculo usa rótulos nominais, sem pesos. O acordo esperado é a soma dos produtos das proporções marginais de cada classe. Kappa é a diferença entre acordo observado e esperado dividida por um menos o esperado. As divergências aparecem primeiro na tabela.

Kappa de Cohen desconta a concordância esperada pelo acaso. Se ela for 100%, o coeficiente fica indefinido.

## Executar localmente

Baixe o repositório e abra `index.html` no navegador. A página lê arquivos JSON de até 2 MB e exibe até 150 linhas na tabela. O cálculo roda no seu dispositivo, sem chaves de API ou dependências externas.

Para rodar os testes e reproduzir o exemplo pelo terminal, use Node.js 20 ou superior.

```sh
node --test teste.cjs
node -e "console.table(require('./analise.js')(require('./exemplo.json')).linhas)"
```

[Outros projetos de IA de Daniel Bosco](https://github.com/Danielbosco5#ferramentas-de-ia)
