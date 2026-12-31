---
id: 3
title: Omit
lang: es
level: medium
tags: union built-in
origin: ghaiklor
---

## Reto

Implementa el genérico integrado `Omit<T, K>` sin usarlo.

Construye un tipo tomando todas las propiedades de `T` y eliminando después `K`

Por ejemplo

```ts
interface Todo {
  title: string
  description: string
  completed: boolean
}

type TodoPreview = MyOmit<Todo, 'description' | 'title'>

const todo: TodoPreview = {
  completed: false,
}
```

## Solución

Aquí hay que devolver un tipo objeto nuevo, pero sin las claves indicadas. Es una pista clara de que debemos usar [tipos mapeados](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html). Hay que mapear cada propiedad del objeto y construir un tipo nuevo.

Empecemos con el bloque básico y construyamos el mismo objeto:

```ts
type MyOmit<T, K> = { [P in keyof T]: T[P] };
```

Aquí recorremos todas las claves de `T`, las asignamos al tipo `P` y las convertimos en claves de nuestro tipo objeto nuevo, mientras que el tipo del valor es `T[P]`.

Así recorremos todas las claves, pero debemos filtrar las que no nos interesan. Para ello podemos [cambiar el tipo de la clave con la sintaxis «as»](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#key-remapping-in-mapped-types):

```ts
type MyOmit<T, K> = { [P in keyof T as P extends K ? never : P]: T[P] };
```

Mapeamos todas las propiedades de `T` y, si la propiedad está en la unión `K`, devolvemos el tipo «never» como clave; si no, la propia clave. Así filtramos las propiedades y obtenemos el tipo objeto pedido.

## Referencias

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Index Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Key remapping in mapped types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#key-remapping-in-mapped-types)
