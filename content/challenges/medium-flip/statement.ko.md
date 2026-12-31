`just-flip-object`의 타입을 구현하세요. 예시:

```typescript
Flip<{ a: "x", b: "y", c: "z" }>; // {x: 'a', y: 'b', z: 'c'}
Flip<{ a: 1, b: 2, c: 3 }>; // {1: 'a', 2: 'b', 3: 'c'}
Flip<{ a: false, b: true }>; // {false: 'a', true: 'b'}
```

중첩 객체나 배열처럼 객체 키가 될 수 없는 값은 지원하지 않아도 됩니다
