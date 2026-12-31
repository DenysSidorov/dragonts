उन्नत यूटिलिटी टाइप MutableKeys<T> बनाएँ, जो सभी बदली जा सकने वाली (जो readonly नहीं हैं) कुंजियों को एक यूनियन में चुने।

उदाहरण के लिए:

```ts
type Keys = MutableKeys<{ readonly foo: string; bar: number }>;
// expected to be “bar”
```
