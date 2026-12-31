الـ enum صياغة أصلية في TypeScript (غير موجودة في JavaScript). لذلك يُحوَّل عند الترجمة إلى الشكل التالي:

```js
let OperatingSystem;
(function (OperatingSystem) {
    OperatingSystem[OperatingSystem["MacOS"] = 0] = "MacOS";
    OperatingSystem[OperatingSystem["Windows"] = 1] = "Windows";
    OperatingSystem[OperatingSystem["Linux"] = 2] = "Linux";
})(OperatingSystem || (OperatingSystem = {}));
```

في هذا السؤال يجب أن يحوّل النوع tuple السلاسل المعطى إلى كائن يعمل مثل enum. كما يُفضَّل أن تكون خصائص الـ enum بأسلوب Pascal Case.

```ts
Enum<["macOS", "Windows", "Linux"]>
// -> { readonly MacOS: "macOS", readonly Windows: "Windows", readonly Linux: "Linux" }
```

إذا أُعطي `true` في الوسيط الثاني فيجب أن تكون القيمة عددًا حرفيًا.

```ts
Enum<["macOS", "Windows", "Linux"], true>
// -> { readonly MacOS: 0, readonly Windows: 1, readonly Linux: 2 }
```
