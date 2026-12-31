بلٹ اِن جینرک `Omit<T, K>` کو استعمال کیے بغیر اسے بنائیں۔

`T` کی تمام پراپرٹیاں لے کر اور پھر `K` ہٹا کر ایک ٹائپ بناتا ہے

مثال کے طور پر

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
