Реалізуйте тип `ValidDate`, який приймає тип T і повертає, чи є T правильною датою.

**Високосні роки не враховуються**

Успіхів!

```ts
ValidDate<'0102'> // true
ValidDate<'0131'> // true
ValidDate<'1231'> // true
ValidDate<'0229'> // false
ValidDate<'0100'> // false
ValidDate<'0132'> // false
ValidDate<'1301'> // false
```
