---
id: 5317
title: LastIndexOf
lang: pt
level: medium
tags: array
origin: ghaiklor
---

## Desafio

Implemente a versão de tipos de ```Array.lastIndexOf```: ```LastIndexOf<T, U>``` recebe um array ```T``` e qualquer ```U```, e retorna o índice do último ```U``` no array ```T```

Por exemplo:

```typescript
type Res1 = LastIndexOf<[1, 2, 3, 2, 1], 2> // 3
type Res2 = LastIndexOf<[0, 0, 0], 2> // -1
```

## Solução

Para encontrar o último índice na tupla, podemos simplesmente percorrê-la da direita até achar o item. Depois, com a correspondência, basta pegar a posição dela. Parece bem simples, então vamos começar.

Como de costume, um tipo vazio para começar:

```typescript
type LastIndexOf<T, U> = any;
```

O tipo tem dois parâmetros, `T` e `U`, em que `T` é a tupla e `U` é o item que procuramos. Vamos começar com um tipo condicional em que inferimos duas partes da tupla: uma é o último item (`I`), e a outra é o resto (`R`):

```typescript
type LastIndexOf<T, U> = T extends [...infer R, infer I] ? never : never;
```

Com o item da direita, podemos verificar se ele é igual ao que procuramos. Para isso, existe o tipo embutido `Equal`:

```typescript
type LastIndexOf<T, U> = T extends [...infer R, infer I]
  ? Equal<I, U> extends true
    ? never
    : never
  : never;
```

O que acontece se houver correspondência? Significa que o item foi encontrado, mas qual é o índice? Bem, ele é igual ao tamanho do resto à esquerda, certo? Então podemos usar esse tamanho como índice:

```typescript
type LastIndexOf<T, U> = T extends [...infer R, infer I]
  ? Equal<I, U> extends true
    ? R["length"]
    : never
  : never;
```

Quando não há correspondência, devemos continuar procurando o índice recursivamente:

```typescript
type LastIndexOf<T, U> = T extends [...infer R, infer I]
  ? Equal<I, U> extends true
    ? R["length"]
    : LastIndexOf<R, U>
  : never;
```

Por fim, se nenhuma correspondência for encontrada, retornamos `-1` como resposta:

```typescript
type LastIndexOf<T, U> = T extends [...infer R, infer I]
  ? Equal<I, U> extends true
    ? R["length"]
    : LastIndexOf<R, U>
  : -1;
```

## Referências

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
