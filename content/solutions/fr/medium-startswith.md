---
id: 2688
title: StartsWith
lang: fr
level: medium
tags: template-literal
origin: ghaiklor
---

## Défi

Implémentez `StartsWith<T, U>`, qui prend deux types chaîne exacts et indique si `T` commence par `U`

Par exemple

```typescript
type a = StartsWith<'abc', 'ac'> // expected to be false
type b = StartsWith<'abc', 'ab'> // expected to be true
type c = StartsWith<'abc', 'abcd'> // expected to be false
```

## Solution

Connaissant les types littéraux de gabarit de TypeScript, la solution devient évidente. Commençons par un type initial contenant le type `any` :

```typescript
type StartsWith<T, U> = any;
```

Il faut vérifier si le paramètre de type `T` commence par le littéral de chaîne de `U`. Faisons plus simple et vérifions d’abord si `T` est `U` avec un type conditionnel :

```typescript
type StartsWith<T, U> = T extends `${U}` ? never : never;
```

Si le paramètre de type `T` est identique au paramètre de type `U`, nous passons dans la branche vraie du type conditionnel. Mais ils n’ont pas besoin d’être égaux : il faut vérifier si `T` commence par `U`. Autrement dit, peu importe ce qui suit `U` dans notre type littéral. Utilisons donc le type `any` à cet endroit :

```typescript
type StartsWith<T, U> = T extends `${U}${any}` ? never : never;
```

Si le type `T` correspond au motif d’une chaîne commençant par `U`, nous renvoyons le type littéral `true`. Sinon, `false` :

```typescript
type StartsWith<T, U> = T extends `${U}${any}` ? true : false;
```

Tous les tests passent, mais une erreur de compilation subsiste : « Type ‘U’ is not assignable to type ‘string | number | bigint | boolean | null | undefined’. ». C’est parce qu’aucune contrainte sur le générique n’indique que `U` est une chaîne. Ajoutons-la :

```typescript
type StartsWith<T, U extends string> = T extends `${U}${any}` ? true : false;
```

## Références

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html)
