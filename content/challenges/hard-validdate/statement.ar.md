نفّذ النوع `ValidDate` الذي يأخذ نوعًا مدخلًا T ويخبر هل T تاريخ صحيح.

**السنة الكبيسة غير مأخوذة في الاعتبار**

بالتوفيق!

```ts
ValidDate<'0102'> // true
ValidDate<'0131'> // true
ValidDate<'1231'> // true
ValidDate<'0229'> // false
ValidDate<'0100'> // false
ValidDate<'0132'> // false
ValidDate<'1301'> // false
```
