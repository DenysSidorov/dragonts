---
id: 3188
title: Tuple to Nested Object
lang: pt
level: medium
tags: array
origin: ghaiklor
---

## Desafio

Dado um tipo de tupla ```T``` que contém apenas strings e um tipo ```U```, construa um objeto recursivamente.

```typescript
type a = TupleToNestedObject<['a'], string> // {a: string}
type b = TupleToNestedObject<['a', 'b'], number> // {a: {b: number}}
type c = TupleToNestedObject<[], boolean> // boolean. if the tuple is empty, just return the U type
```

## Solução

Vamos começar percorrendo a tupla e inferindo o conteúdo dela.

```ts
type TupleToNestedObject<T, U> = T extends [infer F, ...infer R]
  ? never
  : never;
```

E se `T` estiver vazio? Nesse caso, retornamos o tipo `U` como está.

```ts
type TupleToNestedObject<T, U> = T extends [infer F, ...infer R] ? never : U;
```

Como as chaves de um `object` só podem ser do tipo `string`, precisamos verificar se `F` é uma string.

```ts
type TupleToNestedObject<T, U> = T extends [infer F, ...infer R]
  ? F extends string
    ? never
    : never
  : U;
```

Se `F` for do tipo `string`, criamos um `object` e percorremos recursivamente o resto da tupla. Assim, percorremos a tupla inteira e criamos objetos aninhados até chegar à última entrada, quando simplesmente retornamos `U` como tipo.

```ts
type TupleToNestedObject<T, U> = T extends [infer F, ...infer R]
  ? F extends string
    ? { [P in F]: TupleToNestedObject<R, U> }
    : never
  : U;
```

## Referências

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
