---
id: 27958
title: CheckRepeatedTuple
lang: es
level: medium
tags: array
origin: ghaiklor
---

## Reto

Implementa el tipo `CheckRepeatedChars<T>`, que devuelve si el tipo `T` contiene miembros repetidos

Por ejemplo:

```ts
type CheckRepeatedTuple<[1, 2, 3]>   // false
type CheckRepeatedTuple<[1, 2, 1]>   // true
```

## Solución

La idea de este reto es comprobar si la tupla contiene elementos repetidos. Tenemos que sacar cada elemento y comprobar si se repite.

Se puede hacer infiriendo el primer elemento y comprobando si existe en el resto de la tupla. Así que inferimos el primer elemento, `F`, y miramos si extiende la unión `Rest[number]`.

```ts
type CheckRepeatedTuple<T extends unknown[]> = T extends [
  infer F,
  ...infer Rest,
]
  ? F extends Rest[number]
    ? true
    : false
  : false;
```

Si el primer elemento `F` existe en `Rest[number]`, está repetido, así que devolvemos `true`. Si no existe, llamamos de nuevo a `CheckRepeatedTuple` de forma recursiva con el resto de la tupla, `Rest`, para repetir el proceso de inferir el primer elemento de la tupla recibida.

```ts
type CheckRepeatedTuple<T extends unknown[]> = T extends [
  infer F,
  ...infer Rest,
]
  ? F extends Rest[number]
    ? true
    : CheckRepeatedTuple<Rest>
  : false;
```

## Referencias

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
