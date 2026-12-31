TypeScript는 구조적 타입 시스템을 쓰지만, 일부 타입에 태그를 붙여 두면 편리할 때가 있습니다. 이때 태그가 해당 타입의 값들을 서로 할당하는 데 방해가 되지 않아야 합니다.

예를 들어 태그를 사용하면 어떤 값이 필요한 함수들의 호출을 올바른 순서로 거쳤는지 확인할 수 있습니다:

```ts
const doA = <T extends string>(x: T) => {
  const result = x

  return result as Tag<typeof result, 'A'>
}

const doB = <T extends string>(x: T) => {
  const result = x

  return result as Tag<typeof result, 'B'>
};

const a = doA('foo')
const b = doB(a)

type Check0 = IsTrue<HasTags<typeof b, ['A', 'B']>>
```

`null`과 `undefined`가 아닌 타입 `B`를 받아, 문자열 리터럴 타입 `T`로 태그를 붙인 타입을 반환하는 함수 `Tag<B, T extends string>`를 작성하세요.

태그가 붙은 타입은 해당하는 원래 타입과 서로 할당할 수 있어야 합니다:

```ts
declare let x: string
declare let y: Tag<string, 'A'>

x = y = x
```

이미 태그가 있는 타입에 태그를 붙이면, 새 태그는 그 타입의 전체 태그 목록 끝에 추가되어야 합니다:

```ts
type T0 = Tag<{ foo: string }, 'A'>
type T1 = Tag<T0, 'B'>

type Check1 = IsTrue<HasExactTags<T1, ['A', 'B']>>
```

타입의 태그를 확인하는 함수를 몇 개 추가하세요.

`GetTags<B>`는 타입 `B`의 모든 태그 목록을 가져옵니다:

```ts
type T2 = Tag<number, 'C'>

type Check2 = IsTrue<Equal<GetTags<T2>, ['C']>>
```

`HasTag<B, T extends string>`는 타입 `B`에 태그 `T`가 있는지 확인하고 `true` 또는 `false`를 반환합니다:

```ts
type T3 = Tag<0 | 1, 'D'>

type Check3 = IsTrue<HasTag<T3, 'D'>>
```

`HasTags<B, T extends readonly string[]>`는 타입 `B`에 튜플 `T`의 태그가 연속으로 붙어 있는지 확인합니다:

```ts
type T4 = Tag<Tag<Tag<{}, 'A'>, 'B'>, 'C'>

type Check4 = IsTrue<HasTags<T4, ['B', 'C']>>
```

`HasExactTags<B, T extends readonly string[]>`는 타입 `B`의 전체 태그 목록이 튜플 `T`와 정확히 같은지 확인합니다:

```ts
type T5 = Tag<Tag<unknown, 'A'>, 'B'>

type Check5 = IsTrue<HasExactTags<T5, ['A', 'B']>>
```

마지막으로, 타입 `B`에서 모든 태그를 제거하는 타입 `UnTag<B>`를 추가하세요:

```ts
type T6 = Tag<{ bar: number }, 'A'>
type T7 = UnTag<T6>

type Check6 = IsFalse<HasTag<T7, 'A'>>
```
