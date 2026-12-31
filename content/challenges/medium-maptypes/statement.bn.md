`MapTypes<T, R>` তৈরি করুন, যা অবজেক্ট T-এর টাইপগুলোকে টাইপ R-এ সংজ্ঞায়িত অন্য টাইপে বদলায়। R-এর কাঠামো এ রকম

```ts
type StringToNumber = {
  mapFrom: string; // value of key which value is string
  mapTo: number; // will be transformed for number
}
```

## উদাহরণ:

```ts
type StringToNumber = { mapFrom: string; mapTo: number;}
MapTypes<{iWillBeANumberOneDay: string}, StringToNumber> // gives { iWillBeANumberOneDay: number; }
```

খেয়াল রাখুন, ব্যবহারকারী টাইপের ইউনিয়নও দিতে পারেন:

```ts
type StringToNumber = { mapFrom: string; mapTo: number;}
type StringToDate = { mapFrom: string; mapTo: Date;}
MapTypes<{iWillBeNumberOrDate: string}, StringToDate | StringToNumber> // gives { iWillBeNumberOrDate: number | Date; }
```

টাইপটি আমাদের ম্যাপে না থাকলে যেমন ছিল তেমনই রাখুন:

```ts
type StringToNumber = { mapFrom: string; mapTo: number;}
MapTypes<{iWillBeANumberOneDay: string, iWillStayTheSame: Function}, StringToNumber> // // gives { iWillBeANumberOneDay: number, iWillStayTheSame: Function }
```
