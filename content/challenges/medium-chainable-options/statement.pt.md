Opções encadeáveis são comuns no JavaScript. Mas, ao mudar para o TypeScript, você sabe tipá-las corretamente?

Neste desafio, você precisa tipar um objeto ou uma classe, como preferir, que ofereça duas funções: `option(key, value)` e `get()`. Em `option`, você pode estender o tipo da configuração atual com a chave e o valor dados. O resultado final é acessado por `get`.

Por exemplo

```ts
declare const config: Chainable

const result = config
  .option('foo', 123)
  .option('name', 'type-challenges')
  .option('bar', { value: 'Hello World' })
  .get()

// expect the type of result to be:
interface Result {
  foo: number
  name: string
  bar: {
    value: string
  }
}
```

Você não precisa escrever nenhuma lógica em js/ts para resolver o problema, só tipos.

Você pode supor que `key` só aceita `string` e que `value` pode ser qualquer coisa; deixe como está. A mesma `key` não será passada duas vezes.
