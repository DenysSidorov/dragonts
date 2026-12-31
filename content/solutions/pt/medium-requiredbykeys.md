---
id: 2759
title: RequiredByKeys
lang: pt
level: medium
tags: object-keys
origin: ghaiklor
---

## Desafio

Implemente um genérico `RequiredByKeys<T,  K>` que recebe dois argumentos de tipo, `T` e `K`.

`K` especifica o conjunto de propriedades de `T` que devem ser obrigatórias. Quando `K` não é fornecido, todas as propriedades devem ser obrigatórias, assim como no `Required<T>` normal.

Por exemplo

```typescript
interface User {
  name?: string
  age?: number
  address?: string
}

type UserRequiredName = RequiredByKeys<User, 'name'> // { name: string; age?: number; address?: string }

```

## Solução

O desafio pede para marcar como obrigatórias todas as propriedades presentes em `K`. Então, primeiro, vamos extrair essas propriedades.

```ts
type RequiredProperties<T, K> = {
  [P in keyof T as P extends K ? P : never]-?: T[P];
};
```

Repare que usamos `-?` na expressão acima. É o que chamamos de [modificador de mapeamento](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#mapping-modifiers). Ele diz ao TypeScript que não queremos o modificador opcional `?` em nenhuma das propriedades.

Agora que temos as propriedades **obrigatórias**, vamos extrair as que devem ficar intactas. São as propriedades que não estão em `K`.

```ts
type MyOmit<F, S> = { [P in keyof F as P extends S ? never : P]: F[P] };

type EverythingFromTExceptK<T, K> = MyOmit<T, K>;
```

Como temos as duas partes da solução, vamos uni-las em um único tipo.

```ts
type MyMerge<T> = { [P in keyof T]: T[P] };

type RequiredByKeys<T, K = keyof T> = MyMerge<
  RequiredProperties<T, K> & EverythingFromTExceptK<T, K>
>;
```

## Referências

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Mapping Modifier](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#mapping-modifiers)
