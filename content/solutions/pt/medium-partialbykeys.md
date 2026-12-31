---
id: 2757
title: PartialByKeys
lang: pt
level: medium
tags: object-keys union
origin: ghaiklor
---

## Desafio

Implemente um genérico `PartialByKeys<T, K>` que recebe dois argumentos de tipo, `T` e `K`.

`K` especifica o conjunto de propriedades de `T` que devem ser opcionais. Quando `K` não é fornecido, todas as propriedades devem ser opcionais, assim como no `Partial<T>` normal.

Por exemplo

```typescript
interface User {
  name: string
  age: number
  address: string
}

type UserPartialName = PartialByKeys<User, 'name'> // { name?:string; age:number; address:string }
```

## Solução

Certo, vamos dividir o desafio em três partes.

- Extrair todas as propriedades de `T` que estão em `K` e marcá-las como opcionais.
- Extrair todas as propriedades de `T` que não estão em `K` e mantê-las como estão.
- Unir os dois tipos acima para obter a resposta.

Certo, como criar um novo tipo pegando todas as propriedades de `T`, exceto `K`?

Isso mesmo. Podemos usar o tipo utilitário `Omit`, oferecido pelo TypeScript, ou criar o nosso próprio Omit.

```typescript
type MyOmit<F, S> = { [P in keyof F as P extends S ? never : P]: F[P] };
type EverythingFromTExceptK<T, K> = MyOmit<T, K>;
```

Agora vamos extrair todas as propriedades de `K` presentes em `T` e marcá-las como opcionais. Podemos fazer isso com [tipos mapeados](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html).

```typescript
type OptionalProperties<T, K> = {
  [P in keyof T as P extends K ? P : never]?: T[P];
};
```

Incrível, não? Agora que temos as duas partes da solução, vamos uni-las.

```typescript
type PartialByKeys<T, K = keyof T> = OptionalProperties<T, K> &
  EverythingFromTExceptK<T, K>;
```

Observe que isso ainda não resolve o nosso problema. Olhando melhor o tipo gerado, vemos que `PartialByKeys` produz `{...properties} & {...some other properties}`. Então, para chegar à resposta final, precisamos unir os dois tipos em um só.

```typescript
type MyMerge<T> = { [P in keyof T]: T[P] };
type PartialByKeys<T, K = keyof T> = MyMerge<
  OptionalProperties<T, K> & EverythingFromTExceptK<T, K>
>;
```

## Referências

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
