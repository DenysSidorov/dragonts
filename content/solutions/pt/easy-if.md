---
id: 268
title: If
lang: pt
level: easy
tags: utils
origin: ghaiklor
---

## Desafio

Implemente o tipo utilitário `If<C, T, F>`, que aceita uma condição `C`, um valor `T` para o caso verdadeiro e um valor `F` para o caso falso. Espera-se que `C` seja `true` ou `false`, enquanto `T` e `F` podem ser de qualquer tipo.

Por exemplo:

```ts
type A = If<true, 'a', 'b'>  // expected to be 'a'
type B = If<false, 'a', 'b'> // expected to be 'b'
```

## Solução

Se você não sabe bem quando usar os [tipos condicionais](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html) do TypeScript, é quando precisa de um “if” sobre tipos. Exatamente o que nos pedem aqui.

Se o tipo da condição for avaliado como `true`, seguimos o ramo “true”; caso contrário, o ramo “false”:

```ts
type If<C, T, F> = C extends true ? T : F;
```

Assim, recebemos um erro de compilação, porque tentamos atribuir `C` ao tipo booleano sem ter uma restrição que mostre isso. Vamos corrigir acrescentando `extends boolean` ao parâmetro de tipo `C`:

```ts
type If<C extends boolean, T, F> = C extends true ? T : F;
```

## Referências

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
