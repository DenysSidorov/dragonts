---
id: 531
title: String to Union
lang: fr
level: medium
tags: union string
origin: ghaiklor
---

## Défi

Implémentez le type String to Union. Le type prend un argument chaîne. Le résultat doit être une union des lettres fournies

Par exemple

```ts
type Test = "123"
type Result = StringToUnion<Test> // expected to be "1" | "2" | "3"
```

## Solution

Dans ce défi, il faut parcourir chaque caractère et l’ajouter à l’union. Parcourir les caractères est facile, commençons par là. Il suffit d’inférer deux parties de la chaîne : le premier caractère et la queue :

```typescript
type StringToUnion<T extends string> = T extends `${infer C}${infer T}`
  ? never
  : never;
```

Nous obtenons ici deux paramètres de type, `C` et `T` (le caractère et la queue, respectivement). Pour continuer à parcourir les caractères, il faut appeler notre type récursivement en lui fournissant la queue :

```typescript
type StringToUnion<T extends string> = T extends `${infer C}${infer T}`
  ? StringToUnion<T>
  : never;
```

Il ne manque plus que l’union elle-même. Il faut y ajouter le premier caractère et, comme dans le cas de base `StringToUnion` renvoie `C | never`, il suffit d’ajouter une union avec `C` :

```typescript
type StringToUnion<T extends string> = T extends `${infer C}${infer T}`
  ? C | StringToUnion<T>
  : never;
```

## Références

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
