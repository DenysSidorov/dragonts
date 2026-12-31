---
id: 5317
title: LastIndexOf
lang: fr
level: medium
tags: array
origin: ghaiklor
---

## Défi

Implémentez la version typée de ```Array.lastIndexOf``` : ```LastIndexOf<T, U>``` prend un tableau ```T``` et un ```U``` quelconque, et renvoie l’index du dernier ```U``` dans le tableau ```T```

Par exemple :

```typescript
type Res1 = LastIndexOf<[1, 2, 3, 2, 1], 2> // 3
type Res2 = LastIndexOf<[0, 0, 0], 2> // -1
```

## Solution

Pour trouver le dernier index dans le tuple, il suffit de le parcourir depuis la droite jusqu’à trouver l’élément. Ensuite, on prend la position de la correspondance. Cela semble assez simple, alors allons-y.

Comme d’habitude, un type vide pour commencer :

```typescript
type LastIndexOf<T, U> = any;
```

Le type a deux paramètres, `T` et `U`, où `T` est le tuple et `U` l’élément recherché. Commençons par un type conditionnel où nous inférons deux parties du tuple : le dernier élément (`I`) et le reste (`R`) :

```typescript
type LastIndexOf<T, U> = T extends [...infer R, infer I] ? never : never;
```

Une fois l’élément de droite obtenu, nous pouvons vérifier s’il est égal à celui que nous cherchons. Pour cela, il existe le type intégré `Equal` :

```typescript
type LastIndexOf<T, U> = T extends [...infer R, infer I]
  ? Equal<I, U> extends true
    ? never
    : never
  : never;
```

Que se passe-t-il s’il y a correspondance ? L’élément est trouvé, mais quel est son index ? Eh bien, il est égal à la longueur du reste à gauche, n’est-ce pas ? Nous pouvons donc utiliser cette longueur comme index :

```typescript
type LastIndexOf<T, U> = T extends [...infer R, infer I]
  ? Equal<I, U> extends true
    ? R["length"]
    : never
  : never;
```

Sans correspondance, il faut continuer à chercher l’index récursivement :

```typescript
type LastIndexOf<T, U> = T extends [...infer R, infer I]
  ? Equal<I, U> extends true
    ? R["length"]
    : LastIndexOf<R, U>
  : never;
```

Enfin, si aucune correspondance n’a été trouvée, nous renvoyons `-1` :

```typescript
type LastIndexOf<T, U> = T extends [...infer R, infer I]
  ? Equal<I, U> extends true
    ? R["length"]
    : LastIndexOf<R, U>
  : -1;
```

## Références

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
