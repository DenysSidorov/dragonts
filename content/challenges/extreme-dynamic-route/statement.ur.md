نیچے دیے گئے راستوں سے ڈائنامک پیرامیٹر infer کریں۔
| راستہ                          | پیرامیٹر کے ٹائپ کی تعریف                                                                                  |
|--------------------------------|------------------------------------------------------------------------------------------------------------|
| `/blog/[slug]/page.js`         | `{ slug: string }`                                                                                         |
| `/shop/[...slug]/page.js`      | `{ slug: string[] }`                                                                                       |
| `/shop/[[...slug]]/page.js`    | `{ slug?: string[] }`                                                                                      |
| `/[categoryId]/[itemId]/page.js` | `{ categoryId: string, itemId: string }`                                                                 |
| `/app/[...foo]/[...bar]`       | `never`: یہ مبہم ہے، کیونکہ طے نہیں کیا جا سکتا کہ `/app/a/b/c` میں `b` کا تعلق `foo` سے ہے یا `bar` سے۔    |
| `/[[...foo]]/[slug]/[...bar]`  | `never`                                                                                                    |
| `/[first]/[[...foo]]/stub/[...bar]/[last]` | `{ first: string, foo?: string[], bar: string[], last: string }`                               |
