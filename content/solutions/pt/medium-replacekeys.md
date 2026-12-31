---
id: 1130
title: ReplaceKeys
lang: pt
level: medium
tags: object-keys
origin: ghaiklor
---

## Desafio

Implemente um tipo ReplaceKeys que substitui chaves nos tipos de uma união; se algum tipo não tiver a chave, pule a substituição. O tipo recebe três argumentos.

Por exemplo:

```ts
type NodeA = {
  type: "A"
  name: string
  flag: number
}

type NodeB = {
  type: "B"
  id: number
  flag: number
}

type NodeC = {
  type: "C"
  name: string
  flag: number
}

type Nodes = NodeA | NodeB | NodeC

type ReplacedNodes = ReplaceKeys<
  Nodes,
  "name" | "flag",
  { name: number; flag: string }
> // {type: 'A', name: number, flag: string} | {type: 'B', id: number, flag: string} | {type: 'C', name: number, flag: string} // would replace name from string to number, replace flag from number to string.

type ReplacedNotExistKeys = ReplaceKeys<Nodes, "name", { aa: number }> // {type: 'A', name: never, flag: number} | NodeB | {type: 'C', name: never, flag: number} // would replace name to never
```

## Solução

Temos uma união de interfaces; precisamos percorrê-las e substituir chaves nelas. A distributividade vai ajudar aqui, assim como os tipos mapeados.

Começo pelo fato de que os tipos mapeados do TypeScript também são distributivos. Isso significa que podemos escrever um tipo mapeado que percorre as chaves da interface e, ao mesmo tempo, se distribui sobre a união. Mas não vamos tão rápido; vou explicar um pouco.

Você já sabe que podemos escrever um tipo condicional que aceita uma união e percorre os elementos dela. Isso nos ajudou muito em outros desafios. Toda vez que você escreve algo como `U extends any ? U[] : never`, o que acontece de fato é que, a cada iteração, `U` se torna um elemento da união `U` no ramo verdadeiro.

O mesmo vale para os tipos mapeados. Podemos escrever um tipo mapeado que percorre as chaves do parâmetro de tipo, e o que acontece de fato é que se percorre um elemento da união por vez, e não a união inteira.

Então começamos pelo mais simples. Pegamos todos os elementos da união `U` (graças à distributividade), percorremos as chaves de cada um e retornamos uma cópia.

```typescript
type ReplaceKeys<U, T, Y> = { [P in keyof U]: U[P] };
```

Assim obtemos apenas uma cópia do que entrou pelo parâmetro de tipo `U`. Agora precisamos filtrar as chaves que estão em `T` e em `Y`.

Primeiro, vamos verificar se a propriedade atual está na lista de chaves a atualizar (no parâmetro de tipo `T`).

```typescript
type ReplaceKeys<U, T, Y> = {
  [P in keyof U]: P extends T ? never : never;
};
```

Se estiver, significa que pediram para atualizar a chave e forneceram um tipo para substituí-la. Mas não podemos ter certeza de que a chave realmente existe ali. Então precisamos verificar se a mesma propriedade existe nas chaves de `Y`.

```typescript
type ReplaceKeys<U, T, Y> = {
  [P in keyof U]: P extends T ? (P extends keyof Y ? never : never) : never;
};
```

Se as duas condições forem verdadeiras, conhecemos a chave e o tipo pelo qual precisamos substituí-la. Então retornamos o tipo indicado em `Y`.

```typescript
type ReplaceKeys<U, T, Y> = {
  [P in keyof U]: P extends T ? (P extends keyof Y ? Y[P] : never) : never;
};
```

Porém, quando a chave a atualizar está no parâmetro de tipo `T`, mas não em `Y`, precisamos retornar `never` (de acordo com o enunciado). O último caso é quando a chave não está nem em `T` nem em `Y`. Nesse caso, pulamos a substituição e ficamos com o tipo que está na interface original.

```typescript
type ReplaceKeys<U, T, Y> = {
  [P in keyof U]: P extends T ? (P extends keyof Y ? Y[P] : never) : U[P];
};
```

Os tipos mapeados distributivos permitiram uma solução mais legível. Sem eles, teríamos de aplicar tipos condicionais para percorrer `U`, com os tipos mapeados dentro do ramo verdadeiro.

## Referências

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
