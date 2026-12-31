جینرک DeepMutable<T> بنائیں جو آبجیکٹ کے ہر پیرامیٹر کو، اور ریکرسو طور پر اس کے ذیلی آبجیکٹ کو بھی، قابلِ تبدیلی بنائے۔

مثال کے طور پر

```ts
type X = {
  readonly a: () => 1
  readonly b: string
  readonly c: {
    readonly d: boolean
    readonly e: {
      readonly g: {
        readonly h: {
          readonly i: true
          readonly j: "s"
        }
        readonly k: "hello"
      }
    }
  }
}

type Expected = {
  a: () => 1
  b: string
  c: {
    d: boolean
    e: {
      g: {
        h: {
          i: true
          j: "s"
        }
        k: "hello"
      }
    }
  }
}

type Todo = DeepMutable<X> // should be same as `Expected`
```

اس چیلنج میں آپ مان سکتے ہیں کہ ہم صرف آبجیکٹ کے ساتھ کام کر رہے ہیں۔ ایرے، فنکشن، کلاس وغیرہ پر غور کی ضرورت نہیں۔ پھر بھی آپ زیادہ سے زیادہ مختلف صورتیں سنبھال کر خود کو چیلنج کر سکتے ہیں۔
