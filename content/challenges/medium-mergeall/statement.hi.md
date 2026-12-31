कितने भी टाइप को मिलाकर एक नया टाइप बनाएँ। अगर कुंजियाँ दोहराई जाएँ, तो उनके मान यूनियन में मिलने चाहिए।

उदाहरण के लिए:

```ts
type Foo = { a: 1; b: 2 }
type Bar = { a: 2 }
type Baz = { c: 3 }

type Result = MergeAll<[Foo, Bar, Baz]> // expected to be { a: 1 | 2; b: 2; c: 3 }
```
