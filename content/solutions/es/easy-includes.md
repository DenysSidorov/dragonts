---
id: 898
title: Includes
lang: es
level: easy
tags: array
origin: ghaiklor
---

## Reto

Implementa la función `Array.includes` de JavaScript en el sistema de tipos. El tipo recibe dos argumentos. El resultado debe ser un booleano, `true` o `false`.

Por ejemplo:

```ts
type isPillarMen = Includes<['Kars', 'Esidisi', 'Wamuu', 'Santana'], 'Dio'> // expected to be `false`
```

## Solución

Empezamos escribiendo el tipo que acepta dos argumentos: `T` (una tupla) y `U` (lo que buscamos).

```typescript
type Includes<T, U> = never;
```

Antes de poder buscar algo en una tupla, es más fácil «convertirla» en una unión. Para ello podemos usar tipos indexados. Si accedemos a `T[number]`, TypeScript devuelve una unión de todos los elementos de `T`. Por ejemplo, si tienes `T = [1, 2, 3]`, acceder mediante `T[number]` devuelve `1 | 2 | 3`.

```typescript
type Includes<T, U> = T[number];
```

Pero hay un error: «Type ‘number’ cannot be used to index type ‘T’». Se debe a que no tenemos ninguna restricción sobre `T`. Hay que decirle a TypeScript que `T` es un array.

```typescript
type Includes<T extends unknown[], U> = T[number];
```

Ya tenemos una unión de elementos. ¿Cómo comprobamos si un elemento existe en una unión? Podemos usar la palabra clave `extends` para comprobar si `U` está en `T[number]` y, si es así, devolver true.

```typescript
type Includes<T extends unknown[], U> = U extends T[number] ? true : false;
```

## Referencias

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Index Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
