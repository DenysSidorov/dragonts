نفّذ النوع العام المدمج `Omit<T, K>` دون استخدامه.

يبني نوعًا بأخذ كل خصائص `T` ثم إزالة `K`

على سبيل المثال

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
