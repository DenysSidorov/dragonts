टाइप IsNever बनाएँ, जो इनपुट टाइप `T` ले। अगर टाइप `never` में हल होता है, तो `true` लौटाएँ, नहीं तो `false`।

उदाहरण के लिए:

```ts
type A = IsNever<never> // expected to be true
type B = IsNever<undefined> // expected to be false
type C = IsNever<null> // expected to be false
type D = IsNever<[]> // expected to be false
type E = IsNever<number> // expected to be false
```
