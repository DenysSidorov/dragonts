ایسا ٹائپ کیسے بنایا جائے جو ایرے، فنکشن، پرامس اور ٹپل کو “اَن باکس” کرے؟

مثال:

```typescript
Unbox<string> // string
Unbox<()=>number> // number
Unbox<boolean[]> // boolean
Unbox<Promise<boolean>> // boolean
```

بونس: کیا ہم اسے ریکرسو بنا سکتے ہیں؟

```typescript
Unbox<() => () => () => () => number> // number
```

ڈبل بونس: کیا ہم ریکرشن کو قابو کر سکتے ہیں؟

```typescript
Unbox<() => () => () => () => number, 3> // () => number
```
