---
id: 11
title: Tuple to Object
lang: fr
level: easy
tags: tuple
origin: ghaiklor
---

## Défi

À partir d’un tableau, construisez un type objet dont les clés et les valeurs doivent se trouver dans le tableau fourni.

Par exemple :

```ts
const tuple = ['tesla', 'model 3', 'model X', 'model Y'] as const

type result = TupleToObject<typeof tuple> // expected { 'tesla': 'tesla', 'model 3': 'model 3', 'model X': 'model X', 'model Y': 'model Y'}
```

## Solution

Il faut prendre toutes les valeurs du tableau et en faire les clés et les valeurs du nouvel objet.

C’est facile avec les types indexés. La construction `T[number]` donne les valeurs d’un tableau. À l’aide des types mappés, nous pouvons parcourir ces valeurs de `T[number]` et renvoyer un nouveau type dont la clé et la valeur sont le type issu de `T[number]` :

```ts
type TupleToObject<T extends readonly PropertyKey[]> = { [K in T[number]]: K };
```

## Références

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Indexed Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
