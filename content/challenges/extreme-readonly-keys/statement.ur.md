ایک جینرک `GetReadonlyKeys<T>` بنائیں جو آبجیکٹ کی readonly کلیدوں کی یونین لوٹائے۔

مثال کے طور پر

```ts
interface Todo {
  readonly title: string
  readonly description: string
  completed: boolean
}

type Keys = GetReadonlyKeys<Todo> // expected to be "title" | "description"
```
