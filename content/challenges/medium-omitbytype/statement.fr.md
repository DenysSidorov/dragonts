Dans ```T```, choisissez l’ensemble des propriétés dont le type n’est pas assignable à ```U```.

Par exemple

```typescript
type OmitBoolean = OmitByType<{
  name: string
  count: number
  isReadonly: boolean
  isEnable: boolean
}, boolean> // { name: string; count: number }
```
