---
id: 119
title: ReplaceAll
lang: fr
level: medium
tags: template-literal
origin: ghaiklor
---

## Défi

Implémentez `ReplaceAll<S, From, To>`, qui remplace toutes les sous-chaînes `From` par `To` dans la chaîne donnée `S`

Par exemple

```ts
type replaced = ReplaceAll<'t y p e s', ' ', ''> // expected to be 'types'
```

## Solution

Cette solution s’appuie sur celle du type [`Replace`](./medium-replace.md).

La chaîne d’entrée `S` doit être divisée en trois parties : celle à gauche de `From`, le `From` lui-même, et celle à droite de `From`. Nous pouvons le faire avec les types conditionnels et l’inférence.

Une fois la chaîne inférée et ses parties connues, nous pouvons renvoyer un nouveau type littéral de gabarit construit à partir de ces parties et de notre partie `To` :

```ts
type ReplaceAll<
  S extends string,
  From extends string,
  To extends string,
> = From extends ""
  ? S
  : S extends `${infer L}${From}${infer R}`
  ? `${L}${To}${R}`
  : S;
```

Cette solution remplace une seule correspondance, alors qu’il faut les remplacer toutes. On y parvient facilement en passant la nouvelle chaîne comme paramètre au type lui-même (récursivement) :

```ts
type ReplaceAll<
  S extends string,
  From extends string,
  To extends string,
> = From extends ""
  ? S
  : S extends `${infer L}${From}${infer R}`
  ? ReplaceAll<`${L}${To}${R}`, From, To>
  : S;
```

Cependant, à l’appel récursif suivant, des caractères peuvent être remplacés de façon inattendue. Par exemple, l’appel `ReplaceAll<"fooo", "fo", "f">` mène à `foo -> fo -> f`. Il faut donc garder la trace de la chaîne déjà traitée :

```typescript
type ReplaceAll<
  S extends string,
  From extends string,
  To extends string,
  Before extends string = "",
> = From extends ""
  ? S
  : S extends `${Before}${infer L}${From}${infer R}`
  ? ReplaceAll<`${Before}${L}${To}${R}`, From, To, `${Before}${L}${To}`>
  : S;
```

## Références

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
