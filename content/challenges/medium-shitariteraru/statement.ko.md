문자열 리터럴이 확정된 타입인지 판별하고 싶을 때가 있습니다. 예를 들어 클래스 식별자로 지정된 타입이 고정된 문자열 리터럴 타입인지 확인하고 싶을 때입니다.

```typescript
type Action<ID extends string> = { readonly id: ID };
```

고정되어 있어야 하므로 다음 타입들은 false로 판별되어야 합니다.

* never 타입
* 문자열 리터럴 타입의 유니언
* string, number, bigint, boolean이 포함된 템플릿 리터럴 타입

주어진 타입 S가 확정된 문자열 리터럴 타입인지 판별하세요.
