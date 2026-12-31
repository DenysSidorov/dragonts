---
id: 268
title: If
lang: es
level: easy
tags: utils
origin: ghaiklor
---

## Reto

Implementa el tipo de utilidad `If<C, T, F>`, que acepta una condición `C`, un valor `T` para el caso verdadero y un valor `F` para el caso falso. Se espera que `C` sea `true` o `false`, mientras que `T` y `F` pueden ser de cualquier tipo.

Por ejemplo:

```ts
type A = If<true, 'a', 'b'>  // expected to be 'a'
type B = If<false, 'a', 'b'> // expected to be 'b'
```

## Solución

Si no tienes claro cuándo usar los [tipos condicionales](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html) de TypeScript, es cuando necesitas una sentencia «if» sobre tipos. Justo lo que se nos pide aquí.

Si el tipo de la condición se evalúa como `true`, tomamos la rama «true»; si no, la rama «false»:

```ts
type If<C, T, F> = C extends true ? T : F;
```

Así obtenemos un error de compilación, porque intentamos asignar `C` al tipo booleano sin tener una restricción que lo indique. Vamos a corregirlo añadiendo `extends boolean` al parámetro de tipo `C`:

```ts
type If<C extends boolean, T, F> = C extends true ? T : F;
```

## Referencias

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
