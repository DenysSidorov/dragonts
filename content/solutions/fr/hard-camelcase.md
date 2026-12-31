---
id: 114
title: CamelCase
lang: fr
level: hard
tags: template-literal
origin: ghaiklor
---

## Défi

Implémentez `CamelCase<T>`, qui convertit une chaîne `snake_case` en `camelCase`.

Par exemple

```ts
type camelCase1 = CamelCase<'hello_world_with_types'> // expected to be 'helloWorldWithTypes'
type camelCase2 = CamelCase<'HELLO_WORLD_WITH_TYPES'> // expected to be same as previous one
```

## Solution

Il existe un motif commun pour inférer les parties de la chaîne : le tiret. Tout ce qui précède le tiret est la tête, tout ce qui le suit est la queue. Inférons ces parties.

```typescript
type CamelCase<S> = S extends `${infer H}-${infer T}` ? never : never;
```

Et si ce motif est absent ? Nous renvoyons la chaîne d’entrée sans changement.

```typescript
type CamelCase<S> = S extends `${infer H}-${infer T}` ? never : S;
```

Mais s’il est présent, il faut retirer le tiret et mettre en majuscule la première lettre de la queue. N’oublions pas non plus qu’il peut y avoir d’autres sous-chaînes à traiter : nous procédons donc récursivement.

```typescript
type CamelCase<S> = S extends `${infer H}-${infer T}`
  ? `${H}${CamelCase<Capitalize<T>>}`
  : S;
```

Le problème est que nous ne gérons pas les cas où la queue commence déjà par une majuscule. Nous pouvons corriger cela en vérifiant si la queue est assignable à la queue avec majuscule initiale.

```typescript
type CamelCase<S> = S extends `${infer H}-${infer T}`
  ? T extends Capitalize<T>
    ? never
    : `${H}${CamelCase<Capitalize<T>>}`
  : S;
```

Que faire si la queue commence déjà par une majuscule ? Il faut conserver le tiret et simplement passer cette partie. Bien sûr, là aussi récursivement.

```typescript
type CamelCase<S> = S extends `${infer H}-${infer T}`
  ? T extends Capitalize<T>
    ? `${H}-${CamelCase<T>}`
    : `${H}${CamelCase<Capitalize<T>>}`
  : S;
```

Nous avons un type capable de mettre en « camelCase » des types littéraux de gabarit. Joli !

## Références

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
