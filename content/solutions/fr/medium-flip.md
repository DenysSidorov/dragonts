---
id: 4179
title: Flip
lang: fr
level: medium
tags: object-keys
origin: ghaiklor
---

## Défi

Implémentez le type de `just-flip-object`. Exemples :

```typescript
Flip<{ a: "x", b: "y", c: "z" }>; // {x: 'a', y: 'b', z: 'c'}
Flip<{ a: 1, b: 2, c: 3 }>; // {1: 'a', 2: 'b', 3: 'c'}
Flip<{ a: false, b: true }>; // {false: 'a', true: 'b'}
```

Inutile de prendre en charge les objets imbriqués ni les valeurs qui ne peuvent pas être des clés d’objet, comme les tableaux

## Solution

Commençons par le bloc de base : construisons le même objet, mais au lieu de renvoyer la valeur, renvoyons la clé elle-même.

```ts
type Flip<T> = { [P in keyof T]: P };
// {key: key, ...}
```

Remplaçons maintenant les clés du type généré par leurs valeurs grâce à la [syntaxe « as »](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#key-remapping-in-mapped-types) :

```ts
type Flip<T> = {
  [P in keyof T as T[P] extends AllowedTypes ? T[P] : never]: P;
};
// {value: key, ...}
```

Notre type auxiliaire `AllowedTypes` doit contenir tous les types utilisables comme clé d’un objet. D’après les tests, string, number et boolean peuvent servir de clés.

```ts
type AllowedTypes = string | number | boolean;
```

Remarquez que tous les tests ne passent pas encore. C’est parce que les clés d’un objet ne peuvent être que des chaînes. Il faut donc convertir nos clés en chaînes.

```ts
type Flip<T> = {
  [P in keyof T as T[P] extends AllowedTypes ? `${T[P]}` : never]: P;
};
```

## Références

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Key remapping in mapped types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#key-remapping-in-mapped-types)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
