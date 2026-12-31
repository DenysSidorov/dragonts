리스트의 모든 요소가 전달된 두 번째 매개변수와 같으면 true를, 하나라도 다르면 false를 반환하세요.

예시

```ts
type Test1 = [1, 1, 1]
type Test2 = [1, 1, 2]

type Todo = All<Test1, 1> // should be same as true
type Todo2 = All<Test2, 1> // should be same as false
```
