एक जेनेरिक `GetReadonlyKeys<T>` बनाएँ, जो ऑब्जेक्ट की readonly कुंजियों का यूनियन लौटाए।

उदाहरण के लिए

```ts
interface Todo {
  readonly title: string
  readonly description: string
  completed: boolean
}

type Keys = GetReadonlyKeys<Todo> // expected to be "title" | "description"
```
