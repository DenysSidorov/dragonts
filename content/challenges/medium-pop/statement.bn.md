> এই চ্যালেঞ্জে TypeScript 4.0 ব্যবহারের পরামর্শ দেওয়া হচ্ছে

জেনেরিক `Pop<T>` তৈরি করুন, যা অ্যারে `T` নেয় এবং শেষ উপাদান ছাড়া অ্যারে ফেরত দেয়।

উদাহরণস্বরূপ

```ts
type arr1 = ['a', 'b', 'c', 'd']
type arr2 = [3, 2, 1]

type re1 = Pop<arr1> // expected to be ['a', 'b', 'c']
type re2 = Pop<arr2> // expected to be [3, 2]
```

**বাড়তি**: একইভাবে `Shift`, `Push` ও `Unshift`-ও কি তৈরি করতে পারেন?
