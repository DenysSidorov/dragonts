入力の型 T を受け取り、T が有効な日付かどうかを返す型 `ValidDate` を実装してください。

**うるう年は考慮しません**

幸運を祈ります！

```ts
ValidDate<'0102'> // true
ValidDate<'0131'> // true
ValidDate<'1231'> // true
ValidDate<'0229'> // false
ValidDate<'0100'> // false
ValidDate<'0132'> // false
ValidDate<'1301'> // false
```
