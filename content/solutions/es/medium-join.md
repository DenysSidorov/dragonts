---
id: 5310
title: Join
lang: es
level: medium
tags: array
origin: ghaiklor
---

## Reto

Implementa la versión de tipos de Array.join: Join<T, U> recibe un array T y una cadena o número U, y devuelve los elementos de T unidos con U.

```ts
type Res = Join<["a", "p", "p", "l", "e"], "-">; // expected to be 'a-p-p-l-e'
type Res1 = Join<["Hello", "World"], " ">; // expected to be 'Hello World'
type Res2 = Join<["2", "2", "2"], 1>; // expected to be '21212'
type Res3 = Join<["o"], "u">; // expected to be 'o'
```

## Solución

A primera vista, la solución más fácil es enumerar los elementos de la tupla y devolver un tipo literal de plantilla con su contenido y el separador.

Empecemos con el tipo vacío que hay que implementar:

```typescript
type Join<T, U> = any;
```

El truco clásico para enumerar una tupla es inferir su primer elemento y el resto, y seguir con recursión. Añadamos primero la inferencia:

```typescript
type Join<T, U> = T extends [infer S, ...infer R] ? never : never;
```

Aquí inferimos la cadena (`S`) y el resto (`R`) de la tupla. ¿Qué hacemos con la cadena inferida? Hay que añadirle detrás el separador del parámetro de tipo `U`:

```typescript
type Join<T, U> = T extends [infer S, ...infer R] ? `${S}${U}` : never;
```

Con este tipo podemos añadir un separador al primer elemento de la tupla. Pero hay que hacerlo hasta el final, así que seguimos uniendo el resto:

```typescript
type Join<T, U> = T extends [infer S, ...infer R]
  ? `${S}${U}${Join<R, U>}`
  : never;
```

Sin embargo, falta el caso en que ya no quedan elementos. Entonces devolvemos una cadena vacía, para que no altere el resultado:

```typescript
type Join<T, U> = T extends [infer S, ...infer R]
  ? `${S}${U}${Join<R, U>}`
  : "";
```

Parece una solución que funciona, pero hay algunos errores de compilación. Corrijámoslos antes de nada. El primero es «Type 'S' is not assignable to type 'string | number | bigint | boolean | null | undefined'». El mismo error se aplica al parámetro de tipo `U`. Podemos corregirlo añadiendo restricciones a los genéricos:

```typescript
type Join<T extends string[], U extends string | number> = T extends [
  infer S,
  ...infer R,
]
  ? `${S}${U}${Join<R, U>}`
  : "";
```

Estas restricciones comprueban si los parámetros de tipo son lo que esperamos. Ahora hay que decirle al compilador que los tipos que inferimos también son cadenas. Para ello añadimos la misma construcción en el bloque de la inferencia:

```typescript
type Join<T extends string[], U extends string | number> = T extends [
  infer S extends string,
  ...infer R extends string[],
]
  ? `${S}${U}${Join<R, U>}`
  : "";
```

Muy cerca, pero todavía no... Nuestra solución añade un guion final que no necesitamos. Por ejemplo, si pasamos una manzana obtenemos:

```typescript
type R0 = Join<["a", "p", "p", "l", "e"], "-">;
// type R0 = "a-p-p-l-e-"
```

¿Cómo lo quitamos? En lugar de poner sin más el separador, comprobemos si quedan cadenas o no:

```typescript
type Join<T extends string[], U extends string | number> = T extends [
  infer S extends string,
  ...infer R extends string[],
]
  ? `${S}${R["length"] extends 0 ? never : never}${Join<R, U>}`
  : "";
```

Para ello miramos el `length` de la tupla `R`, justo donde se guarda el resto. Si el resto está vacío, no queda nada por procesar y no hace falta separador:

```typescript
type Join<T extends string[], U extends string | number> = T extends [
  infer S extends string,
  ...infer R extends string[],
]
  ? `${S}${R["length"] extends 0 ? "" : never}${Join<R, U>}`
  : "";
```

En todos los demás casos ponemos el separador:

```typescript
type Join<T extends string[], U extends string | number> = T extends [
  infer S extends string,
  ...infer R extends string[],
]
  ? `${S}${R["length"] extends 0 ? "" : U}${Join<R, U>}`
  : "";
```

## Referencias

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
