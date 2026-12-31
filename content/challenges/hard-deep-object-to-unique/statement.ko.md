TypeScript는 구조적 타입 시스템을 쓰지만, 함수가 필요한 필드를 가진 아무 객체나 받지 않고 (명목적 타입 시스템처럼) 미리 정의한 고유한 객체만 받게 하고 싶을 때가 있습니다.

객체를 받아 그 객체와 그 안에 깊이 중첩된 모든 객체를 고유하게 만드는 타입을 만드세요. 이때 모든 객체의 문자열 키와 숫자 키, 그리고 그 키에 해당하는 모든 속성의 값은 유지해야 합니다.

원래 타입과 결과로 나온 고유 타입은 서로 할당할 수 있어야 하지만 동일해서는 안 됩니다.

예를 들어,

```ts
import { Equal } from "@type-challenges/utils"

type Foo = { foo: 2; bar: { 0: 1 }; baz: { 0: 1 } }

type UniqFoo = DeepObjectToUniq<Foo>

declare let foo: Foo
declare let uniqFoo: UniqFoo

uniqFoo = foo // ok
foo = uniqFoo // ok

type T0 = Equal<UniqFoo, Foo> // false
type T1 = UniqFoo["foo"] // 2
type T2 = Equal<UniqFoo["bar"], UniqFoo["baz"]> // false
type T3 = UniqFoo["bar"][0] // 1
type T4 = Equal<keyof Foo & string, keyof UniqFoo & string> // true
```
