نظام الأنواع في TypeScript بنيوي، لكنك تريد أحيانًا ألا تقبل الدالة إلا كائنات فريدة محددة مسبقًا (كما في نظام الأنواع الاسمي)، لا أي كائنات فيها الحقول المطلوبة.

أنشئ نوعًا يأخذ كائنًا ويجعله هو وكل الكائنات المتداخلة بعمق داخله فريدة، مع الحفاظ على المفاتيح النصية والعددية لكل الكائنات، وعلى قيم كل الخصائص على هذه المفاتيح.

يجب أن يكون النوع الأصلي والنوع الفريد الناتج قابلين للإسناد المتبادل، لكن غير متطابقين.

على سبيل المثال،

```ts
import { Equal } from "@type-challenges/utils"

type Foo = { foo: 2; bar: { 0: 1 }; baz: { 0: 1 } }

type UniqFoo = DeepObjectToUniq<Foo>

declare let foo: Foo
declare let uniqFoo: UniqFoo

uniqFoo = foo // ok
foo = uniqFoo // ok

type T0 = Equal<UniqFoo, Foo> // false
type T1 = UniqFoo["foo"] // 2
type T2 = Equal<UniqFoo["bar"], UniqFoo["baz"]> // false
type T3 = UniqFoo["bar"][0] // 1
type T4 = Equal<keyof Foo & string, keyof UniqFoo & string> // true
```
