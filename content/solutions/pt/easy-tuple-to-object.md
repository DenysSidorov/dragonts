---
id: 11
title: Tuple to Object
lang: pt
level: easy
tags: tuple
origin: ghaiklor
---

## Desafio

Dado um array, transforme-o em um tipo de objeto cujas chaves e valores devem estar no array fornecido.

Por exemplo:

```ts
const tuple = ['tesla', 'model 3', 'model X', 'model Y'] as const

type result = TupleToObject<typeof tuple> // expected { 'tesla': 'tesla', 'model 3': 'model 3', 'model X': 'model X', 'model Y': 'model Y'}
```

## Solução

Precisamos pegar todos os valores do array e transformá-los em chaves e valores do novo objeto.

É fácil fazer isso com tipos indexados. A construção `T[number]` dá os valores de um array. Com a ajuda dos tipos mapeados, podemos percorrer esses valores de `T[number]` e retornar um novo tipo em que a chave e o valor são o tipo de `T[number]`:

```ts
type TupleToObject<T extends readonly PropertyKey[]> = { [K in T[number]]: K };
```

## Referências

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Indexed Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
