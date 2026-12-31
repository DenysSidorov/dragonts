---
id: 599
title: Merge
lang: pt
level: medium
tags: object
origin: ghaiklor
---

## Desafio

Una dois tipos em um novo tipo. As chaves do segundo tipo substituem as do primeiro.

Por exemplo

```ts
type foo = {
  name: string
  age: string
}
type coo = {
  age: number
  sex: string
}

type Result = Merge<foo, coo> // expected to be {name: string, age: number, sex: string}
```

## Solução

Este desafio me lembra o desafio [“append to object”](./medium-append-to-object.md). Lá usamos o operador de união para reunir todas as propriedades do objeto e uma string.

Podemos usar o mesmo truque aqui para reunir os nomes de todas as propriedades dos dois objetos. Assim, nosso tipo mapeado contém as propriedades dos dois:

```typescript
type Merge<F, S> = { [P in keyof F | keyof S]: never };
```

Com os nomes das propriedades dos dois objetos, podemos começar a obter os tipos dos valores. Começamos por `S`, porque ele tem prioridade maior e pode substituir o tipo do valor de `F`. Mas também precisamos verificar se a propriedade existe em `S`:

```typescript
type Merge<F, S> = {
  [P in keyof F | keyof S]: P extends keyof S ? S[P] : never;
};
```

Se a propriedade não estiver em `S`, verificamos se ela existe em `F` e, se existir, pegamos dali o tipo do valor:

```typescript
type Merge<F, S> = {
  [P in keyof F | keyof S]: P extends keyof S
    ? S[P]
    : P extends keyof F
    ? F[P]
    : never;
};
```

Assim unimos dois objetos, com `S` tendo prioridade maior.

## Referências

- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
- [keyof and Lookup Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-1.html#keyof-and-lookup-types)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
