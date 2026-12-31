lodash의 ```_.flip```의 타입 버전을 구현하세요.

타입 ```FlipArguments<T>```는 함수 타입 ```T```를 받아, 반환 타입은 T와 같지만 매개변수 순서가 뒤집힌 새 함수 타입을 반환합니다.

예시:

```typescript
type Flipped = FlipArguments<(arg0: string, arg1: number, arg2: boolean) => void> 
// (arg0: boolean, arg1: number, arg2: string) => void
```
