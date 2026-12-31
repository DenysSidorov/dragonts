उन्नत यूटिलिटी टाइप `RequiredKeys<T>` बनाएँ, जो सभी अनिवार्य कुंजियों को एक यूनियन में चुने।

उदाहरण के लिए

```ts
type Result = RequiredKeys<{ foo: number; bar?: string }>;
// expected to be “foo”
```
