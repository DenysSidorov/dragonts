---
id: 2852
title: OmitByType
lang: pt
level: medium
tags: object
origin: ghaiklor
---

## Desafio

De ```T```, escolha o conjunto de propriedades cujo tipo não é atribuível a ```U```.

Por exemplo

```typescript
type OmitBoolean = OmitByType<{
  name: string
  count: number
  isReadonly: boolean
  isEnable: boolean
}, boolean> // { name: string; count: number }
```

## Solução

O exemplo deste desafio já dá uma dica de que precisamos trabalhar com tipos mapeados. A partir de um tipo de objeto, precisamos criar outro que seja um subconjunto do primeiro.

Vamos começar com o tipo vazio que precisa ser implementado:

```typescript
type OmitByType<T, U> = any;
```

O objetivo é criar um subconjunto, então vamos começar com uma cópia do objeto inteiro. É uma implementação clássica com tipos mapeados:

```typescript
type OmitByType<T, U> = { [P in keyof T]: T[P] };
```

O que acontece aqui é a enumeração de todas as propriedades do parâmetro de tipo `T`, que vão para o novo tipo de objeto que criamos. Assim temos uma cópia.

Agora precisamos filtrar algumas propriedades de algum jeito. Para isso, podemos usar o remapeamento. Precisamos verificar se o tipo do valor corresponde ao que foi fornecido:

```typescript
type OmitByType<T, U> = {
  [P in keyof T as T[P] extends U ? never : never]: T[P];
};
```

Se o tipo do valor corresponde ao fornecido no parâmetro de tipo `U`, precisamos retornar o tipo `never`. Assim, a propriedade não é incluída no novo objeto. Já se os tipos não correspondem, precisamos retornar a propriedade como está:

```typescript
type OmitByType<T, U> = { [P in keyof T as T[P] extends U ? never : P]: T[P] };
```

## Referências

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Key Remapping via as](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#key-remapping-via-as)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
