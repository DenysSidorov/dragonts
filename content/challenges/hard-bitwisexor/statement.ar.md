نفّذ `BitwiseXOR<S1,S2>` الذي يأخذ نوعي سلسلة حرفيين ثنائيين ويعيد سلسلة ثنائية تمثل ناتج XOR على مستوى البتات بين S1 و S2

على سبيل المثال:

```typescript
BitwiseXOR<'0','1'> // expect '1'
BitwiseXOR<'1','1'> // expect '0'
BitwiseXOR<'10','1'>  // expect '11'
```
