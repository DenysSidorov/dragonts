إذا كان لدينا نوع مغلَّف مثل Promise، فكيف نحصل على النوع الموجود داخله؟

على سبيل المثال: إذا كان لدينا `Promise<ExampleType>` فكيف نحصل على ExampleType؟

```ts
type ExampleType = Promise<string>

type Result = MyAwaited<ExampleType> // string
```

> هذا السؤال منقول من [المقال الأصلي](https://dev.to/macsikora/advanced-typescript-exercises-question-1-45k4) للكاتب [@maciejsikora](https://github.com/maciejsikora)
