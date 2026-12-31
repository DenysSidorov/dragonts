---
id: 531
title: String to Union
lang: pt
level: medium
tags: union string
origin: ghaiklor
---

## Desafio

Implemente o tipo String to Union. O tipo recebe um argumento de string. O resultado deve ser uma união das letras recebidas

Por exemplo

```ts
type Test = "123"
type Result = StringToUnion<Test> // expected to be "1" | "2" | "3"
```

## Solução

Neste desafio, precisamos percorrer cada caractere e acrescentá-lo à união. Percorrer os caracteres é fácil, então vamos começar por aí. Basta inferir duas partes da string: o primeiro caractere e a cauda:

```typescript
type StringToUnion<T extends string> = T extends `${infer C}${infer T}`
  ? never
  : never;
```

Aqui obtemos dois parâmetros de tipo, `C` e `T` (caractere e cauda, respectivamente). Para continuar percorrendo os caracteres, precisamos chamar nosso tipo recursivamente e passar a cauda a ele:

```typescript
type StringToUnion<T extends string> = T extends `${infer C}${infer T}`
  ? StringToUnion<T>
  : never;
```

Só falta a própria união. Precisamos acrescentar o primeiro caractere a ela e, como no caso base `StringToUnion` retorna `C | never`, basta acrescentar a união com `C`:

```typescript
type StringToUnion<T extends string> = T extends `${infer C}${infer T}`
  ? C | StringToUnion<T>
  : never;
```

## Referências

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
- [Union Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)
