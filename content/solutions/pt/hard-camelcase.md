---
id: 114
title: CamelCase
lang: pt
level: hard
tags: template-literal
origin: ghaiklor
---

## Desafio

Implemente `CamelCase<T>`, que converte uma string `snake_case` em `camelCase`.

Por exemplo

```ts
type camelCase1 = CamelCase<'hello_world_with_types'> // expected to be 'helloWorldWithTypes'
type camelCase2 = CamelCase<'HELLO_WORLD_WITH_TYPES'> // expected to be same as previous one
```

## Solução

Há um padrão comum que podemos usar para inferir as partes da string: o hífen. Tudo o que vem antes do hífen é a cabeça, e tudo o que vem depois é a cauda. Vamos inferir essas partes.

```typescript
type CamelCase<S> = S extends `${infer H}-${infer T}` ? never : never;
```

E se esse padrão não existir? Retornamos a string de entrada sem mudanças.

```typescript
type CamelCase<S> = S extends `${infer H}-${infer T}` ? never : S;
```

Mas, se existir, precisamos remover o hífen e colocar em maiúscula a primeira letra da cauda. Também não esquecemos que pode haver outras substrings para processar, então fazemos isso recursivamente.

```typescript
type CamelCase<S> = S extends `${infer H}-${infer T}`
  ? `${H}${CamelCase<Capitalize<T>>}`
  : S;
```

O problema agora é que não tratamos os casos em que a cauda já começa com maiúscula. Podemos corrigir isso verificando se a cauda pode ser atribuída à cauda com inicial maiúscula.

```typescript
type CamelCase<S> = S extends `${infer H}-${infer T}`
  ? T extends Capitalize<T>
    ? never
    : `${H}${CamelCase<Capitalize<T>>}`
  : S;
```

O que fazer se a cauda já começar com maiúscula? Precisamos preservar o hífen e simplesmente pular essa parte. Claro, também de forma recursiva.

```typescript
type CamelCase<S> = S extends `${infer H}-${infer T}`
  ? T extends Capitalize<T>
    ? `${H}-${CamelCase<T>}`
    : `${H}${CamelCase<Capitalize<T>>}`
  : S;
```

Temos um tipo capaz de passar tipos de template literal para “camelCase”. Legal!

## Referências

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
