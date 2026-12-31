لديك كائن هدف ومصفوفة من الكائنات المصدر. عليك نسخ الخصائص من المصدر إلى الهدف. إذا كانت الخاصية نفسها موجودة في الاثنين فاحتفظ دائمًا بخاصية المصدر وأسقط خاصية الهدف. (مستوحى من واجهة `Object.assign`)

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
