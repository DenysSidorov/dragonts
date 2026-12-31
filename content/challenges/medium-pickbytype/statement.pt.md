De `T`, escolha o conjunto de propriedades cujo tipo é atribuível a `U`.

Por exemplo

```typescript
type OnlyBoolean = PickByType<{
  name: string
  count: number
  isReadonly: boolean
  isEnable: boolean
}, boolean> // { isReadonly: boolean; isEnable: boolean; }
```
