---
id: 11
title: Tuple to Object
lang: es
level: easy
tags: tuple
origin: ghaiklor
---

## Reto

Dado un array, transfórmalo en un tipo objeto cuyas claves y valores deben estar en el array recibido.

Por ejemplo:

```ts
const tuple = ['tesla', 'model 3', 'model X', 'model Y'] as const

type result = TupleToObject<typeof tuple> // expected { 'tesla': 'tesla', 'model 3': 'model 3', 'model X': 'model X', 'model Y': 'model Y'}
```

## Solución

Tenemos que tomar todos los valores del array y convertirlos en las claves y los valores del objeto nuevo.

Es fácil hacerlo con tipos indexados. Podemos obtener los valores de un array con la construcción `T[number]`. Con ayuda de los tipos mapeados, podemos recorrer esos valores de `T[number]` y devolver un tipo nuevo en el que la clave y el valor son el tipo de `T[number]`:

```ts
type TupleToObject<T extends readonly PropertyKey[]> = { [K in T[number]]: K };
```

## Referencias

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Indexed Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
