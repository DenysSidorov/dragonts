---
id: 4803
title: Trim Right
lang: pt
level: medium
tags: template-literal
origin: ghaiklor
---

## Desafio

Implemente `TrimRight<T>`, que recebe um tipo de string exato e retorna uma nova string sem os espaços em branco do fim.

Por exemplo:

```ts
type Trimmed = TrimRight<'   Hello World    '> // expected to be '   Hello World'
```

## Solução

Este desafio é realmente igual a outros dois, [Trim](./medium-trim.md) e [Trim Left](./medium-trimleft.md). Mas, desta vez, precisamos remover os espaços em branco da direita.

Começamos, como de costume, com o tipo vazio que precisamos implementar:

```typescript
type TrimRight<S extends string> = any;
```

Agora, como verificar se a string termina com um espaço em branco? Podemos usar um tipo condicional: pegamos o tipo literal de string de entrada e acrescentamos um espaço no fim:

```typescript
type TrimRight<S extends string> = S extends `${infer T} ` ? never : never;
```

Preste atenção na parte `infer T`. Se a string termina mesmo com um espaço em branco, precisamos pegar a parte dela sem o espaço. Por isso, inferimos essa parte da string no parâmetro de tipo `T`.

Com a parte da string sem o espaço da direita, podemos retorná-la:

```typescript
type TrimRight<S extends string> = S extends `${infer T} ` ? T : never;
```

Porém, isso só resolve o problema para um único espaço. E quando há mais deles? Para cobrir esses casos, precisamos continuar removendo os espaços até não restar nenhum. É fácil conseguir isso chamando o mesmo tipo recursivamente:

```typescript
type TrimRight<S extends string> = S extends `${infer T} `
  ? TrimRight<T>
  : never;
```

Agora nosso tipo remove os espaços um a um, recursivamente, até não haver mais nenhum. Nesse caso, o tipo condicional não se aplica, e seguimos o ramo falso. Ali, como já não há espaços, podemos retornar a string de entrada sem modificações:

```typescript
type TrimRight<S extends string> = S extends `${infer T} ` ? TrimRight<T> : S;
```

Pensei que essa fosse a solução, mas alguns testes falham. O motivo é que não tratamos os caracteres de tabulação e de quebra de linha. Então vamos movê-los para um tipo separado, `Whitespace`, com a lista de caracteres a tratar:

```typescript
type Whitespace = " " | "\n" | "\t";
```

Agora basta trocar o caractere escrito diretamente pelo tipo:

```typescript
type TrimRight<S extends string> = S extends `${infer T}${Whitespace}`
  ? TrimRight<T>
  : S;
```

A solução completa, com os dois tipos, é:

```typescript
type Whitespace = " " | "\n" | "\t";
type TrimRight<S extends string> = S extends `${infer T}${Whitespace}`
  ? TrimRight<T>
  : S;
```

## Referências

- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive conditional types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
