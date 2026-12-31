`CapitalizeWords<T>` তৈরি করুন, যা **স্ট্রিংয়ের প্রতিটি শব্দের** প্রথম অক্ষর বড় হাতের করে এবং বাকিটা যেমন আছে তেমন রাখে।

উদাহরণস্বরূপ

```ts
type capitalized = CapitalizeWords<'hello world, my friends'> // expected to be 'Hello World, My Friends'
```
