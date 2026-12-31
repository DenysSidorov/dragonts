टाइप `FilterOut<T, F>` बनाएँ, जो टपल `T` से दिए गए टाइप `F` के आइटम हटा दे।

उदाहरण के लिए,

```ts
type Filtered = FilterOut<[1, 2, null, 3], null> // [1, 2, 3]
```
