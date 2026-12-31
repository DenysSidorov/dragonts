---
id: 25170
title: Replace First
lang: es
level: medium
tags: infer array
origin: ghaiklor
---

## Reto

Implementa el tipo ReplaceFirst<T, S, R>, que sustituye por R la primera aparición de S en una tupla T. Si S no existe en T, el resultado debe ser T.

## Solución

Un reto interesante. Lo explico paso a paso.

Empezamos dividiendo `T`: inferimos el primer elemento de la lista y el resto, y comprobamos si el primero `extends` lo que queremos sustituir, que es `S`. Si el elemento buscado está al principio de la lista, lo llamamos `First` y devolvemos `[First, ...Rest]`.

```typescript
type ReplaceFirst<T extends readonly unknown[], S, R> =
  T extends [infer FI, ...infer Rest] ?
     FI extends S ? [R, ...Rest] : T
```

Esta solución sustituye la primera coincidencia, pero ¿y si el elemento buscado está en medio o al final? Entonces debemos recorrer cada elemento de forma recursiva. Cuando no está al principio, pasamos a la otra rama, la de la llamada recursiva, y damos a `ReplaceFirst` los parámetros `Rest, S, R`, para comprobar cada elemento hasta encontrar el que coincide.

```typescript
type ReplaceFirst<T extends readonly unknown[], S, R> = T extends [
  infer FI,
  ...infer Rest,
]
  ? FI extends S
    ? [R, ...Rest]
    : [FI, ...ReplaceFirst<Rest, S, R>]
  : T;
```

## Referencias

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
