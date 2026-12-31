দুটি টাইপ মিলিয়ে একটি নতুন টাইপ তৈরি করুন। দ্বিতীয় টাইপের কী প্রথম টাইপের কী-কে প্রতিস্থাপন করে।

উদাহরণস্বরূপ

```ts
type foo = {
  name: string
  age: string
}
type coo = {
  age: number
  sex: string
}

type Result = Merge<foo, coo> // expected to be {name: string, age: number, sex: string}
```
