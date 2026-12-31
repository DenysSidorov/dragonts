জেনেরিক `MyReadonly2<T, K>` তৈরি করুন, যা দুটি টাইপ আর্গুমেন্ট `T` ও `K` নেয়।

`K` বলে দেয় `T`-এর কোন প্রপার্টিগুলো Readonly হবে। `K` না দিলে সাধারণ `Readonly<T>`-এর মতো সব প্রপার্টি readonly হবে।

উদাহরণস্বরূপ

```ts
interface Todo {
  title: string
  description: string
  completed: boolean
}

const todo: MyReadonly2<Todo, 'title' | 'description'> = {
  title: "Hey",
  description: "foobar",
  completed: false,
}

todo.title = "Hello" // Error: cannot reassign a readonly property
todo.description = "barFoo" // Error: cannot reassign a readonly property
todo.completed = true // OK
```
