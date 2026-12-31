---
id: 4
title: Pick
lang: pt
level: easy
tags: union built-in
origin: ghaiklor
---

## Desafio

Implemente o genérico embutido `Pick<T, K>` sem usá-lo.

Constrói um tipo escolhendo em `T` o conjunto de propriedades `K`

Por exemplo:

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

## Solução

Para resolver este desafio, precisamos usar tipos de busca (Lookup Types) e tipos mapeados (Mapped Types).

Os tipos de busca permitem extrair um tipo de outro pelo nome. É parecido com obter um valor de um objeto usando a chave.

Os tipos mapeados permitem transformar cada propriedade de um tipo em um novo tipo.

Você pode ler mais sobre eles e entender o que fazem no site do TypeScript: [tipos de busca](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-1.html#keyof-and-lookup-types) e [tipos mapeados](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html).

Agora que sabemos que o TypeScript tem tipos de busca e tipos mapeados, como implementar o tipo pedido?

Precisamos pegar tudo o que há na união `K`, percorrê-la e retornar um novo tipo formado apenas por essas chaves. É exatamente o que os tipos mapeados fazem.

Os tipos dos valores não mudam. Mas precisamos pegá-los do tipo original, e é aí que o tipo de busca ajuda:

```ts
type MyPick<T, K extends keyof T> = { [P in K]: T[P] };
```

Estamos dizendo: “pegue tudo o que há em `K`, chame de `P` e torne isso uma nova chave do nosso novo objeto, com o tipo do valor vindo do tipo de entrada”. É difícil de entender no começo; se algo não ficou claro, leia de novo e vá assimilando passo a passo.

## Referências

- [Lookup Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-1.html#keyof-and-lookup-types)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Indexed Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
