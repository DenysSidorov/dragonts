---
id: 16
title: Pop
lang: es
level: medium
tags: array
origin: ghaiklor
---

## Reto

> Para este reto se recomienda TypeScript 4.0

Implementa un genérico `Pop<T>` que reciba un array `T` y devuelva un array sin su último elemento.

Por ejemplo

```ts
type arr1 = ['a', 'b', 'c', 'd']
type arr2 = [3, 2, 1]

type re1 = Pop<arr1> // expected to be ['a', 'b', 'c']
type re2 = Pop<arr2> // expected to be [3, 2]
```

**Extra**: del mismo modo, ¿puedes implementar también `Shift`, `Push` y `Unshift`?

## Solución

Hay que dividir el array en dos partes: todo desde la cabeza hasta el último elemento, y el propio último elemento. Después podemos descartar el último elemento y devolver la otra parte.

Para ello podemos usar [tipos tupla variádicos](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types). Si los combinamos con la [inferencia de tipos en tipos condicionales](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types), podemos inferir las partes necesarias:

```ts
type Pop<T extends any[]> = T extends [...infer H, infer T] ? H : never;
```

Si `T` es asignable a un tipo de array que se puede dividir en dos partes, devolvemos todo menos el último elemento; si no, `never`.

## Referencias

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
