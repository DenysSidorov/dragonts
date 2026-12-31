enum، TypeScript کا اپنا سنٹیکس ہے (JavaScript میں یہ نہیں ہے)۔ اس لیے ٹرانسپائل ہونے پر یہ نیچے والی شکل اختیار کرتا ہے:

```js
let OperatingSystem;
(function (OperatingSystem) {
    OperatingSystem[OperatingSystem["MacOS"] = 0] = "MacOS";
    OperatingSystem[OperatingSystem["Windows"] = 1] = "Windows";
    OperatingSystem[OperatingSystem["Linux"] = 2] = "Linux";
})(OperatingSystem || (OperatingSystem = {}));
```

اس سوال میں ٹائپ کو دیے گئے سٹرنگ ٹپل کو ایسے آبجیکٹ میں بدلنا ہے جو enum کی طرح کام کرے۔ اس کے علاوہ بہتر ہے کہ enum کی پراپرٹیاں پاسکل کیس میں ہوں۔

```ts
Enum<["macOS", "Windows", "Linux"]>
// -> { readonly MacOS: "macOS", readonly Windows: "Windows", readonly Linux: "Linux" }
```

اگر دوسرے آرگیومنٹ میں `true` دیا جائے تو قدر عددی لٹرل ہونی چاہیے۔

```ts
Enum<["macOS", "Windows", "Linux"], true>
// -> { readonly MacOS: 0, readonly Windows: 1, readonly Linux: 2 }
```
