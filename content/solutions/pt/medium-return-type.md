---
id: 2
title: Get Return Type
lang: pt
level: medium
tags: infer built-in
origin: ghaiklor
---

## Desafio

Implemente o genérico embutido `ReturnType<T>` sem usá-lo.

Por exemplo

```ts
const fn = (v: boolean) => {
  if (v)
    return 1
  else
    return 2
}

type a = MyReturnType<typeof fn> // should be "1 | 2"
```

## Solução

A regra geral para usar a [inferência de tipos em tipos condicionais](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types) é quando você não tem certeza de qual tipo deve estar ali. É exatamente o caso deste desafio: não sabemos o tipo de retorno da função, mas precisamos obtê-lo.

Temos uma função que, no sistema de tipos, se parece com `() => void`. Mas não sabemos o que deve estar no lugar de `void`. Então vamos trocá-lo por `infer R`, e essa será a nossa primeira versão da solução:

```ts
type MyReturnType<T> = T extends () => infer R ? R : T;
```

Se o nosso tipo `T` for atribuível à função, inferimos o tipo de retorno e o retornamos; caso contrário, retornamos o próprio `T`. Bem direto.

O problema da solução é que, se passarmos uma função com parâmetros, ela não será atribuível ao nosso tipo `() => infer R`.

Vamos mostrar que aceitamos quaisquer parâmetros, sem nos importar com eles, acrescentando `...args: any[]`:

```ts
type MyReturnType<T> = T extends (...args: any[]) => infer R ? R : T;
```

## Referências

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
