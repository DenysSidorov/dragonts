---
id: 7
title: Readonly
lang: es
level: easy
tags: built-in readonly object-keys
origin: ghaiklor
---

## Reto

Implementa el genérico integrado `Readonly<T>` sin usarlo.

Construye un tipo con todas las propiedades de T marcadas como readonly, es decir, las propiedades del tipo construido no se pueden reasignar.

Por ejemplo:

```ts
interface Todo {
  title: string
  description: string
}

const todo: MyReadonly<Todo> = {
  title: "Hey",
  description: "foobar"
}

todo.title = "Hello" // Error: cannot reassign a readonly property
todo.description = "barFoo" // Error: cannot reassign a readonly property
```

## Solución

Tenemos que hacer de solo lectura todas las propiedades del objeto. Por tanto, debemos recorrerlas todas y añadirles un modificador.

Aquí usaremos un [tipo mapeado](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html) normal y corriente, nada del otro mundo. Para cada propiedad del tipo, tomamos su clave y le añadimos el modificador `readonly`:

```ts
type MyReadonly<T> = { readonly [K in keyof T]: T[K] };
```

## Referencias

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
