ٹائپ `ValidDate` بنائیں جو ان پٹ ٹائپ T لے اور بتائے کہ T درست تاریخ ہے یا نہیں۔

**لیپ کا سال شمار نہیں کیا جاتا**

نیک تمنائیں!

```ts
ValidDate<'0102'> // true
ValidDate<'0131'> // true
ValidDate<'1231'> // true
ValidDate<'0229'> // false
ValidDate<'0100'> // false
ValidDate<'0132'> // false
ValidDate<'1301'> // false
```
