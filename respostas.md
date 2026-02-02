# Parte 1 - Lógica e Fundamentos

## 1️⃣ Lógica

```javascript
function calculateListStats(list) {
  let sumP = 0;
  let sumI = 0;
  let countI = 0;

  for (const val of list) {
    if (typeof val !== 'number' || val === null) continue;

    if (val % 2 === 0) {
      sumP += val;
    } else {
      sumI += val;
      countI++;
    }
  }

  return {
    somaPares: sumP,
    mediaImpares: countI > 0 ? sumI / countI : 0
  };
}
```

## 2️⃣ Conceitos

### 1. Diferença entre REST e GraphQL
O **REST** usa endpoints fixos para cada recurso, o que às vezes traz dados demais (**over-fetching**) ou exige várias chamadas para montar uma tela. O **GraphQL** resolve isso com um *único endpoint* onde o front pede **exatamente o que precisa**, economizando banda e tempo de desenvolvimento.

### 2. O que é transação em banco de dados
É um bloco de operações que deve ser tratado como uma **coisa só**: ou tudo salva com sucesso, ou nada acontece (**rollback**). É o que garante que o banco não fique com dados *"pela metade"* ou inconsistentes se algo falhar no meio do processo.

### 3. Diferença entre autenticação e autorização
**Autenticação** é validar **quem é a pessoa** (ex: login e senha). **Autorização** é checar **o que essa pessoa pode fazer** lá dentro (ex: um usuário comum não pode deletar a conta de outro).

### 4. Quando usar cache e quando evitar
Uso cache para aliviar o banco em dados que são **muito lidos e mudam pouco**, como uma lista de produtos. Evito quando a informação precisa ser **exata e atualizada em tempo real**, como o status de um pagamento.