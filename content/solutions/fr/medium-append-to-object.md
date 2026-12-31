---
id: 527
title: Append to Object
lang: fr
level: medium
tags: object-keys
origin: ghaiklor
---

## Défi

Implémentez un type qui ajoute un nouveau champ à l’interface. Le type prend trois arguments. Le résultat doit être un objet avec le nouveau champ.

Par exemple

```ts
type Test = { id: '1' }
type Result = AppendToObject<Test, 'value', 4> // expected to be { id: '1', value: 4 }
```

## Solution

Pour modifier des objets ou des interfaces en TypeScript, les types intersection sont généralement utiles. Ce défi ne fait pas exception. J’ai essayé d’écrire un type qui prend `T` en entier plus un objet avec la nouvelle propriété :

```typescript
type AppendToObject<T, U, V> = T & { [P in U]: V };
```

Malheureusement, cette solution ne satisfait pas les tests. Ils attendent un type plat, pas une intersection. Il faut donc renvoyer un type objet contenant toutes les propriétés plus la nôtre. Je commence par mapper les propriétés de `T` :

```typescript
type AppendToObject<T, U, V> = { [P in keyof T]: T[P] };
```

Il faut maintenant ajouter à ces propriétés de `T` notre nouvelle propriété `U`. C’est facile, voici l’astuce : rien n’empêche de passer une union à l’opérateur `in` :

```typescript
type AppendToObject<T, U, V> = { [P in keyof T | U]: T[P] };
```

Nous obtenons ainsi toutes les propriétés de `T` plus celles de `U`, exactement ce qu’il nous faut. Corrigeons de petites erreurs en ajoutant une contrainte à `U` :

```typescript
type AppendToObject<T, U extends string, V> = { [P in keyof T | U]: T[P] };
```

La seule chose que TypeScript ne sait pas encore gérer, c’est que `P` peut être absent de `T`, puisque `P` est une union de `T` et de `U`. Il faut traiter ce cas : si `P` vient de `T`, nous prenons `T[P]` ; sinon, nous passons `V` :

```typescript
type AppendToObject<T, U extends string, V> = {
  [P in keyof T | U]: P extends keyof T ? T[P] : V;
};
```

## Références

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
