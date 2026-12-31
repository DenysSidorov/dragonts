Реалізуйте узагальнений тип `GetReadonlyKeys<T>`, який повертає об’єднання readonly-ключів об’єкта.

Наприклад

```ts
interface Todo {
  readonly title: string
  readonly description: string
  completed: boolean
}

type Keys = GetReadonlyKeys<Todo> // expected to be "title" | "description"
```
