---
id: 1042
title: IsNever
lang: pt
level: medium
tags: union utils
origin: ghaiklor
---

## Desafio

Implemente um tipo IsNever que recebe um tipo `T`. Se o tipo se resolver em `never`, retorne `true`; caso contrário, `false`.

Por exemplo:

```ts
type A = IsNever<never> // expected to be true
type B = IsNever<undefined> // expected to be false
type C = IsNever<null> // expected to be false
type D = IsNever<[]> // expected to be false
type E = IsNever<number> // expected to be false
```

## Solução

A solução mais óbvia é verificar se o tipo é atribuível a `never` com a ajuda dos tipos condicionais. Se podemos atribuir o tipo `T` a `never`, retornamos `true`; caso contrário, `false`.

```typescript
type IsNever<T> = T extends never ? true : false;
```

Infelizmente, não passamos no teste do próprio `never`. Por quê?

`extends` se torna distributivo quando o lado esquerdo é um genérico e recebe uma união por meio dele. `never` representa uma união vazia; então, quando `never` é fornecido _por meio de um genérico_, nada é distribuído para o lado direito de `extends`, e tudo se resolve em `never`, isto é, em uma união vazia.

Para evitar essa distributividade, podemos cercar cada lado de `extends` com colchetes. Assim, o lado esquerdo de `extends` passa a ser uma tupla que contém um genérico, e não o próprio genérico.

```typescript
type IsNever<T> = [T] extends [never] ? true : false;
```

Com esse contorno, truque ou solução legítima, chame como quiser, passamos no teste e implementamos um tipo genérico que verifica se o tipo é `never`.

## Referências

- [never type](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#the-never-type)
- [Never is the empty union](https://github.com/microsoft/TypeScript/issues/31751#issuecomment-498526919)
- [Distributive Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#distributive-conditional-types)
- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
