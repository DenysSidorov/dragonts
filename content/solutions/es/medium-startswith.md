---
id: 2688
title: StartsWith
lang: es
level: medium
tags: template-literal
origin: ghaiklor
---

## Reto

Implementa `StartsWith<T, U>`, que recibe dos tipos de cadena exactos y devuelve si `T` empieza por `U`

Por ejemplo

```typescript
type a = StartsWith<'abc', 'ac'> // expected to be false
type b = StartsWith<'abc', 'ab'> // expected to be true
type c = StartsWith<'abc', 'abcd'> // expected to be false
```

## Solución

Conociendo los tipos literales de plantilla de TypeScript, la solución resulta muy evidente. Empecemos con un tipo inicial que contiene el tipo `any`:

```typescript
type StartsWith<T, U> = any;
```

Hay que comprobar si el parámetro de tipo `T` empieza por el literal de cadena de `U`. Lo haré de forma más sencilla y primero solo comprobaré si `T` es `U` con un tipo condicional:

```typescript
type StartsWith<T, U> = T extends `${U}` ? never : never;
```

Si el parámetro de tipo `T` es igual al parámetro de tipo `U`, pasamos a la rama verdadera del tipo condicional. Pero no necesitamos que sean iguales, sino comprobar si empieza por `U`. En otras palabras, no nos importa si hay algo después de `U` en nuestro tipo literal. Así que usamos ahí el tipo `any`:

```typescript
type StartsWith<T, U> = T extends `${U}${any}` ? never : never;
```

Si el tipo `T` coincide con el patrón de una cadena que empieza por `U`, devolvemos el tipo literal `true`. En caso contrario, devolvemos `false`:

```typescript
type StartsWith<T, U> = T extends `${U}${any}` ? true : false;
```

Pasan todas las pruebas, pero aún tenemos un error de compilación: «Type ‘U’ is not assignable to type ‘string | number | bigint | boolean | null | undefined’.». Se debe a que no hemos añadido al genérico una restricción que indique que `U` es una cadena. Añadámosla:

```typescript
type StartsWith<T, U extends string> = T extends `${U}${any}` ? true : false;
```

## Referencias

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html)
