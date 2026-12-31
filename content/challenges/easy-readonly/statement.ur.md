بلٹ اِن جینرک `Readonly<T>` کو استعمال کیے بغیر اسے بنائیں۔

ایسا ٹائپ بناتا ہے جس میں T کی تمام پراپرٹیاں readonly ہوں، یعنی بنے ہوئے ٹائپ کی پراپرٹیوں کو دوبارہ قدر نہیں دی جا سکتی۔

مثال کے طور پر:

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
