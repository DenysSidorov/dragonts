---
id: 191
title: Append Argument
lang: fr
level: medium
tags: arguments
origin: ghaiklor
---

## Défi

Pour un type de fonction donné `Fn` et n’importe quel type `A` (« n’importe quel » signifie ici que nous ne restreignons pas le type ; je ne parle pas du type any 😉), créez un type générique qui prend `Fn` comme premier argument, `A` comme second, et produit un type de fonction `G` identique à `Fn` mais avec l’argument `A` ajouté à la fin.

Par exemple,

```typescript
type Fn = (a: number, b: string) => number

type Result = AppendArgument<Fn, boolean> 
// expected be (a: number, b: string, x: boolean) => number
```

> Cette question est adaptée de l’[article original](https://dev.to/macsikora/advanced-typescript-exercises-question-4-495c) de [@maciejsikora](https://github.com/maciejsikora)

## Solution

Un défi intéressant ! On y trouve l’inférence de types, les types tuple variadiques, les types conditionnels : beaucoup de choses intéressantes.

Commençons par inférer les paramètres de la fonction et son type de retour. Les types conditionnels nous y aideront. Une fois les types inférés, nous pouvons renvoyer notre propre signature de fonction, qui copie pour l’instant celle d’entrée :

```ts
type AppendArgument<Fn, A> = Fn extends (args: infer P) => infer R
  ? (args: P) => R
  : never;
```

Évidemment, cette solution n’est pas encore prête. Pourquoi ? Parce que nous vérifions que `Fn` est assignable à une fonction ayant un seul paramètre `args`. Ce n’est pas toujours vrai : il peut y en avoir plusieurs, ou aucun.

Pour corriger cela, nous pouvons utiliser la décomposition des paramètres :

```ts
type AppendArgument<Fn, A> = Fn extends (...args: infer P) => infer R
  ? (args: P) => R
  : never;
```

La condition du type conditionnel s’évalue maintenant à vrai : nous passons dans la branche « true » avec le paramètre de type `P` (les paramètres de la fonction) et le paramètre de type `R` (le type de retour). Le paramètre de type `P` contient ce qu’il nous faut. Il ne reste plus qu’à construire notre nouvelle signature à partir des types inférés :

```ts
type AppendArgument<Fn, A> = Fn extends (...args: infer P) => infer R
  ? (...args: [...P]) => R
  : never;
```

Nous avons un type qui prend une fonction et en renvoie une nouvelle avec les types inférés. Nous pouvons maintenant ajouter le paramètre demandé `A` à la liste des paramètres :

```ts
type AppendArgument<Fn, A> = Fn extends (...args: infer P) => infer R
  ? (...args: [...P, A]) => R
  : never;
```

## Références

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
- [Rest parameters in function type](https://www.typescriptlang.org/docs/handbook/2/functions.html#rest-parameters-and-arguments)
