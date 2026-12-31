---
id: 2595
title: PickByType
lang: pt
level: medium
tags: object
origin: ghaiklor
---

## Desafio

De `T`, escolha o conjunto de propriedades cujo tipo é atribuível a `U`.

Por exemplo

```typescript
type OnlyBoolean = PickByType<{
  name: string
  count: number
  isReadonly: boolean
  isEnable: boolean
}, boolean> // { isReadonly: boolean; isEnable: boolean; }
```

## Solução

Neste desafio, precisamos percorrer o objeto e manter apenas os campos que são atribuíveis a `U`. É óbvio que precisamos começar pelos tipos mapeados.

Então começamos criando um objeto que copia todas as chaves de `T`:

```typescript
type PickByType<T, U> = { [P in keyof T]: T[P] };
```

Primeiro, pegamos todas as chaves de `T` e as percorremos. A cada iteração, o TypeScript atribui a chave ao tipo `P`. Com a chave, obtemos o tipo do valor usando o tipo de busca `T[P]`.

Agora, aplicar um filtro à iteração nos permite encontrar apenas as propriedades atribuíveis a `U`. Quando digo “filtro”, quero dizer remapeamento de chaves. Podemos aplicá-lo e verificar se a chave é a que precisamos:

```typescript
type PickByType<T, U> = {
  [P in keyof T as T[P] extends U ? never : never]: T[P];
};
```

Repare na palavra-chave `as`: ela marca o início do remapeamento de chaves. Depois dela, podemos escrever um tipo condicional que verifica o tipo do valor. Se ele for atribuível ao tipo `U`, retornamos a chave sem mudanças. Se não for atribuível a `U`, deixamos `never`:

```typescript
type PickByType<T, U> = { [P in keyof T as T[P] extends U ? P : never]: T[P] };
```

Assim criamos um tipo que filtra as chaves pelo tipo do valor.

## Referências

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Key remapping via as](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#key-remapping-via-as)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [keyof and Lookup Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-1.html#keyof-and-lookup-types)
