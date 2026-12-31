---
id: 2595
title: PickByType
lang: es
level: medium
tags: object
origin: ghaiklor
---

## Reto

De `T`, elige el conjunto de propiedades cuyo tipo es asignable a `U`.

Por ejemplo

```typescript
type OnlyBoolean = PickByType<{
  name: string
  count: number
  isReadonly: boolean
  isEnable: boolean
}, boolean> // { isReadonly: boolean; isEnable: boolean; }
```

## Solución

En este reto hay que recorrer el objeto y quedarse solo con los campos asignables a `U`. Está claro que debemos empezar por los tipos mapeados.

Así que comenzamos creando un objeto que copie todas las claves de `T`:

```typescript
type PickByType<T, U> = { [P in keyof T]: T[P] };
```

Primero obtenemos todas las claves de `T` y las recorremos. En cada iteración, TypeScript asigna la clave al tipo `P`. Con la clave, obtenemos el tipo del valor mediante el tipo de búsqueda `T[P]`.

Ahora, aplicar un filtro a la iteración nos permitirá encontrar solo las que son asignables a `U`. Cuando digo «filtro», me refiero aquí al cambio de claves. Podemos aplicarlo y comprobar si la clave es la que necesitamos:

```typescript
type PickByType<T, U> = {
  [P in keyof T as T[P] extends U ? never : never]: T[P];
};
```

Fíjate en la palabra clave `as`: indica el inicio del cambio de claves. Después de ella podemos escribir un tipo condicional que compruebe el tipo del valor. Si es asignable al tipo `U`, devolvemos la clave sin cambios. Si no es asignable a `U`, dejamos `never`:

```typescript
type PickByType<T, U> = { [P in keyof T as T[P] extends U ? P : never]: T[P] };
```

Así hemos creado un tipo que filtra las claves según el tipo de su valor.

## Referencias

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Key remapping via as](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#key-remapping-via-as)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [keyof and Lookup Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-1.html#keyof-and-lookup-types)
