`T` থেকে সেসব প্রপার্টি বাছুন যাদের টাইপ `U`-তে অ্যাসাইন করা যায়।

উদাহরণস্বরূপ

```typescript
type OnlyBoolean = PickByType<{
  name: string
  count: number
  isReadonly: boolean
  isEnable: boolean
}, boolean> // { isReadonly: boolean; isEnable: boolean; }
```
