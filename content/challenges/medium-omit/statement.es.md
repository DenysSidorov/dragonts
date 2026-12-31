Implementa el genérico integrado `Omit<T, K>` sin usarlo.

Construye un tipo tomando todas las propiedades de `T` y eliminando después `K`

Por ejemplo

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
