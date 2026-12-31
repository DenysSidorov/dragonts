बिल्ट-इन जेनेरिक `Pick<T, K>` को उसका इस्तेमाल किए बिना बनाएँ।

`T` से प्रॉपर्टी का समूह `K` चुनकर एक टाइप बनाता है

उदाहरण के लिए:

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
