---
id: 1367
title: Remove Index Signature
lang: fr
level: medium
tags: object-keys
origin: ghaiklor
---

## Défi

Implémentez `RemoveIndexSignature<T>`, qui exclut la signature d’index des types objet.

Par exemple :

```ts
type Foo = {
  [key: string]: any
  foo(): void
}

type A = RemoveIndexSignature<Foo> // expected { foo(): void }
```

## Solution

Nous avons affaire à des objets. Je parie que nous utiliserons des types mappés plus tard. Mais pour l’instant, étudions l’énoncé et déterminons ce qui est demandé.

On nous demande de retirer les signatures d’index des types objet. À quoi ressemblent-elles ? L’opérateur `keyof` permet d’y jeter un œil.

Par exemple, avec un type « Bar », l’appel de `keyof` donne :

```typescript
type Bar = { [key: number]: any; bar(): void }; // number | “bar”
```

Intéressant : les clés ordinaires de l’objet sont représentées par des types littéraux de chaîne, tandis que la signature d’index n’est qu’un type comme `number` ou `string`.

Cela me donne l’idée de filtrer les clés qui ne sont pas des types littéraux. Mais comment vérifier si un type est littéral ? Nous pouvons nous appuyer sur la nature des ensembles et vérifier si l’un est un sous-ensemble de l’autre. Par exemple, le type littéral « foo » étend string, mais pas l’inverse : « foo » est trop étroit pour couvrir string.

```typescript
"foo" extends string // true
string extends "foo" // false
```

Utilisons cela pour créer un type qui écarte string et number et ne laisse que les types littéraux. Vérifions d’abord le cas de `string` :

```typescript
type TypeLiteralOnly<T> = string extends T ? never : never;
```

Si `T` est `string`, la condition s’évalue à `true`. Que faire si nous avons un `string` ? Nous l’ignorons en renvoyant le type `never`. Sinon, faisons la même vérification pour le type `number` :

```typescript
type TypeLiteralOnly<T> = string extends T
  ? never
  : number extends T
  ? never
  : never;
```

Et si `T` n’est ni `string` ni `number` ? C’est alors un type littéral, nous le renvoyons donc :

```typescript
type TypeLiteralOnly<T> = string extends T
  ? never
  : number extends T
  ? never
  : T;
```

Nous avons maintenant une enveloppe qui écarte la signature d’index et ne renvoie que des types littéraux. Comment l’appliquer à chaque clé ? Avec les types mappés !

Créons d’abord une copie du type :

```typescript
type RemoveIndexSignature<T> = { [P in keyof T]: T[P] };
```

En parcourant les clés, nous pouvons les renommer avec notre enveloppe. Nous appelons `TypeLiteralOnly` sur chaque clé :

```typescript
type RemoveIndexSignature<T> = { [P in keyof T as TypeLiteralOnly<P>]: T[P] };
```

Nous parcourons ainsi les clés en écartant la signature d’index et en ne gardant que les types littéraux.

```typescript
type TypeLiteralOnly<T> = string extends T
  ? never
  : number extends T
  ? never
  : T;
type RemoveIndexSignature<T> = { [P in keyof T as TypeLiteralOnly<P>]: T[P] };
```

## Références

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Key remapping via as](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#key-remapping-via-as)
