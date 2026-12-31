---
id: 18
title: Length of Tuple
lang: fr
level: easy
tags: tuple
origin: ghaiklor
---

## Défi

Pour un tuple donné, créez un générique `Length` qui en obtient la longueur

Par exemple :

```ts
type tesla = ['tesla', 'model 3', 'model X', 'model Y']
type spaceX = ['FALCON 9', 'FALCON HEAVY', 'DRAGON', 'STARSHIP', 'HUMAN SPACEFLIGHT']

type teslaLength = Length<tesla>  // expected 4
type spaceXLength = Length<spaceX> // expected 5
```

## Solution

Nous savons qu’en JavaScript la propriété `length` donne la longueur d’un tableau. Nous pouvons faire de même dans les types :

```ts
type Length<T extends any> = T["length"];
```

Mais nous obtenons alors l’erreur de compilation `Type 'length' cannot be used to index type 'T'.`. Nous pourrions donner un indice à TypeScript et lui dire que notre paramètre de type possède la propriété `length` :

```ts
type Length<T extends { length: number }> = T["length"];
```

Cependant, dans ce cas, T englobe à la fois les tableaux et les chaînes. Vérifiez plutôt que T est un tableau avec :

```ts
type Length<T extends readonly any[]> = T["length"];
```

## Références

- [Indexed Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
