---
id: 5310
title: Join
lang: pt
level: medium
tags: array
origin: ghaiklor
---

## Desafio

Implemente a versão de tipos de Array.join: Join<T, U> recebe um array T e uma string ou número U, e retorna os elementos de T unidos por U.

```ts
type Res = Join<["a", "p", "p", "l", "e"], "-">; // expected to be 'a-p-p-l-e'
type Res1 = Join<["Hello", "World"], " ">; // expected to be 'Hello World'
type Res2 = Join<["2", "2", "2"], 1>; // expected to be '21212'
type Res3 = Join<["o"], "u">; // expected to be 'o'
```

## Solução

À primeira vista, a solução mais fácil é enumerar os itens da tupla e retornar um tipo de template literal com o conteúdo deles e o separador.

Vamos começar com o tipo vazio que precisamos implementar:

```typescript
type Join<T, U> = any;
```

O truque clássico para enumerar uma tupla é inferir o primeiro elemento e o resto, seguindo com recursão. Vamos acrescentar primeiro a inferência:

```typescript
type Join<T, U> = T extends [infer S, ...infer R] ? never : never;
```

Aqui inferimos a string (`S`) e o resto (`R`) da tupla. O que fazer com a string inferida? Precisamos acrescentar depois dela o separador do parâmetro de tipo `U`:

```typescript
type Join<T, U> = T extends [infer S, ...infer R] ? `${S}${U}` : never;
```

Com este tipo, conseguimos acrescentar um separador ao primeiro elemento da tupla. Mas precisamos fazer isso até o fim dela, então continuamos juntando o resto:

```typescript
type Join<T, U> = T extends [infer S, ...infer R]
  ? `${S}${U}${Join<R, U>}`
  : never;
```

Porém, falta o caso em que não há mais elementos. Nele, retornamos uma string vazia, para não atrapalhar o resultado:

```typescript
type Join<T, U> = T extends [infer S, ...infer R]
  ? `${S}${U}${Join<R, U>}`
  : "";
```

Parece uma solução que funciona, mas há alguns erros de compilação. Vamos corrigi-los antes de tudo. O primeiro é “Type 'S' is not assignable to type 'string | number | bigint | boolean | null | undefined'”. O mesmo erro vale para o parâmetro de tipo `U`. Podemos corrigi-lo com restrições nos genéricos:

```typescript
type Join<T extends string[], U extends string | number> = T extends [
  infer S,
  ...infer R,
]
  ? `${S}${U}${Join<R, U>}`
  : "";
```

Essas restrições verificam se os parâmetros de tipo são o que esperamos. Agora precisamos dizer ao compilador que os tipos que estamos inferindo também são strings. Então acrescentamos a mesma construção ao bloco da inferência:

```typescript
type Join<T extends string[], U extends string | number> = T extends [
  infer S extends string,
  ...infer R extends string[],
]
  ? `${S}${U}${Join<R, U>}`
  : "";
```

Chegamos bem perto, mas ainda não... Nossa solução acrescenta um traço no fim, de que não precisamos. Por exemplo, ao passar uma maçã, obtemos:

```typescript
type R0 = Join<["a", "p", "p", "l", "e"], "-">;
// type R0 = "a-p-p-l-e-"
```

Como tirá-lo dali? Em vez de simplesmente colocar o separador, vamos verificar se ainda restam strings:

```typescript
type Join<T extends string[], U extends string | number> = T extends [
  infer S extends string,
  ...infer R extends string[],
]
  ? `${S}${R["length"] extends 0 ? never : never}${Join<R, U>}`
  : "";
```

Para isso, olhamos o `length` da tupla `R`, justamente onde o resto está guardado. Se o resto estiver vazio, não há mais nada para processar, então não precisamos do separador:

```typescript
type Join<T extends string[], U extends string | number> = T extends [
  infer S extends string,
  ...infer R extends string[],
]
  ? `${S}${R["length"] extends 0 ? "" : never}${Join<R, U>}`
  : "";
```

Em todos os outros casos, colocamos o separador:

```typescript
type Join<T extends string[], U extends string | number> = T extends [
  infer S extends string,
  ...infer R extends string[],
]
  ? `${S}${R["length"] extends 0 ? "" : U}${Join<R, U>}`
  : "";
```

## Referências

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
