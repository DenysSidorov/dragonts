---
id: 296
title: Permutation
lang: pt
level: medium
tags: union
origin: ghaiklor
---

## Desafio

Implemente um tipo de permutação que transforma uma união em um array com as permutações de seus membros.

```typescript
type perm = Permutation<'A' | 'B' | 'C'>; // ['A', 'B', 'C'] | ['A', 'C', 'B'] | ['B', 'A', 'C'] | ['B', 'C', 'A'] | ['C', 'A', 'B'] | ['C', 'B', 'A']
```

## Solução

Um dos meus desafios favoritos. À primeira vista parece muito complexo, mas não é.

Para entender a solução, vou falar do [algoritmo “dividir para conquistar”](https://en.wikipedia.org/wiki/Divide-and-conquer_algorithm). Se você não consegue encontrar a solução de uma tarefa, tente resolver uma parte dela. Em vez de tentar achar as permutações de todos os elementos, vamos começar com 0 ou 1 elemento.

Se `T` recebe `never`, simplesmente retornamos o array vazio. Significa que não há elementos e, portanto, não há permutações: um array vazio. Caso contrário, `T` contém um único elemento e, como sabemos, a permutação de um único elemento é o próprio elemento. Vamos modelar isso com tipos condicionais:

```typescript
type Permutation<T> = T extends never ? [] : [T];
```

Com a solução acima, já passamos até em um teste, o que valida a permutação de uma união com um só elemento. Exatamente como planejado.

Mas como encontrar a permutação de dois elementos? De novo, “dividir para conquistar”. Por exemplo, queremos encontrar `Permutation<‘A’ | ‘B’>`; o que devemos fazer? Precisamos pegar o primeiro elemento, `A`, e achar a permutação do resto da união, no nosso caso `Permutation<‘B’>`. O mesmo com o segundo elemento, `B`: pegamos `B` e procuramos `Permutation<‘A’>`. É exatamente o que já sabemos fazer!

Vou tentar visualizar:

```text
Permutation<‘A’ | ‘B’> -> [‘A’, ...Permutation<‘B’>] + [‘B’, ...Permutation<‘A’>] -> [‘A’, ‘B’] + [‘B’, ‘A’]
```

Então, não importa quão fundo vá a recursão, em algum momento vamos parar no caso base dela: aquele em que precisamos achar a permutação de um único elemento. O caso cuja resposta já conhecemos.

Agora, como modelar isso em um sistema de tipos? Os tipos condicionais do TypeScript são distributivos sobre as uniões. Quando escrevemos `T extends Some<T>`, em que `T` é uma união, o que o TypeScript faz de fato é pegar cada elemento da união `T` e aplicar a condição a ele. Podemos usar isso para percorrer a união e obter cada elemento com a construção `T extends infer U ? U : never`. Assim poderemos excluir os elementos das nossas chamadas recursivas.

Conhecendo os elementos da união e o que precisamos excluir da recursão, podemos implementar o nosso “dividir para conquistar”. Vamos trocar o caso `[T]` pelo nosso algoritmo:

```typescript
type Permutation<T> = T extends never
  ? []
  : T extends infer U
  ? [U, ...Permutation<Exclude<T, U>>]
  : [];
```

Estamos perto da solução. Em teoria, ela até deveria funcionar, mas não funciona. O que deu errado? Obtemos `never` em vez das permutações. Depois de pesquisar um pouco, descobri que precisamos embrulhar `T` em arrays:

```typescript
type Permutation<T> = [T] extends [never]
  ? []
  : T extends infer U
  ? [U, ...Permutation<Exclude<T, U>>]
  : [];
```

Resta a parte mais contraintuitiva, e sinceramente ainda não entendo o que acontece ali. No nosso caso, a construção `T extends infer U` não funciona como eu esperava. Fiquei chocado quando vi que apenas copiar o parâmetro de tipo `T` para outro resolve o problema:

```typescript
type Permutation<T, C = T> = [T] extends [never]
  ? []
  : C extends infer U
  ? [U, ...Permutation<Exclude<T, U>>]
  : [];
```

## Referências

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
