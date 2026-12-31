enum হলো TypeScript-এর নিজস্ব সিনট্যাক্স (JavaScript-এ এটি নেই)। তাই ট্রান্সপাইল করলে এটি নিচের মতো রূপ নেয়:

```js
let OperatingSystem;
(function (OperatingSystem) {
    OperatingSystem[OperatingSystem["MacOS"] = 0] = "MacOS";
    OperatingSystem[OperatingSystem["Windows"] = 1] = "Windows";
    OperatingSystem[OperatingSystem["Linux"] = 2] = "Linux";
})(OperatingSystem || (OperatingSystem = {}));
```

এই প্রশ্নে টাইপটিকে দেওয়া স্ট্রিং টাপলকে এমন একটি অবজেক্টে বদলাতে হবে যা enum-এর মতো কাজ করে। তা ছাড়া enum-এর প্রপার্টি প্যাসকেল কেসে হলে ভালো।

```ts
Enum<["macOS", "Windows", "Linux"]>
// -> { readonly MacOS: "macOS", readonly Windows: "Windows", readonly Linux: "Linux" }
```

দ্বিতীয় আর্গুমেন্টে `true` দেওয়া হলে মানটি সংখ্যা লিটারেল হতে হবে।

```ts
Enum<["macOS", "Windows", "Linux"], true>
// -> { readonly MacOS: 0, readonly Windows: 1, readonly Linux: 2 }
```
