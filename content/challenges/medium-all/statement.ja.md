リストのすべての要素が、渡された 2 つ目のパラメータと等しい場合は true を、1 つでも異なる場合は false を返してください。

例

```ts
type Test1 = [1, 1, 1]
type Test2 = [1, 1, 2]

type Todo = All<Test1, 1> // should be same as true
type Todo2 = All<Test2, 1> // should be same as false
```
