---
id: 8640
title: Number Range
lang: pt
level: medium
tags: union number
origin: ghaiklor
---

## Desafio

Às vezes queremos limitar o intervalo dos números... Por exemplo.

```ts
type result = NumberRange<2 , 9> //  | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 
```

## Solução

Eu amo os desafios de aritmética e os odeio ao mesmo tempo. Eles são difíceis e baseados em contornos. Amo por serem difíceis e odeio por serem baseados em contornos.

Enfim, vamos começar pelos números. Precisamos de uma união de números, de números específicos. Para obtê-la, podemos usar os tipos de busca. Por exemplo, com uma tupla que contém o intervalo 0-5 e um tipo de busca com o tipo `number`, obtemos a união:

```typescript
type R0 = [0, 1, 2, 3, 4, 5][number];
// R0 is 0 | 1 | 2 | 3 | 4 | 5
```

Ou seja, podemos resolver o desafio se tivermos uma tupla com os números necessários. Como criar uma?

Podemos começar criando uma tupla de tamanho específico. Vamos chamar de `Tuple` o tipo que a cria. Ele terá um único parâmetro de tipo, `L`, para indicar o tamanho da tupla:

```typescript
type Tuple<L extends number> = any;
```

Por exemplo, queremos criar uma tupla de tamanho 2. Então nosso parâmetro de tipo `L` será 2. Com o que ele precisa ser comparado?

Quando temos uma tupla, podemos usar tipos de busca para obter a propriedade `length`, que retorna o tamanho dela como número. E, se o tamanho da tupla for igual ao parâmetro de tipo `L`, já a temos:

```typescript
type Tuple<L extends number> = A["length"] extends L ? never : never;
```

Vamos acrescentar à definição um parâmetro de tipo `A` (acumulador), vazio por padrão, para corrigir o erro de compilação que diz que `A` não está definido:

```typescript
type Tuple<L extends number, A extends never[] = []> = A["length"] extends L
  ? never
  : never;
```

Com um acumulador de tamanho 0 e um tamanho necessário de 2, não passamos na condição. Nesse caso, chamamos a nós mesmos recursivamente, colocando um elemento no acumulador, até que o tamanho dele corresponda ao necessário:

```typescript
type Tuple<L extends number, A extends never[] = []> = A["length"] extends L
  ? never
  : Tuple<L, [...A, never]>;
```

Quando o acumulador chega ao tamanho necessário, passamos na condição do tipo condicional e podemos retorná-lo:

```typescript
type Tuple<L extends number, A extends never[] = []> = A["length"] extends L
  ? A
  : Tuple<L, [...A, never]>;
```

Usar o tipo é bem simples. Por exemplo, passando 5 como tamanho da tupla, obtemos 5 never:

```typescript
type R0 = Tuple<5>;
// R0 is [never, never, never, never, never]
```

Temos um tipo que cria uma tupla do tamanho necessário, preenchida com o tipo `never`. Agora, de volta ao desafio.

Há dois parâmetros, inferior (L) e superior (H), que indicam o mínimo e o máximo do intervalo:

```typescript
type NumberRange<L, H> = any;
```

Criar uma tupla de tamanho `L`, preenchida com `never`, nos dá o intervalo 0-L, que por padrão fica em outro acumulador, `A`:

```typescript
type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = any;
```

Já na posição `L`, precisamos começar a preencher a tupla com os números de verdade, que usaremos depois na união. Como os valores da tupla coincidem com os índices deles, podemos simplesmente usar a propriedade `length` como valor:

```typescript
type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = [...A, A["length"]];
```

Então temos `never` até `L`, e agora obtemos os números de verdade a partir de `L`. Isso precisa ser repetido recursivamente até chegarmos à posição `H`. Então verificamos se o tamanho do acumulador é igual a `H` e, se não for, recursão:

```typescript
type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = A["length"] extends H ? never : NumberRange<L, H, [...A, A["length"]]>;
```

Neste ponto, temos uma tupla com tipos `never` até a posição `L` e números de verdade até a posição `H`. Só falta retornar o acumulador construído quando o tamanho dele for igual a `H`:

```typescript
type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = A["length"] extends H ? A : NumberRange<L, H, [...A, A["length"]]>;
```

Porém, o acumulador não inclui o último item. Então acrescentamos também o valor de `length` à tupla:

```typescript
type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = A["length"] extends H
  ? [...A, A["length"]]
  : NumberRange<L, H, [...A, A["length"]]>;
```

Agora temos a tupla de que precisamos. Ela tem o tipo `never` de `0` a `L` e os números de `L` a `H`. O tipo `never` é ignorado na união, então não nos preocupa. Só falta usar o tipo de busca com o tipo `number` e obter a união:

```typescript
type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = A["length"] extends H
  ? [...A, A["length"]][number]
  : NumberRange<L, H, [...A, A["length"]]>;
```

A solução completa, incluindo o tipo `Tuple`:

```typescript
type Tuple<L extends number, A extends never[] = []> = A["length"] extends L
  ? A
  : Tuple<L, [...A, never]>;

type NumberRange<
  L extends number,
  H extends number,
  A extends number[] = Tuple<L>,
> = A["length"] extends H
  ? [...A, A["length"]][number]
  : NumberRange<L, H, [...A, A["length"]]>;
```

Eu sei, é difícil entender tudo de primeira. Vá com calma, releia várias vezes, acompanhe o código e você vai entender rapidinho.

## Referências

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
