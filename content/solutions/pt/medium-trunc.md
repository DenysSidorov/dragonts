---
id: 5140
title: Trunc
lang: pt
level: medium
tags: template-literal
origin: ghaiklor
---

## Desafio

Implemente a versão de tipos de ```Math.trunc```, que recebe uma string ou um número e retorna a parte inteira, removendo os dígitos decimais.

Por exemplo:

```typescript
type A = Trunc<12.34> // 12
```

## Solução

É fácil obter a parte de um número antes do ponto se o próprio número for uma string. Assim, basta dividir a string pelo ponto e pegar a primeira parte.

Graças aos tipos de template literal do TypeScript, é fácil fazer isso. Primeiro, vamos começar com o tipo inicial que precisamos implementar:

```typescript
type Trunc<T> = any;
```

Temos um único parâmetro de tipo, que recebe o próprio número. Como dissemos, será fácil obter a primeira parte dividindo a string, então precisamos converter o número em string:

```typescript
type Trunc<T> = `${T}`;
```

Recebemos o erro “Type 'T' is not assignable to type 'string | number | bigint | boolean | null | undefined”. Para corrigi-lo, vamos acrescentar ao parâmetro de tipo `T` uma restrição genérica que limita as entradas a números e strings:

```typescript
type Trunc<T extends number | string> = `${T}`;
```

Agora temos uma representação do nosso número como string. Em seguida, podemos usar um tipo condicional para verificar se a string tem um ponto. Se tiver, inferimos as partes dela:

```typescript
type Trunc<T extends number | string> = `${T}` extends `${infer R}.${infer _}`
  ? never
  : never;
```

Com essa verificação, podemos diferenciar os casos em que o ponto existe e em que não existe.

Quando o ponto existe, obtemos a parte antes dele no parâmetro de tipo `R` e podemos retorná-la, ignorando a parte depois do ponto:

```typescript
type Trunc<T extends number | string> = `${T}` extends `${infer R}.${infer _}`
  ? R
  : never;
```

Mas o que retornar se não houver ponto na string? Bem, significa que não há nada para truncar, então retornamos o tipo de entrada sem modificações:

```typescript
type Trunc<T extends number | string> = `${T}` extends `${infer R}.${infer _}`
  ? R
  : `${T}`;
```

Assim, passamos em todos os testes no momento em que escrevo a solução!

## Referências

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
