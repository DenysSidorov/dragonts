---
id: 2757
title: PartialByKeys
lang: es
level: medium
tags: object-keys union
origin: ghaiklor
---

## Reto

Implementa un genérico `PartialByKeys<T, K>` que reciba dos argumentos de tipo, `T` y `K`.

`K` indica el conjunto de propiedades de `T` que deben ser opcionales. Si no se proporciona `K`, todas las propiedades deben ser opcionales, igual que con el `Partial<T>` normal.

Por ejemplo

```typescript
interface User {
  name: string
  age: number
  address: string
}

type UserPartialName = PartialByKeys<User, 'name'> // { name?:string; age:number; address:string }
```

## Solución

Bien, dividamos el reto en tres partes.

- Extraer todas las propiedades de `T` que están en `K` y marcarlas como opcionales.
- Extraer todas las propiedades de `T` que no están en `K` y dejarlas como están.
- Fusionar los dos tipos anteriores para obtener la respuesta.

Bien, ¿cómo creamos un tipo nuevo tomando todas las propiedades de `T` excepto `K`?

Exacto. Podemos usar el tipo de utilidad `Omit` que ofrece TypeScript o crear nuestro propio Omit.

```typescript
type MyOmit<F, S> = { [P in keyof F as P extends S ? never : P]: F[P] };
type EverythingFromTExceptK<T, K> = MyOmit<T, K>;
```

Ahora extraigamos todas las propiedades de `K` que están en `T` y marquémoslas como opcionales. Podemos hacerlo con [tipos mapeados](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html).

```typescript
type OptionalProperties<T, K> = {
  [P in keyof T as P extends K ? P : never]?: T[P];
};
```

Increíble, ¿verdad? Ahora que tenemos las dos partes de la solución, fusionémoslas.

```typescript
type PartialByKeys<T, K = keyof T> = OptionalProperties<T, K> &
  EverythingFromTExceptK<T, K>;
```

Ten en cuenta que esto todavía no resuelve nuestro problema. Si miramos de cerca el tipo generado, vemos que `PartialByKeys` produce `{...properties} & {...some other properties}`. Así que, para llegar a la respuesta final, hay que fusionar ambos tipos en uno solo.

```typescript
type MyMerge<T> = { [P in keyof T]: T[P] };
type PartialByKeys<T, K = keyof T> = MyMerge<
  OptionalProperties<T, K> & EverythingFromTExceptK<T, K>
>;
```

## Referencias

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
