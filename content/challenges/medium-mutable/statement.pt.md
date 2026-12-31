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
