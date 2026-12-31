---
id: 189
title: Awaited
lang: pt
level: easy
tags: promise
origin: ghaiklor
---

## Desafio

Se temos um tipo embrulhado, como Promise, como obter o tipo que está dentro dele?

Por exemplo: se temos `Promise<ExampleType>`, como obter ExampleType?

```ts
type ExampleType = Promise<string>

type Result = MyAwaited<ExampleType> // string
```

> Esta questão foi adaptada do [artigo original](https://dev.to/macsikora/advanced-typescript-exercises-question-1-45k4) de [@maciejsikora](https://github.com/maciejsikora)

## Solução

Um desafio bem interessante, que exige conhecer um dos recursos subestimados do TypeScript, na minha humilde opinião.

Mas, antes de explicar o que quero dizer, vamos analisar o desafio. O autor pede para desembrulhar o tipo. O que é desembrulhar? É extrair o tipo interno de outro tipo.

Vou explicar com um exemplo. Se você tem um tipo `Promise<string>`, desembrulhar o tipo `Promise` resulta no tipo `string`. Tiramos o tipo interno do externo.

Observe que também é preciso desembrulhar o tipo recursivamente. Por exemplo, se você tem o tipo `Promise<Promise<string>>`, precisa retornar o tipo `string`.

Vamos ao desafio. Começo pelo caso mais simples. Se o nosso tipo `Awaited` recebe `Promise<string>`, precisamos retornar `string`; caso contrário, retornamos o próprio `T`, porque ele não é uma Promise:

```ts
type Awaited<T> = T extends Promise<string> ? string : T;
```

Mas há um problema. Assim só conseguimos tratar strings dentro de `Promise`, e precisamos tratar qualquer caso. Como fazer isso? Como obter o tipo de `Promise` se não sabemos o que há lá dentro?

Para isso, o TypeScript tem a inferência de tipos em tipos condicionais! Você pode dizer ao compilador: “ei, quando souber qual é o tipo, atribua-o ao meu parâmetro de tipo, por favor”. Você pode ler mais sobre a [inferência de tipos em tipos condicionais aqui](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-8.html#type-inference-in-conditional-types).

Conhecendo a inferência de tipos, podemos atualizar a solução. Em vez de verificar `Promise<string>` no tipo condicional, trocamos `string` por `infer R`, porque não sabemos o que deve estar ali. A única coisa que sabemos é que se trata de um `Promise<T>` com algum tipo dentro.

Quando o TypeScript descobre o tipo dentro de `Promise`, ele o atribui ao nosso parâmetro de tipo `R`, que fica disponível no ramo “true”. É exatamente ali que o retornamos:

```ts
type Awaited<T> = T extends Promise<infer R> ? R : T;
```

Estamos quase terminando, mas do tipo `Promise<Promise<string>>` ainda obtemos `Promise<string>`. Então precisamos repetir o mesmo processo recursivamente, o que se consegue usando o próprio tipo `Awaited`:

```ts
type Awaited<T> = T extends Promise<infer R> ? Awaited<R> : T;
```

## Referências

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type Inference in Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
