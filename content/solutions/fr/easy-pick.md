---
id: 4
title: Pick
lang: fr
level: easy
tags: union built-in
origin: ghaiklor
---

## Défi

Implémentez le générique intégré `Pick<T, K>` sans l’utiliser.

Construit un type en choisissant dans `T` l’ensemble de propriétés `K`

Par exemple :

```ts
interface Todo {
  title: string
  description: string
  completed: boolean
}

type TodoPreview = MyPick<Todo, 'title' | 'completed'>

const todo: TodoPreview = {
    title: 'Clean room',
    completed: false,
}
```

## Solution

Pour résoudre ce défi, il faut utiliser les types de recherche (Lookup Types) et les types mappés (Mapped Types).

Les types de recherche permettent d’extraire un type d’un autre par son nom. C’est un peu comme obtenir une valeur d’un objet avec sa clé.

Les types mappés permettent de transformer chaque propriété d’un type en un nouveau type.

Vous pouvez en lire plus et comprendre leur fonctionnement sur le site de TypeScript : [types de recherche](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-1.html#keyof-and-lookup-types) et [types mappés](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html).

Sachant que TypeScript possède des types de recherche et des types mappés, comment implémenter le type demandé ?

Il faut prendre tout ce qui se trouve dans l’union `K`, le parcourir et renvoyer un nouveau type composé uniquement de ces clés. C’est exactement ce que font les types mappés.

Les types des valeurs, eux, ne changent pas. Mais il faut les prendre dans le type d’origine, et c’est là que le type de recherche est utile :

```ts
type MyPick<T, K extends keyof T> = { [P in K]: T[P] };
```

Nous disons : « prends tout ce qui est dans `K`, nomme-le `P` et fais-en une nouvelle clé de notre nouvel objet, avec le type de valeur pris dans le type d’entrée ». C’est difficile à saisir au début : si quelque chose vous échappe, relisez et assimilez l’idée pas à pas.

## Références

- [Lookup Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-1.html#keyof-and-lookup-types)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Indexed Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
