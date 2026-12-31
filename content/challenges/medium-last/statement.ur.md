> اس چیلنج میں TypeScript 4.0 استعمال کرنے کا مشورہ ہے

ایک جینرک `Last<T>` بنائیں جو ایرے `T` لے اور اس کا آخری عنصر لوٹائے۔

مثال کے طور پر

```ts
type arr1 = ['a', 'b', 'c']
type arr2 = [3, 2, 1]

type tail1 = Last<arr1> // expected to be 'c'
type tail2 = Last<arr2> // expected to be 1
```
