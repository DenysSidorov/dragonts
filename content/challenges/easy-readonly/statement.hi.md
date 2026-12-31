बिल्ट-इन जेनेरिक `Readonly<T>` को उसका इस्तेमाल किए बिना बनाएँ।

ऐसा टाइप बनाता है जिसमें T की सभी प्रॉपर्टी readonly होती हैं, यानी बने हुए टाइप की प्रॉपर्टी को दोबारा असाइन नहीं किया जा सकता।

उदाहरण के लिए:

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
