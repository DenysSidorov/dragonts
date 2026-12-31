**이 문제는 [6 - Simple Vue](//tsch.js.org/6)에서 이어집니다. 먼저 그 문제를 끝낸 뒤 그 코드를 수정해 시작하세요**.

Simple Vue에 더해 이제 옵션에 새로운 `props` 필드가 생겼습니다. Vue의 `props` 옵션을 단순화한 버전입니다. 규칙은 다음과 같습니다.

`props`는 `this`에 주입되는 실제 props의 키를 각 필드로 가지는 객체입니다. 주입된 props는 `data`, `computed`, `methods`를 포함한 모든 컨텍스트에서 접근할 수 있습니다.

prop은 생성자로 정의하거나, 생성자(하나 또는 여러 개)를 담은 `type` 필드가 있는 객체로 정의합니다.

예시

```js
props: {
  foo: Boolean
}
// or
props: {
  foo: { type: Boolean }
}
```

이는 `type Props = { foo: boolean }`으로 추론되어야 합니다.

생성자를 여러 개 전달하면 타입은 유니언으로 추론되어야 합니다.

```ts
props: {
  foo: { type: [Boolean, Number, String] }
}
// -->
type Props = { foo: boolean | number | string }
```

빈 객체를 전달하면 그 키는 `any`로 추론되어야 합니다.

더 구체적인 경우는 테스트 케이스 부분을 확인하세요.

> 이 문제에서는 Vue의 `required`, `default`, 배열 props를 고려하지 않습니다.
