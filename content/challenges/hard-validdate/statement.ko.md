입력 타입 T를 받아 T가 유효한 날짜인지 반환하는 타입 `ValidDate`를 구현하세요.

**윤년은 고려하지 않습니다**

행운을 빕니다!

```ts
ValidDate<'0102'> // true
ValidDate<'0131'> // true
ValidDate<'1231'> // true
ValidDate<'0229'> // false
ValidDate<'0100'> // false
ValidDate<'0132'> // false
ValidDate<'1301'> // false
```
