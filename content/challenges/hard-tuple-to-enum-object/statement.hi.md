enum, TypeScript का अपना सिंटैक्स है (यह JavaScript में नहीं है)। इसलिए ट्रांसपाइल होने पर यह नीचे दिए रूप में बदल जाता है:

```js
let OperatingSystem;
(function (OperatingSystem) {
    OperatingSystem[OperatingSystem["MacOS"] = 0] = "MacOS";
    OperatingSystem[OperatingSystem["Windows"] = 1] = "Windows";
    OperatingSystem[OperatingSystem["Linux"] = 2] = "Linux";
})(OperatingSystem || (OperatingSystem = {}));
```

इस प्रश्न में टाइप को दिए गए स्ट्रिंग टपल को ऐसे ऑब्जेक्ट में बदलना है जो enum की तरह व्यवहार करे। साथ ही, enum की प्रॉपर्टी पास्कल केस में हों तो बेहतर है।

```ts
Enum<["macOS", "Windows", "Linux"]>
// -> { readonly MacOS: "macOS", readonly Windows: "Windows", readonly Linux: "Linux" }
```

अगर दूसरे आर्ग्युमेंट में `true` दिया जाए, तो मान संख्या लिटरल होना चाहिए।

```ts
Enum<["macOS", "Windows", "Linux"], true>
// -> { readonly MacOS: 0, readonly Windows: 1, readonly Linux: 2 }
```
