---
id: 3196
title: Flip Arguments
lang: es
level: medium
tags: array
origin: ghaiklor
---

## Reto

Implementa la versión de tipos de ```_.flip``` de lodash.

El tipo ```FlipArguments<T>``` requiere un tipo de función ```T``` y devuelve un tipo de función nuevo con el mismo tipo de retorno que T, pero con los parámetros invertidos.

Por ejemplo:

```typescript
type Flipped = FlipArguments<(arg0: string, arg1: number, arg2: boolean) => void> 
// (arg0: boolean, arg1: number, arg2: string) => void
```

## Solución

La solución de este reto es muy directa. Comprueba si el tipo `T` es una función y, si lo es, invierte sus argumentos.

```ts
type FlipArguments<T> = T extends (...args: [...infer P]) => infer R
  ? never
  : never;
```

Tras capturar los argumentos de la función en `P` y su tipo de retorno en `R`, invirtamos los argumentos y devolvamos lo mismo que en la expresión anterior.

```ts
type MyReverse<T extends unknown[]> = T extends [...infer F, infer S]
  ? [S, ...MyReverse<F>]
  : [];

type FlipArguments<T> = T extends (...args: [...infer P]) => infer R
  ? (...args: MyReverse<P>) => R
  : never;
```

## Referencias

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
