لنوع دالة معطى `Fn` وأي نوع `A` (المقصود بكلمة “أي” هنا أننا لا نقيّد النوع، ولا أقصد النوع any 😉) أنشئ نوعًا عامًا يأخذ `Fn` كوسيط أول و `A` كوسيط ثانٍ، ويعطي نوع الدالة `G` المطابق لـ `Fn` لكن مع إضافة الوسيط `A` في آخره.

على سبيل المثال،

```typescript
type Fn = (a: number, b: string) => number

type Result = AppendArgument<Fn, boolean> 
// expected be (a: number, b: string, x: boolean) => number
```

> هذا السؤال منقول من [المقال الأصلي](https://dev.to/macsikora/advanced-typescript-exercises-question-4-495c) للكاتب [@maciejsikora](https://github.com/maciejsikora)
