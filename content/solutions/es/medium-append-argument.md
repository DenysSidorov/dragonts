---
id: 191
title: Append Argument
lang: es
level: medium
tags: arguments
origin: ghaiklor
---

## Reto

Dado un tipo de función `Fn` y cualquier tipo `A` («cualquiera» significa aquí que no restringimos el tipo; no me refiero al tipo any 😉), crea un tipo genérico que reciba `Fn` como primer argumento y `A` como segundo, y produzca un tipo de función `G` igual a `Fn` pero con el argumento `A` añadido al final.

Por ejemplo,

```typescript
type Fn = (a: number, b: string) => number

type Result = AppendArgument<Fn, boolean> 
// expected be (a: number, b: string, x: boolean) => number
```

> Esta pregunta está adaptada del [artículo original](https://dev.to/macsikora/advanced-typescript-exercises-question-4-495c) de [@maciejsikora](https://github.com/maciejsikora)

## Solución

¡Un reto interesante! Hay inferencia de tipos, tipos tupla variádicos, tipos condicionales: muchas cosas interesantes.

Empezamos infiriendo los parámetros de la función y su tipo de retorno. Los tipos condicionales nos ayudarán. Una vez inferidos los tipos, podemos devolver nuestra propia firma de función, que de momento copia la de entrada:

```ts
type AppendArgument<Fn, A> = Fn extends (args: infer P) => infer R
  ? (args: P) => R
  : never;
```

Está claro que esta solución aún no está lista. ¿Por qué? Porque comprobamos que `Fn` se puede asignar a una función con un único parámetro `args`. Eso no siempre es cierto: puede haber más de un parámetro o ninguno.

Para corregirlo, podemos usar el operador spread en los parámetros:

```ts
type AppendArgument<Fn, A> = Fn extends (...args: infer P) => infer R
  ? (args: P) => R
  : never;
```

Ahora la condición del tipo condicional se evalúa como verdadera, así que pasamos a la rama «true» con el parámetro de tipo `P` (los parámetros de la función) y el parámetro de tipo `R` (el tipo de retorno). El parámetro de tipo `P` ya tiene lo que necesitamos. Solo queda construir nuestra nueva firma de función a partir de los tipos inferidos:

```ts
type AppendArgument<Fn, A> = Fn extends (...args: infer P) => infer R
  ? (...args: [...P]) => R
  : never;
```

Tenemos un tipo que recibe una función y devuelve otra nueva con los tipos inferidos. Con eso, ya podemos añadir el parámetro pedido `A` a la lista de parámetros:

```ts
type AppendArgument<Fn, A> = Fn extends (...args: infer P) => infer R
  ? (...args: [...P, A]) => R
  : never;
```

## Referencias

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
- [Rest parameters in function type](https://www.typescriptlang.org/docs/handbook/2/functions.html#rest-parameters-and-arguments)
