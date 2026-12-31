उन्नत यूटिलिटी टाइप `GetRequired<T>` बनाएँ, जो सभी अनिवार्य फ़ील्ड रखे

उदाहरण के लिए

```ts
type I = GetRequired<{ foo: number, bar?: string }> // expected to be { foo: number }
```
