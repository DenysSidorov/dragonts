---
id: 9
title: Deep Readonly
lang: pt
level: medium
tags: readonly object-keys deep
origin: ghaiklor
---

## Desafio

Implemente um genérico `DeepReadonly<T>` que torna readonly todas as propriedades de um objeto e, recursivamente, as dos seus subobjetos.

Você pode supor que neste desafio só lidamos com objetos. Arrays, funções, classes e assim por diante não precisam ser considerados. Mesmo assim, você pode se desafiar cobrindo o maior número possível de casos.

Por exemplo:

```ts
type X = { 
  x: { 
    a: 1
    b: 'hi'
  }
  y: 'hey'
}

type Expected = { 
  readonly x: { 
    readonly a: 1
    readonly b: 'hi'
  }
  readonly y: 'hey' 
}

type Todo = DeepReadonly<X> // should be same as `Expected`
```

## Solução

Neste desafio, precisamos criar o mesmo tipo [`Readonly<T>`](./easy-readonly.md). A única diferença é que ele precisa ser recursivo.

Vamos começar pelo clássico e implementar o tipo [`Readonly<T>`](./easy-readonly.md) comum:

```ts
type DeepReadonly<T> = { readonly [P in keyof T]: T[P] };
```

Mas, como você já sabe, este tipo não torna tudo somente leitura, apenas os campos do primeiro nível. O motivo é que, quando `T[P]` não é um primitivo, mas um objeto, ele é passado como está, sem tornar suas propriedades somente leitura.

Portanto, precisamos trocar `T[P]` por um uso recursivo de `DeepReadonly<T>`. Só não se esqueça do caso base ao usar recursão.

O algoritmo é simples. Se `T[P]` for um objeto, vamos mais fundo com `DeepReadonly`; caso contrário, retornamos `T[P]`:

```ts
type DeepReadonly<T> = {
  readonly [P in keyof T]: T[P] extends Record<string, unknown>
    ? DeepReadonly<T[P]>
    : T[P];
};
```

## Referências

- [Index Types](https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Recursive Conditional Types](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-1.html#recursive-conditional-types)
