نفّذ النوع العام `DeepReadonly<T>` الذي يجعل كل معاملات الكائن، ومعاملات كائناته الفرعية بشكل ذاتي، للقراءة فقط (readonly).

يمكنك في هذا التحدي افتراض أننا نتعامل مع الكائنات فقط. لا حاجة إلى مراعاة المصفوفات والدوال والأصناف وغيرها. ومع ذلك يمكنك أن تتحدى نفسك بتغطية أكبر عدد ممكن من الحالات.

على سبيل المثال:

```ts
type X = { 
  x: { 
    a: 1
    b: 'hi'
  }
  y: 'hey'
}

type Expected = { 
  readonly x: { 
    readonly a: 1
    readonly b: 'hi'
  }
  readonly y: 'hey' 
}

type Todo = DeepReadonly<X> // should be same as `Expected`
```
