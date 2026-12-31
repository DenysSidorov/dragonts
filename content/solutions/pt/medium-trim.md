---
id: 108
title: Trim
lang: pt
level: medium
tags: template-literal
origin: ghaiklor
---

## Desafio

Implemente `Trim<T>`, que recebe um tipo de string exato e retorna uma nova string sem os espaços em branco das duas pontas.

Por exemplo

```ts
type trimmed = Trim<'  Hello World  '> // expected to be 'Hello World'
```

## Solução

A mesma tarefa de [`TrimLeft<T>`](./medium-trimleft.md) (quase). Lá usamos [tipos de template literal](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types) para modelar a string no sistema de tipos.

Agora há três casos: espaço em branco à esquerda, espaço em branco à direita e a string sem espaços dos dois lados.

Vamos começar modelando o caso do espaço à esquerda. Combinando um tipo de template literal com um tipo condicional, podemos inferir o resto da string sem o espaço. Nesse caso, continuamos recursivamente a remover os espaços da esquerda até não haver mais nenhum e então retornamos a string sem mudanças:

```ts
type Trim<S> = S extends ` ${infer R}` ? Trim<R> : S;
```

Quando não há mais espaços à esquerda, precisamos verificar se há algum à direita e fazer o mesmo:

```ts
type Trim<S> = S extends ` ${infer R}`
  ? Trim<R>
  : S extends `${infer L} `
  ? Trim<L>
  : S;
```

Assim removemos os espaços da esquerda e depois os da direita, até não haver mais nenhum, e simplesmente retornamos a própria string.

Mas agora alguns testes falham. Isso acontece porque não tratamos as quebras de linha e as tabulações.

Não quero duplicar a união, então criei um tipo separado e troquei o espaço em branco por ele:

```ts
type Whitespace = " " | "\n" | "\t";
type Trim<S> = S extends `${Whitespace}${infer R}`
  ? Trim<R>
  : S extends `${infer L}${Whitespace}`
  ? Trim<L>
  : S;
```

## Referências

- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive conditional types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
