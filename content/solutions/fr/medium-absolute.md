---
id: 529
title: Absolute
lang: fr
level: medium
tags: math template-literal
origin: ghaiklor
---

## Défi

Implémentez le type `Absolute`, qui prend un string, number ou bigint. Le résultat doit être une chaîne contenant le nombre positif

Par exemple

```ts
type Test = -100
type Result = Absolute<Test> // expected to be "100"
```

## Solution

La façon la plus simple d’obtenir la valeur absolue d’un nombre est de le convertir en chaîne et de retirer le signe « - ». Sans plaisanter, littéralement : retirer le signe « - ».

Nous pouvons vérifier si le type contient un signe « - » dans son type littéral de gabarit. Si oui, nous inférons la partie sans le signe « - » ; sinon, nous renvoyons le type lui-même :

```typescript
type Absolute<T extends number | string | bigint> = T extends `-${infer N}`
  ? N
  : T;
```

Par exemple, si nous fournissons le type `T = “-50”`, il correspondra à `“-<N>”`, où `N` vaudra simplement « 50 ». Voilà comment cela fonctionne.

Nous voyons que certains tests échouent encore. C’est parce que nous ne renvoyons pas toujours une chaîne. Un nombre positif ne correspond pas au type littéral et est renvoyé tel quel, alors qu’il faut renvoyer une chaîne.

Corrigeons cela en enveloppant `T` dans un type littéral de gabarit :

```typescript
type Absolute<T extends number | string | bigint> = T extends `-${infer N}`
  ? N
  : `${T}`;
```

Certains tests échouent toujours. Nous ne gérons pas le cas où `T` est un nombre négatif. Un nombre ne correspond pas au type littéral de gabarit de la condition, le nombre négatif est donc renvoyé sous forme de chaîne. Pour y remédier, nous pouvons convertir le nombre en chaîne :

```typescript
type Absolute<T extends number | string | bigint> = `${T}` extends `-${infer N}`
  ? N
  : `${T}`;
```

Nous obtenons ainsi un type qui prend n’importe quel `number`, `string` ou `bigint` et le convertit en chaîne. Il infère ensuite le nombre sans le signe « - » et le renvoie, ou renvoie simplement la chaîne inchangée.

## Références

- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
