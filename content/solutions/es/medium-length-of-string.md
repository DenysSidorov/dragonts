---
id: 298
title: Length of String
lang: es
level: medium
tags: template-literal
origin: ghaiklor
---

## Reto

Calcula la longitud de un literal de cadena, con el mismo comportamiento que `String#length`.

## Solución

Al principio probé con una solución trivial: acceder a la propiedad `length` mediante un tipo indexado. Pensé que quizá TypeScript era lo bastante listo para obtener el valor:

```typescript
type LengthOfString<S extends string> = S["length"];
```

Por desgracia, no. El tipo evaluado será `number`, no el tipo literal numérico. Así que hay que pensar en otra cosa.

¿Y si inferimos de forma recursiva el primer carácter y la cola de la cadena hasta que no quede ningún primer carácter? Así la propia recursión será nuestro contador. Empecemos escribiendo un tipo que infiera el primer carácter y la cola de la cadena:

```typescript
type LengthOfString<S extends string> = S extends `${infer C}${infer T}`
  ? never
  : never;
```

El parámetro de tipo `C` recibe el primer carácter de la cadena y `T`, la cola. Al llamar al propio tipo de forma recursiva con la cola, en algún momento llegaremos al caso en que no quedan caracteres:

```typescript
type LengthOfString<S extends string> = S extends `${infer C}${infer T}`
  ? LengthOfString<T>
  : never;
```

El problema es que no sabemos dónde guardar el contador. Claro que podemos añadir otro parámetro de tipo que acumule la cuenta, pero TypeScript no ofrece forma de manipular números en el sistema de tipos. Sería estupendo añadir otro parámetro de tipo e ir incrementando su valor.

En su lugar, podemos hacer que el parámetro de tipo sea una tupla de caracteres y añadirle el primer carácter en cada llamada recursiva:

```typescript
type LengthOfString<
  S extends string,
  A extends string[],
> = S extends `${infer C}${infer T}` ? LengthOfString<T, [C, ...A]> : never;
```

«Convertimos» el tipo literal de cadena en una tupla con sus caracteres, guardada en el nuevo parámetro de tipo. Cuando llegamos al caso en que no quedan caracteres (el caso base de la recursión), devolvemos la longitud de la tupla:

```typescript
type LengthOfString<
  S extends string,
  A extends string[],
> = S extends `${infer C}${infer T}`
  ? LengthOfString<T, [C, ...A]>
  : A["length"];
```

Al introducir otro parámetro de tipo hemos roto las pruebas, porque ahora nuestro tipo exige dos parámetros en lugar de uno. Corrijámoslo haciendo que ese parámetro sea por defecto una tupla vacía:

```typescript
type LengthOfString<
  S extends string,
  A extends string[] = [],
> = S extends `${infer C}${infer T}`
  ? LengthOfString<T, [C, ...A]>
  : A["length"];
```

## Referencias

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
- [Index Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
