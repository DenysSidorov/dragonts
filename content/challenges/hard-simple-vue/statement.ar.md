نفّذ نسخة مبسطة من دعم الأنواع على طريقة Vue.

بتوفير دالة اسمها `SimpleVue` (تشبه `Vue.extend` أو `defineComponent`) يجب أن تستنتج نوع `this` بشكل صحيح داخل computed و methods.

في هذا التحدي نفترض أن SimpleVue تأخذ وسيطًا وحيدًا هو كائن فيه الحقول `data` و `computed` و `methods`،

- `data` دالة بسيطة تعيد كائنًا يعرض السياق `this`، لكنك لا تستطيع الوصول إلى القيم المحسوبة الأخرى أو الدوال من داخلها.

- `computed` كائن من الدوال التي تأخذ السياق كـ `this`، وتجري بعض الحسابات وتعيد النتيجة. يجب أن تُعرض النتائج المحسوبة في السياق كقيم إرجاع عادية لا كدوال.

- `methods` كائن من الدوال التي تأخذ السياق أيضًا كـ `this`. يمكن للدوال الوصول إلى الحقول التي يعرضها `data` و `computed` وكذلك `methods` الأخرى. والفرق عن `computed` هو أن `methods` تُعرض كدوال كما هي.

يمكن أن يكون نوع القيمة التي تعيدها `SimpleVue` أي شيء.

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
