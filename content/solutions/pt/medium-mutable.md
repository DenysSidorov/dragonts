---
id: 2793
title: Mutable
lang: pt
level: medium
tags: readonly object-keys
origin: ghaiklor
---

## Desafio

Implemente o genérico ```Mutable<T>```, que torna mutáveis (não readonly) todas as propriedades de ```T```.

Por exemplo

```typescript
interface Todo {
  readonly title: string
  readonly description: string
  readonly completed: boolean
}

type MutableTodo = Mutable<Todo> // { title: string; description: string; completed: boolean; }

```

## Solução

De novo, um desafio que não deveria estar na categoria média, na minha humilde opinião. Eu o resolvi sem problemas. Mas, enfim, estamos resolvendo todos, então não importa.

Sabemos que existe um tipo com modificadores de somente leitura nas propriedades do objeto. São os mesmos que usamos há algum tempo para resolver o [desafio Readonly](./easy-readonly.md). Mas, neste caso, pedem que os removamos do tipo.

Vamos começar pelo mais simples: copiar o tipo como está, usando tipos mapeados:

```typescript
type Mutable<T> = { [P in keyof T]: T[P] };
```

Agora é uma cópia de `T` com os modificadores de somente leitura. Como nos livrar deles? Lembre que, para acrescentá-los nos desafios anteriores, bastou usar a palavra-chave `readonly` no tipo mapeado:

```typescript
type Mutable<T> = { readonly [P in keyof T]: T[P] };
```

Implicitamente, o TypeScript acrescenta um `+` à palavra-chave `readonly`, o que significa que queremos acrescentar o modificador à propriedade. Mas, no nosso caso, queremos descartá-lo, então podemos usar `-`:

```typescript
type Mutable<T> = { -readonly [P in keyof T]: T[P] };
```

Assim implementamos um tipo que descarta o modificador de somente leitura das propriedades.

## Referências

- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Mapping Modifiers](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html#mapping-modifiers)
