---
id: 119
title: ReplaceAll
lang: pt
level: medium
tags: template-literal
origin: ghaiklor
---

## Desafio

Implemente `ReplaceAll<S, From, To>`, que substitui todas as substrings `From` por `To` na string dada `S`

Por exemplo

```ts
type replaced = ReplaceAll<'t y p e s', ' ', ''> // expected to be 'types'
```

## Solução

Vamos basear esta solução na do tipo [`Replace`](./medium-replace.md).

A string de entrada `S` precisa ser dividida em três partes: a parte à esquerda de `From`, o próprio `From` e a parte à direita de `From`. Podemos fazer isso com tipos condicionais e inferência.

Com a string inferida e as partes conhecidas, podemos retornar um novo tipo de template literal construído com elas e com a nossa parte `To`:

```ts
type ReplaceAll<
  S extends string,
  From extends string,
  To extends string,
> = From extends ""
  ? S
  : S extends `${infer L}${From}${infer R}`
  ? `${L}${To}${R}`
  : S;
```

Esta solução substitui uma única correspondência, mas precisamos substituir todas. É fácil conseguir isso passando a nova string como parâmetro ao próprio tipo (recursivamente):

```ts
type ReplaceAll<
  S extends string,
  From extends string,
  To extends string,
> = From extends ""
  ? S
  : S extends `${infer L}${From}${infer R}`
  ? ReplaceAll<`${L}${To}${R}`, From, To>
  : S;
```

Porém, na próxima chamada recursiva, caracteres podem ser substituídos de um jeito inesperado. Por exemplo, chamar `ReplaceAll<"fooo", "fo", "f">` leva a `foo -> fo -> f`. Então precisamos guardar a parte da string já processada:

```typescript
type ReplaceAll<
  S extends string,
  From extends string,
  To extends string,
  Before extends string = "",
> = From extends ""
  ? S
  : S extends `${Before}${infer L}${From}${infer R}`
  ? ReplaceAll<`${Before}${L}${To}${R}`, From, To, `${Before}${L}${To}`>
  : S;
```

## Referências

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
