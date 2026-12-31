উন্নত ইউটিলিটি টাইপ `GetRequired<T>` তৈরি করুন, যা সব আবশ্যক ফিল্ড রাখে

উদাহরণস্বরূপ

```ts
type I = GetRequired<{ foo: number, bar?: string }> // expected to be { foo: number }
```
