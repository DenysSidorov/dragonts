---
id: 7
title: Readonly
lang: fr
level: easy
tags: built-in readonly object-keys
origin: ghaiklor
---

## Défi

Implémentez le générique intégré `Readonly<T>` sans l’utiliser.

Construit un type dont toutes les propriétés de T sont en readonly, c’est-à-dire que les propriétés du type construit ne peuvent pas être réassignées.

Par exemple :

```ts
interface Todo {
  title: string
  description: string
}

const todo: MyReadonly<Todo> = {
  title: "Hey",
  description: "foobar"
}

todo.title = "Hello" // Error: cannot reassign a readonly property
todo.description = "barFoo" // Error: cannot reassign a readonly property
```

## Solution

Il faut mettre en lecture seule toutes les propriétés de l’objet. Nous devons donc les parcourir toutes et leur ajouter un modificateur.

Nous allons utiliser un [type mappé](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html) classique, rien de compliqué. Pour chaque propriété du type, nous prenons sa clé et lui ajoutons le modificateur `readonly` :

```ts
type MyReadonly<T> = { readonly [K in keyof T]: T[K] };
```

## Références

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
