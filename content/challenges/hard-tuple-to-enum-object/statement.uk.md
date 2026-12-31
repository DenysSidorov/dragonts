Enum — власний синтаксис TypeScript (у JavaScript його немає). Тому після транспіляції він набуває такого вигляду:

```js
let OperatingSystem;
(function (OperatingSystem) {
    OperatingSystem[OperatingSystem["MacOS"] = 0] = "MacOS";
    OperatingSystem[OperatingSystem["Windows"] = 1] = "Windows";
    OperatingSystem[OperatingSystem["Linux"] = 2] = "Linux";
})(OperatingSystem || (OperatingSystem = {}));
```

У цій задачі тип має перетворити кортеж рядків на об’єкт, що поводиться як enum. До того ж властивості enum бажано записувати в PascalCase.

```ts
Enum<["macOS", "Windows", "Linux"]>
// -> { readonly MacOS: "macOS", readonly Windows: "Windows", readonly Linux: "Linux" }
```

Якщо другим аргументом передано `true`, значення має бути числовим літералом.

```ts
Enum<["macOS", "Windows", "Linux"], true>
// -> { readonly MacOS: 0, readonly Windows: 1, readonly Linux: 2 }
```
