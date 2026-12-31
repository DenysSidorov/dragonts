`just-flip-object` の型を実装してください。例:

```typescript
Flip<{ a: "x", b: "y", c: "z" }>; // {x: 'a', y: 'b', z: 'c'}
Flip<{ a: 1, b: 2, c: 3 }>; // {1: 'a', 2: 'b', 3: 'c'}
Flip<{ a: false, b: true }>; // {false: 'a', true: 'b'}
```

ネストしたオブジェクトや、配列のようにオブジェクトのキーになれない値に対応する必要はありません
