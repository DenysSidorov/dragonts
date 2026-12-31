Vue와 비슷한 타입 지원의 간단한 버전을 구현하세요.

`SimpleVue`라는 함수(`Vue.extend`나 `defineComponent`와 비슷함)를 제공해, computed와 methods 안에서 `this` 타입이 올바르게 추론되게 해야 합니다.

이 문제에서 SimpleVue는 `data`, `computed`, `methods` 필드를 가진 객체를 유일한 인수로 받는다고 가정합니다.

- `data`는 컨텍스트 `this`에 노출되는 객체를 반환하는 단순한 함수입니다. 다만 그 안에서는 다른 computed 값이나 메서드에 접근할 수 없습니다.

- `computed`는 컨텍스트를 `this`로 받아 계산한 뒤 결과를 반환하는 함수들의 객체입니다. 계산된 결과는 함수가 아니라 단순한 반환값으로 컨텍스트에 노출되어야 합니다.

- `methods`도 컨텍스트를 `this`로 받는 함수들의 객체입니다. 메서드는 `data`와 `computed`가 노출한 필드와 다른 `methods`에 접근할 수 있습니다. `computed`와 다른 점은 `methods`가 함수 그대로 노출된다는 것입니다.

`SimpleVue`의 반환값 타입은 무엇이든 괜찮습니다.

```ts
const instance = SimpleVue({
  data() {
    return {
      firstname: 'Type',
      lastname: 'Challenges',
      amount: 10,
    }
  },
  computed: {
    fullname() {
      return this.firstname + ' ' + this.lastname
    }
  },
  methods: {
    hi() {
      alert(this.fullname.toLowerCase())
    }
  }
})
```
