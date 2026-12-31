টাইপ `FilterOut<T, F>` তৈরি করুন, যা টাপল `T` থেকে দেওয়া টাইপ `F`-এর আইটেম বাদ দেয়।

উদাহরণস্বরূপ,

```ts
type Filtered = FilterOut<[1, 2, null, 3], null> // [1, 2, 3]
```
