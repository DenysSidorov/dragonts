نفّذ النوع المساعد `If<C, T, F>` الذي يقبل الشرط `C` والقيمة `T` عند الصحة والقيمة `F` عند الخطأ. يُتوقع أن يكون `C` إما `true` أو `false`، أما `T` و `F` فيمكن أن يكونا أي نوع.

على سبيل المثال:

```ts
type A = If<true, 'a', 'b'>  // expected to be 'a'
type B = If<false, 'a', 'b'> // expected to be 'b'
```
