جینرک `DeepReadonly<T>` بنائیں جو آبجیکٹ کے ہر پیرامیٹر کو، اور ریکرسو طور پر اس کے ذیلی آبجیکٹ کو بھی، readonly بنائے۔

اس چیلنج میں آپ مان سکتے ہیں کہ ہم صرف آبجیکٹ کے ساتھ کام کر رہے ہیں۔ ایرے، فنکشن، کلاس وغیرہ پر غور کی ضرورت نہیں۔ پھر بھی آپ زیادہ سے زیادہ مختلف صورتیں سنبھال کر خود کو چیلنج کر سکتے ہیں۔

مثال کے طور پر:

```ts
type X = { 
  x: { 
    a: 1
    b: 'hi'
  }
  y: 'hey'
}

type Expected = { 
  readonly x: { 
    readonly a: 1
    readonly b: 'hi'
  }
  readonly y: 'hey' 
}

type Todo = DeepReadonly<X> // should be same as `Expected`
```
