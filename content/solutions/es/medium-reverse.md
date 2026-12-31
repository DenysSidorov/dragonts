---
id: 3192
title: Reverse
lang: es
level: medium
tags: tuple
origin: ghaiklor
---

## Reto

Implementa la versión de tipos de ```Array.reverse```

Por ejemplo:

```typescript
type a = Reverse<['a', 'b']> // ['b', 'a']
type b = Reverse<['a', 'b', 'c']> // ['c', 'b', 'a']
```

## Solución

Invertir una tupla es más fácil de lo que parece. Hay que tomar el último elemento de la tupla y ponerlo el primero en otra. Repitiendo esta operación de forma recursiva obtenemos al final la tupla invertida.

Empezamos con el tipo inicial, que después rellenaremos con la implementación:

```typescript
type Reverse<T> = any;
```

Como hemos dicho, hay que obtener el último elemento de la tupla y el resto. Para ello aplicamos la inferencia dentro de tipos condicionales:

```typescript
type Reverse<T> = T extends [...infer H, infer T] ? never : never;
```

Fíjate en el operador spread de la primera parte de la tupla. Con esta construcción decimos: «TypeScript, danos la tupla completa sin el último elemento y asigna el último elemento al parámetro de tipo `T`». Con el último elemento podemos crear una tupla nueva y poner `T` dentro:

```typescript
type Reverse<T> = T extends [...infer H, infer T] ? [T] : never;
```

Así ponemos el último elemento en primer lugar. Pero hay que aplicar la misma operación a los demás elementos. Se consigue fácilmente llamando de nuevo a `Reverse` de forma recursiva:

```typescript
type Reverse<T> = T extends [...infer H, infer T] ? [T, Reverse<H>] : never;
```

Pero llamar a `Reverse` nos da una tupla dentro de otra y, cuanto más lo llamamos, más profundidad obtenemos. No es lo que queremos: necesitamos una tupla plana. Podemos aplanarla aplicando el operador spread al resultado del tipo `Reverse`:

```typescript
type Reverse<T> = T extends [...infer H, infer T] ? [T, ...Reverse<H>] : never;
```

¿Y si el parámetro de tipo `T` no coincide con el patrón de cabeza y cola? En ese caso devolvemos la tupla vacía para no romper el spread:

```typescript
type Reverse<T> = T extends [...infer H, infer T] ? [T, ...Reverse<H>] : [];
```

## Referencias

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
