জেনেরিক `TupleToUnion<T>` তৈরি করুন, যা টাপলের মানগুলোকে তাদের ইউনিয়নে রূপান্তর করে।

উদাহরণস্বরূপ

```ts
type Arr = ['1', '2', '3']

type Test = TupleToUnion<Arr> // expected to be '1' | '2' | '3'
```
