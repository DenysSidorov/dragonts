---
id: 645
title: Diff
lang: pt
level: medium
tags: object
origin: ghaiklor
---

## Desafio

Obtenha um `Object` que seja a diferença entre `O` e `O1`

## Solução

Vemos que este desafio exige manipular objetos. Então é bem provável que os tipos mapeados venham nos salvar.

Vamos começar com um tipo mapeado que percorre a união das propriedades dos dois objetos. Afinal, antes de calcular a diferença, precisamos reunir todas as propriedades dos dois.

```typescript
type Diff<O, O1> = { [P in keyof O | keyof O1]: never };
```

Ao percorrer as propriedades, precisamos verificar se a propriedade existe em `O` ou em `O1`. Então acrescentamos um tipo condicional para descobrir de onde obter o tipo do valor.

```typescript
type Diff<O, O1> = {
  [P in keyof O | keyof O1]: P extends keyof O
    ? O[P]
    : P extends keyof O1
    ? O1[P]
    : never;
};
```

Ótimo! Temos um objeto que é a união de todas as propriedades dos dois objetos. Só falta filtrar as propriedades que existem nos dois.

Como obter todas as propriedades que existem nos dois objetos? Com tipos de interseção! Obtemos o tipo de interseção e o excluímos do nosso tipo mapeado `P`.

```typescript
type Diff<O, O1> = {
  [P in keyof O | keyof O1 as Exclude<P, keyof O & keyof O1>]: P extends keyof O
    ? O[P]
    : P extends keyof O1
    ? O1[P]
    : never;
};
```

## Referências

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Key remapping in Mapped Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#key-remapping-in-mapped-types)
- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
- [Intersection Types](https://www.typescriptlang.org/docs/handbook/2/objects.html#intersection-types)
- [Index Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [keyof and Lookup Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-1.html#keyof-and-lookup-types)
