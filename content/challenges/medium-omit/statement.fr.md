Implémentez le générique intégré `Omit<T, K>` sans l’utiliser.

Construit un type en prenant toutes les propriétés de `T`, puis en retirant `K`

Par exemple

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
