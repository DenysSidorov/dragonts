Выберите из ```T``` набор свойств, тип которых нельзя присвоить ```U```.

Например

```typescript
type OmitBoolean = OmitByType<{
  name: string
  count: number
  isReadonly: boolean
  isEnable: boolean
}, boolean> // { name: string; count: number }
```
