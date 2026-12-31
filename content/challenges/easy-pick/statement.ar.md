نفّذ النوع العام المدمج `Pick<T, K>` دون استخدامه.

يبني نوعًا باختيار مجموعة الخصائص `K` من `T`

على سبيل المثال:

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
