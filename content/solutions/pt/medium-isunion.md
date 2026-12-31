---
id: 1097
title: IsUnion
lang: pt
level: medium
tags: union
origin: ghaiklor
---

## Desafio

Implemente um tipo `IsUnion` que recebe um tipo `T` e retorna se `T` se resolve em um tipo de união.

Por exemplo:

```ts
type case1 = IsUnion<string> // false
type case2 = IsUnion<string | number> // true
type case3 = IsUnion<[string | number]> // false
```

## Solução

Quando vejo desafios como este, sempre fico frustrado. Não existe uma solução geral para implementar um tipo assim, nem tipos embutidos ou intrínsecos que possamos usar.

Então precisamos ser criativos e usar o que temos. Vamos começar pensando nas uniões e no que elas representam.

Quando você indica um tipo simples, por exemplo `string`, ele nunca será outra coisa além de `string`. Já quando indica uma união, por exemplo `string | number`, você obtém um conjunto de valores possíveis de `string` e de `number`.

Tipos simples não representam um conjunto de alternativas, mas as uniões sim. A iteração distributiva não faz sentido com tipos simples, mas faz com uniões.

E essa é a diferença principal que nos permite detectar se o tipo é uma união. Percorrer distributivamente um tipo `T` que não é uma união não muda nada. Mas muda muita coisa se ele for uma união.

O TypeScript tem um recurso maravilhoso: os tipos condicionais distributivos. Quando você escreve a construção `T extends string ? true : false`, em que `T` é uma união, a condição é aplicada de forma distributiva. Em linhas gerais, é como ter um tipo condicional diferente para cada elemento da união.

```typescript
type IsString<T> = T extends string ? true : false;

// For example, we provide type T = string | number
// It is the same as this
type IsStringDistributive = string extends string
  ? true
  : false | number extends string
  ? true
  : false;
```

Percebe aonde quero chegar? Se o tipo `T` é uma união, com os tipos condicionais distributivos podemos dividi-la e compará-la com o tipo de entrada `T`. Se forem iguais, não é uma união. Mas, se for uma união, não serão iguais, porque `string` não estende `string | number` e `number` não estende `string | number`.

Vamos logo à implementação! Primeiro, fazemos uma cópia do tipo de entrada `T`, para preservar o tipo `T` sem modificações. Depois vamos comparar os dois.

```typescript
type IsUnion<T, C = T> = never;
```

Ao aplicar o tipo condicional, obtemos a semântica distributiva. Dentro do ramo “true” do tipo condicional, teremos cada item da união.

```typescript
type IsUnion<T, C = T> = T extends C ? never : never;
```

Agora, a parte mais importante: comparar o item com o tipo de entrada original `T`. Se os tipos forem iguais, nenhuma iteração distributiva foi aplicada: não é uma união, portanto `false`. Caso contrário, ela foi aplicada, e comparamos um único item da união com a própria união, o que significa que é uma união, portanto `true`.

```typescript
type IsUnion<T, C = T> = T extends C ? ([C] extends [T] ? false : true) : never;
```

Pronto! Para esclarecer, vou mostrar o que `[C]` e `[T]` contêm no ramo “true” do tipo condicional distributivo.

Quando passamos algo que não é uma união, por exemplo `string`, eles contêm os mesmos tipos. Ou seja, não é uma união, e retornamos `false`.

```typescript
[T] = [string][C] = [string];
```

Mas, se passamos uma união, por exemplo `string | number`, eles contêm tipos diferentes. Enquanto a cópia `C` contém uma tupla com uma união dentro, `T` contém uma união de tuplas, graças aos tipos condicionais distributivos; portanto, é uma união.

```typescript
[T] = [string] | [number]
[C] = [string | number]
```

## Referências

- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Distributive Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#distributive-conditional-types)
- [Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-1-3.html#tuple-types)
