---
id: 3196
title: Flip Arguments
lang: pt
level: medium
tags: array
origin: ghaiklor
---

## Desafio

Implemente a versão de tipos de ```_.flip``` do lodash.

O tipo ```FlipArguments<T>``` exige um tipo de função ```T``` e retorna um novo tipo de função com o mesmo tipo de retorno de T, mas com os parâmetros invertidos.

Por exemplo:

```typescript
type Flipped = FlipArguments<(arg0: string, arg1: number, arg2: boolean) => void> 
// (arg0: boolean, arg1: number, arg2: string) => void
```

## Solução

A solução deste desafio é bem direta. Verifique se o tipo `T` é um tipo de função e, se for, inverta os argumentos.

```ts
type FlipArguments<T> = T extends (...args: [...infer P]) => infer R
  ? never
  : never;
```

Com os argumentos da função capturados em `P` e o tipo de retorno em `R`, vamos inverter os argumentos e retornar o mesmo da expressão acima.

```ts
type MyReverse<T extends unknown[]> = T extends [...infer F, infer S]
  ? [S, ...MyReverse<F>]
  : [];

type FlipArguments<T> = T extends (...args: [...infer P]) => infer R
  ? (...args: MyReverse<P>) => R
  : never;
```

## Referências

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
