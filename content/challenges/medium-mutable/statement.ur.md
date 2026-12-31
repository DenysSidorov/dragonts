جینرک `Mutable<T>` بنائیں جو `T` کی تمام پراپرٹیوں کو قابلِ تبدیلی بنائے (readonly نہیں)۔

مثال کے طور پر

```typescript
interface Todo {
  readonly title: string
  readonly description: string
  readonly completed: boolean
}

type MutableTodo = Mutable<Todo> // { title: string; description: string; completed: boolean; }

```
