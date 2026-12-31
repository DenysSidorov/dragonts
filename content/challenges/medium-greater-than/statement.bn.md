এই চ্যালেঞ্জে `T > U`-এর মতো একটি টাইপ `GreaterThan<T, U>` তৈরি করতে হবে

ঋণাত্মক সংখ্যা বিবেচনার দরকার নেই।

উদাহরণস্বরূপ

```ts
GreaterThan<2, 1> //should be true
GreaterThan<1, 1> //should be false
GreaterThan<10, 100> //should be false
GreaterThan<111, 11> //should be true
```

শুভকামনা!
