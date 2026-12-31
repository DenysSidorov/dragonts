বিল্ট-ইন জেনেরিক `Pick<T, K>` সেটি ব্যবহার না করেই তৈরি করুন।

`T` থেকে প্রপার্টির সেট `K` বেছে নিয়ে একটি টাইপ গঠন করে

উদাহরণস্বরূপ:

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
