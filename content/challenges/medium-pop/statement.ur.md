> اس چیلنج میں TypeScript 4.0 استعمال کرنے کا مشورہ ہے

ایک جینرک `Pop<T>` بنائیں جو ایرے `T` لے اور آخری عنصر کے بغیر ایرے لوٹائے۔

مثال کے طور پر

```ts
type arr1 = ['a', 'b', 'c', 'd']
type arr2 = [3, 2, 1]

type re1 = Pop<arr1> // expected to be ['a', 'b', 'c']
type re2 = Pop<arr2> // expected to be [3, 2]
```

**اضافی**: کیا آپ اسی طرح `Shift`، `Push` اور `Unshift` بھی بنا سکتے ہیں؟
