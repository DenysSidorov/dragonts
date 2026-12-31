---
id: 7
title: Readonly
lang: pt
level: easy
tags: built-in readonly object-keys
origin: ghaiklor
---

## Desafio

Implemente o genérico embutido `Readonly<T>` sem usá-lo.

Constrói um tipo com todas as propriedades de T definidas como readonly, ou seja, as propriedades do tipo construído não podem ser reatribuídas.

Por exemplo:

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

## Solução

Precisamos tornar todas as propriedades do objeto somente leitura. Portanto, precisamos percorrer todas elas e acrescentar um modificador.

Vamos usar aqui um [tipo mapeado](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html) comum, nada de mais. Para cada propriedade do tipo, pegamos a chave e acrescentamos o modificador `readonly`:

```ts
type MyReadonly<T> = { readonly [K in keyof T]: T[K] };
```

## Referências

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
