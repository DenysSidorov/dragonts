`T`의 속성 중 `undefined`일 수 있는 모든 속성을 선택적 속성으로 바꾸는 유틸리티 타입 `OptionalUndefined<T, Props>`를 구현하세요. 또한 두 번째 선택적 제네릭 `Props`를 전달해 바꿀 수 있는 속성을 제한할 수 있습니다.

```ts
OptionalUndefined<{ value: string | undefined, description: string }>
// { value?: string | undefined; description: string }

OptionalUndefined<{ value: string | undefined, description: string | undefined, author: string | undefined }, 'description' | 'author'>
// { value: string | undefined; description?: string | undefined, author?: string | undefined }
```
