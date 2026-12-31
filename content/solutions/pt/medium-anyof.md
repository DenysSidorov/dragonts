---
id: 949
title: AnyOf
lang: pt
level: medium
tags: array
origin: ghaiklor
---

## Desafio

Implemente no sistema de tipos uma função `any` como a do Python. O tipo recebe um array e retorna `true` se algum elemento for verdadeiro. Se o array estiver vazio, retorne `false`.

Por exemplo:

```ts
type Sample1 = AnyOf<[1, "", false, [], {}]> // expected to be true.
type Sample2 = AnyOf<[0, "", false, [], {}]> // expected to be false.
```

## Solução

Quando vi o desafio, minha primeira ideia foi usar [tipos condicionais distributivos](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#distributive-conditional-types).

Com a sintaxe `T[number]`, podemos obter a união de todos os elementos da tupla. Com essa união, percorremos os elementos e obtemos uma união de tipos `false` ou `true`. Se todos os elementos retornarem `false`, obtemos o tipo literal `false`. Mas basta um único elemento equivalente a `true` para resultar no tipo literal `true`. Assim, nossa união terá os tipos literais `false` e `true`, cujo resultado é `boolean`. Comparar esse resultado com o tipo literal `false` diz se havia algum elemento `true`.

Mas a implementação ficou bem esquisita. Não gosto dela, veja só:

```typescript
type AnyOf<T extends readonly any[], I = T[number]> = (
  I extends any ? (I extends Falsy ? false : true) : never
) extends false
  ? false
  : true;
```

Então comecei a pensar se daria para torná-la mais fácil de manter. Acontece que dá. Vamos lembrar da inferência a partir de tipos de tupla combinada com tipos de tupla variádicos. Nós os usamos ao resolver o desafio [Last](./medium-last.md), o [Pop](./medium-pop.md) e outros parecidos.

Começamos inferindo um único elemento da tupla e o resto da família:

```typescript
type AnyOf<T extends readonly any[]> = T extends [infer H, ...infer T]
  ? never
  : never;
```

Como verificar se o elemento inferido `H` equivale a falso? Primeiro, podemos construir um tipo que represente os tipos equivalentes a falso. Vamos chamá-lo de `Falsy`:

```typescript
type Falsy = 0 | "" | false | [] | { [P in any]: never };
```

Com um tipo que representa esses valores, basta um tipo condicional para verificar se `H` estende esse tipo:

```typescript
type AnyOf<T extends readonly any[]> = T extends [infer H, ...infer T]
  ? H extends Falsy
    ? never
    : never
  : never;
```

O que fazemos se o elemento equivale a falso? Significa que ainda procuramos ao menos um elemento equivalente a verdadeiro. Então podemos continuar recursivamente:

```typescript
type AnyOf<T extends readonly any[]> = T extends [infer H, ...infer T]
  ? H extends Falsy
    ? AnyOf<T>
    : never
  : never;
```

Por fim, assim que vemos que o elemento não equivale a falso, ele equivale a verdadeiro. Não faz sentido continuar a recursão, pois já sabemos que existe um elemento assim. Então saímos dela retornando o tipo literal `true`:

```typescript
type AnyOf<T extends readonly any[]> = T extends [infer H, ...infer T]
  ? H extends Falsy
    ? AnyOf<T>
    : true
  : never;
```

O último estado é quando temos uma tupla vazia. Nesse caso, a inferência não funciona, o que significa que não há elementos equivalentes a verdadeiro. Podemos retornar `false`:

```typescript
type AnyOf<T extends readonly any[]> = T extends [infer H, ...infer T]
  ? H extends Falsy
    ? AnyOf<T>
    : true
  : false;
```

Foi assim que implementamos a função `AnyOf` no sistema de tipos. Como referência, aqui está a implementação completa:

```typescript
type Falsy = 0 | "" | false | [] | { [P in any]: never };

type AnyOf<T extends readonly any[]> = T extends [infer H, ...infer T]
  ? H extends Falsy
    ? AnyOf<T>
    : true
  : false;
```

## Referências

- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
