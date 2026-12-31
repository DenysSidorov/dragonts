---
id: 3326
title: BEM Style String
lang: pt
level: medium
tags: template-literal union tuple
origin: ghaiklor
---

## Desafio

A metodologia Bloco, Elemento, Modificador (BEM) é uma convenção popular para nomear classes no CSS.

Por exemplo, o componente bloco é representado como `btn`, um elemento que depende do bloco, como `btn__price`, e um modificador que muda o estilo do bloco, como `btn--big` ou `btn__price--warning`.

Implemente `BEM<B, E, M>`, que gera uma união de strings a partir desses três parâmetros, em que `B` é um literal de string e `E` e `M` são arrays de strings (podem estar vazios).

## Solução

Neste desafio, precisamos montar uma string específica seguindo regras. São 3 regras: bloco, elemento e modificador. Para simplificar o aspecto geral da solução, proponho dividi-las em três tipos separados.

Começamos pelo primeiro, Block:

```typescript
type Block<B extends string> = any;
```

Este é bem simples, porque só precisamos retornar um tipo de template literal com um parâmetro de tipo de entrada:

```typescript
type Block<B extends string> = `${B}`;
```

O próximo é Element. Ele não é um simples tipo de template literal como o Block, porque existe o caso em que o array de elementos está vazio. Então precisamos verificar se o array não está vazio e, nesse caso, construir a string. Sabendo que um array vazio retorna o tipo `never` quando acessado como `T[number]`, podemos verificar isso com um tipo condicional:

```typescript
type Element<E extends string[]> = E[number] extends never ? never : never;
```

Se o array de elementos estiver vazio, retornamos um tipo literal vazio (não é preciso ter uma string com o prefixo `__`):

```typescript
type Element<E extends string[]> = E[number] extends never ? `` : never;
```

Sabendo que o array não está vazio, precisamos acrescentar o prefixo `__` e combinar esses elementos em um tipo de template literal:

```typescript
type Element<E extends string[]> = E[number] extends never
  ? ``
  : `__${E[number]}`;
```

Aplicamos a mesma lógica ao último, Modifier. Se o array de modificadores estiver vazio, retornamos um tipo literal vazio. Caso contrário, retornamos o prefixo com a união dos modificadores:

```typescript
type Modifier<M extends string[]> = M[number] extends never
  ? ``
  : `--${M[number]}`;
```

Só falta combinar esses 3 tipos no nosso tipo inicial:

```typescript
type BEM<
  B extends string,
  E extends string[],
  M extends string[],
> = `${Block<B>}${Element<E>}${Modifier<M>}`;
```

A solução completa, com os 4 tipos, fica assim:

```typescript
type Block<B extends string> = `${B}`;
type Element<E extends string[]> = E[number] extends never
  ? ``
  : `__${E[number]}`;
type Modifier<M extends string[]> = M[number] extends never
  ? ``
  : `--${M[number]}`;
type BEM<
  B extends string,
  E extends string[],
  M extends string[],
> = `${Block<B>}${Element<E>}${Modifier<M>}`;
```

## Referências

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
