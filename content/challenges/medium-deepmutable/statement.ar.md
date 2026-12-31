نفّذ النوع العام DeepMutable<T> الذي يجعل كل معاملات الكائن، ومعاملات كائناته الفرعية بشكل ذاتي، قابلة للتغيير.

على سبيل المثال

```ts
type X = {
  readonly a: () => 1
  readonly b: string
  readonly c: {
    readonly d: boolean
    readonly e: {
      readonly g: {
        readonly h: {
          readonly i: true
          readonly j: "s"
        }
        readonly k: "hello"
      }
    }
  }
}

type Expected = {
  a: () => 1
  b: string
  c: {
    d: boolean
    e: {
      g: {
        h: {
          i: true
          j: "s"
        }
        k: "hello"
      }
    }
  }
}

type Todo = DeepMutable<X> // should be same as `Expected`
```

يمكنك في هذا التحدي افتراض أننا نتعامل مع الكائنات فقط. لا حاجة إلى مراعاة المصفوفات والدوال والأصناف وغيرها. ومع ذلك يمكنك أن تتحدى نفسك بتغطية أكبر عدد ممكن من الحالات.
