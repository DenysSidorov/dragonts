---
id: 4179
title: Flip
lang: pt
level: medium
tags: object-keys
origin: ghaiklor
---

## Desafio

Implemente o tipo de `just-flip-object`. Exemplos:

```typescript
Flip<{ a: "x", b: "y", c: "z" }>; // {x: 'a', y: 'b', z: 'c'}
Flip<{ a: 1, b: 2, c: 3 }>; // {1: 'a', 2: 'b', 3: 'c'}
Flip<{ a: false, b: true }>; // {false: 'a', true: 'b'}
```

Não é preciso aceitar objetos aninhados nem valores que não podem ser chaves de objeto, como arrays

## Solução

Vamos começar com o bloco básico e construir o mesmo objeto, mas, em vez de retornar o valor, retornamos a própria chave.

```ts
type Flip<T> = { [P in keyof T]: P };
// {key: key, ...}
```

Agora vamos trocar as chaves do tipo gerado pelos seus valores usando a [sintaxe “as”](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#key-remapping-in-mapped-types):

```ts
type Flip<T> = {
  [P in keyof T as T[P] extends AllowedTypes ? T[P] : never]: P;
};
// {value: key, ...}
```

Nosso tipo auxiliar `AllowedTypes` deve conter todos os tipos que podem ser usados como chave de um objeto. Pelos testes, vemos que string, number e boolean podem ser usados como chaves.

```ts
type AllowedTypes = string | number | boolean;
```

Observe que isso ainda não passa em todos os testes. O motivo é que as chaves de um objeto só podem ser do tipo string. Então precisamos converter as chaves em strings.

```ts
type Flip<T> = {
  [P in keyof T as T[P] extends AllowedTypes ? `${T[P]}` : never]: P;
};
```

## Referências

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Key remapping in mapped types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#key-remapping-in-mapped-types)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
