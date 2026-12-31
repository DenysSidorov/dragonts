---
id: 12
title: Chainable Options
lang: fr
level: medium
tags: application
origin: ghaiklor
---

## Défi

Les options chaînables sont courantes en JavaScript. Mais une fois passé à TypeScript, savez-vous les typer correctement ?

Dans ce défi, vous devez typer un objet ou une classe, au choix, qui fournit deux fonctions : `option(key, value)` et `get()`. Avec `option`, on étend le type de la configuration actuelle avec la clé et la valeur données. Le résultat final s’obtient avec `get`.

Par exemple

```ts
declare const config: Chainable

const result = config
  .option('foo', 123)
  .option('name', 'type-challenges')
  .option('bar', { value: 'Hello World' })
  .get()

// expect the type of result to be:
interface Result {
  foo: number
  name: string
  bar: {
    value: string
  }
}
```

Vous n’avez pas besoin d’écrire de logique js/ts pour résoudre le problème, uniquement des types.

Vous pouvez supposer que `key` n’accepte que `string` et que `value` peut être n’importe quoi ; laissez-la telle quelle. La même `key` ne sera pas passée deux fois.

## Solution

C’est un défi vraiment intéressant, avec un usage concret dans le monde réel. Personnellement, je l’ai beaucoup utilisé pour implémenter différents patrons Builder.

Que nous demande l’auteur ? Il faut implémenter deux méthodes, `option(key, value)` et `get()`. Chaque nouvel appel à `option(key, value)` doit accumuler quelque part les informations de type sur `key` et `value`. L’accumulation se poursuit jusqu’à l’appel de la méthode `get()`, qui renvoie les informations accumulées sous forme de type objet.

Partons de l’interface fournie par l’auteur :

```ts
type Chainable = {
  option(key: string, value: any): any;
  get(): any;
};
```

Avant d’accumuler les informations de type, encore faut-il les obtenir. Remplaçons donc `string` dans `key` et `any` dans `value` par des paramètres de type, afin que TypeScript puisse inférer leurs types et les y assigner :

```ts
type Chainable = {
  option<K, V>(key: K, value: V): any;
  get(): any;
};
```

Bien ! Nous avons maintenant les informations de type sur `key` et `value`. TypeScript inférera `key` comme un type littéral de chaîne et `value` comme le type général. Par exemple, l’appel `option(‘foo’, 123)` donnera les types `key = ‘foo’` et `value = number`.

Nous avons l’information, mais où la stocker ? Il faut un endroit qui conserve son état entre les différents appels de méthodes. Le seul endroit possible est le type `Chainable` lui-même !

Ajoutons un nouveau paramètre de type `O` au type `Chainable`, sans oublier qu’il vaut par défaut un objet vide :

```ts
type Chainable<O = {}> = {
  option<K, V>(key: K, value: V): any;
  get(): any;
};
```

Voici la partie la plus intéressante, attention ! Nous voulons que `option(key, value)` renvoie le type `Chainable` lui-même (pour pouvoir enchaîner les appels, n’est-ce pas ?), mais avec les informations de type accumulées dans son paramètre de type. Utilisons les [types intersection](https://www.typescriptlang.org/docs/handbook/2/objects.html#intersection-types) pour ajouter les nouveaux types à l’accumulateur :

```ts
type Chainable<O = {}> = {
  option<K, V>(key: K, value: V): Chainable<O & { [P in K]: V }>;
  get(): any;
};
```

Il reste de petits détails. Nous obtenons l’erreur de compilation « Type ‘K’ is not assignable to type ‘string | number | symbol’. ». C’est parce qu’aucune contrainte sur le paramètre de type `K` n’indique qu’il doit être une `string` :

```ts
type Chainable<O = {}> = {
  option<K extends string, V>(key: K, value: V): Chainable<O & { [P in K]: V }>;
  get(): any;
};
```

Tout est prêt ! Désormais, quand on appelle la méthode `get()`, elle doit renvoyer le paramètre de type `O` de `Chainable`, qui contient les informations de type accumulées par les appels précédents à `option(key, value)` :

```ts
type Chainable<O = {}> = {
  option<K extends string, V>(key: K, value: V): Chainable<O & { [P in K]: V }>;
  get(): O;
};
```

## Références

- [Intersection Types](https://www.typescriptlang.org/docs/handbook/2/objects.html#intersection-types)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
