আপনার কাছে একটি টার্গেট অবজেক্ট এবং সোর্স অবজেক্টের একটি অ্যারে আছে। সোর্স থেকে টার্গেটে প্রপার্টি কপি করতে হবে। দুটিতে একই প্রপার্টি থাকলে সব সময় সোর্সের প্রপার্টি রাখবেন আর টার্গেটেরটি বাদ দেবেন। (`Object.assign` API থেকে অনুপ্রাণিত)

### উদাহরণ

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
