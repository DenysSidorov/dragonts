---
id: 8987
title: Subsequence
lang: pt
level: medium
tags: union
origin: ghaiklor
---

## Desafio

Dado um array de elementos únicos, retorne todas as subsequências possíveis.

Uma subsequência é uma sequência que pode ser obtida de um array removendo alguns elementos, ou nenhum, sem mudar a ordem dos restantes.

Por exemplo:

```typescript
type A = Subsequence<[1, 2]> // [] | [1] | [2] | [1, 2]
```

## Solução

Este foi mesmo difícil. Ao resolvê-lo, lembrei de outro desafio bem parecido, [Permutation](./medium-permutation.md). Lá usamos recursão com tipos de tupla variádicos para fatiar uma tupla. Mas vamos nos ater a este desafio e resolvê-lo passo a passo.

Como de costume, vou começar com o tipo vazio que precisamos implementar:

```typescript
type Subsequence<T extends any[]> = any;
```

O desafio parece bem grande, então proponho dividi-lo primeiro em tarefas menores. No estilo “dividir para conquistar”, fica mais fácil implementar o tipo.

Suponha que temos uma tupla com um elemento dentro. Para inferir o valor dele, podemos usar um tipo condicional:

```typescript
type Subsequence<T extends any[]> = T extends [infer I] ? never : never;
```

Quando o parâmetro de tipo `T` contém uma tupla com um único elemento, ele é inferido no parâmetro de tipo `I`. Assim obtemos o elemento da tupla e podemos retorná-lo:

```typescript
type Subsequence<T extends any[]> = T extends [infer I] ? I : never;
```

Mas, quando não há elementos na tupla, podemos retornar uma tupla vazia:

```typescript
type Subsequence<T extends any[]> = T extends [infer I] ? I : [];
```

Com este tipo, conseguimos tratar tuplas sem elementos ou com um único elemento. Porém, assim que acrescentamos outro elemento à tupla de entrada, as coisas se complicam. Nosso tipo condicional não trata mais de um elemento, então vamos inferir o resto da tupla no parâmetro de tipo `R`:

```typescript
type Subsequence<T extends any[]> = T extends [infer I, ...infer R] ? I : [];
```

Neste ponto, dividimos a tupla de entrada em um único elemento, no parâmetro de tipo `I`, e o resto da tupla, no parâmetro de tipo `R`.

De acordo com o enunciado, precisamos retornar as subsequências como tuplas. Então embrulhamos o tipo retornado `I` em uma tupla:

```typescript
type Subsequence<T extends any[]> = T extends [infer I, ...infer R] ? [I] : [];
```

Sem recursão, temos uma única subsequência, mas também precisamos incluir as do resto da tupla. Para isso, chamamos o mesmo tipo recursivamente com o resto da tupla, sem o elemento de `I`:

```typescript
type Subsequence<T extends any[]> = T extends [infer I, ...infer R]
  ? [I, ...Subsequence<R>]
  : [];
```

Falta acrescentar as outras sequências como parte da união, para obtermos todas as possibilidades:

```typescript
type Subsequence<T extends any[]> = T extends [infer I, ...infer R]
  ? [I, ...Subsequence<R>] | Subsequence<R>
  : [];
```

Vamos resumir o que temos, caso a caso:

- Quando `T` é uma tupla vazia, nosso tipo condicional não se aplica, e uma tupla vazia é retornada.
- Quando `T` é uma tupla com um único elemento, nosso tipo condicional se aplica. O único elemento é inferido no parâmetro de tipo `I`, enquanto `R` é uma tupla vazia. Chamar o tipo recursivamente com a tupla vazia retorna uma tupla vazia, como explicado no ponto anterior.
- Quando `T` tem mais de um elemento, o tipo basicamente divide a tupla em subtuplas e as passa recursivamente até chegar aos dois casos básicos acima. Os resultados são reunidos em uma união.

Assim implementamos um tipo que obtém as subsequências de uma tupla.

## Referências

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
