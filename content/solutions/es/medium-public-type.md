---
id: 28333
title: PublicType
lang: es
level: medium
tags: template-literal mapped-type
origin: ghaiklor
---

## Reto

Elimina del tipo dado `T` las claves que empiezan por `_`.

## Solución

Aquí hay que devolver un tipo objeto nuevo, pero sin las claves de la forma `_key`. Es una pista de que debemos usar [tipos mapeados](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html). Hay que mapear cada propiedad del objeto y comprobar si tiene la forma `_key`. Si la tiene, la eliminamos.

Empecemos con el bloque básico y construyamos el mismo objeto:

```ts
type PublicType<T extends object> = { [P in keyof T]: T[P] };
```

Aquí recorremos todas las claves de `T`, las asignamos al tipo `P` y las convertimos en claves de nuestro tipo objeto nuevo, mientras que el tipo del valor es `T[P]`.

Así recorremos todas las claves, pero debemos filtrar las que no nos interesan. Para ello podemos [cambiar el tipo de la clave con la sintaxis «as»](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#key-remapping-in-mapped-types) y comprobar si la clave empieza por `_` [con la sintaxis de literales de plantilla](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types):

```ts
type PublicType<T extends object> = {
  [P in keyof T as P extends `_${any}` ? never : P]: T[P];
};
```

Mapeamos todas las propiedades de `T` y, si la propiedad es `_ + K`, devolvemos el tipo `never` como clave; si no, la propia clave. Así filtramos las propiedades y obtenemos el tipo objeto pedido.

## Referencias

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Index Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Key remapping in mapped types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#key-remapping-in-mapped-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
