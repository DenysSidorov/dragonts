Є цільовий об’єкт і масив об’єктів-джерел. Потрібно скопіювати властивості з джерел у ціль; якщо властивість є в обох, завжди залишайте властивість джерела й відкидайте властивість цілі. (Натхненно API `Object.assign`)

### приклад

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
