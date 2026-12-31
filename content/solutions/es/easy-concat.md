---
id: 533
title: Concat
lang: es
level: easy
tags: array
origin: ghaiklor
---

## Reto

Implementa la función `Array.concat` de JavaScript en el sistema de tipos. El tipo recibe dos argumentos. El resultado debe ser un array nuevo que incluya las entradas en orden, de izquierda a derecha

Por ejemplo:

```ts
type Result = Concat<[1], [2]> // expected to be [1, 2]
```

## Solución

Al trabajar con arrays en TypeScript, los tipos tupla variádicos suelen venir al rescate en ciertas situaciones. Nos permiten usar el operador spread de forma genérica. Intentaré explicarlo, un momento.

Te muestro la implementación de la concatenación de dos arrays en JavaScript:

```js
function concat(arr1, arr2) {
  return [...arr1, ...arr2];
}
```

Podemos usar el operador spread: tomamos todo lo que hay en `arr1` y lo pegamos en otro array. Podemos hacer lo mismo con `arr2`. La idea clave es que recorre los elementos del array o la tupla y los pega en el lugar donde se usa el operador.

Los tipos tupla variádicos nos permiten modelar el mismo comportamiento en el sistema de tipos. Si queremos concatenar dos arrays genéricos, podemos devolver un array nuevo en el que ambos llevan delante el operador spread:

```ts
type Concat<T, U> = [...T, ...U];
```

Sin embargo, obtenemos el error «A rest element type must be an array type.». Vamos a corregirlo indicando al compilador que esos tipos son arrays:

```ts
type Concat<T extends unknown[], U extends unknown[]> = [...T, ...U];
```

## Referencias

- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
