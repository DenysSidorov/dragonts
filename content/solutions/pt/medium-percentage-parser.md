---
id: 1978
title: Percentage Parser
lang: pt
level: medium
tags: parser
origin: ghaiklor
---

## Desafio

Implemente PercentageParser<T extends string>. Compare T com a expressão regular `/^(\+|\-)?(\d*)?(\%)?$/` e obtenha três correspondências.

A estrutura deve ser: [`mais ou menos`, `número`, `unidade`]. O que não for capturado será, por padrão, uma string vazia.

Por exemplo:

```ts
type PString1 = ""
type PString2 = "+85%"
type PString3 = "-85%"
type PString4 = "85%"
type PString5 = "85"

type R1 = PercentageParser<PString1> // expected ['', '', '']
type R2 = PercentageParser<PString2> // expected ["+", "85", "%"]
type R3 = PercentageParser<PString3> // expected ["-", "85", "%"]
type R4 = PercentageParser<PString4> // expected ["", "85", "%"]
type R5 = PercentageParser<PString5> // expected ["", "85", ""]
```

## Solução

Analisar textos com um parser é uma tarefa muito interessante (para mim, pelo menos). Mas não podemos fazer muito aqui, onde só temos um sistema de tipos. Não será uma solução brilhante para a posteridade, mas será boa o bastante.

Precisamos extrair três componentes da string: o sinal, o número e o símbolo de porcentagem. Para simplificar a solução, vamos dividir a tarefa em três tipos separados. O primeiro extrai o sinal da string, o segundo retorna o número, e o terceiro, o símbolo de porcentagem.

Vamos começar pelo sinal. Precisamos verificar se o primeiro caractere da string é mais ou menos. Para isso, precisamos inferir o primeiro caractere:

```typescript
type ParseSign<T extends string> = T extends `${infer S}${any}` ? never : never;
```

Com o primeiro caractere no parâmetro de tipo `S`, podemos verificar se ele é mais ou menos. Se for, retornamos `S`, o sinal que acabamos de inferir. Em todos os outros casos, retornamos uma string vazia, ou seja, não há mais nem menos:

```typescript
type ParseSign<T extends string> = T extends `${infer S}${any}`
  ? S extends "+" | "-"
    ? S
    : ""
  : "";
```

Assim temos um tipo que retorna o sinal, caso ele esteja na string. Agora podemos fazer o mesmo com o símbolo de porcentagem.

Vamos verificar se a string recebida tem um símbolo de porcentagem no fim:

```typescript
type ParsePercent<T extends string> = T extends `${any}%` ? never : never;
```

Se houver um símbolo de porcentagem, bem... nós o retornamos; caso contrário, uma string vazia. Simples assim.

```typescript
type ParsePercent<T extends string> = T extends `${any}%` ? "%" : "";
```

Com dois parsers responsáveis pelos símbolos, podemos começar a pensar no número. Precisamos inferir a parte da string que está entre eles. O problema é que esses símbolos são opcionais.

Para aceitar o caractere opcional, precisamos repetir a mesma lógica de verificação que já tínhamos. Por quê? Porque, se não nos livrarmos dos símbolos, eles vão aparecer no nosso número, e não queremos isso. Precisamos removê-los somente se estiverem presentes.

Mas temos sorte: já fizemos isso nos parsers anteriores. Só precisamos combiná-los e inferir o número:

```typescript
type ParseNumber<T extends string> =
  T extends `${ParseSign<T>}${infer N}${ParsePercent<T>}` ? never : never;
```

Percebe o que está acontecendo? Primeiro analisamos o sinal e, se ele estiver presente, obtemos um caractere que entra como parte do tipo de template literal. Assim, a parte inferida fica sem o sinal. O mesmo vale para o símbolo de porcentagem: se estiver presente, ele entra como parte do tipo de template literal, e não da parte inferida.

Isso nos deixa apenas com o número, que inferimos com a palavra-chave `infer`. Vamos retorná-lo:

```typescript
type ParseNumber<T extends string> =
  T extends `${ParseSign<T>}${infer N}${ParsePercent<T>}` ? N : "";
```

Aposto que você já entendeu como combinar tudo isso. Como diz o enunciado, precisamos retornar uma tupla com três elementos. Então vamos fazer isso e preenchê-la com os nossos tipos:

```typescript
type PercentageParser<A extends string> = [
  ParseSign<A>,
  ParseNumber<A>,
  ParsePercent<A>,
];
```

Parabéns! Temos um parser simples implementado no sistema de tipos.

## Referências

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
