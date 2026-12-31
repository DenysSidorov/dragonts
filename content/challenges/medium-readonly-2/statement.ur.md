ایک جینرک `MyReadonly2<T, K>` بنائیں جو دو ٹائپ آرگیومنٹ `T` اور `K` لے۔

`K` بتاتا ہے کہ `T` کی کون سی پراپرٹیاں Readonly ہوں۔ جب `K` نہ دیا جائے تو عام `Readonly<T>` کی طرح تمام پراپرٹیاں readonly ہو جائیں۔

مثال کے طور پر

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
