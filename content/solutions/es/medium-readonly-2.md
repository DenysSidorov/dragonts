---
id: 8
title: Readonly 2
lang: es
level: medium
tags: readonly object-keys
origin: ghaiklor
---

## Reto

Implementa un genérico `MyReadonly2<T, K>` que reciba dos argumentos de tipo, `T` y `K`.

`K` indica el conjunto de propiedades de `T` que deben ser readonly. Si no se proporciona `K`, todas las propiedades deben ser readonly, igual que con el `Readonly<T>` normal.

Por ejemplo

```ts
interface Todo {
  title: string
  description: string
  completed: boolean
}

const todo: MyReadonly2<Todo, 'title' | 'description'> = {
  title: "Hey",
  description: "foobar",
  completed: false,
}

todo.title = "Hello" // Error: cannot reassign a readonly property
todo.description = "barFoo" // Error: cannot reassign a readonly property
todo.completed = true // OK
```

## Solución

Este reto es la continuación del reto [`Readonly<T>`](./easy-readonly.md). Todo es prácticamente igual, salvo que hay que añadir un nuevo parámetro de tipo, `K`, para indicar qué propiedades concretas deben ser de solo lectura.

Empezamos con la solución más sencilla: el caso en que `K` es un conjunto vacío y nada debe ser de solo lectura. Simplemente devolvemos `T`:

```ts
type MyReadonly2<T, K> = T;
```

Ahora hay que tratar el caso en que se indican propiedades en `K`. Podemos usar el operador `&` y crear una [intersección de ambos tipos](https://www.typescriptlang.org/docs/handbook/2/objects.html#intersection-types): uno es el `T` que ya teníamos y el otro, el tipo con las propiedades de solo lectura:

```ts
type MyReadonly2<T, K> = T & { readonly [P in K]: T[P] };
```

Parece una solución, pero obtenemos el error de compilación «Type ‘P’ cannot be used to index type ‘T’». Y es cierto: no hemos puesto ninguna restricción sobre `K`. Debe ser «cualquier clave de `T`»:

```ts
type MyReadonly2<T, K extends keyof T> = T & { readonly [P in K]: T[P] };
```

¿Funciona ya? ¡No! No tratamos el caso en que `K` no se indica. En ese caso nuestro tipo debe comportarse como el `Readonly<T>` normal. Para corregirlo, indicamos que el valor por defecto del parámetro de tipo `K` sea «todas las claves de `T`»:

```ts
type MyReadonly2<T, K extends keyof T = keyof T> = T & {
  readonly [P in K]: T[P];
};
```

La solución anterior no funciona en TypeScript 4.5+, porque el comportamiento original era un error de TypeScript, registrado en [microsoft/TypeScript#45122](https://github.com/microsoft/TypeScript/issues/45122) y corregido en [microsoft/TypeScript#45263](https://github.com/microsoft/TypeScript/pull/45263).

Conceptualmente, la intersección significa «y», así que `{readonly a: string} & {a: string}` debe ser equivalente a `{a: string}`; es decir, la propiedad `a` se puede leer y escribir. Antes de la versión 4.5, TypeScript tenía el comportamiento contrario, que era incorrecto: una propiedad del objeto final era `readonly` si era `readonly` en alguno de los miembros de la intersección. Por eso la solución anterior no funciona.

Para corregirlo, omitimos las claves:

```ts
type MyReadonly2<T, K extends keyof T = keyof T> = Omit<T, K> & {
  readonly [P in K]: T[P];
};
```

## Referencias

- [Intersection types](https://www.typescriptlang.org/docs/handbook/2/objects.html#intersection-types)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Index Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Using type parameters in generic constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#using-type-parameters-in-generic-constraints)
