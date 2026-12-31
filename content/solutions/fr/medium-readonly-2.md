---
id: 8
title: Readonly 2
lang: fr
level: medium
tags: readonly object-keys
origin: ghaiklor
---

## Défi

Implémentez un générique `MyReadonly2<T, K>` qui prend deux arguments de type, `T` et `K`.

`K` indique l’ensemble des propriétés de `T` qui doivent être en readonly. Si `K` n’est pas fourni, toutes les propriétés doivent être en readonly, comme avec le `Readonly<T>` normal.

Par exemple

```ts
interface Todo {
  title: string
  description: string
  completed: boolean
}

const todo: MyReadonly2<Todo, 'title' | 'description'> = {
  title: "Hey",
  description: "foobar",
  completed: false,
}

todo.title = "Hello" // Error: cannot reassign a readonly property
todo.description = "barFoo" // Error: cannot reassign a readonly property
todo.completed = true // OK
```

## Solution

Ce défi est la suite du défi [`Readonly<T>`](./easy-readonly.md). Tout est à peu près identique, sauf qu’il faut ajouter un nouveau paramètre de type, `K`, pour indiquer précisément les propriétés à mettre en lecture seule.

Commençons par la solution la plus simple : le cas où `K` est un ensemble vide, donc où rien ne doit être en lecture seule. Nous renvoyons simplement `T` :

```ts
type MyReadonly2<T, K> = T;
```

Il faut maintenant gérer le cas où des propriétés sont fournies dans `K`. Nous pouvons utiliser l’opérateur `&` et faire une [intersection des deux types](https://www.typescriptlang.org/docs/handbook/2/objects.html#intersection-types) : l’un est le `T` précédent, l’autre le type avec les propriétés en lecture seule :

```ts
type MyReadonly2<T, K> = T & { readonly [P in K]: T[P] };
```

Cela ressemble à une solution, mais nous obtenons l’erreur de compilation « Type ‘P’ cannot be used to index type ‘T’ ». Et c’est vrai : nous n’avons pas mis de contrainte sur `K`. Ce doit être « n’importe quelle clé de `T` » :

```ts
type MyReadonly2<T, K extends keyof T> = T & { readonly [P in K]: T[P] };
```

Est-ce que cela fonctionne ? Non ! Nous ne gérons pas le cas où `K` n’est pas fourni. Notre type doit alors se comporter comme le `Readonly<T>` habituel. Pour corriger cela, nous donnons au paramètre de type `K` la valeur par défaut « toutes les clés de `T` » :

```ts
type MyReadonly2<T, K extends keyof T = keyof T> = T & {
  readonly [P in K]: T[P];
};
```

La solution ci-dessus ne fonctionne pas avec TypeScript 4.5+, car le comportement d’origine était un bug de TypeScript, signalé dans [microsoft/TypeScript#45122](https://github.com/microsoft/TypeScript/issues/45122) et corrigé dans [microsoft/TypeScript#45263](https://github.com/microsoft/TypeScript/pull/45263).

Conceptuellement, une intersection signifie « et » : `{readonly a: string} & {a: string}` devrait donc équivaloir à `{a: string}`, c’est-à-dire que la propriété `a` est accessible en lecture et en écriture. Avant TypeScript 4.5, le comportement était inverse et incorrect : une propriété de l’objet final était `readonly` si elle l’était dans l’un des membres de l’intersection. C’est pourquoi la solution ci-dessus ne fonctionne pas.

Pour corriger cela, nous omettons les clés :

```ts
type MyReadonly2<T, K extends keyof T = keyof T> = Omit<T, K> & {
  readonly [P in K]: T[P];
};
```

## Références

- [Intersection types](https://www.typescriptlang.org/docs/handbook/2/objects.html#intersection-types)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Index Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Using type parameters in generic constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#using-type-parameters-in-generic-constraints)
