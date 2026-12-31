---
id: 949
title: AnyOf
lang: es
level: medium
tags: array
origin: ghaiklor
---

## Reto

Implementa en el sistema de tipos una función `any` como la de Python. El tipo recibe un array y devuelve `true` si algún elemento es verdadero. Si el array está vacío, devuelve `false`.

Por ejemplo:

```ts
type Sample1 = AnyOf<[1, "", false, [], {}]> // expected to be true.
type Sample2 = AnyOf<[0, "", false, [], {}]> // expected to be false.
```

## Solución

Cuando vi el reto, mi primera idea fue usar [tipos condicionales distributivos](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#distributive-conditional-types).

Con la sintaxis `T[number]` podemos obtener la unión de todos los elementos de la tupla. Teniendo esa unión, recorremos sus elementos y obtenemos una unión de los tipos `false` o `true`. Si todos los elementos devuelven `false`, obtenemos el tipo literal `false`. Pero basta un solo elemento que equivalga a `true` para que aparezca el tipo literal `true`. Entonces nuestra unión contendrá los tipos literales `false` y `true`, cuyo resultado es `boolean`. Comparar ese resultado con el tipo literal `false` nos dice si había algún elemento `true`.

Pero la implementación resultó ser muy rebuscada. No me gusta; mira:

```typescript
type AnyOf<T extends readonly any[], I = T[number]> = (
  I extends any ? (I extends Falsy ? false : true) : never
) extends false
  ? false
  : true;
```

Así que empecé a pensar si podíamos hacerla más mantenible. Resulta que sí. Recordemos la inferencia a partir de tipos tupla combinada con los tipos tupla variádicos. Los usamos al resolver el reto [Last](./medium-last.md), el reto [Pop](./medium-pop.md) y otros parecidos.

Empezamos infiriendo un solo elemento de la tupla y el resto de la familia:

```typescript
type AnyOf<T extends readonly any[]> = T extends [infer H, ...infer T]
  ? never
  : never;
```

¿Cómo comprobamos si el elemento inferido `H` equivale a falso? Primero podemos construir un tipo que represente los tipos que equivalen a falso. Llamémoslo `Falsy`:

```typescript
type Falsy = 0 | "" | false | [] | { [P in any]: never };
```

Con un tipo que representa esos valores, basta un tipo condicional para comprobar si `H` extiende ese tipo:

```typescript
type AnyOf<T extends readonly any[]> = T extends [infer H, ...infer T]
  ? H extends Falsy
    ? never
    : never
  : never;
```

¿Qué hacemos si el elemento equivale a falso? Significa que seguimos buscando al menos un elemento que equivalga a verdadero. Así que continuamos de forma recursiva:

```typescript
type AnyOf<T extends readonly any[]> = T extends [infer H, ...infer T]
  ? H extends Falsy
    ? AnyOf<T>
    : never
  : never;
```

Por último, en cuanto vemos que el elemento no equivale a falso, sabemos que equivale a verdadero. No tiene sentido seguir con la recursión, porque ya sabemos que existe un elemento así. Salimos de ella devolviendo el tipo literal `true`:

```typescript
type AnyOf<T extends readonly any[]> = T extends [infer H, ...infer T]
  ? H extends Falsy
    ? AnyOf<T>
    : true
  : never;
```

El último estado es el de la tupla vacía. En ese caso la inferencia no funcionará, lo que significa que no hay ningún elemento que equivalga a verdadero. Podemos devolver `false`:

```typescript
type AnyOf<T extends readonly any[]> = T extends [infer H, ...infer T]
  ? H extends Falsy
    ? AnyOf<T>
    : true
  : false;
```

Así hemos implementado la función `AnyOf` en el sistema de tipos. Como referencia, aquí está la implementación completa:

```typescript
type Falsy = 0 | "" | false | [] | { [P in any]: never };

type AnyOf<T extends readonly any[]> = T extends [infer H, ...infer T]
  ? H extends Falsy
    ? AnyOf<T>
    : true
  : false;
```

## Referencias

- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
