`T` のすべてのプロパティを変更可能に（readonly でなく）するジェネリック型 `Mutable<T>` を実装してください。

例

```typescript
interface Todo {
  readonly title: string
  readonly description: string
  readonly completed: boolean
}

type MutableTodo = Mutable<Todo> // { title: string; description: string; completed: boolean; }

```
