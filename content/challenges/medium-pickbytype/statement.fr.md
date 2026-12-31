Dans `T`, choisissez l’ensemble des propriétés dont le type est assignable à `U`.

Par exemple

```typescript
type OnlyBoolean = PickByType<{
  name: string
  count: number
  isReadonly: boolean
  isEnable: boolean
}, boolean> // { isReadonly: boolean; isEnable: boolean; }
```
