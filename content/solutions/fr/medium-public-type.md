---
id: 28333
title: PublicType
lang: fr
level: medium
tags: template-literal mapped-type
origin: ghaiklor
---

## Défi

Retirez du type donné `T` les clés qui commencent par `_`.

## Solution

Il faut renvoyer ici un nouveau type objet, mais sans les clés de la forme `_key`. C’est un indice en faveur des [types mappés](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html). Il faut mapper chaque propriété de l’objet et vérifier si elle est de la forme `_key`. Si oui, on la retire.

Commençons par le bloc de base et construisons le même objet :

```ts
type PublicType<T extends object> = { [P in keyof T]: T[P] };
```

Ici, nous parcourons toutes les clés de `T`, les assignons au type `P` et en faisons des clés de notre nouveau type objet, le type de la valeur étant `T[P]`.

Nous parcourons ainsi toutes les clés, mais il faut filtrer celles qui ne nous intéressent pas. Pour cela, nous pouvons [renommer le type de la clé avec la syntaxe « as »](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#key-remapping-in-mapped-types) et tester si la clé commence par `_` [avec la syntaxe des littéraux de gabarit](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types) :

```ts
type PublicType<T extends object> = {
  [P in keyof T as P extends `_${any}` ? never : P]: T[P];
};
```

Nous mappons toutes les propriétés de `T` et, si la propriété est `_ + K`, nous renvoyons le type `never` comme clé, sinon la clé elle-même. Les propriétés sont ainsi filtrées et nous obtenons le type objet demandé.

## Références

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Index Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Key remapping in mapped types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#key-remapping-in-mapped-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
