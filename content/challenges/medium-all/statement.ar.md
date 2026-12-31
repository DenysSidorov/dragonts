يعيد true إذا كانت كل عناصر القائمة تساوي المعامل الثاني المُمرر، و false إذا وُجد أي اختلاف.

على سبيل المثال

```ts
type Test1 = [1, 1, 1]
type Test2 = [1, 1, 2]

type Todo = All<Test1, 1> // should be same as true
type Todo2 = All<Test2, 1> // should be same as false
```
