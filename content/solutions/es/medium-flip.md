---
id: 4179
title: Flip
lang: es
level: medium
tags: object-keys
origin: ghaiklor
---

## Reto

Implementa el tipo de `just-flip-object`. Ejemplos:

```typescript
Flip<{ a: "x", b: "y", c: "z" }>; // {x: 'a', y: 'b', z: 'c'}
Flip<{ a: 1, b: 2, c: 3 }>; // {1: 'a', 2: 'b', 3: 'c'}
Flip<{ a: false, b: true }>; // {false: 'a', true: 'b'}
```

No hace falta admitir objetos anidados ni valores que no pueden ser claves de objeto, como los arrays

## Solución

Empecemos con el bloque básico: construimos el mismo objeto pero, en lugar de devolver el valor, devolvemos la propia clave.

```ts
type Flip<T> = { [P in keyof T]: P };
// {key: key, ...}
```

Ahora cambiemos las claves del tipo generado por sus valores usando la [sintaxis «as»](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#key-remapping-in-mapped-types):

```ts
type Flip<T> = {
  [P in keyof T as T[P] extends AllowedTypes ? T[P] : never]: P;
};
// {value: key, ...}
```

Nuestro tipo auxiliar `AllowedTypes` debe contener todos los tipos que se pueden usar como clave de un objeto. En las pruebas vemos que se pueden usar como claves string, number y boolean.

```ts
type AllowedTypes = string | number | boolean;
```

Fíjate en que todavía no pasan todas las pruebas. El motivo es que las claves de un objeto solo pueden ser de tipo cadena. Así que debemos convertir las claves en cadenas.

```ts
type Flip<T> = {
  [P in keyof T as T[P] extends AllowedTypes ? `${T[P]}` : never]: P;
};
```

## Referencias

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Key remapping in mapped types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#key-remapping-in-mapped-types)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
