---
id: 612
title: KebabCase
lang: pt
level: medium
tags: template-literal
origin: ghaiklor
---

## Desafio

Converta uma string em `camelCase` ou `PascalCase` para `kebab-case`.

`FooBarBaz` -> `foo-bar-baz`

Por exemplo

```ts
type FooBarBaz = KebabCase<"FooBarBaz">
const foobarbaz: FooBarBaz = "foo-bar-baz"

type DoNothing = KebabCase<"do-nothing">
const doNothing: DoNothing = "do-nothing"
```

## Solução

Este desafio tem muito em comum com o desafio [“CamelCase”](./hard-camelcase.md). Começamos pela inferência: precisamos conhecer o primeiro caractere e a cauda.

```typescript
type KebabCase<S> = S extends `${infer C}${infer T}` ? never : never;
```

Quando não há mais o padrão de caractere e cauda, terminamos a string e não resta nada. Então apenas retornamos a string de entrada sem mudanças.

```typescript
type KebabCase<S> = S extends `${infer C}${infer T}` ? never : S;
```

Mas, se temos o padrão, precisamos tratar dois casos: quando a cauda não começa com maiúscula e quando começa. Para verificar isso, podemos usar o tipo `Uncapitalize`.

```typescript
type KebabCase<S> = S extends `${infer C}${infer T}`
  ? T extends Uncapitalize<T>
    ? never
    : never
  : S;
```

O que fazer se a cauda não começar com maiúscula? Podemos ter, por exemplo, “Foo” ou “foo”. Então passamos o primeiro caractere para minúscula e deixamos a cauda sem modificações. Não esqueça que precisamos continuar aplicando o tipo para processar os outros caracteres.

```typescript
type KebabCase<S> = S extends `${infer C}${infer T}`
  ? T extends Uncapitalize<T>
    ? `${Uncapitalize<C>}${KebabCase<T>}`
    : never
  : S;
```

O último caso é quando a cauda começa com maiúscula, por exemplo “fooBar”. Precisamos passar o primeiro caractere para minúscula, acrescentar o hífen e continuar processando a cauda recursivamente. Não é preciso passar a cauda para minúscula aqui, porque isso vai acontecer de qualquer forma em `Uncapitalize<C>`.

```typescript
type KebabCase<S> = S extends `${infer C}${infer T}`
  ? T extends Uncapitalize<T>
    ? `${Uncapitalize<C>}${KebabCase<T>}`
    : `${Uncapitalize<C>}-${KebabCase<T>}`
  : S;
```

## Referências

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
