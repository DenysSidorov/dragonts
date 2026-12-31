`GetMiddleElement` মেথড তৈরি করে অ্যারের মাঝের উপাদান বের করুন, যা অ্যারে হিসেবে প্রকাশ করা হবে

> অ্যারের দৈর্ঘ্য বিজোড় হলে মাঝের উপাদানটি ফেরত দিন
> অ্যারের দৈর্ঘ্য জোড় হলে মাঝের দুটি উপাদান ফেরত দিন

উদাহরণস্বরূপ

```ts
  type simple1 = GetMiddleElement<[1, 2, 3, 4, 5]>, // expected to be [3]
  type simple2 = GetMiddleElement<[1, 2, 3, 4, 5, 6]> // expected to be [3, 4]
```
