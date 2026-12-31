Implemente o genérico embutido `Readonly<T>` sem usá-lo.

Constrói um tipo com todas as propriedades de T definidas como readonly, ou seja, as propriedades do tipo construído não podem ser reatribuídas.

Por exemplo:

```ts
interface Todo {
  title: string
  description: string
}

const todo: MyReadonly<Todo> = {
  title: "Hey",
  description: "foobar"
}

todo.title = "Hello" // Error: cannot reassign a readonly property
todo.description = "barFoo" // Error: cannot reassign a readonly property
```
