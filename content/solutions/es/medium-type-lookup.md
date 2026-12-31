---
id: 62
title: Type Lookup
lang: es
level: medium
tags: union map
origin: ghaiklor
---

## Reto

A veces quieres buscar un tipo dentro de una unión por sus atributos.

En este reto queremos obtener el tipo correspondiente buscando por el campo común `type` en la unión `Cat | Dog`. Es decir, en el ejemplo siguiente esperamos obtener `Dog` con `LookUp<Dog | Cat, 'dog'>` y `Cat` con `LookUp<Dog | Cat, 'cat'>`.

```ts
interface Cat {
  type: 'cat'
  breeds: 'Abyssinian' | 'Shorthair' | 'Curl' | 'Bengal'
}

interface Dog {
  type: 'dog'
  breeds: 'Hound' | 'Brittany' | 'Bulldog' | 'Boxer'
  color: 'brown' | 'white' | 'black'
}

type MyDogType = LookUp<Cat | Dog, 'dog'> // expected to be `Dog`
```

## Solución

Al principio pensé que sería una solución enorme con muchas explicaciones, pero resulta que no tiene nada de extraordinario.

Conocemos los [tipos condicionales](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-8.html#conditional-types) de TypeScript y sabemos que sirven para comprobar si el tipo es asignable a una estructura concreta (por decirlo así).

Comprobemos entonces si `U` es asignable a `{ type: T }`:

```ts
type LookUp<U, T> = U extends { type: T } ? U : never;
```

Por cierto, conviene señalar que los tipos condicionales de TypeScript son [distributivos](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-8.html#distributive-conditional-types). Así que nuestra condición se comprobará con cada elemento de la unión.

## Referencias

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Distributive Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#distributive-conditional-types)
