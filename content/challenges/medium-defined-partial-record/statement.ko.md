### Defined Partial Record

유니언 타입을 키로 쓰는 Record로는 그중 일부 키만 가진 객체를 만들 수 없습니다

```ts
const record: Record<'a' | 'b' | 'c', number> = { a: 42, b: 10 } 
// error: Property 'c' is missing in type '{ a: number; b: number; }' 
// but required in type 'Record<"a" | "b" | "c", number>'
```

유니언 타입을 키로 쓰는 Partial Record로는 유니언 구성원 전부가 없어도 객체를 만들 수 있지만, 모든 키와 값이 선택적이 되어 undefined일 수 있습니다

```ts
const partial: Partial<Record<'a' | 'b' | 'c', number>> = { a: 42 } 
const partialType = typeof partial // { a?: number | undefined, b? : number | undefined, c? : number | undefined }
const operation = 0 + partial.a // error: 'partial.a' is possibly 'undefined'
const access = partial.c // possible, type doesn't know that there is no such key
```

두 방식의 장점을 모두 가진 타입을 만들어야 합니다. 유니언에 있는 모든 타입의 모든 조합을 만들어, 객체에 있는 키를 쓰면 정의된 타입을 얻고, 유니언에는 있지만 객체에는 없는 키를 쓰면 오류가 나야 합니다

```ts
const best: DefinedPartial<Record<'a' | 'b' | 'c', number>> = { a: 42 } 
const sum = 0 + best.a // 42
const error = best.b // error: property 'b' does not exist on type '{ a: number; }'
```
