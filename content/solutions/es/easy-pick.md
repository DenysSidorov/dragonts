---
id: 4
title: Pick
lang: es
level: easy
tags: union built-in
origin: ghaiklor
---

## Reto

Implementa el genérico integrado `Pick<T, K>` sin usarlo.

Construye un tipo eligiendo de `T` el conjunto de propiedades `K`

Por ejemplo:

```ts
interface Todo {
  title: string
  description: string
  completed: boolean
}

type TodoPreview = MyPick<Todo, 'title' | 'completed'>

const todo: TodoPreview = {
    title: 'Clean room',
    completed: false,
}
```

## Solución

Para resolver este reto necesitamos usar tipos de búsqueda (Lookup Types) y tipos mapeados (Mapped Types).

Los tipos de búsqueda nos permiten extraer un tipo de otro por su nombre. Es parecido a obtener un valor de un objeto mediante su clave.

Los tipos mapeados nos permiten transformar cada propiedad de un tipo en un tipo nuevo.

Puedes leer más sobre ellos y entender lo que hacen en el sitio web de TypeScript: [tipos de búsqueda](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-1.html#keyof-and-lookup-types) y [tipos mapeados](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html).

Ahora que sabemos que TypeScript tiene tipos de búsqueda y tipos mapeados, ¿cómo implementamos el tipo pedido?

Tenemos que tomar todo lo que hay en la unión `K`, recorrerlo y devolver un tipo nuevo formado solo por esas claves. Exactamente lo que hacen los tipos mapeados.

Los tipos de los valores no cambian. Pero debemos tomarlos del tipo original, y ahí es donde resulta útil el tipo de búsqueda:

```ts
type MyPick<T, K extends keyof T> = { [P in K]: T[P] };
```

Estamos diciendo: «toma todo lo que hay en `K`, llámalo `P` y conviértelo en una clave de nuestro objeto nuevo, con el tipo de valor tomado del tipo de entrada». Al principio cuesta entenderlo, así que, si algo no te ha quedado claro, vuelve a leerlo y asimílalo paso a paso.

## Referencias

- [Lookup Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-1.html#keyof-and-lookup-types)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Indexed Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
