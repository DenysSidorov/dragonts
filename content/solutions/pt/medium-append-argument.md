---
id: 191
title: Append Argument
lang: pt
level: medium
tags: arguments
origin: ghaiklor
---

## Desafio

Para um tipo de função `Fn` e qualquer tipo `A` (aqui, “qualquer” significa que não restringimos o tipo; não estou falando do tipo any 😉), crie um tipo genérico que recebe `Fn` como primeiro argumento e `A` como segundo, e produz um tipo de função `G` igual a `Fn`, mas com o argumento `A` acrescentado no fim.

Por exemplo,

```typescript
type Fn = (a: number, b: string) => number

type Result = AppendArgument<Fn, boolean> 
// expected be (a: number, b: string, x: boolean) => number
```

> Esta questão foi adaptada do [artigo original](https://dev.to/macsikora/advanced-typescript-exercises-question-4-495c) de [@maciejsikora](https://github.com/maciejsikora)

## Solução

Um desafio interessante! Há inferência de tipos, tipos de tupla variádicos, tipos condicionais: muita coisa interessante.

Começamos inferindo os parâmetros da função e o tipo de retorno. Os tipos condicionais vão nos ajudar. Com os tipos inferidos, podemos retornar nossa própria assinatura de função, que por enquanto copia a de entrada:

```ts
type AppendArgument<Fn, A> = Fn extends (args: infer P) => infer R
  ? (args: P) => R
  : never;
```

Obviamente, esta solução ainda não está pronta. Por quê? Porque verificamos se `Fn` pode ser atribuído a uma função com um único parâmetro `args`. Isso nem sempre é verdade: pode haver mais de um parâmetro ou nenhum.

Para corrigir isso, podemos usar o spread nos parâmetros:

```ts
type AppendArgument<Fn, A> = Fn extends (...args: infer P) => infer R
  ? (args: P) => R
  : never;
```

Agora a condição do tipo condicional é avaliada como verdadeira, então seguimos o ramo “true” com o parâmetro de tipo `P` (parâmetros da função) e o parâmetro de tipo `R` (tipo de retorno). O parâmetro de tipo `P` já tem o que precisamos. Só falta construir nossa nova assinatura de função a partir dos tipos inferidos:

```ts
type AppendArgument<Fn, A> = Fn extends (...args: infer P) => infer R
  ? (...args: [...P]) => R
  : never;
```

Temos um tipo que recebe uma função e retorna uma nova com os tipos inferidos. Com isso, já podemos acrescentar o parâmetro pedido `A` à lista de parâmetros:

```ts
type AppendArgument<Fn, A> = Fn extends (...args: infer P) => infer R
  ? (...args: [...P, A]) => R
  : never;
```

## Referências

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
- [Rest parameters in function type](https://www.typescriptlang.org/docs/handbook/2/functions.html#rest-parameters-and-arguments)
