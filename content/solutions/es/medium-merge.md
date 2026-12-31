---
id: 599
title: Merge
lang: es
level: medium
tags: object
origin: ghaiklor
---

## Reto

Fusiona dos tipos en uno nuevo. Las claves del segundo tipo sobrescriben las del primero.

Por ejemplo

```ts
type foo = {
  name: string
  age: string
}
type coo = {
  age: number
  sex: string
}

type Result = Merge<foo, coo> // expected to be {name: string, age: number, sex: string}
```

## Solución

Este reto me recuerda al reto [«append to object»](./medium-append-to-object.md). Allí usábamos el operador de unión para reunir todas las propiedades del objeto y una cadena.

Aquí podemos usar el mismo truco para reunir los nombres de todas las propiedades de ambos objetos. Así, nuestro tipo mapeado contiene las propiedades de los dos:

```typescript
type Merge<F, S> = { [P in keyof F | keyof S]: never };
```

Con los nombres de las propiedades de ambos objetos, podemos empezar a obtener los tipos de sus valores. Empezamos por `S`, porque tiene mayor prioridad y puede sobrescribir el tipo del valor de `F`. Pero también debemos comprobar si la propiedad existe en `S`:

```typescript
type Merge<F, S> = {
  [P in keyof F | keyof S]: P extends keyof S ? S[P] : never;
};
```

Si la propiedad no está en `S`, comprobamos si existe en `F` y, si es así, tomamos de ahí el tipo del valor:

```typescript
type Merge<F, S> = {
  [P in keyof F | keyof S]: P extends keyof S
    ? S[P]
    : P extends keyof F
    ? F[P]
    : never;
};
```

Así fusionamos dos objetos en los que `S` tiene mayor prioridad.

## Referencias

- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
- [keyof and Lookup Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-1.html#keyof-and-lookup-types)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
