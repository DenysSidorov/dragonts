बिल्ट-इन जेनेरिक `Omit<T, K>` को उसका इस्तेमाल किए बिना बनाएँ।

`T` की सभी प्रॉपर्टी लेकर फिर `K` हटाकर एक टाइप बनाता है

उदाहरण के लिए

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
