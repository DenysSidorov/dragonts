जेनेरिक `Mutable<T>` बनाएँ, जो `T` की सभी प्रॉपर्टी को बदलने योग्य (readonly नहीं) बना दे।

उदाहरण के लिए

```typescript
interface Todo {
  readonly title: string
  readonly description: string
  readonly completed: boolean
}

type MutableTodo = Mutable<Todo> // { title: string; description: string; completed: boolean; }

```
