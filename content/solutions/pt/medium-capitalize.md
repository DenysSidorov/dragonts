---
id: 110
title: Capitalize
lang: pt
level: medium
tags: template-literal
origin: ghaiklor
---

## Desafio

Implemente `Capitalize<T>`, que converte em maiúscula a primeira letra de uma string e deixa o resto como está.

Por exemplo

```ts
type capitalized = Capitalize<'hello world'> // expected to be 'Hello world'
```

## Solução

No começo, não entendi o desafio. Não dá para implementar uma solução genérica que coloque em maiúsculas os caracteres de um tipo literal de string. Usando o tipo embutido `Capitalize`, é bem direto:

```ts
type MyCapitalize<S extends string> = Capitalize<S>;
```

Acredito que não era essa a intenção. Não podemos usar o tipo embutido `Capitalize` nem implementar a solução genérica. Como obter maiúsculas sem isso? Com um dicionário, é claro!

Para simplificar a solução, fiz um dicionário só com os caracteres necessários, ou seja, `f`:

```ts
interface CapitalizedChars {
  f: "F";
}
```

Temos o dicionário; agora vamos inferir o primeiro caractere do tipo. Usamos a construção clássica, com um tipo condicional e inferência:

```ts
type Capitalize<S> = S extends `${infer C}${infer T}` ? C : S;
```

O parâmetro de tipo `C` agora tem o primeiro caractere. Precisamos verificar se ele está no nosso dicionário. Se estiver, retornamos o caractere maiúsculo do dicionário; caso contrário, retornamos o primeiro caractere sem mudanças:

```ts
interface CapitalizedChars {
  f: "F";
}
type Capitalize<S> = S extends `${infer C}${infer T}`
  ? `${C extends keyof CapitalizedChars ? CapitalizedChars[C] : C}${T}`
  : S;
```

## Referências

- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Type inference in conditional types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html#inferring-within-conditional-types)
- [Template Literal Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#template-literal-types)
- [keyof and Lookup Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-1.html#keyof-and-lookup-types)
