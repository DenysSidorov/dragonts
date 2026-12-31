دیے گئے فنکشن ٹائپ `Fn` اور کسی بھی ٹائپ `A` کے لیے (یہاں “کسی بھی” کا مطلب ہے کہ ہم ٹائپ پر پابندی نہیں لگا رہے، میری مراد any ٹائپ سے نہیں 😉) ایک جینرک ٹائپ بنائیں جو پہلے آرگیومنٹ کے طور پر `Fn` اور دوسرے کے طور پر `A` لے، اور فنکشن ٹائپ `G` دے جو `Fn` جیسا ہی ہو، بس آخر میں آرگیومنٹ `A` جڑا ہو۔

مثال کے طور پر،

```typescript
type Fn = (a: number, b: string) => number

type Result = AppendArgument<Fn, boolean> 
// expected be (a: number, b: string, x: boolean) => number
```

> یہ سوال [@maciejsikora](https://github.com/maciejsikora) کے [اصل مضمون](https://dev.to/macsikora/advanced-typescript-exercises-question-4-495c) سے لیا گیا ہے
