---
id: 8987
title: Subsequence
lang: es
level: medium
tags: union
origin: ghaiklor
---

## Reto

Dado un array de elementos únicos, devuelve todas las subsecuencias posibles.

Una subsecuencia es una secuencia que se obtiene de un array eliminando algunos elementos, o ninguno, sin cambiar el orden de los restantes.

Por ejemplo:

```typescript
type A = Subsequence<[1, 2]> // [] | [1] | [2] | [1, 2]
```

## Solución

Este fue realmente difícil. Al resolverlo recordé otro reto bastante parecido, [Permutation](./medium-permutation.md). Allí usábamos la recursión con tipos tupla variádicos para obtener partes de una tupla. Pero centrémonos en este y resolvámoslo paso a paso.

Como siempre, empezaré con el tipo vacío que hay que implementar:

```typescript
type Subsequence<T extends any[]> = any;
```

Parece que el reto es bastante grande, así que propongo dividirlo primero en tareas más pequeñas. Con el método «divide y vencerás» será más fácil implementar el tipo.

Supongamos que tenemos una tupla con un solo elemento. Para inferir su valor, podemos usar un tipo condicional:

```typescript
type Subsequence<T extends any[]> = T extends [infer I] ? never : never;
```

Cuando el parámetro de tipo `T` contiene una tupla con un solo elemento, este se infiere en el parámetro de tipo `I`. Así obtenemos el elemento de la tupla y podemos devolverlo:

```typescript
type Subsequence<T extends any[]> = T extends [infer I] ? I : never;
```

Y cuando la tupla no tiene elementos, podemos devolver una tupla vacía:

```typescript
type Subsequence<T extends any[]> = T extends [infer I] ? I : [];
```

Con este tipo podemos tratar tuplas sin elementos o con uno solo. Pero en cuanto añadimos otro elemento a la tupla de entrada, todo se complica. Nuestro tipo condicional no admite más de un elemento, así que infiramos el resto de la tupla en el parámetro de tipo `R`:

```typescript
type Subsequence<T extends any[]> = T extends [infer I, ...infer R] ? I : [];
```

En este punto hemos dividido la tupla de entrada en un solo elemento, en el parámetro de tipo `I`, y el resto, en el parámetro de tipo `R`.

Según el enunciado, debemos devolver las subsecuencias como tuplas. Así que envolvemos el tipo devuelto `I` en una tupla:

```typescript
type Subsequence<T extends any[]> = T extends [infer I, ...infer R] ? [I] : [];
```

Sin recursión tenemos una sola subsecuencia, pero también hay que incluir las del resto de la tupla. Para ello llamamos al mismo tipo de forma recursiva con el resto, sin el elemento de `I`:

```typescript
type Subsequence<T extends any[]> = T extends [infer I, ...infer R]
  ? [I, ...Subsequence<R>]
  : [];
```

Falta añadir las demás secuencias como parte de la unión, para obtener todas las posibilidades:

```typescript
type Subsequence<T extends any[]> = T extends [infer I, ...infer R]
  ? [I, ...Subsequence<R>] | Subsequence<R>
  : [];
```

Resumamos lo que tenemos, caso por caso:

- Cuando `T` es una tupla vacía, nuestro tipo condicional no se cumple y se devuelve una tupla vacía.
- Cuando `T` es una tupla con un solo elemento, el tipo condicional se cumple. El único elemento se infiere en el parámetro de tipo `I`, mientras que `R` es una tupla vacía. Llamar al tipo de forma recursiva con la tupla vacía devuelve una tupla vacía, como se explica en el punto anterior.
- Cuando `T` tiene más de un elemento, el tipo divide la tupla en subtuplas y las pasa de forma recursiva hasta llegar a los dos casos básicos anteriores. Los resultados se reúnen en una unión.

Así hemos implementado un tipo que obtiene las subsecuencias de una tupla.

## Referencias

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
