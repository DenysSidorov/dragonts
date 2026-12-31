بلٹ اِن جینرک Parameters<T> کو استعمال کیے بغیر اسے بنائیں۔

مثال کے طور پر:

```ts
const foo = (arg1: string, arg2: number): void => {}

type FunctionParamsType = MyParameters<typeof foo> // [arg1: string, arg2: number]
```
