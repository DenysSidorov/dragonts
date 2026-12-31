---
id: 527
title: Append to Object
lang: pt
level: medium
tags: object-keys
origin: ghaiklor
---

## Desafio

Implemente um tipo que acrescenta um novo campo à interface. O tipo recebe três argumentos. O resultado deve ser um objeto com o novo campo.

Por exemplo

```ts
type Test = { id: '1' }
type Result = AppendToObject<Test, 'value', 4> // expected to be { id: '1', value: 4 }
```

## Solução

Quando tentamos modificar objetos ou interfaces no TypeScript, os tipos de interseção costumam ajudar. Este desafio não é exceção. Tentei escrever um tipo que pega o `T` inteiro mais um objeto com a nova propriedade:

```typescript
type AppendToObject<T, U, V> = T & { [P in U]: V };
```

Infelizmente, esta solução não satisfaz os testes. Eles esperam um tipo plano, e não uma interseção. Então precisamos retornar um tipo de objeto com todas as propriedades mais a nossa. Vou começar mapeando as propriedades de `T`:

```typescript
type AppendToObject<T, U, V> = { [P in keyof T]: T[P] };
```

Agora precisamos acrescentar a essas propriedades de `T` a nossa nova propriedade `U`. É fácil, e o truque é este: nada impede você de passar uma união ao operador `in`:

```typescript
type AppendToObject<T, U, V> = { [P in keyof T | U]: T[P] };
```

Assim, obtemos todas as propriedades de `T` mais as de `U`, exatamente o que precisamos. Vamos corrigir pequenos erros acrescentando uma restrição a `U`:

```typescript
type AppendToObject<T, U extends string, V> = { [P in keyof T | U]: T[P] };
```

A única coisa que o TypeScript ainda não consegue tratar é o fato de `P` poder não existir em `T`, porque `P` é uma união de `T` e `U`. Precisamos tratar esse caso: se `P` vem de `T`, pegamos `T[P]`; caso contrário, passamos `V`:

```typescript
type AppendToObject<T, U extends string, V> = {
  [P in keyof T | U]: P extends keyof T ? T[P] : V;
};
```

## Referências

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
