टाइप `CheckRepeatedChars<S>` बनाएँ, जो बताए कि टाइप `S` में दोहराए गए अक्षर हैं या नहीं।

उदाहरण के लिए:

```ts
type CheckRepeatedChars<'abc'>   // false
type CheckRepeatedChars<'aba'>   // true
```
