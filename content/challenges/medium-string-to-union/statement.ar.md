نفّذ النوع String to Union. يأخذ النوع سلسلة نصية. ويجب أن يكون الناتج اتحادًا لحروف المدخل

على سبيل المثال

```ts
type Test = "123"
type Result = StringToUnion<Test> // expected to be "1" | "2" | "3"
```
