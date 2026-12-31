জেনেরিক `Mutable<T>` তৈরি করুন, যা `T`-এর সব প্রপার্টিকে পরিবর্তনযোগ্য (readonly নয়) করে।

উদাহরণস্বরূপ

```typescript
interface Todo {
  readonly title: string
  readonly description: string
  readonly completed: boolean
}

type MutableTodo = Mutable<Todo> // { title: string; description: string; completed: boolean; }

```
