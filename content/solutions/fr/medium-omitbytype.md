---
id: 2852
title: OmitByType
lang: fr
level: medium
tags: object
origin: ghaiklor
---

## Défi

Dans ```T```, choisissez l’ensemble des propriétés dont le type n’est pas assignable à ```U```.

Par exemple

```typescript
type OmitBoolean = OmitByType<{
  name: string
  count: number
  isReadonly: boolean
  isEnable: boolean
}, boolean> // { name: string; count: number }
```

## Solution

L’exemple du défi nous met déjà sur la piste des types mappés. À partir d’un type objet, il faut en créer un autre qui soit un sous-ensemble du premier.

Commençons par le type vide à implémenter :

```typescript
type OmitByType<T, U> = any;
```

Le but est d’obtenir un sous-ensemble, commençons donc par copier l’objet entier. C’est une implémentation classique avec des types mappés :

```typescript
type OmitByType<T, U> = { [P in keyof T]: T[P] };
```

Nous énumérons ici toutes les propriétés du paramètre de type `T`, qui passent dans le nouveau type objet créé. Nous avons ainsi une copie.

Il faut maintenant filtrer certaines propriétés. Pour cela, nous pouvons utiliser le renommage de clés. Il faut vérifier si le type de la valeur correspond à celui qui a été fourni :

```typescript
type OmitByType<T, U> = {
  [P in keyof T as T[P] extends U ? never : never]: T[P];
};
```

Si le type de la valeur correspond à celui du paramètre de type `U`, il faut renvoyer le type `never`. La propriété ne sera alors pas incluse dans le nouvel objet. Si les types ne correspondent pas, il faut renvoyer la propriété telle quelle :

```typescript
type OmitByType<T, U> = { [P in keyof T as T[P] extends U ? never : P]: T[P] };
```

## Références

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Key Remapping via as](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#key-remapping-via-as)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
