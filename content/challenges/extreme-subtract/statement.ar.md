نفّذ النوع Subtraction، وهو ` - ` في JavaScript، باستخدام BuildTuple.

إذا كان المطروح منه أصغر من المطروح فيجب أن تكون النتيجة `never`.

هذه نسخة بسيطة.

على سبيل المثال

```ts
Subtract<2, 1> // expect to be 1
Subtract<1, 2> // expect to be never
```
