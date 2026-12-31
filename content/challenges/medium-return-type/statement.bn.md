বিল্ট-ইন জেনেরিক `ReturnType<T>` সেটি ব্যবহার না করেই তৈরি করুন।

উদাহরণস্বরূপ

```ts
const fn = (v: boolean) => {
  if (v)
    return 1
  else
    return 2
}

type a = MyReturnType<typeof fn> // should be "1 | 2"
```
