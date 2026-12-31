---
id: 2070
title: Drop Char
lang: fr
level: medium
tags: template-literal infer
origin: ghaiklor
---

## Défi

Supprimez d’une chaîne le caractère indiqué.

Par exemple :

```ts
type Butterfly = DropChar<' b u t t e r f l y ! ', ' '> // 'butterfly!'
```

## Solution

Pour résoudre ce défi, il faut connaître les types littéraux de gabarit. Vous pouvez [en lire plus](https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html) dans le manuel TypeScript.

Avec les types littéraux de gabarit, nous pouvons inférer les parties voulues de la chaîne et vérifier qu’elles sont ce que nous attendons. Commençons par le cas le plus simple : inférer la partie gauche et la partie droite de la chaîne. Le séparateur entre elles est le caractère recherché lui-même.

```typescript
type DropChar<S, C> = S extends `${infer L}${C}${infer R}` ? never : never;
```

Avec cette notation, nous obtenons l’erreur de compilation « Type ‘C’ is not assignable to type ‘string | number | bigint | boolean | null | undefined’. ». Une contrainte générique la corrige.

```typescript
type DropChar<S, C extends string> = S extends `${infer L}${C}${infer R}`
  ? never
  : never;
```

On voit clairement que nous avons toutes les parties, avec le caractère de `C` entre elles. Comme il faut retirer `C`, nous renvoyons les parties gauche et droite sans lui.

```typescript
type DropChar<S, C extends string> = S extends `${infer L}${C}${infer R}`
  ? `${L}${R}`
  : never;
```

Nous avons ainsi supprimé un caractère de la chaîne. Pour supprimer les autres, il faut continuer en appelant le type récursivement.

```typescript
type DropChar<S, C extends string> = S extends `${infer L}${C}${infer R}`
  ? DropChar<`${L}${R}`, C>
  : never;
```

Nous avons couvert tous les cas, sauf celui où le motif recherché est absent. Dans ce cas, nous renvoyons simplement la chaîne d’entrée.

```typescript
type DropChar<S, C extends string> = S extends `${infer L}${C}${infer R}`
  ? DropChar<`${L}${R}`, C>
  : S;
```

## Références

- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
