`RemoveIndexSignature<T>` बनाएँ, जो ऑब्जेक्ट टाइप से इंडेक्स सिग्नेचर हटा दे।

उदाहरण के लिए:

```ts
type Foo = {
  [key: string]: any
  foo(): void
}

type A = RemoveIndexSignature<Foo> // expected { foo(): void }
```
