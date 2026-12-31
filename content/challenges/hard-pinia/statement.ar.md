أنشئ دالة على مستوى الأنواع تشبه أنواعها مكتبة [Pinia](https://github.com/posva/pinia). لا حاجة إلى تنفيذ الدالة فعليًا، فالمطلوب إضافة الأنواع فقط.

### نظرة عامة

تتلقى هذه الدالة معاملًا واحدًا فقط نوعه كائن. ويحتوي الكائن على 4 خصائص:

- `id` - مجرد سلسلة نصية (مطلوب)
- `state` - دالة تعيد كائنًا يمثل حالة المخزن (مطلوب)
- `getters` - كائن فيه دوال تشبه computed في Vue أو getters في Vuex، والتفاصيل أدناه (اختياري)
- `actions` - كائن فيه دوال يمكنها إحداث آثار جانبية وتغيير الحالة، والتفاصيل أدناه (اختياري)

### Getters

عندما تعرّف مخزنًا هكذا:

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

يجب أن تستخدمه هكذا:

```typescript
store.getSomething
```

وليس هكذا:

```typescript
store.getSomething()  // error
```

إضافة إلى ذلك، يمكن لـ getters الوصول إلى الحالة و/أو إلى getters أخرى عبر `this`، لكن الحالة للقراءة فقط.

### Actions

عندما تعرّف مخزنًا هكذا:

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

استخدامها مجرد استدعاء:

```typescript
const returnValue = store.doSideEffect()
```

يمكن أن تعيد actions أي قيمة أو لا تعيد شيئًا، ويمكن أن تتلقى أي عدد من المعاملات بأنواع مختلفة. لا يجوز فقدان أنواع المعاملات ونوع الإرجاع، أي يجب أن يتوفر التحقق من الأنواع في موضع الاستدعاء.

يمكن الوصول إلى الحالة وتغييرها عبر `this`. ويمكن الوصول إلى getters عبر `this` لكنها للقراءة فقط.
