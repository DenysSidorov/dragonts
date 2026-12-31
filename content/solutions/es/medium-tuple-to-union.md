---
id: 10
title: Tuple to Union
lang: es
level: medium
tags: infer tuple union
origin: ghaiklor
---

## Reto

Implementa un genérico `TupleToUnion<T>` que convierta los valores de una tupla en una unión de esos valores.

Por ejemplo

```ts
type Arr = ['1', '2', '3']

type Test = TupleToUnion<Arr> // expected to be '1' | '2' | '3'
```

## Solución

Hay que tomar todos los elementos de un array y convertirlos en una unión. Por suerte, TypeScript ya tiene esto en su sistema de tipos: los [tipos de búsqueda](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-1.html#keyof-and-lookup-types).

Podemos usar la construcción `T[number]` para obtener la unión de todos los elementos de `T`:

```ts
type TupleToUnion<T> = T[number];
```

Pero obtenemos el error «Type ‘number’ cannot be used to index type ‘T’». Se debe a que no tenemos sobre `T` una restricción que diga al compilador que es un array que se puede indexar. Corrijámoslo añadiendo `extends unknown[]`:

```ts
type TupleToUnion<T extends unknown[]> = T[number];
```

## Referencias

- [Lookup Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-1.html#keyof-and-lookup-types)
