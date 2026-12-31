---
id: 28333
title: PublicType
lang: pt
level: medium
tags: template-literal mapped-type
origin: ghaiklor
---

## Desafio

Remova do tipo dado `T` as chaves que começam com `_`.

## Solução

Precisamos retornar aqui um novo tipo de objeto, mas sem as chaves no formato `_key`. É uma dica de que precisamos usar [tipos mapeados](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html). Precisamos mapear cada propriedade do objeto e verificar se ela tem o formato `_key`. Se tiver, nós a removemos.

Vamos começar com o bloco básico e construir o mesmo objeto:

```ts
type PublicType<T extends object> = { [P in keyof T]: T[P] };
```

Aqui percorremos todas as chaves de `T`, atribuímos cada uma ao tipo `P` e fazemos dela uma chave do nosso novo tipo de objeto, enquanto o tipo do valor é `T[P]`.

Assim percorremos todas as chaves, mas precisamos filtrar as que não nos interessam. Para isso, podemos [remapear o tipo da chave com a sintaxe “as”](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#key-remapping-in-mapped-types) e testar se a chave começa com `_` [usando a sintaxe de template literals](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types):

```ts
type PublicType<T extends object> = {
  [P in keyof T as P extends `_${any}` ? never : P]: T[P];
};
```

Mapeamos todas as propriedades de `T` e, se a propriedade for `_ + K`, retornamos o tipo `never` como chave; caso contrário, a própria chave. Assim filtramos as propriedades e obtemos o tipo de objeto pedido.

## Referências

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Index Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Key remapping in mapped types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#key-remapping-in-mapped-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
