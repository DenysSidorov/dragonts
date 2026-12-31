De ```T```, elige el conjunto de propiedades cuyo tipo no es asignable a ```U```.

Por ejemplo

```typescript
type OmitBoolean = OmitByType<{
  name: string
  count: number
  isReadonly: boolean
  isEnable: boolean
}, boolean> // { name: string; count: number }
```
