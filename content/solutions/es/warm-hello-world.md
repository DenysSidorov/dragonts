---
id: 13
title: Hello, World
lang: es
level: warm
tags: warm-up
origin: ghaiklor
---

## Reto

¡Hola, mundo!

En Type Challenges usamos el propio sistema de tipos para hacer las comprobaciones.

En este reto debes cambiar el código siguiente para que las pruebas pasen (sin errores de tipos).

```ts
// expected to be string
type HelloWorld = any
```

```ts
// you should make this work
type test = Expect<Equal<HelloWorld, string>>
```

¡Pulsa el botón `Take the Challenge` para empezar a programar! ¡Que lo disfrutes!

## Solución

Este es un reto de calentamiento para familiarizarse con el entorno, con la forma de hacer los retos y demás. Literalmente, solo se nos pide poner el tipo `string` en lugar de `any`:

```ts
type HelloWorld = string;
```

## Referencias

- [Typed JavaScript at Any Scale](https://www.typescriptlang.org)
- [The TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [TypeScript for Java/C# Programmers](https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes-oop.html)
- [TypeScript for Functional Programmers](https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes-func.html)
