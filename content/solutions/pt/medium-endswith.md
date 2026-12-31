---
id: 2693
title: EndsWith
lang: pt
level: medium
tags: template-literal
origin: ghaiklor
---

## Desafio

Implemente `EndsWith<T, U>`, que recebe dois tipos de string exatos e retorna se `T` termina com `U`

Por exemplo:

```typescript
type a = EndsWith<'abc', 'bc'> // expected to be true
type b = EndsWith<'abc', 'abc'> // expected to be true
type c = EndsWith<'abc', 'd'> // expected to be false
```

## Solução

Este desafio está na categoria média, mas acho que não deveria estar. É mais de nível fácil do que médio. Mas quem sou eu para julgar.

Precisamos verificar se a string termina com a string indicada. É claro que os tipos de template literal vão ser úteis.

Vamos começar com o tipo de template literal que representa qualquer string. Neste momento, o conteúdo não importa, então podemos deixar o tipo `any` aqui:

```typescript
type EndsWith<T extends string, U extends string> = T extends `${any}`
  ? never
  : never;
```

Com isso estamos dizendo: “ei, compilador, verifique se o tipo literal de string `T` estende o tipo `any`”. E é verdade, ele estende.

Agora vamos acrescentar a substring que queremos verificar. Nós a passamos pelo parâmetro de tipo `U` e precisamos verificar se ela está no fim da string. Que assim seja:

```typescript
type EndsWith<T extends string, U extends string> = T extends `${any}${U}`
  ? never
  : never;
```

Com essa construção, verificamos se a string estende qualquer coisa, mas termina com `U`; simples assim. Só falta retornar tipos literais booleanos de acordo com o resultado:

```typescript
type EndsWith<T extends string, U extends string> = T extends `${any}${U}`
  ? true
  : false;
```

## Referências

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
