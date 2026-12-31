Implémentez le générique ```Mutable<T>```, qui rend modifiables (non readonly) toutes les propriétés de ```T```.

Par exemple

```typescript
interface Todo {
  readonly title: string
  readonly description: string
  readonly completed: boolean
}

type MutableTodo = Mutable<Todo> // { title: string; description: string; completed: boolean; }

```
