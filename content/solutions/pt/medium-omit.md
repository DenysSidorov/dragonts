---
id: 3
title: Omit
lang: pt
level: medium
tags: union built-in
origin: ghaiklor
---

## Desafio

Implemente o genérico embutido `Omit<T, K>` sem usá-lo.

Constrói um tipo pegando todas as propriedades de `T` e depois removendo `K`

Por exemplo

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

## Solução

Precisamos retornar aqui um novo tipo de objeto, mas sem as chaves indicadas. Obviamente, é uma dica de que precisamos usar [tipos mapeados](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html). Precisamos mapear cada propriedade do objeto e construir um novo tipo.

Vamos começar com o bloco básico e construir o mesmo objeto:

```ts
type MyOmit<T, K> = { [P in keyof T]: T[P] };
```

Aqui percorremos todas as chaves de `T`, atribuímos cada uma ao tipo `P` e fazemos dela uma chave do nosso novo tipo de objeto, enquanto o tipo do valor é `T[P]`.

Assim percorremos todas as chaves, mas precisamos filtrar as que não nos interessam. Para isso, podemos [remapear o tipo da chave com a sintaxe “as”](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#key-remapping-in-mapped-types):

```ts
type MyOmit<T, K> = { [P in keyof T as P extends K ? never : P]: T[P] };
```

Mapeamos todas as propriedades de `T` e, se a propriedade estiver na união `K`, retornamos o tipo “never” como chave; caso contrário, a própria chave. Assim filtramos as propriedades e obtemos o tipo de objeto pedido.

## Referências

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Index Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Key remapping in mapped types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#key-remapping-in-mapped-types)
