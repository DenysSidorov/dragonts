Implementa el genérico ```Mutable<T>```, que hace mutables (no readonly) todas las propiedades de ```T```.

Por ejemplo

```typescript
interface Todo {
  readonly title: string
  readonly description: string
  readonly completed: boolean
}

type MutableTodo = Mutable<Todo> // { title: string; description: string; completed: boolean; }

```
