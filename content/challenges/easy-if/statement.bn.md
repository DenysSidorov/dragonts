ইউটিলিটি টাইপ `If<C, T, F>` তৈরি করুন, যা শর্ত `C`, সত্য হলে মান `T` এবং মিথ্যা হলে মান `F` নেয়। `C` হবে `true` অথবা `false`, আর `T` ও `F` যেকোনো টাইপ হতে পারে।

উদাহরণস্বরূপ:

```ts
type A = If<true, 'a', 'b'>  // expected to be 'a'
type B = If<false, 'a', 'b'> // expected to be 'b'
```
