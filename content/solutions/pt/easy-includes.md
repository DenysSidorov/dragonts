---
id: 898
title: Includes
lang: pt
level: easy
tags: array
origin: ghaiklor
---

## Desafio

Implemente a função `Array.includes` do JavaScript no sistema de tipos. O tipo recebe dois argumentos. O resultado deve ser um booleano, `true` ou `false`.

Por exemplo:

```ts
type isPillarMen = Includes<['Kars', 'Esidisi', 'Wamuu', 'Santana'], 'Dio'> // expected to be `false`
```

## Solução

Começamos escrevendo o tipo que aceita dois argumentos: `T` (uma tupla) e `U` (o que estamos procurando).

```typescript
type Includes<T, U> = never;
```

Antes de procurar algo em uma tupla, é mais fácil “convertê-la” em uma união. Para isso, podemos usar tipos indexados. Se acessamos `T[number]`, o TypeScript retorna uma união de todos os elementos de `T`. Por exemplo, se você tem `T = [1, 2, 3]`, acessá-lo com `T[number]` retorna `1 | 2 | 3`.

```typescript
type Includes<T, U> = T[number];
```

Mas há um erro: “Type ‘number’ cannot be used to index type ‘T’”. Isso acontece porque não temos uma restrição sobre `T`. Precisamos dizer ao TypeScript que `T` é um array.

```typescript
type Includes<T extends unknown[], U> = T[number];
```

Temos uma união de elementos. Como verificar se um elemento existe em uma união? Podemos usar a palavra-chave `extends` para verificar se `U` está em `T[number]` e, se estiver, retornar true.

```typescript
type Includes<T extends unknown[], U> = U extends T[number] ? true : false;
```

## Referências

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Index Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
