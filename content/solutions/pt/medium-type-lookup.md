---
id: 62
title: Type Lookup
lang: pt
level: medium
tags: union map
origin: ghaiklor
---

## Desafio

Às vezes você pode querer procurar um tipo em uma união pelos atributos dele.

Neste desafio, queremos obter o tipo correspondente procurando pelo campo comum `type` na união `Cat | Dog`. Em outras palavras, no exemplo a seguir esperamos obter `Dog` com `LookUp<Dog | Cat, 'dog'>` e `Cat` com `LookUp<Dog | Cat, 'cat'>`.

```ts
interface Cat {
  type: 'cat'
  breeds: 'Abyssinian' | 'Shorthair' | 'Curl' | 'Bengal'
}

interface Dog {
  type: 'dog'
  breeds: 'Hound' | 'Brittany' | 'Bulldog' | 'Boxer'
  color: 'brown' | 'white' | 'black'
}

type MyDogType = LookUp<Cat | Dog, 'dog'> // expected to be `Dog`
```

## Solução

No começo, achei que seria uma solução enorme, com muitas explicações, mas não há nada de extraordinário.

Conhecemos os [tipos condicionais](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-8.html#conditional-types) do TypeScript e sabemos que podemos usá-los para verificar se o tipo é atribuível a uma estrutura específica (se é que posso dizer assim).

Então vamos verificar se `U` é atribuível a `{ type: T }`:

```ts
type LookUp<U, T> = U extends { type: T } ? U : never;
```

A propósito, vale notar que os tipos condicionais do TypeScript são [distributivos](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-8.html#distributive-conditional-types). Assim, cada item da união será verificado na nossa condição.

## Referências

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Distributive Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#distributive-conditional-types)
