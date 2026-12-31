---
id: 2946
title: ObjectEntries
lang: es
level: medium
tags: object-keys
origin: ghaiklor
---

## Reto

Implementa la versión de tipos de ```Object.entries```

Por ejemplo

```typescript
interface Model {
  name: string;
  age: number;
  locations: string[] | null;
}
type modelEntries = ObjectEntries<Model> // ['name', string] | ['age', number] | ['locations', string[] | null];
```

## Solución

Viendo el problema, la idea es usar [tipos mapeados](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html) para recorrer cada clave del objeto y generar `[key, typeof key]` para cada una.

```ts
type ObjectEntries<T> = { [P in keyof T]: [P, T[P]] };
// { key: [key, typeof key], ... }
```

Por último, para convertir el tipo generado en una unión, añadimos `keyof T` al final.

```ts
type ObjectEntries<T> = { [P in keyof T]: [P, T[P]] }[keyof T];
// [key, typeof key] | ...
```

¿Y cómo genera una unión el hecho de añadir `keyof T`? Supongamos que tienes un objeto:

```ts
const obj = {
  foo: "bar",
};
```

Para acceder a la propiedad `foo` podríamos usar el operador punto (`obj.foo`) o los corchetes (`obj["foo"]`).

En la solución anterior usamos el mismo truco. Como `keyof T` puede ser cualquiera de las claves de `T`, TypeScript genera todos los resultados posibles y los convierte en una unión.

Volviendo a nuestro problema, fíjate en que algunas pruebas ya pasan. Si miramos de cerca las que fallan, vemos que:

- Todas las claves opcionales deben convertirse en obligatorias. Podemos hacerlo con un «modificador de mapeo».
- Como el tipo `Partial` añade undefined a un tipo, debemos tenerlo en cuenta.

```ts
type HandleUndefined<F, S extends keyof F> = F[S] extends infer R | undefined
  ? R
  : F[S];
type ObjectEntries<T> = {
  [P in keyof T]-?: [P, HandleUndefined<T, P>];
}[keyof T];
```

## Referencias

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Mapping Modifiers](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#mapping-modifiers)
