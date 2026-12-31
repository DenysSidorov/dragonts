Implementa un tipo `ValidDate` que reciba un tipo T y devuelva si T es una fecha válida.

**No se tienen en cuenta los años bisiestos**

¡Buena suerte!

```ts
ValidDate<'0102'> // true
ValidDate<'0131'> // true
ValidDate<'1231'> // true
ValidDate<'0229'> // false
ValidDate<'0100'> // false
ValidDate<'0132'> // false
ValidDate<'1301'> // false
```
