---
id: 4260
title: AllCombinations
lang: pt
level: medium
tags: union
origin: ghaiklor
---

## Desafio

Implemente o tipo ```AllCombinations<S>```, que retorna todas as combinações de strings que usam cada caractere de ```S``` no máximo uma vez.

Por exemplo:

```ts
type AllCombinations_ABC = AllCombinations<'ABC'>;
// should be '' | 'A' | 'B' | 'C' | 'AB' | 'AC' | 'BA' | 'BC' | 'CA' | 'CB' | 'ABC' | 'ACB' | 'BAC' | 'BCA' | 'CAB' | 'CBA'
```

## Solução

Levei algum tempo e precisei de algumas dicas de outras pessoas para resolver este. Ele é bem difícil em alguns pontos. Vou tentar explicar do jeito mais gradual possível, mas não posso garantir que tudo fique bem explicado, desculpe. Fique à vontade para discutir nos comentários e oferecer suas explicações e soluções. Obrigado!

Precisamos construir combinações das letras. A primeira coisa que vem à mente é usar uma união de caracteres, para enumerá-los em tipos mapeados. Para obter uma união de caracteres a partir da string, podemos dar uma olhada em outra solução que temos aqui: [StringToUnion](./medium-string-to-union.md). Não vou entrar em detalhes. Se algo não estiver claro, veja a solução de [StringToUnion](./medium-string-to-union.md).

Certo, aqui está o tipo que obtém uma união de caracteres a partir da string:

```typescript
type StringToUnion<S> = S extends `${infer C}${infer R}`
  ? C | StringToUnion<R>
  : never;

type R0 = StringToUnion<"ABCD">;
// type R0 = "A" | "B" | "C" | "D"
```

Em poucas palavras, dividimos a string no primeiro caractere e no resto. O primeiro caractere vira um item da união, enquanto o resto volta recursivamente para o mesmo tipo. Isso nos dá uma união de caracteres, exatamente o que precisamos.

Com uma união de caracteres, fica mais fácil enumerá-los. Vamos começar com o tipo vazio que precisamos implementar:

```typescript
type AllCombinations<S> = any;
```

Aqui, o parâmetro de tipo `S` contém a string com que vamos trabalhar. Vamos acrescentar outro parâmetro de tipo para a união de caracteres e chamá-lo de `U`:

```typescript
type AllCombinations<S, U = StringToUnion<S>> = any;
```

Assim, quando nosso tipo for chamado com a string em `S`, o parâmetro de tipo `U` será preenchido com a união dos caracteres de `S`. Vamos ver em ação:

```typescript
type R0 = AllCombinations<"ABCD">;
// type S = 'ABCD'
// type U = 'A' | 'B' | 'C' | 'D'
```

Para criar uma combinação, precisamos pegar um caractere da união e acrescentar a ele as outras combinações. Isso continua até não restarem caracteres. Então começamos com um tipo condicional que verifica se a união está vazia. Lembre que o tipo `StringToUnion` retorna `never` quando não há caracteres. Por isso, a verificação aqui é, na verdade, do tipo `never`:

```typescript
type AllCombinations<S, U = StringToUnion<S>> = U extends never ? never : never;
```

Se a união estiver vazia, não restam caracteres, e podemos retornar uma string vazia:

```typescript
type AllCombinations<S, U = StringToUnion<S>> = U extends never ? "" : never;
```

Caso contrário, precisamos pegar um caractere da união e o resto deles. Dá para fazer isso facilmente com tipos mapeados distributivos. Mas, para não sobrecarregar você, por enquanto vamos acrescentar um tipo mapeado que apenas retorna o caractere:

```typescript
type AllCombinations<S, U = StringToUnion<S>> = U extends never
  ? ""
  : { [C in U]: C };
```

Com este tipo, temos um tipo de objeto em que as chaves e os valores são os caracteres da string. Por exemplo:

```typescript
type R0 = AllCombinations<"ABCD">;
// type R0 = { A: "A"; } | { B: "B"; } | { C: "C"; } | { D: "D"; }
```

O compilador reclama: “Type 'U' is not assignable to type 'string | number | symbol'”. Podemos corrigir isso com uma restrição genérica sobre o parâmetro de tipo `U`:

```typescript
type AllCombinations<S, U extends string = StringToUnion<S>> = U extends never
  ? ""
  : { [C in U]: C };
```

Agora que temos uma propriedade para cada caractere, podemos começar a trocar o caractere isolado pelas combinações. Em vez de ter `C` como valor, precisamos de uma string que comece com `C`, seguida das outras combinações:

```typescript
type AllCombinations<S, U extends string = StringToUnion<S>> = U extends never
  ? ""
  : { [C in U]: `${C}${AllCombinations<never, never>}` };
```

Porém, ao chamar o tipo `AllCombinations` recursivamente, coloquei dois tipos `never` como parâmetros. Vamos pensar no que precisamos colocar no lugar deles.

O primeiro parâmetro de tipo, `S`, é usado como string de entrada, então nesta etapa ele não importa, porque já temos a união dos caracteres. O segundo parâmetro de tipo são os caracteres com que precisamos trabalhar. Como um deles já está no lugar (`C`), precisamos passar o resto sem ele. Então excluímos `C` da união:

```typescript
type AllCombinations<S, U extends string = StringToUnion<S>> = U extends never
  ? ""
  : { [C in U]: `${C}${AllCombinations<never, Exclude<U, C>>}` };
```

Como `U` é uma união, precisamos garantir que o tipo condicional não se distribua sobre ela na comparação com o tipo `never`. Para isso, colocamos os dois entre colchetes. Caso contrário, a verificação de `never` não funcionaria. Há outra solução em que você pode ler mais sobre isso: [IsNever](./medium-isnever.md).

```typescript
type AllCombinations<S, U extends string = StringToUnion<S>> = [U] extends [
  never,
]
  ? ""
  : { [C in U]: `${C}${AllCombinations<never, Exclude<U, C>>}` };
```

Neste ponto, temos as combinações de caracteres na forma de um objeto. Para convertê-las de volta em uma união, podemos usar o tipo de acesso indexado sobre o tipo de objeto e obter tudo o que está nas chaves de `U`:

```typescript
type AllCombinations<S, U extends string = StringToUnion<S>> = [U] extends [
  never,
]
  ? ""
  : { [C in U]: `${C}${AllCombinations<never, Exclude<U, C>>}` }[U];
```

Desse jeito, não obtemos o objeto no formato de chave e valor, mas a união de todos os valores dele, que são as nossas combinações.

A última peça do quebra-cabeça é a string vazia acrescentada à nossa união:

```typescript
type AllCombinations<S, U extends string = StringToUnion<S>> = [U] extends [
  never,
]
  ? ""
  : "" | { [C in U]: `${C}${AllCombinations<never, Exclude<U, C>>}` }[U];
```

A solução completa, com os dois tipos:

```typescript
type StringToUnion<S> = S extends `${infer C}${infer R}`
  ? C | StringToUnion<R>
  : never;

type AllCombinations<S, U extends string = StringToUnion<S>> = [U] extends [
  never,
]
  ? ""
  : "" | { [C in U]: `${C}${AllCombinations<never, Exclude<U, C>>}` }[U];
```

## Referências

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Inferring within Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Distributive Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#distributive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html)
- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
