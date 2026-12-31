টাইপ স্তরে একটি ফাংশন তৈরি করুন, যার টাইপ [Pinia](https://github.com/posva/pinia) লাইব্রেরির মতো। ফাংশনটি সত্যি সত্যি বানানোর দরকার নেই, শুধু টাইপ যোগ করতে হবে।

### পরিচিতি

ফাংশনটি একটিই প্যারামিটার নেয়, যার টাইপ অবজেক্ট। অবজেক্টটিতে 4টি প্রপার্টি থাকে:

- `id` - শুধু একটি স্ট্রিং (আবশ্যক)
- `state` - একটি ফাংশন, যা store-এর অবস্থা হিসেবে একটি অবজেক্ট ফেরত দেয় (আবশ্যক)
- `getters` - Vue-এর computed মান বা Vuex-এর getters-এর মতো মেথডের অবজেক্ট, বিস্তারিত নিচে (ঐচ্ছিক)
- `actions` - এমন মেথডের অবজেক্ট যা পার্শ্বপ্রতিক্রিয়া ঘটাতে ও অবস্থা বদলাতে পারে, বিস্তারিত নিচে (ঐচ্ছিক)

### Getters

আপনি যখন এভাবে একটি store সংজ্ঞায়িত করেন:

```typescript
const store = defineStore({
  // ...other required fields
  getters: {
    getSomething() {
      return 'xxx'
    }
  }
})
```

তখন সেটি এভাবে ব্যবহার করবেন:

```typescript
store.getSomething
```

এভাবে নয়:

```typescript
store.getSomething()  // error
```

এ ছাড়া getters `this` দিয়ে অবস্থা ও অন্যান্য getters পড়তে পারে, তবে অবস্থা কেবল পড়া যায়।

### Actions

আপনি যখন এভাবে একটি store সংজ্ঞায়িত করেন:

```typescript
const store = defineStore({
  // ...other required fields
  actions: {
    doSideEffect() {
      this.xxx = 'xxx'
      return 'ok'
    }
  }
})
```

ব্যবহার করতে শুধু কল করলেই হয়:

```typescript
const returnValue = store.doSideEffect()
```

Actions যেকোনো মান ফেরত দিতে পারে বা কিছুই না দিতে পারে, আর ভিন্ন ভিন্ন টাইপের যত খুশি প্যারামিটার নিতে পারে। প্যারামিটারের টাইপ ও রিটার্ন টাইপ হারানো চলবে না, অর্থাৎ যেখানে কল করা হয় সেখানে টাইপ যাচাই থাকতে হবে।

`this` দিয়ে অবস্থা পড়া ও বদলানো যায়। Getters-ও `this` দিয়ে পাওয়া যায়, তবে সেগুলো কেবল পড়া যায়।
