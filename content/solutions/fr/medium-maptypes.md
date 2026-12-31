---
id: 5821
title: MapTypes
lang: fr
level: medium
tags: map object utils
origin: ghaiklor
---

## Défi

Implémentez `MapTypes<T, R>`, qui transforme les types de l’objet T en d’autres types définis par le type R, dont la structure est la suivante

```ts
type StringToNumber = {
  mapFrom: string; // value of key which value is string
  mapTo: number; // will be transformed for number
}
```

### Exemples :

```ts
type StringToNumber = { mapFrom: string; mapTo: number;}
MapTypes<{iWillBeANumberOneDay: string}, StringToNumber> // gives { iWillBeANumberOneDay: number; }
```

Attention, l’utilisateur peut fournir une union de types :

```ts
type StringToNumber = { mapFrom: string; mapTo: number;}
type StringToDate = { mapFrom: string; mapTo: Date;}
MapTypes<{iWillBeNumberOrDate: string}, StringToDate | StringToNumber> // gives { iWillBeNumberOrDate: number | Date; }
```

Si le type n’existe pas dans notre table de correspondance, laissez-le tel quel :

```ts
type StringToNumber = { mapFrom: string; mapTo: number;}
MapTypes<{iWillBeANumberOneDay: string, iWillStayTheSame: Function}, StringToNumber> // // gives { iWillBeANumberOneDay: number, iWillStayTheSame: Function }
```

## Solution

Il y a des types objet dans ce défi, les types mappés viennent donc à la rescousse ! Il faut énumérer l’objet et convertir les types de ses valeurs.

Commençons par le type vide à implémenter :

```typescript
type MapTypes<T, R> = any;
```

Le paramètre de type `T` contient le type objet à mapper, et `R` la correspondance. Définissons l’interface de cette correspondance comme contrainte générique sur le paramètre de type `R` :

```typescript
type MapTypes<T, R extends { mapFrom: unknown; mapTo: unknown }> = any;
```

Avant toute conversion, commençons par un simple type mappé qui copie le type d’entrée `T` :

```typescript
type MapTypes<T, R extends { mapFrom: unknown; mapTo: unknown }> = {
  [P in keyof T]: T[P];
};
```

Avec ce type qui « copie » le type objet, nous pouvons commencer à ajouter des conversions. Vérifions d’abord si le type de la valeur correspond au type de `mapFrom`, selon l’énoncé du défi :

```typescript
type MapTypes<T, R extends { mapFrom: unknown; mapTo: unknown }> = {
  [P in keyof T]: T[P] extends R["mapFrom"] ? never : never;
};
```

En cas de correspondance, il faut remplacer le type de la valeur par celui de `mapTo` :

```typescript
type MapTypes<T, R extends { mapFrom: unknown; mapTo: unknown }> = {
  [P in keyof T]: T[P] extends R["mapFrom"] ? R["mapTo"] : never;
};
```

Sinon, sans correspondance, l’énoncé demande de renvoyer le type de la valeur sans conversion :

```typescript
type MapTypes<T, R extends { mapFrom: unknown; mapTo: unknown }> = {
  [P in keyof T]: T[P] extends R["mapFrom"] ? R["mapTo"] : T[P];
};
```

À ce stade, tous les tests passent, sauf celui lié à l’union. L’énoncé précise que la correspondance peut être donnée sous forme d’union d’objets.

Il faut donc aussi parcourir les correspondances elles-mêmes. Pour cela, nous pouvons remplacer `R['mapTo']` par un type conditionnel. Les types conditionnels de TypeScript sont distributifs : ils parcourent chaque élément de l’union. Mais cela ne s’applique qu’au type placé au début du type conditionnel. Nous commençons donc par le paramètre de type `R` et vérifions s’il correspond au type de la valeur :

```typescript
type MapTypes<T, R extends { mapFrom: unknown; mapTo: unknown }> = {
  [P in keyof T]: T[P] extends R["mapFrom"]
    ? R extends { mapFrom: T[P] }
      ? never
      : never
    : T[P];
};
```

Les types conditionnels distributifs parcourront `R` et, si une correspondance avec le type de la valeur `T[P]` est trouvée, nous renvoyons la conversion :

```typescript
type MapTypes<T, R extends { mapFrom: unknown; mapTo: unknown }> = {
  [P in keyof T]: T[P] extends R["mapFrom"]
    ? R extends { mapFrom: T[P] }
      ? R["mapTo"]
      : never
    : T[P];
};
```

## Références

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
