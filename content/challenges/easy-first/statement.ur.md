ایک جینرک `First<T>` بنائیں جو ایرے `T` لے اور اس کے پہلے عنصر کا ٹائپ لوٹائے۔

مثال کے طور پر:

```ts
type arr1 = ['a', 'b', 'c']
type arr2 = [3, 2, 1]

type head1 = First<arr1> // expected to be 'a'
type head2 = First<arr2> // expected to be 3
```
