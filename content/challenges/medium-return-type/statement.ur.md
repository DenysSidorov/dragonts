بلٹ اِن جینرک `ReturnType<T>` کو استعمال کیے بغیر اسے بنائیں۔

مثال کے طور پر

```ts
const fn = (v: boolean) => {
  if (v)
    return 1
  else
    return 2
}

type a = MyReturnType<typeof fn> // should be "1 | 2"
```
