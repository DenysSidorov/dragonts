---
id: 2946
title: ObjectEntries
lang: fr
level: medium
tags: object-keys
origin: ghaiklor
---

## Défi

Implémentez la version typée de ```Object.entries```

Par exemple

```typescript
interface Model {
  name: string;
  age: number;
  locations: string[] | null;
}
type modelEntries = ObjectEntries<Model> // ['name', string] | ['age', number] | ['locations', string[] | null];
```

## Solution

Au vu du problème, l’idée est d’utiliser les [types mappés](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html) pour parcourir chaque clé de l’objet et générer `[key, typeof key]` pour chacune.

```ts
type ObjectEntries<T> = { [P in keyof T]: [P, T[P]] };
// { key: [key, typeof key], ... }
```

Enfin, pour convertir le type généré en union, nous ajoutons `keyof T` à la fin.

```ts
type ObjectEntries<T> = { [P in keyof T]: [P, T[P]] }[keyof T];
// [key, typeof key] | ...
```

Comment l’ajout de `keyof T` génère-t-il une union ? Supposons que vous ayez un objet :

```ts
const obj = {
  foo: "bar",
};
```

Pour accéder à la propriété `foo`, nous pourrions utiliser l’opérateur point (`obj.foo`) ou les crochets (`obj["foo"]`).

Dans la solution ci-dessus, nous utilisons la même astuce. Comme `keyof T` peut être n’importe laquelle des clés de `T`, TypeScript génère tous les résultats possibles et en fait une union.

Revenons à notre problème : certains tests passent déjà. En regardant de plus près ceux qui échouent, on constate que :

- Toutes les clés facultatives doivent devenir obligatoires. Un « modificateur de mapping » permet de le faire.
- Comme le type `Partial` ajoute undefined à un type, il faut en tenir compte.

```ts
type HandleUndefined<F, S extends keyof F> = F[S] extends infer R | undefined
  ? R
  : F[S];
type ObjectEntries<T> = {
  [P in keyof T]-?: [P, HandleUndefined<T, P>];
}[keyof T];
```

## Références

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Mapping Modifiers](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#mapping-modifiers)
