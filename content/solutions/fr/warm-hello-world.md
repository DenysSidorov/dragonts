---
id: 13
title: Hello, World
lang: fr
level: warm
tags: warm-up
origin: ghaiklor
---

## Défi

Bonjour, le monde !

Dans Type Challenges, nous utilisons le système de types lui-même pour faire les vérifications.

Pour ce défi, vous devez modifier le code suivant afin que les tests passent (sans erreur de types).

```ts
// expected to be string
type HelloWorld = any
```

```ts
// you should make this work
type test = Expect<Equal<HelloWorld, string>>
```

Cliquez sur le bouton `Take the Challenge` pour commencer à coder ! Amusez-vous bien !

## Solution

Ce défi est un échauffement pour se familiariser avec l’environnement, la façon de relever les défis, etc. On nous demande littéralement de mettre le type `string` à la place de `any` :

```ts
type HelloWorld = string;
```

## Références

- [Typed JavaScript at Any Scale](https://www.typescriptlang.org)
- [The TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [TypeScript for Java/C# Programmers](https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes-oop.html)
- [TypeScript for Functional Programmers](https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes-func.html)
