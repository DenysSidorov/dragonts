---
id: 14
title: First of Array
lang: es
level: easy
tags: array
origin: ghaiklor
---

## Reto

Implementa un genérico `First<T>` que reciba un array `T` y devuelva el tipo de su primer elemento.

Por ejemplo:

```ts
type arr1 = ['a', 'b', 'c']
type arr2 = [3, 2, 1]

type head1 = First<arr1> // expected to be 'a'
type head2 = First<arr2> // expected to be 3
```

## Solución

Lo primero que se nos puede ocurrir es usar tipos de búsqueda y escribir simplemente `T[0]`:

```ts
type First<T extends any[]> = T[0];
```

Pero hay un caso límite que debemos tratar. Si pasamos un array vacío, `T[0]` no funcionará, porque no hay ningún elemento.

Por eso, antes de acceder al primer elemento del array, debemos comprobar si está vacío. Para ello podemos usar los [tipos condicionales](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html) de TypeScript.

La idea que hay detrás es bastante sencilla. Si el tipo se puede asignar al tipo de la condición, se toma la rama «true»; si no, la rama «false».

Comprobaremos si el array está vacío: si lo está, no devolvemos nada; si no, devolvemos su primer elemento:

```ts
type First<T extends any[]> = T extends [] ? never : T[0];
```

## Referencias

- [Indexed Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
