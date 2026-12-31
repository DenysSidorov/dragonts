---
id: 3312
title: Parameters
lang: es
level: easy
tags: infer tuple built-in
origin: ghaiklor
---

## Reto

Implementa el genérico integrado Parameters<T> sin usarlo.

Por ejemplo:

```ts
const foo = (arg1: string, arg2: number): void => {}

type FunctionParamsType = MyParameters<typeof foo> // [arg1: string, arg2: number]
```

## Solución

Este reto nos pide obtener una parte de la información de una función: en concreto, sus parámetros. Empecemos declarando un tipo que acepte un tipo genérico `T`, del que sacaremos los parámetros:

```typescript
type MyParameters<T> = any;
```

Ahora bien, ¿cuál es la forma correcta de «obtener un tipo que todavía no conocemos»? ¡Con la inferencia! Pero antes de usarla, empecemos con un tipo condicional sencillo que reconozca la función:

```typescript
type MyParameters<T> = T extends (...args: any[]) => any ? never : never;
```

Aquí comprobamos si el tipo `T` coincide con una función con cualesquiera argumentos y cualquier tipo de retorno. Ahora podemos sustituir `any[]` en la lista de parámetros por la inferencia:

```typescript
type MyParameters<T> = T extends (...args: infer P) => any ? never : never;
```

De este modo, el compilador de TypeScript infiere la lista de parámetros de la función y la asigna al tipo `P`. Solo queda devolver el tipo desde la rama:

```typescript
type MyParameters<T> = T extends (...args: infer P) => any ? P : never;
```

## Referencias

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
