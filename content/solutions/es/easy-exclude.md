---
id: 43
title: Exclude
lang: es
level: easy
tags: built-in
origin: ghaiklor
---

## Reto

Implementa el tipo integrado `Exclude<T, U>`

> Excluye de `T` los tipos que son asignables a `U`

Por ejemplo:

```ts
type Result = MyExclude<'a' | 'b' | 'c', 'a'> // 'b' | 'c'
```

## Solución

El detalle importante aquí es saber que los tipos condicionales de TypeScript son [distributivos](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#distributive-conditional-types).

Es decir, cuando escribes la construcción `T extends U`, donde `T` es una unión, lo que hace TypeScript en realidad es recorrer la unión `T` y aplicar la condición a cada elemento.

Por tanto, la solución es bastante directa. Comprobamos si `T` se puede asignar a `U` y, si es así, lo omitimos:

```ts
type MyExclude<T, U> = T extends U ? never : T;
```

## Referencias

- [Distributive Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#distributive-conditional-types)
