Enum — собственный синтаксис TypeScript (в JavaScript его нет). Поэтому после транспиляции он принимает такой вид:

```js
let OperatingSystem;
(function (OperatingSystem) {
    OperatingSystem[OperatingSystem["MacOS"] = 0] = "MacOS";
    OperatingSystem[OperatingSystem["Windows"] = 1] = "Windows";
    OperatingSystem[OperatingSystem["Linux"] = 2] = "Linux";
})(OperatingSystem || (OperatingSystem = {}));
```

В этой задаче тип должен превратить кортеж строк в объект, который ведёт себя как enum. Кроме того, свойства enum желательно записывать в PascalCase.

```ts
Enum<["macOS", "Windows", "Linux"]>
// -> { readonly MacOS: "macOS", readonly Windows: "Windows", readonly Linux: "Linux" }
```

Если вторым аргументом передано `true`, значение должно быть числовым литералом.

```ts
Enum<["macOS", "Windows", "Linux"], true>
// -> { readonly MacOS: 0, readonly Windows: 1, readonly Linux: 2 }
```
