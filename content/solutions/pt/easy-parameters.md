---
id: 3312
title: Parameters
lang: pt
level: easy
tags: infer tuple built-in
origin: ghaiklor
---

## Desafio

Implemente o genérico embutido Parameters<T> sem usá-lo.

Por exemplo:

```ts
const foo = (arg1: string, arg2: number): void => {}

type FunctionParamsType = MyParameters<typeof foo> // [arg1: string, arg2: number]
```

## Solução

Este desafio pede parte das informações de uma função; mais precisamente, os parâmetros dela. Vamos começar declarando um tipo que aceita um tipo genérico `T`, do qual vamos obter os parâmetros:

```typescript
type MyParameters<T> = any;
```

Agora, qual é a forma certa de “obter um tipo que ainda não conhecemos”? Usando inferência! Mas, antes disso, vamos começar com um tipo condicional simples que reconhece a função:

```typescript
type MyParameters<T> = T extends (...args: any[]) => any ? never : never;
```

Aqui verificamos se o tipo `T` corresponde a uma função com quaisquer argumentos e qualquer tipo de retorno. Agora podemos trocar `any[]` na lista de parâmetros pela inferência:

```typescript
type MyParameters<T> = T extends (...args: infer P) => any ? never : never;
```

Assim, o compilador do TypeScript infere a lista de parâmetros da função e a atribui ao tipo `P`. Só falta retornar o tipo no ramo:

```typescript
type MyParameters<T> = T extends (...args: infer P) => any ? P : never;
```

## Referências

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
