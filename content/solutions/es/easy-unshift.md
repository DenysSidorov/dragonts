---
id: 3060
title: Unshift
lang: es
level: easy
tags: array
origin: ghaiklor
---

## Reto

Implementa la versión de tipos de ```Array.unshift```

Por ejemplo:

```typescript
type Result = Unshift<[1, 2], 0> // [0, 1, 2]
```

## Solución

Este tiene mucho en común con el [reto Push](./easy-push.md). Allí usamos tipos tupla variádicos para obtener todos los elementos de un array.

Aquí hacemos prácticamente lo mismo, pero en otro orden. Primero, tomemos todos los elementos del array recibido:

```typescript
type Unshift<T, U> = [...T];
```

Con este fragmento obtenemos el error de compilación «A rest element type must be an array type». Corrijámoslo añadiendo una restricción al parámetro de tipo:

```typescript
type Unshift<T extends unknown[], U> = [...T];
```

Ahora tenemos el mismo array que hemos recibido. Solo hay que añadir un elemento al principio de la tupla. Hagámoslo:

```typescript
type Unshift<T extends unknown[], U> = [U, ...T];
```

¡Así hemos creado una función «unshift» en el sistema de tipos!

## Referencias

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
