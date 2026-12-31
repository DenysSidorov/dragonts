C زبان میں ایک فنکشن `printf` ہے۔ یہ ہمیں فارمیٹ کے ساتھ کچھ چھاپنے دیتا ہے۔ اس طرح:

```c
printf("The result is %d.", 42);
```

اس چیلنج میں آپ کو ان پٹ سٹرنگ پارس کر کے `%d` اور `%f` جیسے فارمیٹ کے نشان نکالنے ہیں۔ مثلاً اگر ان پٹ سٹرنگ `"The result is %d."` ہے تو نتیجہ ٹپل `['dec']` ہو گا۔

مطابقت یہ ہے:

```typescript
type ControlsMap = {
  c: 'char',
  s: 'string',
  d: 'dec',
  o: 'oct',
  h: 'hex',
  f: 'float',
  p: 'pointer',
}
```
