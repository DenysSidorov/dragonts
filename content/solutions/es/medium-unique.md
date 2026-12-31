---
id: 5360
title: Unique
lang: es
level: medium
tags: array
origin: ghaiklor
---

## Reto

Implementa la versión de tipos de Lodash.uniq: Unique<T> recibe un array T y devuelve el array T sin valores repetidos.

```ts
type Res = Unique<[1, 1, 2, 2, 3, 3]>; // expected to be [1, 2, 3]
type Res1 = Unique<[1, 2, 3, 4, 4, 5, 6, 7]>; // expected to be [1, 2, 3, 4, 5, 6, 7]
type Res2 = Unique<[1, "a", 2, "b", 2, "a"]>; // expected to be [1, "a", 2, "b"]
type Res3 = Unique<[string, number, 1, "a", 1, string, 2, "b", 2, number]>; // expected to be [string, number, 1, "a", 2, "b"]
type Res4 = Unique<[unknown, unknown, any, any, never, never]>; // expected to be [unknown, any, never]
```

## Solución

En este reto hay que implementar en el sistema de tipos la función `.uniq()` de lodash. Nuestro tipo debe aceptar un único parámetro de tipo: una tupla de elementos. Hay que quitar los duplicados y dejar solo un conjunto de elementos únicos.

Empezaré con el tipo inicial:

```typescript
type Unique<T> = any;
```

Para comprobar si un elemento es único en la tupla, primero hay que obtenerlo. Para ello usaremos la inferencia dentro de tipos condicionales.

Pero lo haremos en orden inverso. Fíjate en el orden de los elementos únicos en el resultado esperado. Si lo hacemos como `[infer H, ...infer T]`, el resultado final no tendrá el orden correcto. Por eso tomo el último elemento de la tupla, y el resto pasa a la cabeza:

```typescript
type Unique<T> = T extends [...infer H, infer T] ? never : never;
```

Con el elemento en el parámetro de tipo `T`, ¿qué debemos comprobar? Si el elemento `T` está presente en la otra parte de la tupla, la cabeza:

```typescript
type Unique<T> = T extends [...infer H, infer T]
  ? T extends H[number]
    ? never
    : never
  : never;
```

Con el tipo condicional `T extends H[number]` podemos comprobar si el tipo `T` está en la unión de los elementos de `H`. Si está, `T` es un duplicado y hay que omitirlo. Es decir, devolvemos lo que queda en la cabeza:

```typescript
type Unique<T> = T extends [...infer H, infer T]
  ? T extends H[number]
    ? [...Unique<H>]
    : never
  : never;
```

Pero si no está en la cabeza, ¡es un elemento único! En ese caso incluimos `T` en la tupla:

```typescript
type Unique<T> = T extends [...infer H, infer T]
  ? T extends H[number]
    ? [...Unique<H>]
    : [...Unique<H>, T]
  : never;
```

El último caso es cuando el parámetro de tipo `T` no coincide con la tupla. Entonces devolvemos una tupla vacía para no romper el spread en la llamada recursiva:

```typescript
type Unique<T> = T extends [...infer H, infer T]
  ? T extends H[number]
    ? [...Unique<H>]
    : [...Unique<H>, T]
  : [];
```

Así hemos implementado un tipo que devuelve una tupla con los elementos únicos.

## Referencias

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
