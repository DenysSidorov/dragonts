نفّذ النوع العام `Mutable<T>` الذي يجعل كل خصائص `T` قابلة للتغيير (ليست readonly).

على سبيل المثال

```typescript
interface Todo {
  readonly title: string
  readonly description: string
  readonly completed: boolean
}

type MutableTodo = Mutable<Todo> // { title: string; description: string; completed: boolean; }

```
