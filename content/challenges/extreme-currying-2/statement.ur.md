[کرئنگ (Currying)](https://en.wikipedia.org/wiki/Currying) کئی آرگیومنٹ لینے والے فنکشن کو ایسے فنکشنوں کے سلسلے میں بدلنے کی تکنیک ہے جن میں سے ہر ایک صرف ایک آرگیومنٹ لیتا ہے۔

لیکن روزمرہ کام میں ڈائنامک آرگیومنٹ کی کرئنگ بھی عام ہے، مثلاً `Function.bind(this, [...params])` API۔

```ts
const func = (a: number, b: number, c: number) => {
  return a + b + c
}

const bindFunc = func(null, 1, 2)

const result = bindFunc(3) // result: 6
```

اس لیے `Currying 1` کی بنیاد پر ہمیں ڈائنامک آرگیومنٹ والا ورژن چاہیے:

```ts
const add = (a: number, b: number, c: number) => a + b + c
const three = add(1, 1, 1) 

const curriedAdd = DynamicParamsCurrying(add)
const six = curriedAdd(1, 2, 3)
const seven = curriedAdd(1, 2)(4)
const nine = curriedAdd(2)(3)(4)
```

اس چیلنج میں `DynamicParamsCurrying` صفر یا زیادہ آرگیومنٹ والا فنکشن لے سکتا ہے، اور آپ کو اسے درست ٹائپ دینا ہے۔ لوٹایا گیا فنکشن کم از کم ایک آرگیومنٹ قبول کر سکتا ہے۔ جب تمام آرگیومنٹ مل جائیں تو اسے اصل فنکشن کا ریٹرن ٹائپ درست طور پر دینا چاہیے۔
