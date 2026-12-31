`T` থেকে সেসব প্রপার্টি বাছুন যাদের টাইপ `U`-তে অ্যাসাইন করা যায় না।

উদাহরণস্বরূপ

```typescript
type OmitBoolean = OmitByType<{
  name: string
  count: number
  isReadonly: boolean
  isEnable: boolean
}, boolean> // { name: string; count: number }
```
