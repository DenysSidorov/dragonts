lodash کے `_.flip` کا ٹائپ ورژن بنائیں۔

ٹائپ `FlipArguments<T>` کو فنکشن ٹائپ `T` چاہیے اور یہ نیا فنکشن ٹائپ لوٹاتا ہے جس کا ریٹرن ٹائپ T والا ہی ہے لیکن پیرامیٹر الٹی ترتیب میں ہیں۔

مثال کے طور پر:

```typescript
type Flipped = FlipArguments<(arg0: string, arg1: number, arg2: boolean) => void> 
// (arg0: boolean, arg1: number, arg2: string) => void
```
