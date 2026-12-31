---
id: 296
title: Permutation
lang: es
level: medium
tags: union
origin: ghaiklor
---

## Reto

Implementa un tipo de permutación que transforme una unión en un array con las permutaciones de sus miembros.

```typescript
type perm = Permutation<'A' | 'B' | 'C'>; // ['A', 'B', 'C'] | ['A', 'C', 'B'] | ['B', 'A', 'C'] | ['B', 'C', 'A'] | ['C', 'A', 'B'] | ['C', 'B', 'A']
```

## Solución

Uno de mis retos favoritos. A primera vista parece muy complejo, pero no lo es.

Para entender la solución, te hablaré del [algoritmo «divide y vencerás»](https://en.wikipedia.org/wiki/Divide-and-conquer_algorithm). Si no encuentras la solución de una tarea, intenta resolver una parte de ella. En lugar de buscar las permutaciones de todos los elementos, empecemos con 0 o 1 elementos.

Si `T` recibe `never`, devolvemos el array vacío. Significa que no hay elementos y, por tanto, tampoco permutaciones: un array vacío. En caso contrario, `T` contiene un solo elemento y, como sabemos, la permutación de un solo elemento es el propio elemento. Modelémoslo con tipos condicionales:

```typescript
type Permutation<T> = T extends never ? [] : [T];
```

Con la solución anterior ya pasamos incluso una prueba: la que valida la permutación de una unión con un solo elemento. Justo como estaba previsto.

Pero ¿cómo encontramos la permutación de dos elementos? También con «divide y vencerás». Por ejemplo, queremos encontrar `Permutation<‘A’ | ‘B’>`; ¿qué hacemos? Tomamos el primer elemento, `A`, y buscamos la permutación del resto de la unión, en nuestro caso `Permutation<‘B’>`. Lo mismo con el segundo elemento, `B`: lo tomamos y buscamos `Permutation<‘A’>`. ¡Y eso es justo lo que ya sabemos hacer!

Intentaré representarlo:

```text
Permutation<‘A’ | ‘B’> -> [‘A’, ...Permutation<‘B’>] + [‘B’, ...Permutation<‘A’>] -> [‘A’, ‘B’] + [‘B’, ‘A’]
```

Así que, por muy profunda que sea la recursión, en algún momento nos detendremos en su caso base: aquel en que hay que encontrar la permutación de un solo elemento. El caso cuya respuesta ya conocemos.

Ahora bien, ¿cómo lo modelamos en el sistema de tipos? Los tipos condicionales de TypeScript son distributivos sobre las uniones. Cuando escribimos `T extends Some<T>`, donde `T` es una unión, TypeScript toma en realidad cada elemento de la unión `T` y le aplica la condición. Podemos aprovecharlo para recorrer la unión y obtener cada elemento con la construcción `T extends infer U ? U : never`. Así podremos excluir los elementos en las llamadas recursivas.

Conociendo los elementos de la unión y lo que hay que excluir en la recursión, podemos implementar nuestro «divide y vencerás». Sustituyamos el caso `[T]` por nuestro algoritmo:

```typescript
type Permutation<T> = T extends never
  ? []
  : T extends infer U
  ? [U, ...Permutation<Exclude<T, U>>]
  : [];
```

Estamos cerca de la solución. Demonios, en teoría hasta debería funcionar, pero no lo hace. ¿Qué ha fallado? Obtenemos `never` en lugar de las permutaciones. Tras investigar un poco, descubrí que hay que envolver `T` en arrays:

```typescript
type Permutation<T> = [T] extends [never]
  ? []
  : T extends infer U
  ? [U, ...Permutation<Exclude<T, U>>]
  : [];
```

Queda lo más contraintuitivo, y sinceramente todavía no entiendo qué pasa ahí. En nuestro caso, la construcción `T extends infer U` no funciona como yo esperaba. Me quedé de piedra al ver que basta con copiar el parámetro de tipo `T` en otro para resolver el problema:

```typescript
type Permutation<T, C = T> = [T] extends [never]
  ? []
  : C extends infer U
  ? [U, ...Permutation<Exclude<T, U>>]
  : [];
```

## Referencias

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
