उन्नत यूटिलिटी टाइप `UnionToIntersection<U>` बनाएँ

उदाहरण के लिए

```ts
type I = UnionToIntersection<'foo' | 42 | true> // expected to be 'foo' & 42 & true
```
