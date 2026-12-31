Реалізуйте тип ```IsTuple```, який приймає тип ```T``` і повертає, чи є ```T``` кортежем.

Наприклад:

```typescript
type case1 = IsTuple<[number]> // true
type case2 = IsTuple<readonly [number]> // true
type case3 = IsTuple<number[]> // false
```
