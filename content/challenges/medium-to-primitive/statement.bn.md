লিটারেল টাইপের (লেবেল টাইপ) প্রপার্টিকে প্রিমিটিভ টাইপে রূপান্তর করুন।

উদাহরণস্বরূপ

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
