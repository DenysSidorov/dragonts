---
id: 529
title: Absolute
lang: pt
level: medium
tags: math template-literal
origin: ghaiklor
---

## Desafio

Implemente o tipo `Absolute`, que recebe string, number ou bigint. O resultado deve ser uma string com o número positivo

Por exemplo

```ts
type Test = -100
type Result = Absolute<Test> // expected to be "100"
```

## Solução

A maneira mais fácil de obter o valor absoluto de um número é convertê-lo em string e remover o sinal “-”. Não estou brincando, literalmente: remover o sinal “-”.

Podemos verificar se o tipo tem um sinal “-” em seu tipo de template literal e, se tiver, inferir a parte sem o sinal “-”; caso contrário, retornar o próprio tipo:

```typescript
type Absolute<T extends number | string | bigint> = T extends `-${infer N}`
  ? N
  : T;
```

Por exemplo, se fornecermos o tipo `T = “-50”`, ele vai corresponder a `“-<N>”`, em que `N` será apenas “50”. É assim que funciona.

Vemos que alguns testes ainda falham. Isso acontece porque nem sempre retornamos strings. Um número positivo não corresponde ao tipo literal e é retornado como número, mas precisamos retornar uma string.

Vamos corrigir isso embrulhando `T` em um tipo de template literal:

```typescript
type Absolute<T extends number | string | bigint> = T extends `-${infer N}`
  ? N
  : `${T}`;
```

Mesmo assim, alguns testes falham. Não tratamos o caso em que `T` é um número negativo. O número não corresponde ao tipo de template literal da condição, então o número negativo é retornado como string. Para resolver, podemos converter o número em string:

```typescript
type Absolute<T extends number | string | bigint> = `${T}` extends `-${infer N}`
  ? N
  : `${T}`;
```

Como resultado, temos um tipo que recebe qualquer `number`, `string` ou `bigint` e o converte em string. Depois, ele infere o número sem o sinal “-” e o retorna, ou simplesmente retorna a string sem mudanças.

## Referências

- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
