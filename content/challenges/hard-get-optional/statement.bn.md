উন্নত ইউটিলিটি টাইপ `GetOptional<T>` তৈরি করুন, যা সব ঐচ্ছিক ফিল্ড রাখে

উদাহরণস্বরূপ

```ts
type I = GetOptional<{ foo: number, bar?: string }> // expected to be { bar?: string }
```
