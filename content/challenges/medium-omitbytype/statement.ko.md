`T`에서 타입이 `U`에 할당될 수 없는 속성들을 고르세요.

예시

```typescript
type OmitBoolean = OmitByType<{
  name: string
  count: number
  isReadonly: boolean
  isEnable: boolean
}, boolean> // { name: string; count: number }
```
