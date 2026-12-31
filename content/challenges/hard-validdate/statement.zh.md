实现类型 `ValidDate`，它接受输入类型 T，并返回 T 是否为有效日期。

**不考虑闰年**

祝你好运！

```ts
ValidDate<'0102'> // true
ValidDate<'0131'> // true
ValidDate<'1231'> // true
ValidDate<'0229'> // false
ValidDate<'0100'> // false
ValidDate<'0132'> // false
ValidDate<'1301'> // false
```
