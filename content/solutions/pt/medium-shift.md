---
id: 3062
title: Shift
lang: pt
level: medium
tags: array
origin: ghaiklor
---

## Desafio

Implemente a versão de tipos de ```Array.shift```

Por exemplo

```typescript
type Result = Shift<[3, 2, 1]> // [2, 1]
```

## Solução

Mais um desafio focado em manipular tuplas. Neste caso, precisamos separar o elemento do começo da tupla e a “outra” parte, a cauda. Começamos com o tipo inicial:

```typescript
type Shift<T> = any;
```

Para obter o primeiro elemento da tupla e o resto dela, podemos usar a inferência em tipos condicionais:

```typescript
type Shift<T> = T extends [infer _, ...infer T] ? never : never;
```

O primeiro elemento se chama `_` porque não nos importamos com ele. O que importa é o resto da tupla, que é exatamente a tupla sem o primeiro elemento. Então nós o retornamos no ramo verdadeiro do tipo condicional:

```typescript
type Shift<T> = T extends [infer _, ...infer T] ? T : never;
```

Quando o parâmetro de tipo `T` não corresponde ao padrão com cabeça e cauda, retornamos a tupla vazia, porque não há o que remover:

```typescript
type Shift<T> = T extends [infer _, ...infer T] ? T : [];
```

## Referências

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
