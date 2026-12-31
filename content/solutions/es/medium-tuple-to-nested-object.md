---
id: 3188
title: Tuple to Nested Object
lang: es
level: medium
tags: array
origin: ghaiklor
---

## Reto

Dado un tipo tupla ```T``` que solo contiene cadenas y un tipo ```U```, construye un objeto de forma recursiva.

```typescript
type a = TupleToNestedObject<['a'], string> // {a: string}
type b = TupleToNestedObject<['a', 'b'], number> // {a: {b: number}}
type c = TupleToNestedObject<[], boolean> // boolean. if the tuple is empty, just return the U type
```

## Solución

Empecemos recorriendo la tupla mediante la inferencia de su contenido.

```ts
type TupleToNestedObject<T, U> = T extends [infer F, ...infer R]
  ? never
  : never;
```

¿Y si `T` está vacío? En ese caso devolvemos el tipo `U` tal cual.

```ts
type TupleToNestedObject<T, U> = T extends [infer F, ...infer R] ? never : U;
```

Como las claves de un `object` solo pueden ser de tipo `string`, debemos comprobar si `F` es una cadena.

```ts
type TupleToNestedObject<T, U> = T extends [infer F, ...infer R]
  ? F extends string
    ? never
    : never
  : U;
```

Si `F` es de tipo `string`, creamos un `object` y recorremos de forma recursiva el resto de la tupla. Así recorremos la tupla completa y creamos objetos anidados hasta llegar a su última entrada, donde simplemente devolvemos `U` como tipo.

```ts
type TupleToNestedObject<T, U> = T extends [infer F, ...infer R]
  ? F extends string
    ? { [P in F]: TupleToNestedObject<R, U> }
    : never
  : U;
```

## Referencias

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
