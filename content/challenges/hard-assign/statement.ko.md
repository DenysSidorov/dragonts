대상 객체와 소스 객체 배열이 있습니다. 소스의 속성을 대상으로 복사해야 합니다. 양쪽에 같은 속성이 있으면 항상 소스의 속성을 유지하고 대상의 속성은 버리세요. (`Object.assign` API에서 영감을 받았습니다)

### 예시

```ts
type Target = {
  a: 'a'
}

type Origin1 = {
  b: 'b'
}

// type Result = Assign<Target, [Origin1]>
type Result = {
  a: 'a'
  b: 'b'
}
```

```ts
type Target = {
  a: 'a'
  d: { 
    hi: 'hi'
  }
}

type Origin1 = {
  a: 'a1',
  b: 'b'
}


type Origin2 = {
  b: 'b2',
  c: 'c'
}

type Answer = {
   a: 'a1',
   b: 'b2',
   c: 'c'
   d: { 
      hi: 'hi'
  }
}
```
