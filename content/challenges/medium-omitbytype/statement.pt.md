De ```T```, escolha o conjunto de propriedades cujo tipo não é atribuível a ```U```.

Por exemplo

```typescript
type OmitBoolean = OmitByType<{
  name: string
  count: number
  isReadonly: boolean
  isEnable: boolean
}, boolean> // { name: string; count: number }
```
