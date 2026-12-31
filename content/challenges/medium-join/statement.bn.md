Array.join-এর টাইপ সংস্করণ তৈরি করুন। Join<T, U> অ্যারে T এবং স্ট্রিং বা সংখ্যা U নেয় এবং U দিয়ে জোড়া দেওয়া অ্যারে T ফেরত দেয়।

```ts
type Res = Join<["a", "p", "p", "l", "e"], "-">; // expected to be 'a-p-p-l-e'
type Res1 = Join<["Hello", "World"], " ">; // expected to be 'Hello World'
type Res2 = Join<["2", "2", "2"], 1>; // expected to be '21212'
type Res3 = Join<["o"], "u">; // expected to be 'o'
```
