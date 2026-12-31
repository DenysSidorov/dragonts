---
id: 2
title: Get Return Type
lang: es
level: medium
tags: infer built-in
origin: ghaiklor
---

## Reto

Implementa el genérico integrado `ReturnType<T>` sin usarlo.

Por ejemplo

```ts
const fn = (v: boolean) => {
  if (v)
    return 1
  else
    return 2
}

type a = MyReturnType<typeof fn> // should be "1 | 2"
```

## Solución

La regla general para usar la [inferencia de tipos en tipos condicionales](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types) es hacerlo cuando no sabes con seguridad qué tipo debe haber. Es justo el caso de este reto: no conocemos el tipo de retorno de la función, pero debemos obtenerlo.

Tenemos una función que en el sistema de tipos se ve como `() => void`. Pero no sabemos qué debe haber en lugar de `void`. Así que sustituyámoslo por `infer R`, y esa será nuestra primera aproximación a la solución:

```ts
type MyReturnType<T> = T extends () => infer R ? R : T;
```

Si nuestro tipo `T` es asignable a la función, inferimos su tipo de retorno y lo devolvemos; si no, devolvemos el propio `T`. Bastante directo.

El problema de esta solución es que, si pasamos una función con parámetros, no será asignable a nuestro tipo `() => infer R`.

Indiquemos que podemos aceptar cualquier parámetro y que no nos importan, añadiendo `...args: any[]`:

```ts
type MyReturnType<T> = T extends (...args: any[]) => infer R ? R : T;
```

## Referencias

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
