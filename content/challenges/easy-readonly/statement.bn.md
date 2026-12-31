বিল্ট-ইন জেনেরিক `Readonly<T>` সেটি ব্যবহার না করেই তৈরি করুন।

এমন একটি টাইপ গঠন করে যেখানে T-এর সব প্রপার্টি readonly, অর্থাৎ গঠিত টাইপের প্রপার্টিতে আবার মান বসানো যায় না।

উদাহরণস্বরূপ:

```ts
interface Todo {
  title: string
  description: string
}

const todo: MyReadonly<Todo> = {
  title: "Hey",
  description: "foobar"
}

todo.title = "Hello" // Error: cannot reassign a readonly property
todo.description = "barFoo" // Error: cannot reassign a readonly property
```
