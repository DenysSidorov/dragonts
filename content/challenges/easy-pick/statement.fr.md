Implémentez le générique intégré `Pick<T, K>` sans l’utiliser.

Construit un type en choisissant dans `T` l’ensemble de propriétés `K`

Par exemple :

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
