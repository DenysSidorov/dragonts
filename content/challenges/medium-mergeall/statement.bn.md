যত খুশি টাইপ মিলিয়ে একটি নতুন টাইপ তৈরি করুন। কী মিলে গেলে তাদের মান একটি ইউনিয়নে মেলাতে হবে।

উদাহরণস্বরূপ:

```ts
type Foo = { a: 1; b: 2 }
type Bar = { a: 2 }
type Baz = { c: 3 }

type Result = MergeAll<[Foo, Bar, Baz]> // expected to be { a: 1 | 2; b: 2; c: 3 }
```
