एक जेनेरिक `MyReadonly2<T, K>` बनाएँ, जो दो टाइप आर्ग्युमेंट `T` और `K` ले।

`K`, `T` की उन प्रॉपर्टी का समूह बताता है जिन्हें Readonly बनाना है। जब `K` न दिया जाए, तो सभी प्रॉपर्टी readonly होनी चाहिए, जैसे सामान्य `Readonly<T>` में।

उदाहरण के लिए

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
