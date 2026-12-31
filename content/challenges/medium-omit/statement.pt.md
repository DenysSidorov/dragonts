Implemente o genérico embutido `Omit<T, K>` sem usá-lo.

Constrói um tipo pegando todas as propriedades de `T` e depois removendo `K`

Por exemplo

```ts
interface Todo {
  title: string
  description: string
  completed: boolean
}

type TodoPreview = MyOmit<Todo, 'description' | 'title'>

const todo: TodoPreview = {
  completed: false,
}
```
