# dsh-tender-requirements

[Apache-2.0](LICENSE) · DSH Plugin

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

निविदा `.docx` दस्तावेज़ों से 9 मुख्य फ़ील्ड, बोली संरचना और प्रतियाँ, A/B/C कतारों में वर्गीकृत 6 अयोग्यता खंड परिवार और COV-01…COV-10 विषय कवरेज निकालता है।

![dsh-tender-requirements टूल कार्ड](docs/assets/dsh-tender-requirements-tool-card-2026-12-13.png)

### इंस्टॉल के बाद पहला प्रॉम्प्ट

> 用自带样例抽取招标文件要点，告诉我检索到几项、缺几项、组成清单有多少条。

## अवलोकन

`dsh-tender-requirements` बोली और खरीद अनुपालन टीमों के लिए एक स्थानीय, रीड-ओनली DeepSeek Harness (DSH) प्लगइन है। `dsh-table-ingest` पर आधारित, यह `.docx` निविदा विनिर्देशों से समय-सीमा, बोली बॉन्ड और संरचना सूची निकालता है तथा प्रत्येक आइटम के लिए मिला/अनुपलब्ध स्थिति बताता है।

## त्वरित शुरुआत

### 1. प्लगइन इंस्टॉल करें

```bash
dsh plugin --profile <name> add dsh-tender-requirements
```

### 2. अंतर्निहित नमूने के साथ चलाएँ

DeepSeek Harness चैट में पूछें:

> 用自带样例抽取招标文件要点，告诉我检索到几项、缺几项、组成清单有多少条।

यह `samples/quickstart/input/tender-sample.docx` को पार्स कर 9-फ़ील्ड चेकलिस्ट, संरचना सूची, A/B/C कतारें और COV-01…COV-10 कवरेज लौटाता है।

![dsh-tender-requirements क्विकस्टार्ट](docs/assets/quickstart.png)

## मुख्य क्षमताएँ

- **9 मुख्य फ़ील्ड निष्कर्षण**: प्रत्येक आइटम के लिए स्पष्ट मिला/नहीं मिला रिपोर्टिंग।
- **बोली संरचना और प्रतियों की संख्या**: आवश्यक दस्तावेज़ खंड और मूल/प्रति संख्या।
- **6 अयोग्यता परिवार व A/B/C वर्गीकरण**: `refuse`, `invalid`, `reject`, `disqualify`, `deviation`, `postAward` को कतार A/B/C में बाँटता है (`deliverable = (C.length === 0)`)।
- **COV-01…COV-10 कवरेज नेट**: 10 मानक समीक्षा विषयों की कवरेज जांच।

## यह कैसे काम करता है

पूरी तरह ऑफ़लाइन, `dsh-table-ingest` से `.docx` तालिकाएँ और पैराग्राफ़ पार्स कर संरचित रिपोर्ट बनाता है।

![dsh-tender-requirements कार्यप्रवाह](docs/assets/dsh-tender-requirements-flow-v5-light.svg)

## कमांड, टूल और UI

| टूल | जोखिम स्तर | उद्देश्य |
|---|---|---|
| `tender_requirements` | R0 (रीड-ओनली) | `.docx` से मुख्य फ़ील्ड, संरचना, A/B/C कतारें और COV कवरेज निकालता है |

विस्तृत विवरण [docs/configuration.md](docs/configuration.md) में देखें।

## कॉन्फ़िगरेशन

`cordis.patch.yml` में `timeoutMs` (डिफ़ॉल्ट `120000` ms) सेट करें। विवरण [docs/configuration.md](docs/configuration.md) में हैं।

## सुरक्षा सीमाएँ, अनुमतियाँ और ज्ञात सीमाएँ

- **रीड-ओनली और ऑफ़लाइन**: कोई डिस्क लेखन या नेटवर्क कॉल नहीं।
- **फ़ॉर्मेट सीमा**: केवल नेटिव `.docx` फ़ाइलें।
- **समीक्षा सहायता**: अंतिम बोली अनुमोदन की ज़िम्मेदारी बोली टीम की है।

## संगतता

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` · Node.js `^24.22.3 || >=26.13.1` · `dsh-table-ingest ^0.2.1` पर निर्भर
<!-- /automd:compat -->

## एक्सटेंशन और उन्नत उपयोग

- पूर्ण विश्लेषण के लिए `mode: "requirements"` और त्वरित निष्कर्षण के लिए `mode: "extract"` उपयोग करें।
- `dsh-tender-extract`, `dsh-tender-matrix`, `dsh-bid-qual-check` के साथ जोड़ें।

## FAQ

**Q: कोई फ़ील्ड खाली के बजाय "नहीं मिला" क्यों दिखाता है?**
A: ताकि टीम मूल निविदा में अननिकाले गए खंडों की मैन्युअल जांच कर सके।

**Q: `deliverable: false` का क्या अर्थ है?**
A: कतार C में कम से कम एक अवरोधक अयोग्यता खंड (`C.length > 0`) मौजूद है।

**Q: `rules/tender-requirements.yaml` खाली क्यों है?**
A: मुख्य नियम पार्सर में अंतर्निहित हैं और YAML एक्सटेंशन स्लॉट के रूप में आरक्षित है।

## पारिस्थितिकी तंत्र और अंतरसंचालनीयता

- **मुख्य निर्भरता**: `dsh-table-ingest`।
- पूरी सूची [docs/family.md](docs/family.md) में देखें।

## विकास और लाइसेंस

```bash
pnpm install
pnpm run check
```

`pnpm run check` `pnpm run typecheck && pnpm test && pnpm run check:citations && pnpm run check:readmes && pnpm run verify:self-contained && pnpm run check:lockfile` चलाता है।

[Apache-2.0](LICENSE) लाइसेंस के अंतर्गत।

<!-- automd:footer -->
<!-- /automd:footer -->
