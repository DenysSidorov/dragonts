---
id: 1367
title: Remove Index Signature
lang: es
level: medium
tags: object-keys
origin: ghaiklor
---

## Reto

Implementa `RemoveIndexSignature<T>`, que excluye la firma de índice de los tipos objeto.

Por ejemplo:

```ts
type Foo = {
  [key: string]: any
  foo(): void
}

type A = RemoveIndexSignature<Foo> // expected { foo(): void }
```

## Solución

Aquí tratamos con objetos. Apuesto a que después usaremos tipos mapeados. Pero, de momento, analicemos el enunciado y averigüemos qué se nos pide.

Se nos pide eliminar las firmas de índice de los tipos objeto. ¿Qué aspecto tienen? Podemos echarles un vistazo con el operador `keyof`.

Por ejemplo, si tenemos un tipo «Bar» y le aplicamos `keyof`, obtenemos:

```typescript
type Bar = { [key: number]: any; bar(): void }; // number | “bar”
```

Interesante: resulta que las claves normales del objeto se representan como tipos literales de cadena, mientras que la firma de índice es solo un tipo como `number` o `string`.

Eso me lleva a la idea de que hay que filtrar las claves que no sean tipos literales. Pero ¿cómo comprobamos si un tipo es literal? Podemos usar la naturaleza de los conjuntos y comprobar si uno es subconjunto de otro. Por ejemplo, el tipo literal «foo» extiende string, pero no al revés: «foo» es demasiado concreto para abarcar todo string.

```typescript
"foo" extends string // true
string extends "foo" // false
```

Usémoslo para crear un tipo que descarte string y number y deje solo los tipos literales. Primero comprobemos el caso de `string`:

```typescript
type TypeLiteralOnly<T> = string extends T ? never : never;
```

Si `T` es `string`, la condición se evalúa como `true`. ¿Qué hacemos si tenemos un `string`? Lo omitimos devolviendo el tipo `never`. En caso contrario, comprobemos lo mismo con el tipo `number`:

```typescript
type TypeLiteralOnly<T> = string extends T
  ? never
  : number extends T
  ? never
  : never;
```

¿Y si `T` no es ni `string` ni `number`? Significa que tenemos un tipo literal, así que lo devolvemos:

```typescript
type TypeLiteralOnly<T> = string extends T
  ? never
  : number extends T
  ? never
  : T;
```

Ya tenemos un envoltorio que descarta la firma de índice y devuelve solo tipos literales. ¿Cómo lo aplicamos a cada clave? ¡Con tipos mapeados!

Primero creemos una copia del tipo:

```typescript
type RemoveIndexSignature<T> = { [P in keyof T]: T[P] };
```

Mientras recorremos las claves, podemos transformarlas con nuestro envoltorio. Llamamos a `TypeLiteralOnly` en cada clave:

```typescript
type RemoveIndexSignature<T> = { [P in keyof T as TypeLiteralOnly<P>]: T[P] };
```

Así recorremos las claves descartando la firma de índice y dejando solo los tipos literales.

```typescript
type TypeLiteralOnly<T> = string extends T
  ? never
  : number extends T
  ? never
  : T;
type RemoveIndexSignature<T> = { [P in keyof T as TypeLiteralOnly<P>]: T[P] };
```

## Referencias

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Key remapping via as](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#key-remapping-via-as)
