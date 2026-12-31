Implementa un tipo ```IsTuple``` que reciba un tipo ```T``` y devuelva si ```T``` es una tupla.

Por ejemplo:

```typescript
type case1 = IsTuple<[number]> // true
type case2 = IsTuple<readonly [number]> // true
type case3 = IsTuple<number[]> // false
```
