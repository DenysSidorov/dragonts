उन्नत यूटिलिटी टाइप `GetOptional<T>` बनाएँ, जो सभी वैकल्पिक फ़ील्ड रखे

उदाहरण के लिए

```ts
type I = GetOptional<{ foo: number, bar?: string }> // expected to be { bar?: string }
```
