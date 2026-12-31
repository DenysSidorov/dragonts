实现类型 ```AllCombinations<S>```，返回所有字符串组合，每个组合中 ```S``` 的每个字符最多使用一次。

例如：

```ts
type AllCombinations_ABC = AllCombinations<'ABC'>;
// should be '' | 'A' | 'B' | 'C' | 'AB' | 'AC' | 'BA' | 'BC' | 'CA' | 'CB' | 'ABC' | 'ACB' | 'BAC' | 'BCA' | 'CAB' | 'CBA'
```
