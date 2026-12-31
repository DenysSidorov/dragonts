टाइप `ValidDate` बनाएँ, जो इनपुट टाइप T ले और बताए कि T एक मान्य तारीख है या नहीं।

**लीप वर्ष पर विचार नहीं किया जाता**

शुभकामनाएँ!

```ts
ValidDate<'0102'> // true
ValidDate<'0131'> // true
ValidDate<'1231'> // true
ValidDate<'0229'> // false
ValidDate<'0100'> // false
ValidDate<'0132'> // false
ValidDate<'1301'> // false
```
