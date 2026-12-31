---
id: 298
title: Length of String
lang: pt
level: medium
tags: template-literal
origin: ghaiklor
---

## Desafio

Calcule o tamanho de um literal de string, com o mesmo comportamento de `String#length`.

## Solução

No começo, tentei uma solução trivial: acessar a propriedade `length` por um tipo indexado. Pensei que talvez o TypeScript fosse esperto o bastante para obter o valor:

```typescript
type LengthOfString<S extends string> = S["length"];
```

Infelizmente, não. O tipo avaliado será `number`, e não o tipo literal numérico. Então precisamos pensar em outra coisa.

E se inferirmos o primeiro caractere e a cauda da string recursivamente, até não haver mais primeiro caractere? Assim, a própria recursão será o nosso contador. Vamos começar escrevendo um tipo que infere o primeiro caractere e a cauda da string:

```typescript
type LengthOfString<S extends string> = S extends `${infer C}${infer T}`
  ? never
  : never;
```

O parâmetro de tipo `C` recebe o primeiro caractere da string, e `T` recebe a cauda. Chamando o próprio tipo recursivamente com a cauda, em algum momento chegamos ao caso em que não há mais caracteres:

```typescript
type LengthOfString<S extends string> = S extends `${infer C}${infer T}`
  ? LengthOfString<T>
  : never;
```

O problema é que não sabemos onde guardar o contador. É claro que podemos acrescentar outro parâmetro de tipo para acumular a contagem, mas o TypeScript não oferece formas de manipular números no sistema de tipos. Seria ótimo acrescentar outro parâmetro de tipo e apenas incrementar seu valor.

Em vez disso, podemos fazer do parâmetro de tipo uma tupla de caracteres e colocar nela o primeiro caractere a cada chamada recursiva:

```typescript
type LengthOfString<
  S extends string,
  A extends string[],
> = S extends `${infer C}${infer T}` ? LengthOfString<T, [C, ...A]> : never;
```

Nós “convertemos” o tipo literal de string em uma tupla com seus caracteres, guardada no novo parâmetro de tipo. Quando chegamos ao caso em que não há caracteres (o caso base da recursão), retornamos o tamanho da tupla:

```typescript
type LengthOfString<
  S extends string,
  A extends string[],
> = S extends `${infer C}${infer T}`
  ? LengthOfString<T, [C, ...A]>
  : A["length"];
```

Ao introduzir outro parâmetro de tipo, quebramos os testes, porque agora nosso tipo exige dois parâmetros em vez de um. Vamos corrigir isso fazendo com que ele seja, por padrão, uma tupla vazia:

```typescript
type LengthOfString<
  S extends string,
  A extends string[] = [],
> = S extends `${infer C}${infer T}`
  ? LengthOfString<T, [C, ...A]>
  : A["length"];
```

## Referências

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
- [Variadic Tuple Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-0.html#variadic-tuple-types)
- [Index Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
