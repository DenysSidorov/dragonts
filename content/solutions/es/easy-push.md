---
id: 3057
title: Push
lang: es
level: easy
tags: array
origin: ghaiklor
---

## Reto

Implementa la versión genérica de ```Array.push```

Por ejemplo:

```typescript
type Result = Push<[1, 2], '3'> // [1, 2, '3']
```

## Solución

Este sí que es fácil. Para implementar un tipo que añada un elemento a un array hay que hacer dos cosas: primero, obtener todos los elementos del array y, segundo, añadirles uno más.

Para obtener todos los elementos de un array podemos usar tipos tupla variádicos. Devolvamos entonces un array con los mismos elementos que el tipo de entrada `T`:

```typescript
type Push<T, U> = [...T];
```

Obtenemos el error de compilación «A rest element type must be an array type». Significa que no podemos usar un tipo tupla variádico con tipos que no sean arrays. Añadamos una restricción genérica para indicar que solo trabajamos con arrays:

```typescript
type Push<T extends unknown[], U> = [...T];
```

Ahora tenemos una copia del array recibido en el parámetro de tipo `T`. Solo falta añadir un elemento de `U`:

```typescript
type Push<T extends unknown[], U> = [...T, U];
```

Así hemos implementado la operación push en el sistema de tipos.

## Referencias

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
