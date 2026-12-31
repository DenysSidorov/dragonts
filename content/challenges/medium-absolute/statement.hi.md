टाइप `Absolute` बनाएँ, जो string, number या bigint ले। परिणाम धनात्मक संख्या की स्ट्रिंग होना चाहिए

उदाहरण के लिए

```ts
type Test = -100
type Result = Absolute<Test> // expected to be "100"
```
