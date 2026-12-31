`MapTypes<T, R>` بنائیں جو آبجیکٹ T کے ٹائپ کو ٹائپ R میں بتائے گئے دوسرے ٹائپ میں بدلے۔ R کی ساخت یہ ہے

```ts
type StringToNumber = {
  mapFrom: string; // value of key which value is string
  mapTo: number; // will be transformed for number
}
```

## مثال:

```ts
type StringToNumber = { mapFrom: string; mapTo: number;}
MapTypes<{iWillBeANumberOneDay: string}, StringToNumber> // gives { iWillBeANumberOneDay: number; }
```

خیال رکھیں کہ صارف ٹائپ کی یونین بھی دے سکتا ہے:

```ts
type StringToNumber = { mapFrom: string; mapTo: number;}
type StringToDate = { mapFrom: string; mapTo: Date;}
MapTypes<{iWillBeNumberOrDate: string}, StringToDate | StringToNumber> // gives { iWillBeNumberOrDate: number | Date; }
```

اگر ٹائپ ہمارے نقشے میں موجود نہ ہو تو اسے ویسا ہی رہنے دیں:

```ts
type StringToNumber = { mapFrom: string; mapTo: number;}
MapTypes<{iWillBeANumberOneDay: string, iWillStayTheSame: Function}, StringToNumber> // // gives { iWillBeANumberOneDay: number, iWillStayTheSame: Function }
```
