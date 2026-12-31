---
id: 3062
title: Shift
lang: es
level: medium
tags: array
origin: ghaiklor
---

## Reto

Implementa la versión de tipos de ```Array.shift```

Por ejemplo

```typescript
type Result = Shift<[3, 2, 1]> // [2, 1]
```

## Solución

Otro reto centrado en manipular tuplas. En este caso hay que separar el elemento del principio de la tupla y la «otra» parte, la cola. Empezamos con el tipo inicial:

```typescript
type Shift<T> = any;
```

Para obtener el primer elemento de la tupla y el resto, podemos usar la inferencia dentro de tipos condicionales:

```typescript
type Shift<T> = T extends [infer _, ...infer T] ? never : never;
```

El primer elemento se llama `_` porque no nos importa. Lo que nos importa es el resto de la tupla, que es justo la tupla sin su primer elemento. Así que lo devolvemos desde la rama verdadera del tipo condicional:

```typescript
type Shift<T> = T extends [infer _, ...infer T] ? T : never;
```

Si el parámetro de tipo `T` no coincide con el patrón de cabeza y cola, devolvemos la tupla vacía, porque no hay nada que quitar:

```typescript
type Shift<T> = T extends [infer _, ...infer T] ? T : [];
```

## Referencias

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
