---
id: 5317
title: LastIndexOf
lang: es
level: medium
tags: array
origin: ghaiklor
---

## Reto

Implementa la versión de tipos de ```Array.lastIndexOf```: ```LastIndexOf<T, U>``` recibe un array ```T``` y cualquier ```U```, y devuelve el índice del último ```U``` en el array ```T```

Por ejemplo:

```typescript
type Res1 = LastIndexOf<[1, 2, 3, 2, 1], 2> // 3
type Res2 = LastIndexOf<[0, 0, 0], 2> // -1
```

## Solución

Para encontrar el último índice en la tupla, basta con recorrerla desde la derecha hasta dar con el elemento. Después, cuando hay coincidencia, tomamos su posición. Suena bastante sencillo, así que empecemos.

Como siempre, un tipo vacío para empezar:

```typescript
type LastIndexOf<T, U> = any;
```

El tipo tiene dos parámetros, `T` y `U`, donde `T` es la tupla y `U` el elemento que buscamos. Empecemos con un tipo condicional en el que inferimos dos partes de la tupla: una es el último elemento (`I`) y la otra, el resto (`R`):

```typescript
type LastIndexOf<T, U> = T extends [...infer R, infer I] ? never : never;
```

Cuando tenemos el elemento de la derecha, podemos comprobar si es igual al que buscamos. Para eso existe el tipo integrado `Equal`:

```typescript
type LastIndexOf<T, U> = T extends [...infer R, infer I]
  ? Equal<I, U> extends true
    ? never
    : never
  : never;
```

¿Qué pasa si hay coincidencia? Hemos encontrado el elemento, pero ¿cuál es su índice? Pues coincide con la longitud del resto que queda a la izquierda, ¿no? Así que podemos usar esa longitud como índice:

```typescript
type LastIndexOf<T, U> = T extends [...infer R, infer I]
  ? Equal<I, U> extends true
    ? R["length"]
    : never
  : never;
```

Si no hay coincidencia, debemos seguir buscando el índice de forma recursiva:

```typescript
type LastIndexOf<T, U> = T extends [...infer R, infer I]
  ? Equal<I, U> extends true
    ? R["length"]
    : LastIndexOf<R, U>
  : never;
```

Por último, si no se ha encontrado ninguna coincidencia, devolvemos `-1` como respuesta:

```typescript
type LastIndexOf<T, U> = T extends [...infer R, infer I]
  ? Equal<I, U> extends true
    ? R["length"]
    : LastIndexOf<R, U>
  : -1;
```

## Referencias

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
