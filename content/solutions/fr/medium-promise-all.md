---
id: 20
title: Promise.all
lang: fr
level: medium
tags: array built-in
origin: ghaiklor
---

## Défi

Typez la fonction `PromiseAll`, qui accepte un tableau d’objets PromiseLike ; la valeur renvoyée doit être `Promise<T>`, où `T` est le tableau des résultats résolus.

```ts
const promise1 = Promise.resolve(3);
const promise2 = 42;
const promise3 = new Promise<string>((resolve, reject) => {
  setTimeout(resolve, 100, 'foo');
});

// expected to be `Promise<[number, 42, string]>`
const p = PromiseAll([promise1, promise2, promise3] as const)
```

## Solution

Un défi intéressant, à mon humble avis. Je vous l’explique pas à pas.

Commençons par la solution la plus simple : une fonction qui renvoie `Promise<T>`. Après tout, il faut renvoyer `Promise<T>`, où `T` est un tableau contenant les types des promesses résolues :

```ts
declare function PromiseAll<T>(values: T): Promise<T>;
```

Voyons maintenant comment calculer les types des promesses résolues. Partons du fait que `values` est un tableau. Indiquons-le dans nos types. Avec les [types tuple variadiques](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types), nous pouvons déplier ses types pour travailler plus facilement avec ses éléments :

```ts
declare function PromiseAll<T extends unknown[]>(values: [...T]): Promise<T>;
```

Oups, nous obtenons l’erreur de compilation « Argument of type ‘readonly [1, 2, 3]’ is not assignable to parameter of type ‘[1, 2, 3]’. ». C’est parce que nous n’attendions pas de modificateur `readonly` sur le paramètre `values`. Corrigeons cela en ajoutant le modificateur au paramètre :

```ts
declare function PromiseAll<T extends unknown[]>(
  values: readonly [...T],
): Promise<T>;
```

Notre solution fonctionne même sur l’un des tests, car il ne contient pas de promesses. Nous renvoyons `Promise<T>`, où `T` est un tableau avec les mêmes types que le paramètre `values`. Mais dès qu’une `Promise` apparaît dans `values`, tout se dérègle.

La raison est que nous ne déballons pas le type de la `Promise` et le renvoyons tel quel. Remplaçons donc `T` par un type conditionnel qui vérifie si l’élément est une `Promise`. Si oui, nous renvoyons son type intérieur, sinon le type inchangé :

```ts
declare function PromiseAll<T extends unknown[]>(
  values: readonly [...T],
): Promise<T extends Promise<infer R> ? R : T>;
```

La solution ne fonctionne toujours pas, car `T` n’est pas une union mais un tuple. Il faut donc parcourir chaque élément du tuple et vérifier si la valeur est une `Promise` ou non :

```ts
declare function PromiseAll<T extends unknown[]>(
  values: readonly [...T],
): Promise<{ [P in keyof T]: T[P] extends Promise<infer R> ? R : T[P] }>;
```

## Références

- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Index Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
