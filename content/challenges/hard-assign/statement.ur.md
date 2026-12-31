آپ کے پاس ایک ٹارگٹ آبجیکٹ اور سورس آبجیکٹ کا ایک ایرے ہے۔ آپ کو سورس سے ٹارگٹ میں پراپرٹیاں کاپی کرنی ہیں۔ اگر دونوں میں ایک ہی پراپرٹی ہو تو ہمیشہ سورس والی رکھیں اور ٹارگٹ والی چھوڑ دیں۔ (`Object.assign` API سے متاثر)

### مثال

```ts
type Target = {
  a: 'a'
}

type Origin1 = {
  b: 'b'
}

// type Result = Assign<Target, [Origin1]>
type Result = {
  a: 'a'
  b: 'b'
}
```

```ts
type Target = {
  a: 'a'
  d: { 
    hi: 'hi'
  }
}

type Origin1 = {
  a: 'a1',
  b: 'b'
}


type Origin2 = {
  b: 'b2',
  c: 'c'
}

type Answer = {
   a: 'a1',
   b: 'b2',
   c: 'c'
   d: { 
      hi: 'hi'
  }
}
```
