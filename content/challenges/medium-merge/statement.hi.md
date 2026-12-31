दो टाइप को मिलाकर एक नया टाइप बनाएँ। दूसरे टाइप की कुंजियाँ पहले टाइप की कुंजियों की जगह लेती हैं।

उदाहरण के लिए

```ts
type foo = {
  name: string
  age: string
}
type coo = {
  age: number
  sex: string
}

type Result = Merge<foo, coo> // expected to be {name: string, age: number, sex: string}
```
