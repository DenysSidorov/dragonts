---
id: 2595
title: PickByType
lang: fr
level: medium
tags: object
origin: ghaiklor
---

## Défi

Dans `T`, choisissez l’ensemble des propriétés dont le type est assignable à `U`.

Par exemple

```typescript
type OnlyBoolean = PickByType<{
  name: string
  count: number
  isReadonly: boolean
  isEnable: boolean
}, boolean> // { isReadonly: boolean; isEnable: boolean; }
```

## Solution

Dans ce défi, il faut parcourir l’objet et ne garder que les champs assignables à `U`. Il est évident qu’il faut commencer par les types mappés.

Commençons donc par créer un objet qui copie toutes les clés de `T` :

```typescript
type PickByType<T, U> = { [P in keyof T]: T[P] };
```

Nous prenons d’abord toutes les clés de `T` et les parcourons. À chaque itération, TypeScript assigne la clé au type `P`. Avec la clé, nous obtenons le type de la valeur grâce au type de recherche `T[P]`.

Un filtre appliqué à l’itération permettra de ne garder que les propriétés assignables à `U`. Par « filtre », j’entends ici le renommage de clés. Nous pouvons l’appliquer et vérifier si la clé est celle qu’il nous faut :

```typescript
type PickByType<T, U> = {
  [P in keyof T as T[P] extends U ? never : never]: T[P];
};
```

Remarquez le mot-clé `as` : il marque le début du renommage de clés. Après lui, nous pouvons écrire un type conditionnel qui vérifie le type de la valeur. S’il est assignable au type `U`, nous renvoyons la clé sans changement. Sinon, nous laissons `never` :

```typescript
type PickByType<T, U> = { [P in keyof T as T[P] extends U ? P : never]: T[P] };
```

Nous avons ainsi créé un type qui filtre les clés selon le type de leur valeur.

## Références

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Key remapping via as](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#key-remapping-via-as)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [keyof and Lookup Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-1.html#keyof-and-lookup-types)
