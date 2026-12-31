نفّذ النوع `Absolute` الذي يقبل string أو number أو bigint. يجب أن يكون الناتج سلسلة تمثل عددًا موجبًا

على سبيل المثال

```ts
type Test = -100
type Result = Absolute<Test> // expected to be "100"
```
