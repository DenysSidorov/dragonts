স্ট্রিং থেকে নির্দিষ্ট অক্ষরগুলো বাদ দিন।

উদাহরণস্বরূপ:

```ts
type Butterfly = DropString<'foobar!', 'fb'> // 'ooar!'
```
