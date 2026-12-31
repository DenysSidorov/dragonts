लिटरल टाइप (लेबल टाइप) वाली प्रॉपर्टी को प्रिमिटिव टाइप में बदलें।

उदाहरण के लिए

```typescript
type X = {
  name: 'Tom',
  age: 30,
  married: false,
  addr: {
    home: '123456',
    phone: '13111111111'
  }
}

type Expected = {
  name: string,
  age: number,
  married: boolean,
  addr: {
    home: string,
    phone: string
  }
}
type Todo = ToPrimitive<X> // should be same as `Expected`
```
