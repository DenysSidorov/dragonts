بلٹ اِن جینرک `Pick<T, K>` کو استعمال کیے بغیر اسے بنائیں۔

`T` سے پراپرٹیوں کا مجموعہ `K` چن کر ایک ٹائپ بناتا ہے

مثال کے طور پر:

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
