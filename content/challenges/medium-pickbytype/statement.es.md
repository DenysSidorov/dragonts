De `T`, elige el conjunto de propiedades cuyo tipo es asignable a `U`.

Por ejemplo

```typescript
type OnlyBoolean = PickByType<{
  name: string
  count: number
  isReadonly: boolean
  isEnable: boolean
}, boolean> // { isReadonly: boolean; isEnable: boolean; }
```
