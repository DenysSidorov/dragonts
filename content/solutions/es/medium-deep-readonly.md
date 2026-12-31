---
id: 9
title: Deep Readonly
lang: es
level: medium
tags: readonly object-keys deep
origin: ghaiklor
---

## Reto

Implementa un genérico `DeepReadonly<T>` que haga readonly todas las propiedades de un objeto y, de forma recursiva, las de sus subobjetos.

En este reto puedes suponer que solo tratamos con objetos. No hace falta tener en cuenta arrays, funciones, clases, etc. Aun así, puedes ponerte a prueba cubriendo tantos casos como sea posible.

Por ejemplo:

```ts
type X = { 
  x: { 
    a: 1
    b: 'hi'
  }
  y: 'hey'
}

type Expected = { 
  readonly x: { 
    readonly a: 1
    readonly b: 'hi'
  }
  readonly y: 'hey' 
}

type Todo = DeepReadonly<X> // should be same as `Expected`
```

## Solución

En este reto tenemos que crear el mismo tipo [`Readonly<T>`](./easy-readonly.md). La única diferencia es que debe ser recursivo.

Empecemos por lo clásico e implementemos el tipo [`Readonly<T>`](./easy-readonly.md) normal:

```ts
type DeepReadonly<T> = { readonly [P in keyof T]: T[P] };
```

Pero, como ya sabes, este tipo no hará que todo sea de solo lectura, sino únicamente los campos del primer nivel. El motivo es que, cuando `T[P]` no es un primitivo sino un objeto, lo pasa tal cual, sin hacer de solo lectura sus propiedades.

Por tanto, hay que sustituir `T[P]` por un uso recursivo de `DeepReadonly<T>`. Eso sí, no olvides el caso base al usar la recursión.

El algoritmo es sencillo. Si `T[P]` es un objeto, profundizamos con `DeepReadonly`; si no, devolvemos `T[P]`:

```ts
type DeepReadonly<T> = {
  readonly [P in keyof T]: T[P] extends Record<string, unknown>
    ? DeepReadonly<T[P]>
    : T[P];
};
```

## Referencias

- [Index Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
