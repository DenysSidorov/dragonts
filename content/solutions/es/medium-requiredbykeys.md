---
id: 2759
title: RequiredByKeys
lang: es
level: medium
tags: object-keys
origin: ghaiklor
---

## Reto

Implementa un genérico `RequiredByKeys<T,  K>` que reciba dos argumentos de tipo, `T` y `K`.

`K` indica el conjunto de propiedades de `T` que deben ser obligatorias. Si no se proporciona `K`, todas las propiedades deben ser obligatorias, igual que con el `Required<T>` normal.

Por ejemplo

```typescript
interface User {
  name?: string
  age?: number
  address?: string
}

type UserRequiredName = RequiredByKeys<User, 'name'> // { name: string; age?: number; address?: string }

```

## Solución

El reto nos pide marcar como obligatorias todas las propiedades que están en `K`. Así que primero extraigamos esas propiedades.

```ts
type RequiredProperties<T, K> = {
  [P in keyof T as P extends K ? P : never]-?: T[P];
};
```

Fíjate en que hemos usado `-?` en la expresión anterior. Es lo que se llama un [modificador de mapeo](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#mapping-modifiers). Le dice a TypeScript que no queremos que ninguna de las propiedades tenga el modificador opcional `?`.

Ahora que tenemos las propiedades **obligatorias**, extraigamos las que deben quedar intactas. Son las propiedades que no están en `K`.

```ts
type MyOmit<F, S> = { [P in keyof F as P extends S ? never : P]: F[P] };

type EverythingFromTExceptK<T, K> = MyOmit<T, K>;
```

Como ya tenemos las dos partes de la solución, fusionémoslas en un solo tipo.

```ts
type MyMerge<T> = { [P in keyof T]: T[P] };

type RequiredByKeys<T, K = keyof T> = MyMerge<
  RequiredProperties<T, K> & EverythingFromTExceptK<T, K>
>;
```

## Referencias

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Mapping Modifier](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#mapping-modifiers)
