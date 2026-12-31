ターゲットとなるオブジェクトと、ソースとなるオブジェクトの配列があります。ソースのプロパティをターゲットにコピーしてください。同じプロパティが両方にある場合は、常にソースのプロパティを残し、ターゲットのプロパティは捨ててください。（`Object.assign` API に着想を得ています）

### 例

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
