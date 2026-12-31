---
id: 2793
title: Mutable
lang: es
level: medium
tags: readonly object-keys
origin: ghaiklor
---

## Reto

Implementa el genérico ```Mutable<T>```, que hace mutables (no readonly) todas las propiedades de ```T```.

Por ejemplo

```typescript
interface Todo {
  readonly title: string
  readonly description: string
  readonly completed: boolean
}

type MutableTodo = Mutable<Todo> // { title: string; description: string; completed: boolean; }

```

## Solución

De nuevo, un reto que no debería estar en la categoría media, en mi humilde opinión. Lo resolví sin problemas. Pero, en fin, los estamos resolviendo todos, así que no importa.

Sabemos que hay un tipo cuyas propiedades llevan modificadores de solo lectura. Son los mismos que usamos hace un tiempo para resolver el [reto Readonly](./easy-readonly.md). Pero en este caso se nos pide quitarlos del tipo.

Empecemos por lo más sencillo: copiar el tipo tal cual con tipos mapeados:

```typescript
type Mutable<T> = { [P in keyof T]: T[P] };
```

Ahora es una copia de `T` con los modificadores de solo lectura. ¿Cómo los quitamos? Recuerda que, para añadirlos en retos anteriores, solo usamos la palabra clave `readonly` en el tipo mapeado:

```typescript
type Mutable<T> = { readonly [P in keyof T]: T[P] };
```

De forma implícita, TypeScript añade un `+` a la palabra clave `readonly`, lo que significa que queremos añadir el modificador a la propiedad. Pero en nuestro caso queremos descartarlo, así que podemos usar `-`:

```typescript
type Mutable<T> = { -readonly [P in keyof T]: T[P] };
```

Así hemos implementado un tipo que descarta el modificador de solo lectura de las propiedades.

## Referencias

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Mapping Modifiers](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#mapping-modifiers)
