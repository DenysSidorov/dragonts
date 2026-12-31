Alguns conceitos do TypeScript não podem ser descritos por tipos, mas podem ser expressos por restrições. Por exemplo, não dá para definir um tipo para números positivos, mas dá para verificar se um tipo literal numérico é positivo. Um dos padrões para aplicar essas restrições é a função identidade restrita (constrained identity function, CIF). Uma CIF recebe um parâmetro, infere seu tipo, faz verificações adicionais e retorna o parâmetro sem modificá-lo.

```ts
// Ensures `n` is a positive number
function positive<const N extends number>(n: `${N}` extends `-${string}` ? never : N) {
  return n
}

const a = positive(1) // Ok
const b = positive(-1) // Error, -1 is not assignable to never
```

Escreva uma CIF `uniqueItems` que recebe uma tupla de literais e garante que todos sejam únicos. Você pode usar tuplas mutáveis ou readonly.

Tarefa bônus: mensagens de erro úteis em vez de `not assignable to never`. Tarefa bônus: apenas os elementos repetidos da tupla devem ser tratados como erros, e não o argumento inteiro.
