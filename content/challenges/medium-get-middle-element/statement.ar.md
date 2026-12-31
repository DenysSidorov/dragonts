احصل على العنصر الأوسط في المصفوفة بتنفيذ الدالة `GetMiddleElement`، ممثَّلًا كمصفوفة

> إذا كان طول المصفوفة عددًا فرديًا فأعد العنصر الأوسط
> إذا كان طول المصفوفة عددًا زوجيًا فأعد العنصرين الأوسطين

على سبيل المثال

```ts
  type simple1 = GetMiddleElement<[1, 2, 3, 4, 5]>, // expected to be [3]
  type simple2 = GetMiddleElement<[1, 2, 3, 4, 5, 6]> // expected to be [3, 4]
```
