---
id: 4260
title: AllCombinations
lang: es
level: medium
tags: union
origin: ghaiklor
---

## Reto

Implementa el tipo ```AllCombinations<S>```, que devuelve todas las combinaciones de cadenas que usan cada carácter de ```S``` como máximo una vez.

Por ejemplo:

```ts
type AllCombinations_ABC = AllCombinations<'ABC'>;
// should be '' | 'A' | 'B' | 'C' | 'AB' | 'AC' | 'BA' | 'BC' | 'CA' | 'CB' | 'ABC' | 'ACB' | 'BAC' | 'BCA' | 'CAB' | 'CBA'
```

## Solución

Resolver este me llevó un tiempo y algunas pistas de otras personas. Resulta bastante difícil en algunos puntos. Intentaré explicarlo de la forma más gradual posible, pero no puedo garantizar que todo quede bien explicado, lo siento. No dudes en comentarlo y proponer tus explicaciones y soluciones. ¡Gracias!

Tenemos que construir combinaciones de las letras. Lo primero que viene a la mente es usar una unión de caracteres, para poder enumerarlos en tipos mapeados. Para obtener una unión de caracteres a partir de la cadena, podemos mirar otra solución que tenemos aquí: [StringToUnion](./medium-string-to-union.md). No voy a entrar en detalles. Si algo no queda claro, consulta la solución de [StringToUnion](./medium-string-to-union.md).

Bien, aquí está el tipo que obtiene una unión de caracteres a partir de la cadena:

```typescript
type StringToUnion<S> = S extends `${infer C}${infer R}`
  ? C | StringToUnion<R>
  : never;

type R0 = StringToUnion<"ABCD">;
// type R0 = "A" | "B" | "C" | "D"
```

En pocas palabras, dividimos la cadena en el primer carácter y el resto. El primer carácter pasa a ser un miembro de la unión, y el resto vuelve de forma recursiva al mismo tipo. Eso nos da una unión de caracteres, justo lo que necesitamos.

Con una unión de caracteres será más fácil enumerarlos. Empecemos con el tipo vacío que hay que implementar:

```typescript
type AllCombinations<S> = any;
```

Aquí el parámetro de tipo `S` contiene la cadena con la que trabajamos. Añadamos otro parámetro de tipo para la unión de caracteres y llamémoslo `U`:

```typescript
type AllCombinations<S, U = StringToUnion<S>> = any;
```

Así, cuando se llame a nuestro tipo con la cadena en `S`, el parámetro de tipo `U` contendrá la unión de los caracteres de `S`. Veámoslo en acción:

```typescript
type R0 = AllCombinations<"ABCD">;
// type S = 'ABCD'
// type U = 'A' | 'B' | 'C' | 'D'
```

Para crear una combinación, hay que tomar un carácter de la unión y añadirle otras combinaciones. Esto continúa hasta que no quedan caracteres. Así que empezamos con un tipo condicional que comprueba si la unión está vacía. Recuerda que el tipo `StringToUnion` devuelve `never` cuando no hay caracteres. Por eso la comprobación es en realidad si el tipo es `never`:

```typescript
type AllCombinations<S, U = StringToUnion<S>> = U extends never ? never : never;
```

Si la unión está vacía, no quedan caracteres y podemos devolver una cadena vacía:

```typescript
type AllCombinations<S, U = StringToUnion<S>> = U extends never ? "" : never;
```

En caso contrario, hay que tomar un carácter de la unión y el resto de ellos. Se consigue fácilmente con tipos mapeados distributivos. Pero, para no abrumarte, añadamos de momento un tipo mapeado que simplemente devuelva el carácter:

```typescript
type AllCombinations<S, U = StringToUnion<S>> = U extends never
  ? ""
  : { [C in U]: C };
```

Con este tipo tenemos un tipo objeto cuyas claves y valores son los caracteres de la cadena. Por ejemplo:

```typescript
type R0 = AllCombinations<"ABCD">;
// type R0 = { A: "A"; } | { B: "B"; } | { C: "C"; } | { D: "D"; }
```

El compilador se queja: «Type 'U' is not assignable to type 'string | number | symbol'». Podemos corregirlo añadiendo una restricción genérica al parámetro de tipo `U`:

```typescript
type AllCombinations<S, U extends string = StringToUnion<S>> = U extends never
  ? ""
  : { [C in U]: C };
```

Ahora que tenemos una propiedad para cada carácter, podemos empezar a sustituir los caracteres sueltos por las combinaciones. En lugar de tener `C` como valor, necesitamos una cadena que empiece por `C` y siga con otras combinaciones:

```typescript
type AllCombinations<S, U extends string = StringToUnion<S>> = U extends never
  ? ""
  : { [C in U]: `${C}${AllCombinations<never, never>}` };
```

Sin embargo, al llamar de forma recursiva al tipo `AllCombinations`, he puesto dos tipos `never` como parámetros. Pensemos qué hay que poner en su lugar.

El primer parámetro de tipo, `S`, se usa como cadena de entrada, así que en este paso no nos importa, porque ya tenemos la unión de sus caracteres. El segundo parámetro de tipo son los caracteres con los que hay que trabajar. Como uno de ellos ya está colocado (`C`), hay que pasar los demás sin él. Así que excluimos `C` de la unión:

```typescript
type AllCombinations<S, U extends string = StringToUnion<S>> = U extends never
  ? ""
  : { [C in U]: `${C}${AllCombinations<never, Exclude<U, C>>}` };
```

Como `U` es una unión, debemos asegurarnos de que el tipo condicional no se distribuya sobre ella al compararla con el tipo `never`. Para ello envolvemos ambos en corchetes. De lo contrario, no comprobaría si el tipo es `never`. Puedes leer más sobre esto en otra solución: [IsNever](./medium-isnever.md).

```typescript
type AllCombinations<S, U extends string = StringToUnion<S>> = [U] extends [
  never,
]
  ? ""
  : { [C in U]: `${C}${AllCombinations<never, Exclude<U, C>>}` };
```

En este punto tenemos las combinaciones de caracteres en forma de objeto. Para volver a convertirlas en una unión, podemos usar el tipo de acceso indexado sobre el tipo objeto y obtener todo lo que hay en las claves de `U`:

```typescript
type AllCombinations<S, U extends string = StringToUnion<S>> = [U] extends [
  never,
]
  ? ""
  : { [C in U]: `${C}${AllCombinations<never, Exclude<U, C>>}` }[U];
```

De este modo no obtenemos el objeto en forma de clave y valor, sino la unión de todos sus valores, que son nuestras combinaciones.

La última pieza del rompecabezas es la cadena vacía que añadimos a nuestra unión:

```typescript
type AllCombinations<S, U extends string = StringToUnion<S>> = [U] extends [
  never,
]
  ? ""
  : "" | { [C in U]: `${C}${AllCombinations<never, Exclude<U, C>>}` }[U];
```

La solución completa, con los dos tipos, queda así:

```typescript
type StringToUnion<S> = S extends `${infer C}${infer R}`
  ? C | StringToUnion<R>
  : never;

type AllCombinations<S, U extends string = StringToUnion<S>> = [U] extends [
  never,
]
  ? ""
  : "" | { [C in U]: `${C}${AllCombinations<never, Exclude<U, C>>}` }[U];
```

## Referencias

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Distributive Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#distributive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html)
- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
