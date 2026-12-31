---
id: 5117
title: Without
lang: pt
level: medium
tags: union array
origin: ghaiklor
---

## Desafio

Implemente a versão de tipos de Lodash.without: Without<T, U> recebe um array T e um número ou array U, e retorna um array sem os elementos de U.

```ts
type Res = Without<[1, 2], 1>; // expected to be [2]
type Res1 = Without<[1, 2, 4, 1, 5], [1, 2]>; // expected to be [4, 5]
type Res2 = Without<[2, 3, 2, 3, 2, 3, 2, 3], [2, 3]>; // expected to be []
```

## Solução

Este desafio foi mesmo interessante. Precisamos implementar um tipo que consiga filtrar itens de uma tupla. Começamos com o tipo inicial:

```typescript
type Without<T, U> = any;
```

Como precisamos trabalhar com itens específicos da tupla, uso a inferência para obter um item e o resto dela:

```typescript
type Without<T, U> = T extends [infer H, ...infer T] ? never : never;
```

Com um item da tupla, podemos verificar se ele é do tipo `U`. Precisamos dessa verificação para decidir se devemos acrescentar o elemento ao resultado ou não:

```typescript
type Without<T, U> = T extends [infer H, ...infer T]
  ? H extends U
    ? never
    : never
  : never;
```

Se ele estende o tipo de entrada `U`, não precisamos dele no tipo resultante. Então o pulamos e retornamos uma tupla sem ele. Mas, como também precisamos processar os outros itens, não retornamos uma tupla vazia, e sim uma tupla com outra chamada recursiva de `Without`:

```typescript
type Without<T, U> = T extends [infer H, ...infer T]
  ? H extends U
    ? [...Without<T, U>]
    : never
  : never;
```

Assim, pulamos em `T` tudo o que estiver indicado como `U`. Porém, quando a verificação diz que não devemos pular o elemento, retornamos uma tupla com ele:

```typescript
type Without<T, U> = T extends [infer H, ...infer T]
  ? H extends U
    ? [...Without<T, U>]
    : [H, ...Without<T, U>]
  : never;
```

Resta um último tipo `never` para resolver. Como estamos trabalhando com tipos de tupla variádicos e fazendo o spread deles, em vez de `never` devemos retornar uma tupla vazia:

```typescript
type Without<T, U> = T extends [infer H, ...infer T]
  ? H extends U
    ? [...Without<T, U>]
    : [H, ...Without<T, U>]
  : [];
```

Temos uma solução que funciona quando `U` é um tipo primitivo. Mas, no desafio, ele também pode ser uma tupla de números. Para aceitar esse caso, podemos estender o tipo `U` em `H extends U` com um tipo condicional que o verifica.

Se `U` for uma tupla de números, retornamos todos os itens dela como uma união; caso contrário, apenas `U`:

```typescript
type Without<T, U> = T extends [infer H, ...infer T]
  ? H extends (U extends number[] ? U[number] : U)
    ? [...Without<T, U>]
    : [H, ...Without<T, U>]
  : [];
```

Parabéns! Implementamos no sistema de tipos o método `.without()` do lodash.

## Referências

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
