`RemoveIndexSignature<T>` তৈরি করুন, যা অবজেক্ট টাইপ থেকে ইনডেক্স সিগনেচার বাদ দেয়।

উদাহরণস্বরূপ:

```ts
type Foo = {
  [key: string]: any
  foo(): void
}

type A = RemoveIndexSignature<Foo> // expected { foo(): void }
```
