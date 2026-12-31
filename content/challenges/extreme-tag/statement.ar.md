رغم أن الأنواع في TypeScript بنيوية، فمن المريح أحيانًا وسم بعض الأنواع بوسوم، بحيث لا تتعارض هذه الوسوم مع إمكانية إسناد قيم هذه الأنواع بعضها إلى بعض.

مثلًا، يمكنك باستخدام الوسوم أن تتحقق من أن قيمة ما تمر عبر استدعاءات الدوال اللازمة وبالترتيب الصحيح:

```ts
const doA = <T extends string>(x: T) => {
  const result = x

  return result as Tag<typeof result, 'A'>
}

const doB = <T extends string>(x: T) => {
  const result = x

  return result as Tag<typeof result, 'B'>
};

const a = doA('foo')
const b = doB(a)

type Check0 = IsTrue<HasTags<typeof b, ['A', 'B']>>
```

اكتب دالة `Tag<B, T extends string>` تأخذ أي نوع `B` ما عدا `null` و `undefined`، وتعيد نوعًا موسومًا بنوع السلسلة الحرفي `T`.

يجب أن تكون الأنواع الموسومة قابلة للإسناد المتبادل مع الأنواع الأصلية المقابلة:

```ts
declare let x: string
declare let y: Tag<string, 'A'>

x = y = x
```

عند وسم نوع موسوم أصلًا بوسم جديد، يجب إضافة هذا الوسم إلى نهاية قائمة كل وسوم النوع:

```ts
type T0 = Tag<{ foo: string }, 'A'>
type T1 = Tag<T0, 'B'>

type Check1 = IsTrue<HasExactTags<T1, ['A', 'B']>>
```

أضف بعض الدوال للتحقق من وسوم الأنواع.

يعيد `GetTags<B>` قائمة بكل وسوم النوع `B`:

```ts
type T2 = Tag<number, 'C'>

type Check2 = IsTrue<Equal<GetTags<T2>, ['C']>>
```

يتحقق `HasTag<B, T extends string>` من أن النوع `B` موسوم بالوسم `T` (ويعيد `true` أو `false`):

```ts
type T3 = Tag<0 | 1, 'D'>

type Check3 = IsTrue<HasTag<T3, 'D'>>
```

يتحقق `HasTags<B, T extends readonly string[]>` من أن النوع `B` موسوم على التوالي بالوسوم الموجودة في الـ tuple المسمى `T`:

```ts
type T4 = Tag<Tag<Tag<{}, 'A'>, 'B'>, 'C'>

type Check4 = IsTrue<HasTags<T4, ['B', 'C']>>
```

يتحقق `HasExactTags<B, T extends readonly string[]>` من أن قائمة كل وسوم النوع `B` تساوي تمامًا الـ tuple المسمى `T`:

```ts
type T5 = Tag<Tag<unknown, 'A'>, 'B'>

type Check5 = IsTrue<HasExactTags<T5, ['A', 'B']>>
```

وأخيرًا أضف النوع `UnTag<B>` الذي يزيل كل الوسوم من النوع `B`:

```ts
type T6 = Tag<{ bar: number }, 'A'>
type T7 = UnTag<T6>

type Check6 = IsFalse<HasTag<T7, 'A'>>
```
