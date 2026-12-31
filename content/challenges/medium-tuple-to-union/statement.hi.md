एक जेनेरिक `TupleToUnion<T>` बनाएँ, जो टपल के मानों को उनके यूनियन में बदले।

उदाहरण के लिए

```ts
type Arr = ['1', '2', '3']

type Test = TupleToUnion<Arr> // expected to be '1' | '2' | '3'
```
