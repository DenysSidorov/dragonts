---
id: 612
title: KebabCase
lang: fr
level: medium
tags: template-literal
origin: ghaiklor
---

## Défi

Convertissez une chaîne `camelCase` ou `PascalCase` en `kebab-case`.

`FooBarBaz` -> `foo-bar-baz`

Par exemple

```ts
type FooBarBaz = KebabCase<"FooBarBaz">
const foobarbaz: FooBarBaz = "foo-bar-baz"

type DoNothing = KebabCase<"do-nothing">
const doNothing: DoNothing = "do-nothing"
```

## Solution

Ce défi a beaucoup en commun avec le défi [« CamelCase »](./hard-camelcase.md). Commençons par l’inférence : il nous faut le premier caractère et la queue.

```typescript
type KebabCase<S> = S extends `${infer C}${infer T}` ? never : never;
```

Quand il n’y a plus de motif caractère et queue, nous en avons fini avec la chaîne et il ne reste rien. Nous renvoyons donc la chaîne d’entrée sans changement.

```typescript
type KebabCase<S> = S extends `${infer C}${infer T}` ? never : S;
```

Mais si le motif est présent, il faut gérer deux cas : celui où la queue ne commence pas par une majuscule, et celui où elle commence par une majuscule. Pour le vérifier, nous pouvons utiliser le type `Uncapitalize`.

```typescript
type KebabCase<S> = S extends `${infer C}${infer T}`
  ? T extends Uncapitalize<T>
    ? never
    : never
  : S;
```

Que faire si la queue ne commence pas par une majuscule ? Nous pouvons avoir, par exemple, « Foo » ou « foo ». Nous mettons donc le premier caractère en minuscule et laissons la queue inchangée. N’oubliez pas qu’il faut continuer à appliquer le type pour traiter les autres caractères.

```typescript
type KebabCase<S> = S extends `${infer C}${infer T}`
  ? T extends Uncapitalize<T>
    ? `${Uncapitalize<C>}${KebabCase<T>}`
    : never
  : S;
```

Le dernier cas est celui où la queue commence par une majuscule, par exemple « fooBar ». Il faut mettre le premier caractère en minuscule, ajouter le tiret et continuer à traiter la queue récursivement. Inutile de mettre ici la queue en minuscule, car ce sera fait de toute façon par `Uncapitalize<C>`.

```typescript
type KebabCase<S> = S extends `${infer C}${infer T}`
  ? T extends Uncapitalize<T>
    ? `${Uncapitalize<C>}${KebabCase<T>}`
    : `${Uncapitalize<C>}-${KebabCase<T>}`
  : S;
```

## Références

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
