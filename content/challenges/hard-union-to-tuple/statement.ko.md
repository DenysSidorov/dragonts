유니언을 튜플로 변환하는 타입 `UnionToTuple`을 구현하세요.

알다시피 유니언은 순서가 없는 구조이지만 튜플은 순서가 있습니다. 따라서 유니언이 만들어지거나 변환될 때 구성원 사이의 순서가 유지된다고 가정해서는 안 됩니다.

그러므로 이 문제에서는 **출력 튜플의 요소가 어떤 순열이든 정답으로 인정됩니다**.

여러분의 타입은 다음 두 타입 중 하나로 해석되어야 하며, 둘의 유니언이 되어서는 ***안 됩니다***!

```ts
UnionToTuple<1>           // [1], and correct
UnionToTuple<'any' | 'a'> // ['any','a'], and correct
```

또는

```ts
UnionToTuple<'any' | 'a'> // ['a','any'], and correct
```

가능한 모든 튜플의 유니언이 되어서도 안 됩니다...

```ts
UnionToTuple<'any' | 'a'> // ['a','any'] | ['any','a'], which is incorrect
```

또한 유니언은 축약될 수 있습니다. 어떤 타입이 다른 타입을 흡수하거나 다른 타입에 흡수될 수 있으며, 이를 막을 방법은 없습니다. 다음 예시를 보세요:

```ts
Equal<UnionToTuple<any | 'a'>,       UnionToTuple<any>>         // will always be a true
Equal<UnionToTuple<unknown | 'a'>,   UnionToTuple<unknown>>     // will always be a true
Equal<UnionToTuple<never | 'a'>,     UnionToTuple<'a'>>         // will always be a true
Equal<UnionToTuple<'a' | 'a' | 'a'>, UnionToTuple<'a'>>         // will always be a true
```
