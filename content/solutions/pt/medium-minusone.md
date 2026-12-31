---
id: 2257
title: MinusOne
lang: pt
level: medium
tags: math
origin: ghaiklor
---

## Desafio

Dado um número (sempre positivo) como tipo, seu tipo deve retornar esse número diminuído de um.

Por exemplo:

```ts
type Zero = MinusOne<1> // 0
type FiftyFour = MinusOne<55> // 54
```

## Solução

É mesmo uma tarefa difícil. O TypeScript não oferece nada para trabalhar com tipos literais numéricos, nada mesmo.

Então precisamos contornar isso de algum jeito, e acho que não vai ser um prazer. Entenda que esta vai ser uma solução bem improvisada e que não sei se existe uma melhor (no momento em que escrevo).

Comecei me perguntando: “onde trabalhamos com tipos literais numéricos sem indicá-los como tipos literais?”. A única resposta que encontrei foram as tuplas!

Em alguns desafios, trabalhamos com tuplas e obtivemos o tamanho delas com tipos de acesso indexado. Lembra da sintaxe? Era simples assim: acessar a propriedade `length` diretamente na tupla.

Então pensei: podemos criar uma tupla do tamanho necessário (que é o nosso número de entrada) e inferir dela a parte sem o último elemento. Depois, basta obter o tamanho da tupla inferida, que tem um elemento a menos.

Vamos começar com o tipo auxiliar que constrói uma tupla do tamanho necessário. Vamos chamá-lo de `Tuple`:

```typescript
type Tuple<L extends number, T extends unknown[] = []> = never;
```

Ele aceita o tamanho da tupla e um acumulador temporário que guarda a própria tupla. Agora precisamos verificar se o acumulador temporário tem o tamanho necessário. Para isso, acessamos a propriedade `length` dele e a comparamos com esse tamanho:

```typescript
type Tuple<L extends number, T extends unknown[] = []> = T["length"] extends L
  ? never
  : never;
```

Quando a tupla chega ao tamanho necessário, nós a retornamos:

```typescript
type Tuple<L extends number, T extends unknown[] = []> = T["length"] extends L
  ? T
  : never;
```

Porém, enquanto ainda não temos a tupla necessária, precisamos criá-la de algum jeito. Para isso, usamos tipos recursivos e acrescentamos um único elemento ao acumulador temporário. Fazemos isso até que ele tenha a quantidade necessária de elementos:

```typescript
type Tuple<L extends number, T extends unknown[] = []> = T["length"] extends L
  ? T
  : Tuple<L, [...T, unknown]>;
```

Agora, ao chamar o tipo com `5` como parâmetro, por exemplo, obtemos uma tupla com 5 elementos `unknown`. Acessar a propriedade `length` da tupla retorna o tipo literal numérico `5`. Exatamente o que precisávamos.

Como obter o tipo literal numérico `4` de uma tupla assim? Podemos inferir a parte da tupla sem o último elemento!

```typescript
type MinusOne<T extends number> = Tuple<T> extends [...infer L, unknown]
  ? never
  : never;
```

Com essa construção, obtemos no parâmetro de tipo `L` uma tupla sem o último elemento `unknown`. Ou seja, a tupla com um elemento a menos.

Só falta retornar o valor de tipo da propriedade `length`:

```typescript
type MinusOne<T extends number> = Tuple<T> extends [...infer L, unknown]
  ? L["length"]
  : never;
```

Assim implementamos uma subtração simples no sistema de tipos. Por exemplo, chamar `MinusOne<5>` resulta no tipo literal `4`.

```typescript
type Tuple<L extends number, T extends unknown[] = []> = T["length"] extends L
  ? T
  : Tuple<L, [...T, unknown]>;
type MinusOne<T extends number> = Tuple<T> extends [...infer L, unknown]
  ? L["length"]
  : never;
```

Observe, porém, que as versões recentes do TypeScript verificam as chamadas recursivas. Então, sinceramente, não passamos nos testes com números maiores que 50. Ou seja, não posso dizer de verdade que isso é uma solução.

Se você tiver uma ideia melhor, não hesite em deixá-la nos comentários com uma explicação. Obrigado!

## Referências

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
