---
id: 2693
title: EndsWith
lang: fr
level: medium
tags: template-literal
origin: ghaiklor
---

## Défi

Implémentez `EndsWith<T, U>`, qui prend deux types chaîne exacts et indique si `T` se termine par `U`

Par exemple :

```typescript
type a = EndsWith<'abc', 'bc'> // expected to be true
type b = EndsWith<'abc', 'abc'> // expected to be true
type c = EndsWith<'abc', 'd'> // expected to be false
```

## Solution

Ce défi est classé en catégorie moyenne, mais je ne pense pas qu’il y ait sa place. Il est plutôt de niveau facile. Mais qui suis-je pour juger.

Il faut vérifier si la chaîne se termine par la chaîne indiquée. Il est clair que les types littéraux de gabarit nous seront utiles.

Commençons par le type littéral de gabarit qui représente n’importe quelle chaîne. Pour l’instant, le contenu importe peu, nous pouvons donc laisser le type `any` :

```typescript
type EndsWith<T extends string, U extends string> = T extends `${any}`
  ? never
  : never;
```

Avec cette instruction, nous disons : « compilateur, vérifie si le type littéral de chaîne `T` étend le type `any` ». Et c’est vrai, il l’étend.

Ajoutons maintenant la sous-chaîne à vérifier. Nous la passons par le paramètre de type `U` et devons vérifier si elle se trouve à la fin de la chaîne. Allons-y :

```typescript
type EndsWith<T extends string, U extends string> = T extends `${any}${U}`
  ? never
  : never;
```

Avec cette construction, nous vérifions si la chaîne étend n’importe quoi mais se termine par `U`, tout simplement. Il ne reste plus qu’à renvoyer des types littéraux booléens selon le résultat :

```typescript
type EndsWith<T extends string, U extends string> = T extends `${any}${U}`
  ? true
  : false;
```

## Références

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
