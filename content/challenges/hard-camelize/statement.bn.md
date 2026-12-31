Camelize তৈরি করুন, যা অবজেক্টকে snake_case থেকে camelCase-এ রূপান্তর করে

```ts
Camelize<{
  some_prop: string, 
  prop: { another_prop: string },
  array: [{ snake_case: string }]
}>

// expected to be
// {
//   someProp: string, 
//   prop: { anotherProp: string },
//   array: [{ snakeCase: string }]
// }
```
