---
id: 4499
title: Chunk
lang: pt
level: medium
tags: tuple
origin: ghaiklor
---

## Desafio

Você conhece o `lodash`? `Chunk` é uma função muito útil dele; vamos implementá-la. `Chunk<T, N>` aceita dois parâmetros de tipo obrigatórios: `T` deve ser uma `tupla` e `N` deve ser um `inteiro >=1`

```ts
type exp1 = Chunk<[1, 2, 3], 2> // expected to be [[1, 2], [3]]
type exp2 = Chunk<[1, 2, 3], 4> // expected to be [[1, 2, 3]]
type exp3 = Chunk<[1, 2, 3], 1> // expected to be [[1], [2], [3]]
```

## Solução

Este desafio foi osso duro de roer. Mas, no fim, cheguei a uma solução fácil de entender, na minha humilde opinião. Começamos com um tipo inicial que declara o contrato:

```typescript
type Chunk<T, N> = any;
```

Como precisamos acumular pedaços da tupla, parece razoável ter um parâmetro de tipo opcional `A` que acumula o pedaço de tamanho `N`. Por padrão, o parâmetro de tipo `A` é uma tupla vazia:

```typescript
type Chunk<T, N, A extends unknown[] = []> = any;
```

Com um acumulador vazio para o pedaço temporário, podemos começar a dividir `T` em partes: o primeiro elemento da tupla e o resto:

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? never
  : never;
```

Com as partes da tupla `T`, podemos verificar se o nosso acumulador tem o tamanho necessário. Para isso, consultamos a propriedade `length` do tipo dele. Funciona porque temos uma restrição genérica sobre o parâmetro de tipo `A` dizendo que ele é uma tupla.

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? never
    : never
  : never;
```

Se o acumulador estiver vazio ou não tiver itens suficientes, precisamos continuar fatiando `T` até que ele tenha o tamanho necessário. Para isso, chamamos o tipo `Chunk` recursivamente com um novo acumulador, em que colocamos o anterior, `A`, e o item `H` de `T`:

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? never
    : Chunk<T, N, [...A, H]>
  : never;
```

A chamada recursiva continua até que o acumulador chegue ao tamanho `N`. É exatamente quando o acumulador `A` tem todos os elementos e o tamanho certo. Ele é o nosso primeiro pedaço e precisa ir para o resultado. Então retornamos uma nova tupla com o acumulador dentro:

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? [A]
    : Chunk<T, N, [...A, H]>
  : never;
```

Ao fazer isso, ignoramos o resto da tupla `T`. Então precisamos acrescentar ao nosso resultado `[A]` outra chamada recursiva, que limpa o acumulador e começa o mesmo processo de novo:

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? [A, Chunk<T, N>]
    : Chunk<T, N, [...A, H]>
  : never;
```

Essa mágica recursiva continua até não haver mais elementos na tupla `T`. Nesse caso, simplesmente retornamos o que sobrou no acumulador. O motivo é que o tamanho dele pode ser menor que `N`, e não retorná-lo significaria perder itens.

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? [A, Chunk<T, N>]
    : Chunk<T, N, [...A, H]>
  : [A];
```

Há ainda outro caso em que perdemos o elemento `H`: quando o acumulador já tem o tamanho necessário, mas ignoramos o `H` inferido. Nossos pedaços perdem elementos, e isso não está certo. Para corrigir, não podemos esquecer o elemento `H` quando o acumulador tem tamanho `N`:

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? [A, Chunk<[H, ...T], N>]
    : Chunk<T, N, [...A, H]>
  : [A];
```

A solução resolve alguns casos, o que é ótimo. Porém, a chamada recursiva do tipo `Chunk` retorna tuplas dentro de tuplas dentro de tuplas (por causa da recursão). Para resolver, vamos acrescentar o spread a `Chunk<[H, ...T], N>`:

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? [A, ...Chunk<[H, ...T], N>]
    : Chunk<T, N, [...A, H]>
  : [A];
```

Todos os testes passam! Viva... exceto o caso-limite da tupla vazia. Podemos acrescentar um tipo condicional para verificá-lo. Se o acumulador estiver vazio no caso base, retornamos uma tupla vazia. Caso contrário, retornamos o próprio acumulador, como antes:

```typescript
type Chunk<T, N, A extends unknown[] = []> = T extends [infer H, ...infer T]
  ? A["length"] extends N
    ? [A, ...Chunk<[H, ...T], N>]
    : Chunk<T, N, [...A, H]>
  : A[number] extends never
  ? []
  : [A];
```

É tudo o que precisamos para implementar no sistema de tipos a função `.chunk()` do lodash!

## Referências

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
