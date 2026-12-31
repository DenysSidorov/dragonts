Implementa el genérico integrado `Pick<T, K>` sin usarlo.

Construye un tipo eligiendo de `T` el conjunto de propiedades `K`

Por ejemplo:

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
