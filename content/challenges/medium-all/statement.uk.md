Повертає true, якщо всі елементи списку дорівнюють другому параметру, і false, якщо є хоча б одна розбіжність.

Наприклад

```ts
type Test1 = [1, 1, 1]
type Test2 = [1, 1, 2]

type Todo = All<Test1, 1> // should be same as true
type Todo2 = All<Test2, 1> // should be same as false
```
