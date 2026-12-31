نفّذ دالة JavaScript المسماة `Array.includes` في نظام الأنواع. يأخذ النوع وسيطين. ويجب أن يكون الناتج قيمة منطقية `true` أو `false`.

على سبيل المثال:

```ts
type isPillarMen = Includes<['Kars', 'Esidisi', 'Wamuu', 'Santana'], 'Dio'> // expected to be `false`
```
