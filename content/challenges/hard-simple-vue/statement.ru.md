Реализуйте упрощённую версию типизации в стиле Vue.

Для функции `SimpleVue` (похожей на `Vue.extend` или `defineComponent`) тип `this` должен правильно выводиться внутри computed и methods.

В этой задаче считаем, что SimpleVue принимает единственный аргумент — объект с полями `data`, `computed` и `methods`:

- `data` — простая функция, возвращающая объект, который доступен в контексте `this`, но у неё самой нет доступа к вычисляемым значениям и методам.

- `computed` — объект функций, которые получают контекст как `this`, что-то вычисляют и возвращают результат. Результаты должны быть доступны в контексте как обычные значения, а не как функции.

- `methods` — объект функций, которые тоже получают контекст как `this`. Методы имеют доступ к полям из `data` и `computed`, а также к другим `methods`. Отличие от `computed` в том, что `methods` доступны как функции, без изменений.

Тип значения, которое возвращает `SimpleVue`, может быть произвольным.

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
