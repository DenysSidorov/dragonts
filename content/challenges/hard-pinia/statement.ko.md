[Pinia](https://github.com/posva/pinia) 라이브러리와 비슷한 타입을 가진 타입 수준 함수를 만드세요. 함수를 실제로 구현할 필요는 없고 타입만 추가하면 됩니다.

### 개요

이 함수는 객체 타입의 매개변수 하나만 받습니다. 객체에는 4개의 속성이 있습니다:

- `id` - 단순한 문자열(필수)
- `state` - 스토어의 상태가 될 객체를 반환하는 함수(필수)
- `getters` - Vue의 computed 값이나 Vuex의 getters와 비슷한 메서드를 담은 객체, 자세한 내용은 아래 참고(선택)
- `actions` - 부수 효과를 일으키고 상태를 변경할 수 있는 메서드를 담은 객체, 자세한 내용은 아래 참고(선택)

### Getters

스토어를 다음과 같이 정의하면:

```typescript
const store = defineStore({
  // ...other required fields
  getters: {
    getSomething() {
      return 'xxx'
    }
  }
})
```

다음과 같이 사용해야 합니다:

```typescript
store.getSomething
```

다음과 같이 쓰지 않습니다:

```typescript
store.getSomething()  // error
```

또한 getters는 `this`를 통해 상태와 다른 getters에 접근할 수 있지만, 상태는 읽기 전용입니다.

### Actions

스토어를 다음과 같이 정의하면:

```typescript
const store = defineStore({
  // ...other required fields
  actions: {
    doSideEffect() {
      this.xxx = 'xxx'
      return 'ok'
    }
  }
})
```

사용하려면 그냥 호출하면 됩니다:

```typescript
const returnValue = store.doSideEffect()
```

Actions는 어떤 값이든 반환하거나 아무것도 반환하지 않을 수 있으며, 서로 다른 타입의 매개변수를 몇 개든 받을 수 있습니다. 매개변수 타입과 반환 타입이 사라지면 안 됩니다. 즉, 호출하는 쪽에서 타입 검사가 되어야 합니다.

상태는 `this`를 통해 접근하고 변경할 수 있습니다. Getters도 `this`를 통해 접근할 수 있지만 읽기 전용입니다.
