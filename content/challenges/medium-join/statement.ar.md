نفّذ نسخة الأنواع من Array.join، حيث يأخذ Join<T, U> مصفوفة T وسلسلة أو عددًا U ويعيد المصفوفة T مضمومة بـ U.

```ts
type Res = Join<["a", "p", "p", "l", "e"], "-">; // expected to be 'a-p-p-l-e'
type Res1 = Join<["Hello", "World"], " ">; // expected to be 'Hello World'
type Res2 = Join<["2", "2", "2"], 1>; // expected to be '21212'
type Res3 = Join<["o"], "u">; // expected to be 'o'
```
