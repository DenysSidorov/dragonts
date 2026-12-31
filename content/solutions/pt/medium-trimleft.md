---
id: 106
title: Trim Left
lang: pt
level: medium
tags: template-literal
origin: ghaiklor
---

## Desafio

Implemente `TrimLeft<T>`, que recebe um tipo de string exato e retorna uma nova string sem os espaços em branco do começo.

Por exemplo

```ts
type trimmed = TrimLeft<'  Hello World  '> // expected to be 'Hello World  '
```

## Solução

Quando você precisa trabalhar com template strings nos tipos, precisa usar os [tipos de template literal](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types). Eles permitem modelar strings no sistema de tipos.

Temos dois casos aqui: a string com um espaço à esquerda e a string sem espaço. Se houver um espaço, precisamos inferir a outra parte da string e verificar de novo se ela começa com espaço. Caso contrário, retornamos a parte inferida sem mudanças.

Vamos escrever um tipo condicional para poder usar a inferência de tipos e combiná-la com um tipo de template literal:

```ts
type TrimLeft<S> = S extends ` ${infer T}` ? TrimLeft<T> : S;
```

Acontece que essa não é a solução. Alguns testes não passam, porque não tratamos as quebras de linha e as tabulações. Vamos corrigir isso trocando o espaço em branco por uma união dos três:

```ts
type TrimLeft<S> = S extends `${" " | "\n" | "\t"}${infer T}` ? TrimLeft<T> : S;
```

## Referências

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
