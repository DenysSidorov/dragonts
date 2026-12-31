---
id: 189
title: Awaited
lang: es
level: easy
tags: promise
origin: ghaiklor
---

## Reto

Si tenemos un tipo envuelto, como Promise, ¿cómo podemos obtener el tipo que hay dentro?

Por ejemplo: si tenemos `Promise<ExampleType>`, ¿cómo obtenemos ExampleType?

```ts
type ExampleType = Promise<string>

type Result = MyAwaited<ExampleType> // string
```

> Esta pregunta está adaptada del [artículo original](https://dev.to/macsikora/advanced-typescript-exercises-question-1-45k4) de [@maciejsikora](https://github.com/maciejsikora)

## Solución

Un reto bastante interesante que exige conocer una de las características más infravaloradas de TypeScript, en mi humilde opinión.

Pero antes de explicar a qué me refiero, analicemos el reto. El autor nos pide desenvolver el tipo. ¿Qué es desenvolver? Es extraer el tipo interior de otro tipo.

Lo explico con un ejemplo. Si tienes un tipo `Promise<string>`, al desenvolver el tipo `Promise` obtienes el tipo `string`. Hemos sacado el tipo interior del exterior.

Ten en cuenta que también hay que desenvolver el tipo de forma recursiva. Por ejemplo, si tienes el tipo `Promise<Promise<string>>`, debes devolver el tipo `string`.

Vamos con el reto. Empezaré por el caso más sencillo. Si nuestro tipo `Awaited` recibe `Promise<string>`, debemos devolver `string`; en caso contrario devolvemos el propio `T`, porque no es una promesa:

```ts
type Awaited<T> = T extends Promise<string> ? string : T;
```

Pero hay un problema. Así solo podemos tratar cadenas dentro de `Promise`, y necesitamos tratar cualquier caso. ¿Cómo lo hacemos? ¿Cómo obtenemos el tipo de `Promise` si no sabemos qué hay dentro?

¡Para eso TypeScript tiene la inferencia de tipos en los tipos condicionales! Puedes decirle al compilador: «oye, cuando sepas cuál es el tipo, asígnalo a mi parámetro de tipo, por favor». Puedes leer más sobre la [inferencia de tipos en tipos condicionales aquí](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-8.html#type-inference-in-conditional-types).

Ahora que conocemos la inferencia de tipos, podemos actualizar la solución. En lugar de comprobar `Promise<string>` en el tipo condicional, sustituimos `string` por `infer R`, porque no sabemos qué debe haber ahí. Lo único que sabemos es que es un `Promise<T>` con algún tipo dentro.

Cuando TypeScript averigua el tipo que hay dentro de `Promise`, lo asigna a nuestro parámetro de tipo `R`, que queda disponible en la rama «true». Justo donde lo devolvemos:

```ts
type Awaited<T> = T extends Promise<infer R> ? R : T;
```

Casi hemos terminado, pero del tipo `Promise<Promise<string>>` todavía obtenemos `Promise<string>`. Así que hay que repetir el mismo proceso de forma recursiva, y eso se consigue usando el propio tipo `Awaited`:

```ts
type Awaited<T> = T extends Promise<infer R> ? Awaited<R> : T;
```

## Referencias

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type Inference in Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
