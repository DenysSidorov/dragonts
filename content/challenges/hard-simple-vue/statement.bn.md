Vue-এর মতো টাইপিংয়ের একটি সরল সংস্করণ তৈরি করুন।

`SimpleVue` নামের একটি ফাংশন (`Vue.extend` বা `defineComponent`-এর মতো) দিলে computed ও methods-এর ভেতরে `this`-এর টাইপ ঠিকভাবে infer হতে হবে।

এই চ্যালেঞ্জে আমরা ধরে নিই SimpleVue একমাত্র আর্গুমেন্ট হিসেবে `data`, `computed` ও `methods` ফিল্ডসহ একটি অবজেক্ট নেয়:

- `data` একটি সরল ফাংশন, যা কনটেক্সট `this`-এ প্রকাশিত একটি অবজেক্ট ফেরত দেয়, তবে এর ভেতর থেকে অন্য computed মান বা মেথড পাওয়া যায় না।

- `computed` হলো ফাংশনের একটি অবজেক্ট, যেগুলো কনটেক্সটকে `this` হিসেবে নেয়, কিছু হিসাব করে এবং ফল ফেরত দেয়। ফলগুলো কনটেক্সটে ফাংশন নয়, সাধারণ মান হিসেবে প্রকাশ পাবে।

- `methods`-ও ফাংশনের একটি অবজেক্ট, যেগুলো কনটেক্সটকে `this` হিসেবে নেয়। মেথডগুলো `data` ও `computed`-এর ফিল্ড এবং অন্য `methods` পড়তে পারে। `computed`-এর সঙ্গে পার্থক্য হলো `methods` ফাংশন হিসেবেই প্রকাশ পায়।

`SimpleVue`-এর ফেরত দেওয়া মানের টাইপ যেকোনো কিছু হতে পারে।

```ts
const instance = SimpleVue({
  data() {
    return {
      firstname: 'Type',
      lastname: 'Challenges',
      amount: 10,
    }
  },
  computed: {
    fullname() {
      return this.firstname + ' ' + this.lastname
    }
  },
  methods: {
    hi() {
      alert(this.fullname.toLowerCase())
    }
  }
})
```
