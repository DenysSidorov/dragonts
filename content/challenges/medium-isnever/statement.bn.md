টাইপ IsNever তৈরি করুন, যা ইনপুট টাইপ `T` নেয়। টাইপটি `never`-এ পৌঁছালে `true` ফেরত দিন, নইলে `false`।

উদাহরণস্বরূপ:

```ts
type A = IsNever<never> // expected to be true
type B = IsNever<undefined> // expected to be false
type C = IsNever<null> // expected to be false
type D = IsNever<[]> // expected to be false
type E = IsNever<number> // expected to be false
```
