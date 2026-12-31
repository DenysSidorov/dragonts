---
id: 898
title: Includes
lang: fr
level: easy
tags: array
origin: ghaiklor
---

## Défi

Implémentez la fonction JavaScript `Array.includes` dans le système de types. Le type prend deux arguments. Le résultat doit être un booléen, `true` ou `false`.

Par exemple :

```ts
type isPillarMen = Includes<['Kars', 'Esidisi', 'Wamuu', 'Santana'], 'Dio'> // expected to be `false`
```

## Solution

Commençons par écrire le type qui accepte deux arguments : `T` (un tuple) et `U` (ce que nous cherchons).

```typescript
type Includes<T, U> = never;
```

Avant de chercher quelque chose dans un tuple, il est plus simple de le « convertir » en union. Pour cela, nous pouvons utiliser les types indexés. Si nous accédons à `T[number]`, TypeScript renvoie une union de tous les éléments de `T`. Par exemple, si vous avez `T = [1, 2, 3]`, y accéder par `T[number]` renvoie `1 | 2 | 3`.

```typescript
type Includes<T, U> = T[number];
```

Mais une erreur apparaît : « Type ‘number’ cannot be used to index type ‘T’ ». C’est parce que nous n’avons pas de contrainte sur `T`. Il faut dire à TypeScript que `T` est un tableau.

```typescript
type Includes<T extends unknown[], U> = T[number];
```

Nous avons une union d’éléments. Comment vérifier si un élément existe dans une union ? Nous pouvons utiliser le mot-clé `extends` pour vérifier si `U` est dans `T[number]` et, si oui, renvoyer true.

```typescript
type Includes<T extends unknown[], U> = U extends T[number] ? true : false;
```

## Références

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Index Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
