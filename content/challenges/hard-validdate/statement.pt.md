Implemente um tipo `ValidDate` que recebe um tipo T e retorna se T é uma data válida.

**Anos bissextos não são considerados**

Boa sorte!

```ts
ValidDate<'0102'> // true
ValidDate<'0131'> // true
ValidDate<'1231'> // true
ValidDate<'0229'> // false
ValidDate<'0100'> // false
ValidDate<'0132'> // false
ValidDate<'1301'> // false
```
