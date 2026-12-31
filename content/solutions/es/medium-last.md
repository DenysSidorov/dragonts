---
id: 15
title: Last of Array
lang: es
level: medium
tags: array
origin: ghaiklor
---

## Reto

> Para este reto se recomienda TypeScript 4.0

Implementa un genérico `Last<T>` que reciba un array `T` y devuelva su último elemento.

Por ejemplo

```ts
type arr1 = ['a', 'b', 'c']
type arr2 = [3, 2, 1]

type tail1 = Last<arr1> // expected to be 'c'
type tail2 = Last<arr2> // expected to be 1
```

## Solución

Para obtener el último elemento de un array hay que recorrer todos los elementos desde la cabeza hasta encontrarlo. Es una pista para usar [tipos tupla variádicos](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types): tenemos un array y necesitamos trabajar con sus elementos.

Conociendo los tipos tupla variádicos, la solución es bastante evidente. Hay que tomar cualquier cosa en la cabeza y el último elemento. Si lo combinamos con la [inferencia de tipos en tipos condicionales](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types), es fácil inferir el último elemento:

```ts
type Last<T extends any[]> = T extends [...infer X, infer L] ? L : never;
```

## Referencias

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
