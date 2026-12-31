---
id: 4499
title: Chunk
lang: es
level: medium
tags: tuple
origin: ghaiklor
---

## Reto

¿Conoces `lodash`? `Chunk` es una de sus funciones más útiles; vamos a implementarla. `Chunk<T, N>` acepta dos parámetros de tipo obligatorios: `T` debe ser una `tupla` y `N` debe ser un `entero >=1`

```ts
type exp1 = Chunk<[1, 2, 3], 2> // expected to be [[1, 2], [3]]
type exp2 = Chunk<[1, 2, 3], 4> // expected to be [[1, 2, 3]]
type exp3 = Chunk<[1, 2, 3], 1> // expected to be [[1], [2], [3]]
```

## Solución

Este reto fue un hueso duro de roer. Pero al final encontré una solución que, en mi humilde opinión, es fácil de entender. Empezamos con un tipo inicial que declara el contrato:

```typescript
type Chunk<T, N> = any;
```

Como necesitamos acumular trozos de la tupla, parece razonable tener un parámetro de tipo opcional `A` que acumule el trozo de tamaño `N`. Por defecto, el parámetro de tipo `A` será una tupla vacía:

```typescript
type Chunk<T, N, A extends unknown[] = []> = any;
```

Con un acumulador vacío para el trozo temporal, podemos empezar a dividir `T` en partes. Las partes son el primer elemento de la tupla y el resto:

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? never
  : never;
```

Con las partes de la tupla `T`, podemos comprobar si nuestro acumulador tiene el tamaño necesario. Para ello consultamos la propiedad `length` de su tipo. Funciona porque tenemos una restricción genérica sobre el parámetro de tipo `A` que dice que es una tupla.

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? never
    : never
  : never;
```

Si el acumulador está vacío o no tiene suficientes elementos, hay que seguir cortando `T` hasta que alcance el tamaño necesario. Para ello llamamos de forma recursiva al tipo `Chunk` con un acumulador nuevo, en el que ponemos el anterior, `A`, y el elemento `H` de `T`:

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? never
    : Chunk<T, N, [...A, H]>
  : never;
```

La recursión continúa hasta que el acumulador alcanza el tamaño `N`. Ese es justo el caso en que el acumulador `A` contiene todos los elementos y tiene el tamaño adecuado. Es nuestro primer trozo y hay que guardarlo en el resultado. Así que devolvemos una tupla nueva con el acumulador dentro:

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? [A]
    : Chunk<T, N, [...A, H]>
  : never;
```

Al hacerlo, ignoramos el resto de la tupla `T`. Por eso hay que añadir a nuestro resultado `[A]` otra llamada recursiva que vacíe el acumulador y empiece de nuevo el mismo proceso:

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? [A, Chunk<T, N>]
    : Chunk<T, N, [...A, H]>
  : never;
```

Esta magia recursiva continúa hasta que no quedan elementos en la tupla `T`. En ese caso devolvemos lo que quede en el acumulador. El motivo es que su tamaño puede ser menor que `N`, y si no lo devolviéramos perderíamos elementos.

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? [A, Chunk<T, N>]
    : Chunk<T, N, [...A, H]>
  : [A];
```

Hay otro caso en el que perdemos el elemento `H`: cuando el acumulador ya tiene el tamaño necesario, pero ignoramos el `H` inferido. Nuestros trozos pierden elementos, y eso no está bien. Para corregirlo, no debemos olvidar el elemento `H` cuando el acumulador tiene tamaño `N`:

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? [A, Chunk<[H, ...T], N>]
    : Chunk<T, N, [...A, H]>
  : [A];
```

La solución resuelve algunos casos, y eso está muy bien. Sin embargo, la llamada recursiva al tipo `Chunk` devuelve tuplas dentro de tuplas dentro de tuplas (por la recursión). Para evitarlo, añadamos el operador spread a `Chunk<[H, ...T], N>`:

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? [A, ...Chunk<[H, ...T], N>]
    : Chunk<T, N, [...A, H]>
  : [A];
```

¡Pasan todas las pruebas! Hurra... excepto el caso límite de la tupla vacía. Podemos añadir un tipo condicional que lo compruebe. Si en el caso base el acumulador resulta estar vacío, devolvemos una tupla vacía. Si no, devolvemos el acumulador, como antes:

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? [A, ...Chunk<[H, ...T], N>]
    : Chunk<T, N, [...A, H]>
  : A[number] extends never
  ? []
  : [A];
```

¡Eso es todo lo que hace falta para implementar en el sistema de tipos la función `.chunk()` de lodash!

## Referencias

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
