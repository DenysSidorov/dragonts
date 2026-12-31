---
id: 8
title: Readonly 2
lang: pt
level: medium
tags: readonly object-keys
origin: ghaiklor
---

## Desafio

Implemente um genérico `MyReadonly2<T, K>` que recebe dois argumentos de tipo, `T` e `K`.

`K` especifica o conjunto de propriedades de `T` que devem ser readonly. Quando `K` não é fornecido, todas as propriedades devem ser readonly, assim como no `Readonly<T>` normal.

Por exemplo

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

## Solução

Este desafio é uma continuação do desafio [`Readonly<T>`](./easy-readonly.md). Tudo é praticamente igual, só que precisamos acrescentar um novo parâmetro de tipo, `K`, para indicar exatamente quais propriedades devem ser somente leitura.

Começamos com a solução mais simples: o caso em que `K` é um conjunto vazio, e nada precisa ser somente leitura. Apenas retornamos `T`:

```ts
type MyReadonly2<T, K> = T;
```

Agora precisamos tratar o caso em que fornecemos propriedades em `K`. Podemos usar o operador `&` e fazer uma [interseção dos dois tipos](https://www.typescriptlang.org/docs/handbook/2/objects.html#intersection-types): um é o `T` que já tínhamos, e o outro é o tipo com as propriedades somente leitura:

```ts
type MyReadonly2<T, K> = T & { readonly [P in K]: T[P] };
```

Parece uma solução, mas recebemos o erro de compilação “Type ‘P’ cannot be used to index type ‘T’”. E é verdade: não colocamos uma restrição em `K`. Ela deve ser “qualquer chave de `T`”:

```ts
type MyReadonly2<T, K extends keyof T> = T & { readonly [P in K]: T[P] };
```

Funciona agora? Não! Não tratamos o caso em que `K` não é informado. Nesse caso, nosso tipo deve se comportar como o tipo `Readonly<T>` comum. Para corrigir isso, definimos o valor padrão do parâmetro de tipo `K` como “todas as chaves de `T`”:

```ts
type MyReadonly2<T, K extends keyof T = keyof T> = T & {
  readonly [P in K]: T[P];
};
```

A solução acima não funciona no TypeScript 4.5+, porque o comportamento original era um bug do TypeScript, registrado em [microsoft/TypeScript#45122](https://github.com/microsoft/TypeScript/issues/45122) e corrigido em [microsoft/TypeScript#45263](https://github.com/microsoft/TypeScript/pull/45263).

Conceitualmente, interseção significa “e”, então `{readonly a: string} & {a: string}` deveria ser equivalente a `{a: string}`, ou seja, a propriedade `a` pode ser lida e escrita. Antes do TypeScript 4.5, o comportamento era o oposto e estava incorreto: uma propriedade do objeto final era `readonly` se fosse `readonly` em algum dos membros da interseção. É por isso que a solução acima não funciona.

Para corrigir isso, omitimos as chaves:

```ts
type MyReadonly2<T, K extends keyof T = keyof T> = Omit<T, K> & {
  readonly [P in K]: T[P];
};
```

## Referências

- [Intersection types](https://www.typescriptlang.org/docs/handbook/2/objects.html#intersection-types)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Index Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Using type parameters in generic constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#using-type-parameters-in-generic-constraints)
