---
id: 459
title: Flatten
lang: es
level: medium
tags: array
origin: ghaiklor
---

## Reto

En este reto debes escribir un tipo que reciba un array y devuelva el tipo del array aplanado.

Por ejemplo:

```ts
type flatten = Flatten<[1, 2, [3, 4], [[[5]]]]> // [1, 2, 3, 4, 5]
```

## Solución

El caso base de este reto es un array vacío. Cuando recibimos un array vacío, devolvemos un array vacío; de todos modos ya está aplanado. En otro caso, el propio `T`:

```typescript
type Flatten<T> = T extends [] ? [] : T;
```

Pero si `T` no es un array vacío, tenemos un array con elementos o bien el propio elemento. ¿Qué hacemos cuando es un array con elementos? Hay que inferir un elemento y la cola. De momento podemos limitarnos a devolver lo inferido:

```typescript
type Flatten<T> = T extends []
  ? []
  : T extends [infer H, ...infer T]
  ? [H, T]
  : [T];
```

Por cierto, fíjate en el caso en que no es un array con elementos. Significa que no es un array, así que lo tratamos como el propio elemento y lo devolvemos envuelto en una tupla.

Conociendo la cabeza y la cola del array, podemos llamar a `Flatten` una y otra vez de forma recursiva y pasarle los elementos inferidos. Así aplanamos el elemento hasta que deja de ser un array y devolvemos el propio elemento, `[T]`:

```typescript
type Flatten<T> = T extends []
  ? []
  : T extends [infer H, ...infer T]
  ? [...Flatten<H>, ...Flatten<T>]
  : [T];
```

## Referencias

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
