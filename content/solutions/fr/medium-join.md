---
id: 5310
title: Join
lang: fr
level: medium
tags: array
origin: ghaiklor
---

## Défi

Implémentez la version typée de Array.join : Join<T, U> prend un tableau T et une chaîne ou un nombre U, et renvoie les éléments de T reliés par U.

```ts
type Res = Join<["a", "p", "p", "l", "e"], "-">; // expected to be 'a-p-p-l-e'
type Res1 = Join<["Hello", "World"], " ">; // expected to be 'Hello World'
type Res2 = Join<["2", "2", "2"], 1>; // expected to be '21212'
type Res3 = Join<["o"], "u">; // expected to be 'o'
```

## Solution

À première vue, la solution la plus simple est d’énumérer les éléments du tuple et de renvoyer un type littéral de gabarit avec leur contenu et le séparateur.

Commençons par le type vide à implémenter :

```typescript
type Join<T, U> = any;
```

L’astuce classique pour énumérer un tuple est d’inférer son premier élément et le reste, puis de continuer par récursion. Ajoutons d’abord l’inférence :

```typescript
type Join<T, U> = T extends [infer S, ...infer R] ? never : never;
```

Ici, nous inférons la chaîne (`S`) et le reste (`R`) du tuple. Que faire de la chaîne inférée ? Il faut lui ajouter le séparateur du paramètre de type `U` :

```typescript
type Join<T, U> = T extends [infer S, ...infer R] ? `${S}${U}` : never;
```

Avec ce type, nous pouvons ajouter un séparateur au premier élément du tuple. Mais il faut le faire jusqu’à la fin, nous continuons donc à joindre le reste :

```typescript
type Join<T, U> = T extends [infer S, ...infer R]
  ? `${S}${U}${Join<R, U>}`
  : never;
```

Il manque cependant le cas où il n’y a plus d’éléments. Nous renvoyons alors une chaîne vide, pour ne rien perturber dans le résultat :

```typescript
type Join<T, U> = T extends [infer S, ...infer R]
  ? `${S}${U}${Join<R, U>}`
  : "";
```

La solution semble fonctionner, mais il y a des erreurs de compilation. Corrigeons-les avant tout. La première est « Type 'S' is not assignable to type 'string | number | bigint | boolean | null | undefined' ». La même erreur concerne le paramètre de type `U`. Nous pouvons la corriger en ajoutant des contraintes aux génériques :

```typescript
type Join<T extends string[], U extends string | number> = T extends [
  infer S,
  ...infer R,
]
  ? `${S}${U}${Join<R, U>}`
  : "";
```

Ces contraintes vérifient que les paramètres de type sont bien ce que nous attendons. Il faut maintenant dire au compilateur que les types inférés sont aussi des chaînes. Nous ajoutons donc la même construction dans le bloc de l’inférence :

```typescript
type Join<T extends string[], U extends string | number> = T extends [
  infer S extends string,
  ...infer R extends string[],
]
  ? `${S}${U}${Join<R, U>}`
  : "";
```

On y est presque, mais pas encore... Notre solution ajoute un tiret final dont nous ne voulons pas. Par exemple, en passant une pomme, on obtient :

```typescript
type R0 = Join<["a", "p", "p", "l", "e"], "-">;
// type R0 = "a-p-p-l-e-"
```

Comment le retirer ? Au lieu de mettre simplement le séparateur, vérifions s’il reste des chaînes ou non :

```typescript
type Join<T extends string[], U extends string | number> = T extends [
  infer S extends string,
  ...infer R extends string[],
]
  ? `${S}${R["length"] extends 0 ? never : never}${Join<R, U>}`
  : "";
```

Pour cela, nous regardons la propriété `length` du tuple `R`, celui qui contient le reste. Si le reste est vide, il n’y a plus rien à traiter et le séparateur est inutile :

```typescript
type Join<T extends string[], U extends string | number> = T extends [
  infer S extends string,
  ...infer R extends string[],
]
  ? `${S}${R["length"] extends 0 ? "" : never}${Join<R, U>}`
  : "";
```

Dans tous les autres cas, nous mettons le séparateur :

```typescript
type Join<T extends string[], U extends string | number> = T extends [
  infer S extends string,
  ...infer R extends string[],
]
  ? `${S}${R["length"] extends 0 ? "" : U}${Join<R, U>}`
  : "";
```

## Références

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
