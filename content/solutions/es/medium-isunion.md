---
id: 1097
title: IsUnion
lang: es
level: medium
tags: union
origin: ghaiklor
---

## Reto

Implementa un tipo `IsUnion` que reciba un tipo `T` y devuelva si `T` se resuelve a una unión.

Por ejemplo:

```ts
type case1 = IsUnion<string> // false
type case2 = IsUnion<string | number> // true
type case3 = IsUnion<[string | number]> // false
```

## Solución

Cuando veo retos como este, siempre me frustro. No hay una solución general que podamos usar para implementar un tipo así, ni tipos integrados o intrínsecos que sirvan.

Así que debemos ser creativos y usar lo que tenemos. Empecemos pensando en las uniones y en lo que representan.

Cuando indicas un tipo simple, por ejemplo `string`, nunca será otra cosa que `string`. En cambio, cuando indicas una unión, por ejemplo `string | number`, obtienes un conjunto de valores posibles de `string` y de `number`.

Los tipos simples no representan un conjunto de alternativas, mientras que las uniones sí. La iteración distributiva no tiene sentido con los tipos simples, pero sí con las uniones.

Y esa es la diferencia clave que nos permite detectar si el tipo es una unión. Al recorrer distributivamente un tipo `T` que no es una unión, no cambia nada. Pero cambia mucho si lo es.

TypeScript tiene una característica maravillosa: los tipos condicionales distributivos. Cuando escribes la construcción `T extends string ? true : false`, donde `T` es una unión, la condición se aplica de forma distributiva. A grandes rasgos, es como tener un tipo condicional distinto para cada elemento de la unión.

```typescript
type IsString<T> = T extends string ? true : false;

// For example, we provide type T = string | number
// It is the same as this
type IsStringDistributive = string extends string
  ? true
  : false | number extends string
  ? true
  : false;
```

¿Ves adónde quiero llegar? Si el tipo `T` es una unión, con los tipos condicionales distributivos podemos dividirla y compararla con el tipo de entrada `T`. Si son iguales, no es una unión. Pero si es una unión, no serán iguales, porque `string` no extiende `string | number` y `number` no extiende `string | number`.

¡Empecemos ya con la implementación! Primero hacemos una copia del tipo de entrada `T`, para conservar el tipo `T` sin modificaciones. Más tarde los compararemos.

```typescript
type IsUnion<T, C = T> = never;
```

Al aplicar el tipo condicional obtenemos la semántica distributiva. Dentro de la rama «true» del tipo condicional tendremos cada elemento de la unión.

```typescript
type IsUnion<T, C = T> = T extends C ? never : never;
```

Ahora, la parte más importante: comparar el elemento con el tipo de entrada original `T`. Si los tipos son iguales, no se ha aplicado ninguna iteración distributiva: no es una unión y, por tanto, `false`. En caso contrario, sí se ha aplicado y comparamos un solo elemento de la unión con la unión completa, lo que significa que es una unión y, por tanto, `true`.

```typescript
type IsUnion<T, C = T> = T extends C ? ([C] extends [T] ? false : true) : never;
```

¡Listo! Para aclararlo, te muestro qué contienen `[C]` y `[T]` en la rama «true» del tipo condicional distributivo.

Cuando pasamos algo que no es una unión, por ejemplo `string`, contienen los mismos tipos. Es decir, no es una unión y devolvemos `false`.

```typescript
[T] = [string][C] = [string];
```

Pero si pasamos una unión, por ejemplo `string | number`, contienen tipos distintos. Mientras que nuestra copia `C` contiene una tupla con una unión dentro, `T` contiene una unión de tuplas gracias a los tipos condicionales distributivos; por tanto, es una unión.

```typescript
[T] = [string] | [number]
[C] = [string | number]
```

## Referencias

- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Distributive Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#distributive-conditional-types)
- [Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-1-3.html#tuple-types)
