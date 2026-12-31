Реалізуйте спрощену версію типізації у стилі Vue.

Для функції `SimpleVue` (схожої на `Vue.extend` або `defineComponent`) тип `this` має правильно виводитися всередині computed і methods.

У цій задачі вважаємо, що SimpleVue приймає єдиний аргумент — об’єкт із полями `data`, `computed` і `methods`:

- `data` — проста функція, що повертає об’єкт, доступний у контексті `this`, але сама вона не має доступу до обчислюваних значень і методів.

- `computed` — об’єкт функцій, які отримують контекст як `this`, щось обчислюють і повертають результат. Результати мають бути доступні в контексті як звичайні значення, а не як функції.

- `methods` — об’єкт функцій, які теж отримують контекст як `this`. Методи мають доступ до полів із `data` і `computed`, а також до інших `methods`. Відмінність від `computed` у тому, що `methods` доступні як функції, без змін.

Тип значення, яке повертає `SimpleVue`, може бути довільним.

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
