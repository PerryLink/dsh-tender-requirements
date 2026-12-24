# dsh-tender-requirements

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[简体中文](README.md) · [English](README-en.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

निविदा `.docx` दस्तावेज़ों से मुख्य आवश्यकताएँ निकालें: 9 फ्रंट-शीट फ़ील्ड, बोली संरचना और प्रतियों की संख्या, A/B/C कतारों में वर्गीकृत 6 अयोग्यता खंड परिवार और COV-01…COV-10 विषय कवरेज।

![dsh-tender-requirements tool card](docs/assets/dsh-tender-requirements-tool-card-2026-12-13.png)

## परिचय

`dsh-tender-requirements` बोली और खरीद अनुपालन टीमों के लिए एक स्थानीय, केवल-पठन DeepSeek Harness (DSH) प्लगइन है। `dsh-table-ingest` पर आधारित यह `.docx` निविदा विनिर्देश पढ़ता है, प्रत्येक आइटम के लिए स्पष्ट मिला/अनुपस्थित स्थिति के साथ मुख्य समय-सीमाएँ, बोली बांड आवश्यकताएँ और बोली दस्तावेज़ संरचना सूचियाँ निकालता है, तथा अयोग्यता खंडों को तीन कार्रवाई योग्य कतारों में वर्गीकृत करता है।

## त्वरित शुरुआत

### 1. प्लगइन इंस्टॉल करें

```bash
dsh plugin --profile <name> add dsh-tender-requirements
```

### 2. बंडल किए गए नमूने के साथ चलाएँ

चैट में DeepSeek Harness से पूछें:

> बंडल किए गए नमूने से निविदा आवश्यकताएँ निकालें और बताएँ कि कितने मुख्य फ़ील्ड मिले बनाम अनुपस्थित हैं, साथ ही बोली संरचना की संख्या बताएँ।

प्लगइन `samples/quickstart/input/tender-sample.docx` को पार्स करता है और 9-फ़ील्ड चेकलिस्ट, बोली संरचना आइटम, A/B/C ट्राइएज कतारें और COV-01…COV-10 कवरेज नेट लौटाता है।

![dsh-tender-requirements quickstart example](docs/assets/quickstart.png)

## मुख्य क्षमताएँ

- **9 मुख्य फ्रंट-शीट और बॉडी फ़ील्ड**: 2-कॉलम फ्रंट-शीट तालिकाओं और मुख्य पैराग्राफ़ से मुख्य तिथियाँ, बोली बांड शर्तें और कोर निविदा फ़ील्ड निकालता है और प्रत्येक आइटम के लिए मिला/अनुपस्थित स्पष्ट रूप से बताता है।
- **बोली संरचना और प्रतियों की संख्या**: आवश्यक बोली खंड, मूल/प्रति संख्या और प्रस्तुति पैकेजिंग आइटम एकत्र करता है।
- **6 अयोग्यता परिवार और A/B/C ट्राइएज**: `refuse`, `invalid`, `reject`, `disqualify`, `deviation`, और `postAward` खंडों को Queue A (Deliverable), Queue B (To-Confirm), और Queue C (Must-Handle) में वर्गीकृत करता है और `deliverable = (C.length === 0)` चिह्नित करता है।
- **COV-01…COV-10 कवरेज नेट**: 10 मानक निविदा समीक्षा विषयों पर कवरेज ट्रैक करता है।

## यह कैसे काम करता है

पूरी तरह ऑफ़लाइन चलते हुए प्लगइन `.docx` तालिकाओं और पैराग्राफ़ को पार्स करने के लिए `dsh-table-ingest` चलाता है, संरचित फ़ील्ड व संरचना सूचियाँ निकालता है, अयोग्यता वाक्यांशों को A/B/C कतारों में बाँटता है और कवरेज सारांश तैयार करता है।

![dsh-tender-requirements workflow](docs/assets/dsh-tender-requirements-flow-v5-light.svg)

## कमांड, टूल्स और UI

| टूल | जोखिम स्तर | उद्देश्य |
|---|---|---|
| `tender_requirements` | R0 (केवल-पठन) | निविदा `.docx` फ़ाइल पार्स करता है और मुख्य फ़ील्ड, बोली संरचना, A/B/C ट्राइएज कतारें और COV-01…COV-10 कवरेज देता है |

`file` और `mode` (`requirements` / `extract`) पैरामीटर तथा `Config` विकल्पों के लिए [docs/configuration.md](docs/configuration.md) देखें।

## कॉन्फ़िगरेशन

`cordis.patch.yml` में `timeoutMs` (डिफ़ॉल्ट `120000` ms) कॉन्फ़िगर करें। पूर्ण पैरामीटर और ट्राइएज परिभाषाएँ [docs/configuration.md](docs/configuration.md) में हैं।

## सुरक्षा सीमाएँ, अनुमतियाँ और ज्ञात सीमाएँ

- **केवल-पठन और ऑफ़लाइन**: केवल उपयोगकर्ता द्वारा निर्दिष्ट स्थानीय `.docx` फ़ाइलें पढ़ता है; कुछ नहीं लिखता और कोई नेटवर्क अनुरोध नहीं करता।
- **प्रारूप आवश्यकता**: केवल मूल `.docx` फ़ाइलें स्वीकार करता है; चलाने से पहले `.doc` या स्कैन किए गए PDF को परिवर्तित करें।
- **समीक्षा सहायक**: निविदा छँटाई तेज़ करने और छूटे खंड रोकने के लिए बनाया गया; अंतिम बोली स्वीकृति बोली टीम की जिम्मेदारी बनी रहती है।

## संगतता

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-alpha.1 <0.5.0-0` · Node.js `>=24.9.0 <25` · `dsh-table-ingest ^0.2.1` पर निर्भर
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm कुल डाउनलोड: **5,820** (2026-10-23 से 2026-12-21, [आधिकारिक API](https://api.npmjs.org/downloads/point/2026-10-23:2026-12-21/dsh-tender-requirements); npm आधिकारिक गणना, CI/मिरर/बॉट सहित)
<!-- /automd:npm-downloads -->

## एक्सटेंशन और उन्नत उपयोग

- पूर्ण ट्राइएज और कवरेज जाँच के लिए डिफ़ॉल्ट `mode: "requirements"` उपयोग करें, या केवल संरचित फ़ील्ड और संरचना सूची के लिए `mode: "extract"` चुनें।
- योग्यता जाँच और उत्तर मैट्रिक्स निर्माण के लिए डाउनस्ट्रीम बोली प्लगइन्स के साथ जोड़ें।

## FAQ

**प्र: कोई फ़ील्ड खाली दिखने के बजाय "नहीं मिला" क्यों दिखता है?**
उ: स्पष्ट मिला/अनुपस्थित रिपोर्टिंग सुनिश्चित करती है कि बोली टीम मूल निविदा दस्तावेज़ में अनिष्कर्षित खंडों की मैन्युअल पुष्टि करे।

**प्र: `deliverable: false` का क्या अर्थ है?**
उ: Queue C (Must-Handle) में कम से कम एक अवरोधक या उच्च-जोखिम अयोग्यता खंड (`C.length > 0`) है जिसे जमा करने से पहले हल करना आवश्यक है।

**प्र: `rules/tender-requirements.yaml` खाली (`rules: []`) क्यों है?**
उ: मुख्य निष्कर्षण और 6-परिवार ट्राइएज सीधे नियतात्मक पार्सर में अंतर्निहित हैं; YAML फ़ाइल विस्तार स्लॉट के रूप में आरक्षित है।

## इकोसिस्टम और इंटरऑपरेबिलिटी

- **मुख्य निर्भरता**: `.docx` तालिका निष्कर्षण के लिए [dsh-table-ingest](https://github.com/PerryLink/dsh-table-ingest) पर आधारित।
- **बोली सुइट**: [dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract), [dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix), और [dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check) के साथ काम करता है।
- सभी 99 PerryLink DSH प्लगइन्स [docs/family.md](docs/family.md) में देखें।

## विकास और लाइसेंस

```bash
pnpm install
pnpm run check
```

`pnpm run check` `pnpm run typecheck && pnpm test && pnpm run check:citations && pnpm run check:readmes && pnpm run verify:self-contained && pnpm run check:lockfile` चलाता है।

[Apache-2.0](LICENSE) के तहत लाइसेंस प्राप्त।

<!-- automd:footer -->
