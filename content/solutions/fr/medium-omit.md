---
id: 3
title: Omit
lang: fr
level: medium
tags: union built-in
origin: ghaiklor
---

## Défi

Implémentez le générique intégré `Omit<T, K>` sans l’utiliser.

Construit un type en prenant toutes les propriétés de `T`, puis en retirant `K`

Par exemple

```ts
interface Todo {
  title: string
  description: string
  completed: boolean
}

type TodoPreview = MyOmit<Todo, 'description' | 'title'>

const todo: TodoPreview = {
  completed: false,
}
```

## Solution

Il faut renvoyer ici un nouveau type objet, mais sans les clés indiquées. C’est évidemment un indice en faveur des [types mappés](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html). Il faut mapper chaque propriété de l’objet et construire un nouveau type.

Commençons par le bloc de base et construisons le même objet :

```ts
type MyOmit<T, K> = { [P in keyof T]: T[P] };
```

Ici, nous parcourons toutes les clés de `T`, les assignons au type `P` et en faisons des clés de notre nouveau type objet, le type de la valeur étant `T[P]`.

Nous parcourons ainsi toutes les clés, mais il faut filtrer celles qui ne nous intéressent pas. Pour cela, nous pouvons [renommer le type de la clé avec la syntaxe « as »](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#key-remapping-in-mapped-types) :

```ts
type MyOmit<T, K> = { [P in keyof T as P extends K ? never : P]: T[P] };
```

Nous mappons toutes les propriétés de `T` et, si la propriété est dans l’union `K`, nous renvoyons le type « never » comme clé, sinon la clé elle-même. Les propriétés sont ainsi filtrées et nous obtenons le type objet demandé.

## Références

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Index Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Key remapping in mapped types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#key-remapping-in-mapped-types)
