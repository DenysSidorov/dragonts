বিল্ট-ইন জেনেরিক `Omit<T, K>` সেটি ব্যবহার না করেই তৈরি করুন।

`T`-এর সব প্রপার্টি নিয়ে তারপর `K` সরিয়ে একটি টাইপ গঠন করে

উদাহরণস্বরূপ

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
