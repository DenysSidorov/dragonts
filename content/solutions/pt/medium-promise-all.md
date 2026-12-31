---
id: 20
title: Promise.all
lang: pt
level: medium
tags: array built-in
origin: ghaiklor
---

## Desafio

Tipe a função `PromiseAll`, que aceita um array de objetos PromiseLike; o valor retornado deve ser `Promise<T>`, em que `T` é o array de resultados resolvidos.

```ts
const promise1 = Promise.resolve(3);
const promise2 = 42;
const promise3 = new Promise<string>((resolve, reject) => {
  setTimeout(resolve, 100, 'foo');
});

// expected to be `Promise<[number, 42, string]>`
const p = PromiseAll([promise1, promise2, promise3] as const)
```

## Solução

Um desafio interessante, na minha humilde opinião. Vou explicá-lo passo a passo.

Começamos com a solução mais simples: uma função que retorna `Promise<T>`. Afinal, precisamos retornar `Promise<T>`, em que `T` é um array com os tipos das promises resolvidas:

```ts
declare function PromiseAll<T>(values: T): Promise<T>;
```

Agora vamos pensar em como calcular os tipos das promises resolvidas. Partimos do fato de que `values` é um array. Vamos mostrar isso nos nossos tipos. Com os [tipos de tupla variádicos](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types), podemos desdobrar os tipos dele para trabalhar mais facilmente com os elementos:

```ts
declare function PromiseAll<T extends unknown[]>(values: [...T]): Promise<T>;
```

Opa, recebemos o erro de compilação “Argument of type ‘readonly [1, 2, 3]’ is not assignable to parameter of type ‘[1, 2, 3]’.”. Isso acontece porque não esperávamos um modificador `readonly` no parâmetro `values`. Vamos corrigir acrescentando o modificador ao parâmetro:

```ts
declare function PromiseAll<T extends unknown[]>(
  values: readonly [...T],
): Promise<T>;
```

Temos uma solução que funciona até em um dos testes, porque ele não tem promises dentro. Retornamos `Promise<T>`, em que `T` é um array com os mesmos tipos do parâmetro `values`. Mas, assim que aparece uma `Promise` dentro de `values`, tudo desanda.

O motivo é que não desembrulhamos o tipo de `Promise` e o retornamos como está. Então vamos trocar `T` por um tipo condicional que verifica se o elemento é uma `Promise`. Se for, retornamos o tipo interno; caso contrário, o tipo sem mudanças:

```ts
declare function PromiseAll<T extends unknown[]>(
  values: readonly [...T],
): Promise<T extends Promise<infer R> ? R : T>;
```

A solução ainda não funciona, porque `T` não é uma união, e sim uma tupla. Então precisamos percorrer cada elemento da tupla e verificar se o valor é uma `Promise` ou não:

```ts
declare function PromiseAll<T extends unknown[]>(
  values: readonly [...T],
): Promise<{ [P in keyof T]: T[P] extends Promise<infer R> ? R : T[P] }>;
```

## Referências

- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Index Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
