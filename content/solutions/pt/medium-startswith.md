---
id: 2688
title: StartsWith
lang: pt
level: medium
tags: template-literal
origin: ghaiklor
---

## Desafio

Implemente `StartsWith<T, U>`, que recebe dois tipos de string exatos e retorna se `T` começa com `U`

Por exemplo

```typescript
type a = StartsWith<'abc', 'ac'> // expected to be false
type b = StartsWith<'abc', 'ab'> // expected to be true
type c = StartsWith<'abc', 'abcd'> // expected to be false
```

## Solução

Conhecendo os tipos de template literal do TypeScript, a solução fica bem óbvia. Vamos começar com um tipo inicial que contém o tipo `any`:

```typescript
type StartsWith<T, U> = any;
```

Precisamos verificar se o parâmetro de tipo `T` começa com o literal de string de `U`. Vou simplificar e verificar apenas se `T` é `U`, usando tipos condicionais:

```typescript
type StartsWith<T, U> = T extends `${U}` ? never : never;
```

Se o parâmetro de tipo `T` for igual ao parâmetro de tipo `U`, seguimos o ramo verdadeiro do tipo condicional. Mas eles não precisam ser iguais; precisamos verificar se começa com `U`. Em outras palavras, não importa se há algo depois de `U` no nosso tipo literal. Então usamos o tipo `any` ali:

```typescript
type StartsWith<T, U> = T extends `${U}${any}` ? never : never;
```

Se o tipo `T` corresponde ao padrão de uma string que começa com `U`, retornamos o tipo literal `true`. Caso contrário, retornamos `false`:

```typescript
type StartsWith<T, U> = T extends `${U}${any}` ? true : false;
```

Todos os testes passam, mas ainda recebemos um erro de compilação: “Type ‘U’ is not assignable to type ‘string | number | bigint | boolean | null | undefined’.”. Isso acontece porque não acrescentamos ao genérico uma restrição que mostre que `U` é uma string. Vamos acrescentá-la:

```typescript
type StartsWith<T, U extends string> = T extends `${U}${any}` ? true : false;
```

## Referências

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html)
