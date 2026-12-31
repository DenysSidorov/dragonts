---
id: 5117
title: Without
lang: es
level: medium
tags: union array
origin: ghaiklor
---

## Reto

Implementa la versión de tipos de Lodash.without: Without<T, U> recibe un array T y un número o array U, y devuelve un array sin los elementos de U.

```ts
type Res = Without<[1, 2], 1>; // expected to be [2]
type Res1 = Without<[1, 2, 4, 1, 5], [1, 2]>; // expected to be [4, 5]
type Res2 = Without<[2, 3, 2, 3, 2, 3, 2, 3], [2, 3]>; // expected to be []
```

## Solución

Este reto fue realmente interesante. Hay que implementar un tipo que pueda filtrar elementos de una tupla. Empezamos con el tipo inicial:

```typescript
type Without<T, U> = any;
```

Como hay que trabajar con elementos concretos de la tupla, uso la inferencia para obtener un elemento y el resto:

```typescript
type Without<T, U> = T extends [infer H, ...infer T] ? never : never;
```

Con un elemento de la tupla, podemos comprobar si es del tipo `U`. Lo necesitamos para decidir si añadimos el elemento al resultado o no:

```typescript
type Without<T, U> = T extends [infer H, ...infer T]
  ? H extends U
    ? never
    : never
  : never;
```

Si extiende el tipo de entrada `U`, no lo necesitamos en el tipo resultante. Así que lo omitimos y devolvemos una tupla sin él. Pero, como también hay que procesar los demás elementos, no devolvemos una tupla vacía, sino una tupla con otra llamada recursiva a `Without`:

```typescript
type Without<T, U> = T extends [infer H, ...infer T]
  ? H extends U
    ? [...Without<T, U>]
    : never
  : never;
```

Así omitimos en `T` todo lo que se haya indicado como `U`. En cambio, cuando la comprobación dice que no hay que omitir el elemento, devolvemos una tupla con él:

```typescript
type Without<T, U> = T extends [infer H, ...infer T]
  ? H extends U
    ? [...Without<T, U>]
    : [H, ...Without<T, U>]
  : never;
```

Queda por tratar el último tipo `never`. Como trabajamos con tipos tupla variádicos y los desplegamos con el operador spread, en lugar de `never` debemos devolver una tupla vacía:

```typescript
type Without<T, U> = T extends [infer H, ...infer T]
  ? H extends U
    ? [...Without<T, U>]
    : [H, ...Without<T, U>]
  : [];
```

Tenemos una solución que funciona cuando `U` es un tipo primitivo. Pero en el reto también puede ser una tupla de números. Para admitirlo, podemos ampliar el tipo `U` de `H extends U` con un tipo condicional que compruebe ese caso.

Si `U` es una tupla de números, devolvemos todos sus elementos como una unión; si no, simplemente `U`:

```typescript
type Without<T, U> = T extends [infer H, ...infer T]
  ? H extends (U extends number[] ? U[number] : U)
    ? [...Without<T, U>]
    : [H, ...Without<T, U>]
  : [];
```

¡Enhorabuena! Hemos implementado en el sistema de tipos el método `.without()` de lodash.

## Referencias

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
