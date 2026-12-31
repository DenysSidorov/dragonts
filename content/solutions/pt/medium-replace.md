---
id: 116
title: Replace
lang: pt
level: medium
tags: template-literal
origin: ghaiklor
---

## Desafio

Implemente `Replace<S, From, To>`, que substitui uma vez a string `From` por `To` na string dada `S`

Por exemplo

```ts
type replaced = Replace<'types are fun!', 'fun', 'awesome'> // expected to be 'types are awesome!'
```

## Solução

Temos uma string de entrada `S` em que precisamos achar `From` e substituí-lo por `To`. Isso significa que precisamos dividir a string em três partes e inferir cada uma delas.

Vamos começar por aí. Inferimos a parte esquerda da string até encontrar `From`, o próprio `From` e tudo o que vem depois como parte direita:

```ts
type Replace<
  S,
  From extends string,
  To,
> = S extends `${infer L}${From}${infer R}` ? S : S;
```

Se a inferência der certo, `From` foi encontrado, e temos as partes da string em volta dele. Então podemos retornar um novo tipo de template literal construído com essas partes e com a correspondência substituída:

```ts
type Replace<
  S,
  From extends string,
  To extends string,
> = S extends `${infer L}${From}${infer R}` ? `${L}${To}${R}` : S;
```

A solução funciona sem problemas, exceto quando `From` é uma string vazia. Nesse caso, o TypeScript não infere as partes. Corrigimos isso acrescentando o caso-limite da string vazia:

```ts
type Replace<
  S extends string,
  From extends string,
  To extends string,
> = From extends ""
  ? S
  : S extends `${infer L}${From}${infer R}`
  ? `${L}${To}${R}`
  : S;
```

## Referências

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
