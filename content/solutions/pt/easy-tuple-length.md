---
id: 18
title: Length of Tuple
lang: pt
level: easy
tags: tuple
origin: ghaiklor
---

## Desafio

Dada uma tupla, crie um genérico `Length` que obtenha o tamanho dela

Por exemplo:

```ts
type tesla = ['tesla', 'model 3', 'model X', 'model Y']
type spaceX = ['FALCON 9', 'FALCON HEAVY', 'DRAGON', 'STARSHIP', 'HUMAN SPACEFLIGHT']

type teslaLength = Length<tesla>  // expected 4
type spaceXLength = Length<spaceX> // expected 5
```

## Solução

Sabemos que no JavaScript a propriedade `length` dá o tamanho do array. Podemos fazer o mesmo nos tipos:

```ts
type Length<T extends any> = T["length"];
```

Mas assim recebemos o erro de compilação `Type 'length' cannot be used to index type 'T'.`. Poderíamos dar uma dica ao TypeScript e dizer que o nosso parâmetro de tipo tem a propriedade `length`:

```ts
type Length<T extends { length: number }> = T["length"];
```

Porém, nesse caso, T abrange tanto arrays quanto strings. Em vez disso, verifique se T é um array com:

```ts
type Length<T extends readonly any[]> = T["length"];
```

## Referências

- [Indexed Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
