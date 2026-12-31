---
id: 5821
title: MapTypes
lang: pt
level: medium
tags: map object utils
origin: ghaiklor
---

## Desafio

Implemente `MapTypes<T, R>`, que transforma os tipos do objeto T em outros tipos definidos pelo tipo R, que tem a seguinte estrutura

```ts
type StringToNumber = {
  mapFrom: string; // value of key which value is string
  mapTo: number; // will be transformed for number
}
```

### Exemplos:

```ts
type StringToNumber = { mapFrom: string; mapTo: number;}
MapTypes<{iWillBeANumberOneDay: string}, StringToNumber> // gives { iWillBeANumberOneDay: number; }
```

Atenção: o usuário pode fornecer uma união de tipos:

```ts
type StringToNumber = { mapFrom: string; mapTo: number;}
type StringToDate = { mapFrom: string; mapTo: Date;}
MapTypes<{iWillBeNumberOrDate: string}, StringToDate | StringToNumber> // gives { iWillBeNumberOrDate: number | Date; }
```

Se o tipo não existir no nosso mapa, deixe-o como estava:

```ts
type StringToNumber = { mapFrom: string; mapTo: number;}
MapTypes<{iWillBeANumberOneDay: string, iWillStayTheSame: Function}, StringToNumber> // // gives { iWillBeANumberOneDay: number, iWillStayTheSame: Function }
```

## Solução

Há tipos de objeto no desafio, então os tipos mapeados vêm nos salvar! Precisamos enumerar o objeto e converter os tipos dos valores de um para outro.

Vamos começar com o tipo vazio que precisamos implementar:

```typescript
type MapTypes<T, R> = any;
```

O parâmetro de tipo `T` tem o tipo de objeto que precisamos mapear, e `R` tem o mapeamento. Vamos definir a interface do mapeamento como uma restrição genérica sobre o parâmetro de tipo `R`:

```typescript
type MapTypes<T, R extends { mapFrom: unknown; mapTo: unknown }> = any;
```

Antes de fazer qualquer conversão, vamos começar com um tipo mapeado simples que copia o tipo de entrada `T`:

```typescript
type MapTypes<T, R extends { mapFrom: unknown; mapTo: unknown }> = {
  [P in keyof T]: T[P];
};
```

Com o tipo que “copia” o tipo de objeto, podemos começar a acrescentar o mapeamento. Primeiro, vamos verificar se o tipo do valor corresponde ao tipo de `mapFrom`, de acordo com o enunciado do desafio:

```typescript
type MapTypes<T, R extends { mapFrom: unknown; mapTo: unknown }> = {
  [P in keyof T]: T[P] extends R["mapFrom"] ? never : never;
};
```

Se houver correspondência, precisamos trocar o tipo do valor pelo de `mapTo`:

```typescript
type MapTypes<T, R extends { mapFrom: unknown; mapTo: unknown }> = {
  [P in keyof T]: T[P] extends R["mapFrom"] ? R["mapTo"] : never;
};
```

Caso contrário, se não houver correspondência, o enunciado pede para retornar o tipo do valor sem conversão:

```typescript
type MapTypes<T, R extends { mapFrom: unknown; mapTo: unknown }> = {
  [P in keyof T]: T[P] extends R["mapFrom"] ? R["mapTo"] : T[P];
};
```

Neste ponto, passamos em todos os testes, menos no que envolve a união. O enunciado diz que o mapeamento pode ser indicado como uma união de objetos.

Então também precisamos percorrer os próprios mapeamentos. Para isso, podemos trocar `R['mapTo']` por um tipo condicional. Os tipos condicionais do TypeScript são distributivos, ou seja, percorrem cada item da união. Mas isso só vale para o tipo que está no começo do tipo condicional. Então começamos com o parâmetro de tipo `R` e verificamos se ele corresponde ao tipo do valor:

```typescript
type MapTypes<T, R extends { mapFrom: unknown; mapTo: unknown }> = {
  [P in keyof T]: T[P] extends R["mapFrom"]
    ? R extends { mapFrom: T[P] }
      ? never
      : never
    : T[P];
};
```

Os tipos condicionais distributivos vão percorrer `R` e, se em algum momento houver correspondência com o tipo do valor `T[P]`, retornamos o mapeamento:

```typescript
type MapTypes<T, R extends { mapFrom: unknown; mapTo: unknown }> = {
  [P in keyof T]: T[P] extends R["mapFrom"]
    ? R extends { mapFrom: T[P] }
      ? R["mapTo"]
      : never
    : T[P];
};
```

## Referências

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Generic Constraints](https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Indexed Access Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
