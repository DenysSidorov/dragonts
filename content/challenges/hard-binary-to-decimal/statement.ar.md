نفّذ `BinaryToDecimal<S>` الذي يأخذ نوع سلسلة محددًا `S` مكوّنًا من 0 و 1، ويعيد نوع العدد المحدد المقابل لـ `S` عند اعتبار `S` عددًا ثنائيًا. يمكنك افتراض أن طول `S` لا يزيد على 8 وأن `S` ليس فارغًا.

```ts
type Res1 = BinaryToDecimal<'10'>; // expected to be 2
type Res2 = BinaryToDecimal<'0011'>; // expected to be 3
```
