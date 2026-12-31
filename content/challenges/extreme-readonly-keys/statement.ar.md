نفّذ نوعًا عامًا `GetReadonlyKeys<T>` يعيد اتحادًا لمفاتيح الكائن التي للقراءة فقط.

على سبيل المثال

```ts
interface Todo {
  readonly title: string
  readonly description: string
  completed: boolean
}

type Keys = GetReadonlyKeys<Todo> // expected to be "title" | "description"
```
