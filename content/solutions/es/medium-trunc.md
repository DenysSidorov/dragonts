---
id: 5140
title: Trunc
lang: es
level: medium
tags: template-literal
origin: ghaiklor
---

## Reto

Implementa la versión de tipos de ```Math.trunc```, que recibe una cadena o un número y devuelve su parte entera, eliminando los dígitos decimales.

Por ejemplo:

```typescript
type A = Trunc<12.34> // 12
```

## Solución

Es fácil obtener la parte de un número anterior al punto si el número es una cadena. Entonces basta con dividir la cadena por el punto y tomar la primera parte.

Gracias a los tipos literales de plantilla de TypeScript, es fácil hacerlo. Empecemos con el tipo inicial que hay que implementar:

```typescript
type Trunc<T> = any;
```

Tenemos un único parámetro de tipo, que recibe el propio número. Como hemos dicho, será fácil obtener la primera parte dividiendo la cadena, así que hay que convertir el número en cadena:

```typescript
type Trunc<T> = `${T}`;
```

Obtenemos el error «Type 'T' is not assignable to type 'string | number | bigint | boolean | null | undefined». Para corregirlo, añadimos una restricción genérica al parámetro de tipo `T` que limite las entradas a números y cadenas:

```typescript
type Trunc<T extends number | string> = `${T}`;
```

Ahora tenemos nuestro número representado como cadena. A continuación podemos usar un tipo condicional para comprobar si la cadena contiene un punto. Si lo contiene, inferimos sus partes:

```typescript
type Trunc<T extends number | string> = `${T}` extends `${infer R}.${infer _}`
  ? never
  : never;
```

Con esta comprobación podemos distinguir los casos en que hay punto y en que no lo hay.

Cuando hay punto, obtenemos la parte anterior en el parámetro de tipo `R` y podemos devolverla, ignorando la parte posterior:

```typescript
type Trunc<T extends number | string> = `${T}` extends `${infer R}.${infer _}`
  ? R
  : never;
```

¿Y qué devolvemos si la cadena no tiene punto? Significa que no hay nada que truncar, así que devolvemos el tipo de entrada sin modificar:

```typescript
type Trunc<T extends number | string> = `${T}` extends `${infer R}.${infer _}`
  ? R
  : `${T}`;
```

¡Así pasamos todas las pruebas en el momento de escribir la solución!

## Referencias

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
