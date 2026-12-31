এমন টাইপ কীভাবে তৈরি করা যায়, যা অ্যারে, ফাংশন, প্রমিস ও টাপল “আনবক্স” করে?

উদাহরণ:

```typescript
Unbox<string> // string
Unbox<()=>number> // number
Unbox<boolean[]> // boolean
Unbox<Promise<boolean>> // boolean
```

বোনাস: আমরা কি এটি রিকার্সিভ করতে পারি?

```typescript
Unbox<() => () => () => () => number> // number
```

ডাবল বোনাস: আমরা কি রিকার্শন নিয়ন্ত্রণ করতে পারি?

```typescript
Unbox<() => () => () => () => number, 3> // () => number
```
