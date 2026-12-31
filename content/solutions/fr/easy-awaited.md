---
id: 189
title: Awaited
lang: fr
level: easy
tags: promise
origin: ghaiklor
---

## Défi

Si nous avons un type enveloppé, comme Promise, comment obtenir le type qui se trouve à l’intérieur ?

Par exemple : si nous avons `Promise<ExampleType>`, comment obtenir ExampleType ?

```ts
type ExampleType = Promise<string>

type Result = MyAwaited<ExampleType> // string
```

> Cette question est adaptée de l’[article original](https://dev.to/macsikora/advanced-typescript-exercises-question-1-45k4) de [@maciejsikora](https://github.com/maciejsikora)

## Solution

Un défi plutôt intéressant, qui demande de connaître l’une des fonctionnalités sous-estimées de TypeScript, à mon humble avis.

Mais avant d’expliquer ce que je veux dire, analysons le défi. L’auteur nous demande de déballer le type. Que signifie déballer ? C’est extraire le type intérieur d’un autre type.

Voici un exemple. Si vous avez un type `Promise<string>`, déballer le type `Promise` donne le type `string`. Nous avons tiré le type intérieur du type extérieur.

Notez qu’il faut aussi déballer le type récursivement. Par exemple, si vous avez le type `Promise<Promise<string>>`, vous devez renvoyer le type `string`.

Passons au défi. Je commence par le cas le plus simple. Si notre type `Awaited` reçoit `Promise<string>`, il faut renvoyer `string` ; sinon, nous renvoyons `T` lui-même, car ce n’est pas une promesse :

```ts
type Awaited<T> = T extends Promise<string> ? string : T;
```

Mais il y a un problème. Ainsi, nous ne gérons que les chaînes dans `Promise`, alors qu’il faut gérer tous les cas. Comment faire ? Comment obtenir le type de `Promise` si nous ne savons pas ce qu’elle contient ?

Pour cela, TypeScript propose l’inférence de types dans les types conditionnels ! Vous pouvez dire au compilateur : « dès que tu connais le type, assigne-le à mon paramètre de type, s’il te plaît ». Vous pouvez en lire plus sur l’[inférence de types dans les types conditionnels ici](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-8.html#type-inference-in-conditional-types).

Connaissant l’inférence de types, nous pouvons mettre à jour la solution. Au lieu de vérifier `Promise<string>` dans le type conditionnel, nous remplaçons `string` par `infer R`, car nous ne savons pas ce qui doit s’y trouver. La seule chose que nous savons, c’est que c’est un `Promise<T>` avec un type à l’intérieur.

Une fois que TypeScript a déterminé le type contenu dans `Promise`, il l’assigne à notre paramètre de type `R`, qui devient disponible dans la branche « true ». C’est exactement là que nous le renvoyons :

```ts
type Awaited<T> = T extends Promise<infer R> ? R : T;
```

Nous avons presque fini, mais le type `Promise<Promise<string>>` donne encore `Promise<string>`. Il faut donc répéter le même processus récursivement, ce que l’on obtient en utilisant le type `Awaited` lui-même :

```ts
type Awaited<T> = T extends Promise<infer R> ? Awaited<R> : T;
```

## Références

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type Inference in Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
