Реализуйте тип `ValidDate`, который принимает тип T и возвращает, является ли T правильной датой.

**Високосные годы не учитываются**

Удачи!

```ts
ValidDate<'0102'> // true
ValidDate<'0131'> // true
ValidDate<'1231'> // true
ValidDate<'0229'> // false
ValidDate<'0100'> // false
ValidDate<'0132'> // false
ValidDate<'1301'> // false
```
