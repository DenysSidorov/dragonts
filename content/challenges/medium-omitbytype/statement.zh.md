从 ```T``` 中选出类型不能赋值给 ```U``` 的一组属性。

例如

```typescript
type OmitBoolean = OmitByType<{
  name: string
  count: number
  isReadonly: boolean
  isEnable: boolean
}, boolean> // { name: string; count: number }
```
