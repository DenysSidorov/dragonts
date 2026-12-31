একটি জেনেরিক `GetReadonlyKeys<T>` তৈরি করুন, যা অবজেক্টের readonly কী-গুলোর ইউনিয়ন ফেরত দেয়।

উদাহরণস্বরূপ

```ts
interface Todo {
  readonly title: string
  readonly description: string
  completed: boolean
}

type Keys = GetReadonlyKeys<Todo> // expected to be "title" | "description"
```
