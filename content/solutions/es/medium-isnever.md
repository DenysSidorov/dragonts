---
id: 1042
title: IsNever
lang: es
level: medium
tags: union utils
origin: ghaiklor
---

## Reto

Implementa un tipo IsNever que reciba un tipo `T`. Si el tipo se resuelve a `never`, devuelve `true`; en caso contrario, `false`.

Por ejemplo:

```ts
type A = IsNever<never> // expected to be true
type B = IsNever<undefined> // expected to be false
type C = IsNever<null> // expected to be false
type D = IsNever<[]> // expected to be false
type E = IsNever<number> // expected to be false
```

## Solución

La solución más evidente es comprobar si el tipo es asignable a `never` con ayuda de los tipos condicionales. Si podemos asignar el tipo `T` a `never`, devolvemos `true`; si no, `false`.

```typescript
type IsNever<T> = T extends never ? true : false;
```

Por desgracia, no pasamos la prueba del propio `never`. ¿Por qué?

`extends` se vuelve distributivo cuando su lado izquierdo es un genérico y se le pasa una unión a través de él. `never` representa una unión vacía, así que, cuando se pasa `never` _a través de un genérico_, no hay nada que distribuir al lado derecho de `extends` y todo se resuelve a `never`, es decir, a una unión vacía.

Para evitar esta distribución, podemos rodear cada lado de `extends` con corchetes. De este modo, el lado izquierdo de `extends` pasa a ser una tupla que contiene un genérico, en lugar del propio genérico.

```typescript
type IsNever<T> = [T] extends [never] ? true : false;
```

Con este rodeo, truco o solución genuina, llámalo como quieras, pasamos la prueba e implementamos un tipo genérico que comprueba si el tipo es `never`.

## Referencias

- [never type](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#the-never-type)
- [Never is the empty union](https://github.com/microsoft/TypeScript/issues/31751#issuecomment-498526919)
- [Distributive Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#distributive-conditional-types)
- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
