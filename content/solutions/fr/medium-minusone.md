---
id: 2257
title: MinusOne
lang: fr
level: medium
tags: math
origin: ghaiklor
---

## Défi

Étant donné un nombre (toujours positif) sous forme de type, votre type doit renvoyer ce nombre diminué de un.

Par exemple :

```ts
type Zero = MinusOne<1> // 0
type FiftyFour = MinusOne<55> // 54
```

## Solution

C’est vraiment une tâche difficile. TypeScript n’offre rien pour travailler avec les types littéraux numériques, absolument rien.

Il faut donc trouver un contournement, et je crois que ce ne sera pas une partie de plaisir. Sachez que la solution sera très bricolée et que j’ignore s’il en existe une meilleure (au moment où j’écris).

Je me suis d’abord demandé : « où avons-nous travaillé avec des types littéraux numériques sans les écrire comme tels ? ». La seule réponse que j’ai trouvée, ce sont les tuples !

Dans certains défis, nous avons travaillé avec des tuples et obtenu leur longueur par des types d’accès indexé. Vous souvenez-vous de la syntaxe ? C’était tout simple : accéder à la propriété `length` directement sur le tuple.

Je me suis donc dit que nous pouvions créer un tuple de la longueur voulue (notre nombre d’entrée) et en inférer la partie sans le dernier élément. Il suffit ensuite de prendre la longueur du tuple inféré, qui compte un élément de moins.

Commençons par le type auxiliaire qui construit un tuple de la longueur voulue. Appelons-le `Tuple` :

```typescript
type Tuple<L extends number, T extends unknown[] = []> = never;
```

Il accepte la longueur du tuple et un accumulateur temporaire qui contient le tuple lui-même. Il faut vérifier si l’accumulateur temporaire a la longueur voulue. Pour cela, nous accédons à sa propriété `length` et la comparons à cette longueur :

```typescript
type Tuple<L extends number, T extends unknown[] = []> = T["length"] extends L
  ? never
  : never;
```

Une fois le tuple de la longueur voulue obtenu, nous le renvoyons :

```typescript
type Tuple<L extends number, T extends unknown[] = []> = T["length"] extends L
  ? T
  : never;
```

Mais tant que nous ne l’avons pas, il faut le créer d’une manière ou d’une autre. Pour cela, nous utilisons la récursion et ajoutons un seul élément à l’accumulateur temporaire, jusqu’à ce qu’il contienne le nombre d’éléments voulu :

```typescript
type Tuple<L extends number, T extends unknown[] = []> = T["length"] extends L
  ? T
  : Tuple<L, [...T, unknown]>;
```

Maintenant, en appelant le type avec `5` comme paramètre, par exemple, nous obtenons un tuple de 5 éléments `unknown`. Accéder à la propriété `length` du tuple donne le type littéral numérique `5`. Exactement ce qu’il nous fallait.

Comment obtenir le type littéral numérique `4` à partir d’un tel tuple ? En inférant la partie du tuple sans son dernier élément !

```typescript
type MinusOne<T extends number> = Tuple<T> extends [...infer L, unknown]
  ? never
  : never;
```

Avec cette construction, nous obtenons dans le paramètre de type `L` un tuple sans son dernier élément `unknown`, donc plus court d’un élément.

Il ne reste plus qu’à renvoyer la valeur de type de la propriété `length` :

```typescript
type MinusOne<T extends number> = Tuple<T> extends [...infer L, unknown]
  ? L["length"]
  : never;
```

Nous avons ainsi implémenté une soustraction simple dans le système de types. Par exemple, l’appel `MinusOne<5>` donne le type littéral `4`.

```typescript
type Tuple<L extends number, T extends unknown[] = []> = T["length"] extends L
  ? T
  : Tuple<L, [...T, unknown]>;
type MinusOne<T extends number> = Tuple<T> extends [...infer L, unknown]
  ? L["length"]
  : never;
```

Notez toutefois que les versions récentes de TypeScript vérifient les appels récursifs. Honnêtement, nous ne passons donc pas les tests avec des nombres supérieurs à 50. Je ne peux donc pas vraiment dire que c’est une solution.

Si vous avez une meilleure idée, n’hésitez pas à la laisser dans les commentaires avec une explication. Merci !

## Références

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
