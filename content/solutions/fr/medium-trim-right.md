---
id: 4803
title: Trim Right
lang: fr
level: medium
tags: template-literal
origin: ghaiklor
---

## Défi

Implémentez `TrimRight<T>`, qui prend un type chaîne exact et renvoie une nouvelle chaîne sans les espaces de fin.

Par exemple :

```ts
type Trimmed = TrimRight<'   Hello World    '> // expected to be '   Hello World'
```

## Solution

Ce défi est vraiment le même que deux autres, [Trim](./medium-trim.md) et [Trim Left](./medium-trimleft.md). Mais cette fois, il faut supprimer les espaces à droite.

Commençons comme d’habitude par le type vide à implémenter :

```typescript
type TrimRight<S extends string> = any;
```

Comment vérifier si la chaîne se termine par un espace ? Avec un type conditionnel : nous prenons le type littéral de chaîne d’entrée et ajoutons un espace à la fin :

```typescript
type TrimRight<S extends string> = S extends `${infer T} ` ? never : never;
```

Remarquez la partie `infer T`. Si la chaîne se termine vraiment par un espace, il faut prendre la partie sans cet espace. Nous inférons donc cette partie de la chaîne dans le paramètre de type `T`.

Avec la partie de la chaîne sans l’espace de droite, nous pouvons la renvoyer :

```typescript
type TrimRight<S extends string> = S extends `${infer T} ` ? T : never;
```

Mais cela ne règle le problème que pour un seul espace. Et s’il y en a plusieurs ? Pour couvrir ces cas, il faut continuer à les retirer jusqu’au dernier. On y parvient facilement en appelant le même type récursivement :

```typescript
type TrimRight<S extends string> = S extends `${infer T} `
  ? TrimRight<T>
  : never;
```

Notre type retire maintenant les espaces un à un, récursivement, jusqu’à ce qu’il n’y en ait plus. Le type conditionnel n’est alors plus satisfait et nous passons dans la branche fausse. Comme il n’y a plus d’espace à cette étape, nous pouvons y renvoyer la chaîne d’entrée sans modification :

```typescript
type TrimRight<S extends string> = S extends `${infer T} ` ? TrimRight<T> : S;
```

Je pensais que c’était la solution, mais certains tests échouent. La raison est que nous ne gérons pas les tabulations et les sauts de ligne. Déplaçons-les donc dans un type séparé, `Whitespace`, qui liste les caractères à traiter :

```typescript
type Whitespace = " " | "\n" | "\t";
```

Il suffit maintenant de remplacer le caractère écrit en dur par ce type :

```typescript
type TrimRight<S extends string> = S extends `${infer T}${Whitespace}`
  ? TrimRight<T>
  : S;
```

La solution complète, avec les deux types :

```typescript
type Whitespace = " " | "\n" | "\t";
type TrimRight<S extends string> = S extends `${infer T}${Whitespace}`
  ? TrimRight<T>
  : S;
```

## Références

- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive conditional types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
