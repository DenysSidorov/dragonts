Implemente o genérico embutido `Pick<T, K>` sem usá-lo.

Constrói um tipo escolhendo em `T` o conjunto de propriedades `K`

Por exemplo:

```ts
interface Todo {
  title: string
  description: string
  completed: boolean
}

type TodoPreview = MyPick<Todo, 'title' | 'completed'>

const todo: TodoPreview = {
    title: 'Clean room',
    completed: false,
}
```
