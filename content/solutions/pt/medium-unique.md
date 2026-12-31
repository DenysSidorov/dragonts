---
id: 5360
title: Unique
lang: pt
level: medium
tags: array
origin: ghaiklor
---

## Desafio

Implemente a versão de tipos de Lodash.uniq: Unique<T> recebe um array T e retorna o array T sem valores repetidos.

```ts
type Res = Unique<[1, 1, 2, 2, 3, 3]>; // expected to be [1, 2, 3]
type Res1 = Unique<[1, 2, 3, 4, 4, 5, 6, 7]>; // expected to be [1, 2, 3, 4, 5, 6, 7]
type Res2 = Unique<[1, "a", 2, "b", 2, "a"]>; // expected to be [1, "a", 2, "b"]
type Res3 = Unique<[string, number, 1, "a", 1, string, 2, "b", 2, number]>; // expected to be [string, number, 1, "a", 2, "b"]
type Res4 = Unique<[unknown, unknown, any, any, never, never]>; // expected to be [unknown, any, never]
```

## Solução

Neste desafio, precisamos implementar no sistema de tipos a função `.uniq()` do lodash. Nosso tipo deve aceitar um único parâmetro de tipo, que é uma tupla de elementos. Precisamos tirar os duplicados e deixar apenas um conjunto de elementos únicos.

Vou começar com o tipo inicial:

```typescript
type Unique<T> = any;
```

Para verificar se o elemento é único na tupla, primeiro precisamos obtê-lo. Para isso, vamos usar a inferência em tipos condicionais.

Mas vamos fazer isso na ordem inversa. Preste atenção na ordem dos elementos únicos no resultado esperado. Se fizermos `[infer H, ...infer T]`, o resultado final não ficará na ordem correta. Por isso, uso o último elemento da tupla como item, e o resto vai para a cabeça:

```typescript
type Unique<T> = T extends [...infer H, infer T] ? never : never;
```

Com o elemento no parâmetro de tipo `T`, o que devemos verificar? Se o elemento `T` está presente na outra parte da tupla, a cabeça:

```typescript
type Unique<T> = T extends [...infer H, infer T]
  ? T extends H[number]
    ? never
    : never
  : never;
```

Com o tipo condicional `T extends H[number]`, podemos verificar se o tipo `T` está presente na união dos elementos de `H`. Se estiver, `T` é duplicado, e precisamos pulá-lo. Ou seja, apenas retornamos o que restou na cabeça:

```typescript
type Unique<T> = T extends [...infer H, infer T]
  ? T extends H[number]
    ? [...Unique<H>]
    : never
  : never;
```

Mas, se não estiver na cabeça, é um elemento único! Nesse caso, incluímos `T` na tupla:

```typescript
type Unique<T> = T extends [...infer H, infer T]
  ? T extends H[number]
    ? [...Unique<H>]
    : [...Unique<H>, T]
  : never;
```

O último caso é quando o parâmetro de tipo `T` não corresponde à tupla. Aqui, apenas retornamos uma tupla vazia para não quebrar o spread na chamada recursiva:

```typescript
type Unique<T> = T extends [...infer H, infer T]
  ? T extends H[number]
    ? [...Unique<H>]
    : [...Unique<H>, T]
  : [];
```

Assim implementamos um tipo que retorna uma tupla com elementos únicos.

## Referências

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
