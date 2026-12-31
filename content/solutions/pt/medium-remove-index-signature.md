---
id: 1367
title: Remove Index Signature
lang: pt
level: medium
tags: object-keys
origin: ghaiklor
---

## Desafio

Implemente `RemoveIndexSignature<T>`, que exclui a assinatura de índice dos tipos de objeto.

Por exemplo:

```ts
type Foo = {
  [key: string]: any
  foo(): void
}

type A = RemoveIndexSignature<Foo> // expected { foo(): void }
```

## Solução

Estamos lidando com objetos aqui. Aposto que vamos usar tipos mapeados mais tarde. Mas, por enquanto, vamos mergulhar no enunciado e entender o que é pedido.

Pedem que removamos as assinaturas de índice dos tipos de objeto. Como elas são? Com o operador `keyof`, podemos dar uma espiada.

Por exemplo, com um tipo “Bar”, chamar `keyof` nele resulta em:

```typescript
type Bar = { [key: number]: any; bar(): void }; // number | “bar”
```

Interessante: as chaves comuns do objeto são representadas como tipos literais de string, enquanto a assinatura de índice é apenas um tipo como `number` ou `string`.

Isso me leva à ideia de que precisamos filtrar as chaves que não são tipos literais. Mas como verificar se um tipo é literal? Podemos usar a natureza dos conjuntos e verificar se um conjunto é subconjunto de outro. Por exemplo, o tipo literal “foo” estende string, mas não o contrário: “foo” é estreito demais para abranger string.

```typescript
"foo" extends string // true
string extends "foo" // false
```

Vamos usar isso para criar um tipo que descarta string e number e deixa apenas os tipos literais. Primeiro, vamos verificar o caso de `string`:

```typescript
type TypeLiteralOnly<T> = string extends T ? never : never;
```

Se `T` for `string`, a condição é avaliada como `true`. O que fazer se temos uma `string`? Nós a pulamos, retornando o tipo `never`. Caso contrário, vamos verificar o mesmo para o tipo `number`:

```typescript
type TypeLiteralOnly<T> = string extends T
  ? never
  : number extends T
  ? never
  : never;
```

E se `T` não for nem `string` nem `number`? Significa que temos um tipo literal, então o retornamos:

```typescript
type TypeLiteralOnly<T> = string extends T
  ? never
  : number extends T
  ? never
  : T;
```

Agora temos um invólucro que descarta a assinatura de índice e retorna apenas tipos literais. Como aplicá-lo a cada chave? Com tipos mapeados!

Primeiro, vamos criar uma cópia do tipo:

```typescript
type RemoveIndexSignature<T> = { [P in keyof T]: T[P] };
```

Ao percorrer as chaves, podemos remapeá-las com o nosso invólucro. Chamamos `TypeLiteralOnly` em cada chave:

```typescript
type RemoveIndexSignature<T> = { [P in keyof T as TypeLiteralOnly<P>]: T[P] };
```

Assim percorremos as chaves descartando a assinatura de índice e deixando apenas os tipos literais.

```typescript
type TypeLiteralOnly<T> = string extends T
  ? never
  : number extends T
  ? never
  : T;
type RemoveIndexSignature<T> = { [P in keyof T as TypeLiteralOnly<P>]: T[P] };
```

## Referências

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Key remapping via as](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#key-remapping-via-as)
