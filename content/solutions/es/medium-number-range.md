---
id: 8640
title: Number Range
lang: es
level: medium
tags: union number
origin: ghaiklor
---

## Reto

A veces queremos limitar el rango de los números... Por ejemplo:

```ts
type result = NumberRange<2 , 9> //  | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 
```

## Solución

Me encantan los retos relacionados con la aritmética y, a la vez, los odio. Son difíciles y se basan en rodeos. Los adoro por difíciles y los odio por basarse en rodeos.

En fin, empecemos por los números. Necesitamos una unión de números, de unos números concretos. Para obtenerla podemos usar los tipos de búsqueda. Por ejemplo, con una tupla que contenga el rango 0-5 y un tipo de búsqueda con el tipo `number`, obtenemos la unión:

```typescript
type R0 = [0, 1, 2, 3, 4, 5][number];
// R0 is 0 | 1 | 2 | 3 | 4 | 5
```

Es decir, podemos resolver el reto si tenemos una tupla con los números necesarios dentro. ¿Cómo la creamos?

Podemos empezar creando una tupla de una longitud concreta. Llamemos `Tuple` al tipo que la crea. Tendrá un único parámetro de tipo, `L`, con el que indicamos la longitud de la tupla:

```typescript
type Tuple<L extends number> = any;
```

Por ejemplo, queremos crear una tupla de longitud 2. Entonces nuestro parámetro de tipo `L` será 2. ¿Con qué hay que compararlo?

Cuando tenemos una tupla, podemos usar tipos de búsqueda para obtener la propiedad `length`, que devuelve su longitud como número. Si la longitud de la tupla es igual al parámetro de tipo `L`, ya la tenemos:

```typescript
type Tuple<L extends number> = A["length"] extends L ? never : never;
```

Añadamos a la definición un parámetro de tipo `A` (acumulador), vacío por defecto, para corregir el error de compilación que dice que `A` no está definido:

```typescript
type Tuple<L extends number, A extends never[] = []> = A["length"] extends L
  ? never
  : never;
```

Con un acumulador de longitud 0 y una longitud necesaria de 2, no cumplimos la condición. En ese caso nos llamamos de forma recursiva, añadiendo un elemento al acumulador, hasta que su longitud coincida con la necesaria:

```typescript
type Tuple<L extends number, A extends never[] = []> = A["length"] extends L
  ? never
  : Tuple<L, [...A, never]>;
```

Cuando el acumulador alcanza la longitud necesaria, se cumple la condición del tipo condicional y podemos devolverlo:

```typescript
type Tuple<L extends number, A extends never[] = []> = A["length"] extends L
  ? A
  : Tuple<L, [...A, never]>;
```

Usar el tipo es bastante sencillo. Por ejemplo, si pasamos 5 como longitud de la tupla, obtenemos 5 never:

```typescript
type R0 = Tuple<5>;
// R0 is [never, never, never, never, never]
```

Ya tenemos un tipo que crea una tupla de la longitud necesaria, rellena con el tipo `never`. Volvamos al reto.

Hay dos parámetros, inferior (L) y superior (H), que indican el mínimo y el máximo del rango:

```typescript
type NumberRange<L, H> = any;
```

Si creamos una tupla de longitud `L` rellena con `never`, obtenemos el rango 0-L, que colocamos por defecto en otro acumulador, `A`:

```typescript
type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = any;
```

Situados ya en la posición `L`, hay que empezar a rellenar la tupla con los números reales que después usaremos en la unión. Como los valores de la tupla coinciden con sus índices, podemos usar simplemente la propiedad `length` como valor:

```typescript
type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = [...A, A["length"]];
```

Así que tenemos `never` hasta `L`, y a partir de `L` los números reales. Hay que repetirlo de forma recursiva hasta llegar a la posición `H`. Comprobamos si la longitud del acumulador es igual a `H` y, si no lo es, recursión:

```typescript
type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = A["length"] extends H ? never : NumberRange<L, H, [...A, A["length"]]>;
```

En este punto tenemos una tupla con tipos `never` hasta la posición `L` y números reales hasta la posición `H`. Solo queda devolver el acumulador construido cuando su longitud coincida con `H`:

```typescript
type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = A["length"] extends H ? A : NumberRange<L, H, [...A, A["length"]]>;
```

Sin embargo, el acumulador no incluye el último elemento. Así que añadimos también el valor de `length` a la tupla:

```typescript
type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = A["length"] extends H
  ? [...A, A["length"]]
  : NumberRange<L, H, [...A, A["length"]]>;
```

Ya tenemos la tupla que necesitamos. Contiene el tipo `never` de `0` a `L` y los números de `L` a `H`. El tipo `never` se ignora en la unión, así que no nos preocupa. Solo queda usar el tipo de búsqueda con el tipo `number` para obtener la unión:

```typescript
type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = A["length"] extends H
  ? [...A, A["length"]][number]
  : NumberRange<L, H, [...A, A["length"]]>;
```

La solución completa, incluido el tipo `Tuple`:

```typescript
type Tuple<L extends number, A extends never[] = []> = A["length"] extends L
  ? A
  : Tuple<L, [...A, never]>;

type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = A["length"] extends H
  ? [...A, A["length"]][number]
  : NumberRange<L, H, [...A, A["length"]]>;
```

Lo sé, cuesta entenderlo todo a la primera. Tómate tu tiempo, vuelve a leerlo varias veces, sigue el código y lo entenderás enseguida.

## Referencias

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
