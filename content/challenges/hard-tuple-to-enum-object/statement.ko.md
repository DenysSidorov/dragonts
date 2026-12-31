enum은 TypeScript 고유의 문법입니다(JavaScript에는 없습니다). 그래서 트랜스파일하면 다음과 같은 형태로 변환됩니다:

```js
let OperatingSystem;
(function (OperatingSystem) {
    OperatingSystem[OperatingSystem["MacOS"] = 0] = "MacOS";
    OperatingSystem[OperatingSystem["Windows"] = 1] = "Windows";
    OperatingSystem[OperatingSystem["Linux"] = 2] = "Linux";
})(OperatingSystem || (OperatingSystem = {}));
```

이 문제에서는 주어진 문자열 튜플을 enum처럼 동작하는 객체로 변환해야 합니다. 또한 enum의 속성은 파스칼 케이스인 것이 좋습니다.

```ts
Enum<["macOS", "Windows", "Linux"]>
// -> { readonly MacOS: "macOS", readonly Windows: "Windows", readonly Linux: "Linux" }
```

두 번째 인수로 `true`가 주어지면 값은 숫자 리터럴이어야 합니다.

```ts
Enum<["macOS", "Windows", "Linux"], true>
// -> { readonly MacOS: 0, readonly Windows: 1, readonly Linux: 2 }
```
