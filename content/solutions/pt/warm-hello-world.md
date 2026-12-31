---
id: 13
title: Hello, World
lang: pt
level: warm
tags: warm-up
origin: ghaiklor
---

## Desafio

Olá, mundo!

Em Type Challenges, usamos o próprio sistema de tipos para fazer as verificações.

Neste desafio, você precisa mudar o código a seguir para que os testes passem (sem erros de tipo).

```ts
// expected to be string
type HelloWorld = any
```

```ts
// you should make this work
type test = Expect<Equal<HelloWorld, string>>
```

Clique no botão `Take the Challenge` para começar a programar! Divirta-se!

## Solução

Este é um desafio de aquecimento para conhecer o ambiente, a forma de fazer os desafios e outras coisas. Tudo o que nos pedem aqui é, literalmente, colocar o tipo `string` no lugar de `any`:

```ts
type HelloWorld = string;
```

## Referências

- [Typed JavaScript at Any Scale](https://www.typescriptlang.org)
- [The TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [TypeScript for Java/C# Programmers](https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes-oop.html)
- [TypeScript for Functional Programmers](https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes-func.html)
