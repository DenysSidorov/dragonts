كيف يمكن تنفيذ نوع “يفتح صندوق” المصفوفات والدوال والـ promise والـ tuple؟

مثال:

```typescript
Unbox<string> // string
Unbox<()=>number> // number
Unbox<boolean[]> // boolean
Unbox<Promise<boolean>> // boolean
```

إضافة: هل يمكننا جعله ذاتي الاستدعاء؟

```typescript
Unbox<() => () => () => () => number> // number
```

إضافة مضاعفة: هل يمكننا التحكم في الاستدعاء الذاتي؟

```typescript
Unbox<() => () => () => () => number, 3> // () => number
```
