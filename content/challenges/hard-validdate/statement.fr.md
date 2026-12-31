Implémentez un type `ValidDate` qui prend un type T et indique si T est une date valide.

**Les années bissextiles ne sont pas prises en compte**

Bonne chance !

```ts
ValidDate<'0102'> // true
ValidDate<'0131'> // true
ValidDate<'1231'> // true
ValidDate<'0229'> // false
ValidDate<'0100'> // false
ValidDate<'0132'> // false
ValidDate<'1301'> // false
```
