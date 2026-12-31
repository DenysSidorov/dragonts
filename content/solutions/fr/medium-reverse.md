---
id: 3192
title: Reverse
lang: fr
level: medium
tags: tuple
origin: ghaiklor
---

## Défi

Implémentez la version typée de ```Array.reverse```

Par exemple :

```typescript
type a = Reverse<['a', 'b']> // ['b', 'a']
type b = Reverse<['a', 'b', 'c']> // ['c', 'b', 'a']
```

## Solution

Inverser un tuple est plus facile qu’il n’y paraît. Il faut prendre le dernier élément du tuple et le placer en premier dans un autre. En répétant cette opération récursivement, on obtient finalement un tuple inversé.

Commençons par le type initial, que nous remplirons ensuite avec l’implémentation :

```typescript
type Reverse<T> = any;
```

Comme dit plus haut, il faut obtenir le dernier élément du tuple et le reste. Pour cela, utilisons l’inférence dans les types conditionnels :

```typescript
type Reverse<T> = T extends [...infer H, infer T] ? never : never;
```

Remarquez la décomposition dans la première partie du tuple. Avec cette construction, nous disons : « TypeScript, donne-nous tout le tuple sans le dernier élément, et assigne le dernier élément au paramètre de type `T` ». Avec le dernier élément, nous pouvons créer un nouveau tuple et y placer `T` :

```typescript
type Reverse<T> = T extends [...infer H, infer T] ? [T] : never;
```

Le dernier élément se retrouve ainsi en premier. Mais il faut appliquer la même opération aux autres éléments du tuple. On y parvient facilement en rappelant `Reverse` récursivement :

```typescript
type Reverse<T> = T extends [...infer H, infer T] ? [T, Reverse<H>] : never;
```

Mais appeler `Reverse` donne un tuple dans un tuple, et plus on l’appelle, plus on s’enfonce. Ce n’est pas ce que nous voulons : il nous faut un tuple plat. En appliquant l’opérateur de décomposition au résultat du type `Reverse`, nous pouvons l’aplatir :

```typescript
type Reverse<T> = T extends [...infer H, infer T] ? [T, ...Reverse<H>] : never;
```

Et si le paramètre de type `T` ne correspond pas au motif tête et queue ? Dans ce cas, nous renvoyons le tuple vide pour ne pas casser la décomposition :

```typescript
type Reverse<T> = T extends [...infer H, infer T] ? [T, ...Reverse<H>] : [];
```

## Références

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
