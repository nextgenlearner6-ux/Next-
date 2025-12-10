import { ClassSubjects, ClassTests, Explanation, Chapter, LocalizedText, AppTest, ModalVerb, CausativeVerb } from './types';

export const modalVerbs: ModalVerb[] = [
    {
        id: 'can',
        name: 'Can',
        explanation: {
            English: `**1. Expresses Ability:** To say that someone is able to do something.
- *Example*: I **can** speak three languages.
- *Example*: Birds **can** fly.

**2. Expresses Permission:** To ask for or give permission.
- *Example*: **Can** I borrow your pen? (Asking for permission)
- *Example*: You **can** go home now. (Giving permission)

**3. Expresses Possibility:** To say that something is possible.
- *Example*: It **can** get very cold here in winter. (It's possible)
- *Example*: Smoking **can** cause cancer.`,
            Urdu: `**1. قابلیت کا اظہار:** یہ کہنے کے لیے کہ کوئی شخص کچھ کرنے کے قابل ہے۔
- *مثال*: میں تین زبانیں **بول سکتا ہوں**۔
- *مثال*: پرندے **اڑ سکتے ہیں**۔

**2. اجازت کا اظہار:** اجازت مانگنے یا دینے کے لیے۔
- *مثال*: **کیا** میں آپ کا قلم ادھار **لے سکتا ہوں**؟ (اجازت مانگنا)
- *مثال*: آپ اب گھر **جا سکتے ہیں**۔ (اجازت دینا)

**3. امکان کا اظہار:** یہ کہنے کے لیے کہ کچھ ممکن ہے۔
- *مثال*: سردیوں میں یہاں بہت سردی **ہو سکتی ہے**۔ (یہ ممکن ہے)
- *مثال*: سگریٹ نوشی کینسر کا سبب **بن سکتی ہے**۔`,
            Marathi: `**१. क्षमता व्यक्त करणे:** कोणीतरी काहीतरी करण्यास सक्षम आहे हे सांगण्यासाठी.
- *उदाहरण*: मी तीन भाषा **बोलू शकतो**.
- *उदाहरण*: पक्षी **उडू शकतात**.

**२. परवानगी व्यक्त करणे:** परवानगी मागण्यासाठी किंवा देण्यासाठी.
- *उदाहरण*: **मी** तुमचा पेन घेऊ **शकतो का**? (परवानगी मागणे)
- *उदाहरण*: तुम्ही आता घरी **जाऊ शकता**. (परवानगी देणे)

**३. शक्यता व्यक्त करणे:** काहीतरी शक्य आहे हे सांगण्यासाठी.
- *उदाहरण*: हिवाळ्यात येथे खूप थंडी **असू शकते**. (हे शक्य आहे)
- *उदाहरण*: धूम्रपानामुळे कर्करोग **होऊ शकतो**.`
        }
    },
    {
        id: 'could',
        name: 'Could',
        explanation: {
            English: `**1. Past Ability:** To talk about ability in the past.
- *Example*: When I was young, I **could** run very fast.
- *Example*: He **could** speak French when he was a child.

**2. Polite Request:** To make a polite request (more polite than 'can').
- *Example*: **Could** you please open the window?
- *Example*: **Could** you help me with this?

**3. Possibility (Present or Future):** To express a weaker or less certain possibility.
- *Example*: It **could** rain tomorrow. (Less certain than 'It may rain')
- *Example*: This **could** be the right answer, but I'm not sure.

**4. Suggestion:** To make a suggestion.
- *Example*: We **could** go to the movies tonight.`,
            Urdu: `**1. ماضی کی قابلیت:** ماضی میں قابلیت کے بارے میں بات کرنے کے لیے۔
- *مثال*: جب میں جوان تھا، میں بہت تیز **دوڑ سکتا تھا**۔
- *مثال*: جب وہ بچہ تھا تو وہ فرانسیسی **بول سکتا تھا**۔

**2. شائستہ درخواست:** ایک شائستہ درخواست کرنے کے لیے ('can' سے زیادہ شائستہ)۔
- *مثال*: **کیا** آپ براہ کرم کھڑکی **کھول سکتے ہیں**؟
- *مثال*: **کیا** آپ اس میں میری مدد **کر سکتے ہیں**؟

**3. امکان (حال یا مستقبل):** کمزور یا کم یقینی امکان کا اظہار کرنے کے لیے۔
- *مثال*: کل بارش **ہو سکتی ہے**۔ ('It may rain' سے کم یقینی)
- *مثال*: یہ صحیح جواب **ہو سکتا ہے**، لیکن مجھے یقین نہیں ہے۔

**4. تجویز:** کوئی تجویز پیش کرنے کے لیے۔
- *مثال*: ہم آج رات فلموں میں **جا سکتے ہیں**۔`,
            Marathi: `**१. भूतकाळातील क्षमता:** भूतकाळातील क्षमतेबद्दल बोलण्यासाठी.
- *उदाहरण*: मी लहान असताना, मी खूप वेगाने **धावू शकत होतो**.
- *उदाहरण*: तो लहानपणी फ्रेंच **बोलू शकत होता**.

**२. विनम्र विनंती:** एक विनम्र विनंती करण्यासाठी ('can' पेक्षा अधिक विनम्र).
- *उदाहरण*: **तुम्ही** कृपया खिडकी **उघडू शकाल का**?
- *उदाहरण*: **तुम्ही** मला यात मदत **करू शकाल का**?

**३. शक्यता (वर्तमान किंवा भविष्य):** एक कमकुवत किंवा कमी निश्चित शक्यता व्यक्त करण्यासाठी.
- *उदाहरण*: उद्या पाऊस **येऊ शकतो**. ('It may rain' पेक्षा कमी निश्चित)
- *उदाहरण*: हे योग्य उत्तर **असू शकते**, पण मला खात्री नाही.

**४. सूचना:** एखादी सूचना देण्यासाठी.
- *उदाहरण*: आपण आज रात्री चित्रपटाला **जाऊ शकतो**.`,
        }
    },
    {
        id: 'may',
        name: 'May',
        explanation: {
            English: `**1. Formal Permission:** To ask for or give permission in a formal way.
- *Example*: **May** I come in? (Asking for permission)
- *Example*: You **may** begin your exam now. (Giving permission)

**2. Possibility (Present or Future):** To express a reasonable possibility.
- *Example*: He **may** be at home.
- *Example*: The weather report says it **may** snow tonight.`,
            Urdu: `**1. رسمی اجازت:** رسمی طریقے سے اجازت مانگنے یا دینے کے لیے۔
- *مثال*: **کیا** میں اندر **آ سکتا ہوں**؟ (اجازت مانگنا)
- *مثال*: آپ اب اپنا امتحان **شروع کر سکتے ہیں**۔ (اجازت دینا)

**2. امکان (حال یا مستقبل):** ایک معقول امکان کا اظہار کرنے کے لیے۔
- *مثال*: وہ گھر پر **ہو سکتا ہے**۔
- *مثال*: موسم کی رپورٹ کہتی ہے کہ آج رات برف باری **ہو سکتی ہے**۔`,
            Marathi: `**१. औपचारिक परवानगी:** औपचारिक पद्धतीने परवानगी मागण्यासाठी किंवा देण्यासाठी.
- *उदाहरण*: **मी** आत **येऊ का**? (परवानगी मागणे)
- *उदाहरण*: तुम्ही आता तुमची परीक्षा **सुरू करू शकता**. (परवानगी देणे)

**२. शक्यता (वर्तमान किंवा भविष्य):** एक वाजवी शक्यता व्यक्त करण्यासाठी.
- *उदाहरण*: तो घरी **असू शकतो**.
- *उदाहरण*: हवामान अहवालानुसार आज रात्री बर्फ **पडू शकते**.`,
        }
    },
    {
        id: 'might',
        name: 'Might',
        explanation: {
            English: `**1. Weak Possibility (Present or Future):** Expresses a weaker possibility than 'may'.
- *Example*: I **might** go to the party, but I haven't decided yet.
- *Example*: Take an umbrella, it **might** rain later. (less probable than 'may')

**2. Polite Suggestion (less common):**
- *Example*: You **might** want to try the new restaurant.`,
            Urdu: `**1. کمزور امکان (حال یا مستقبل):** 'may' سے کمزور امکان کا اظہار کرتا ہے۔
- *مثال*: میں پارٹی میں **جا سکتا ہوں**، لیکن میں نے ابھی تک فیصلہ نہیں کیا ہے۔
- *مثال*: چھتری لے لو، بعد میں بارش **ہو سکتی ہے**۔ ('may' سے کم ممکنہ)

**2. شائستہ تجویز (کم عام):**
- *مثال*: آپ نیا ریستوراں آزمانا **چاہ سکتے ہیں**۔`,
            Marathi: `**१. कमकुवत शक्यता (वर्तमान किंवा भविष्य):** 'may' पेक्षा कमकुवत शक्यता व्यक्त करते.
- *उदाहरण*: मी पार्टीला **जाऊ शकेन**, पण मी अजून ठरवले नाही.
- *उदाहरण*: छत्री घ्या, नंतर पाऊस **येऊ शकतो**. ('may' पेक्षा कमी संभाव्य)

**२. विनम्र सूचना (कमी सामान्य):**
- *उदाहरण*: तुम्ही नवीन रेस्टॉरंट वापरून **पाहू शकता**.`,
        }
    },
    {
        id: 'will',
        name: 'Will',
        explanation: {
            English: `**1. Future Action/Prediction:** To talk about the future.
- *Example*: It **will** be sunny tomorrow. (Prediction)
- *Example*: I **will** be 30 next year. (Fact)

**2. Spontaneous Decision:** To make a decision at the moment of speaking.
- *Example*: (The phone rings) I'll get it!

**3. Promise or Offer:**
- *Example*: I **will** always love you. (Promise)
- *Example*: I **will** help you with your homework. (Offer)`,
            Urdu: `**1. مستقبل کا عمل/پیشین گوئی:** مستقبل کے بارے میں بات کرنے کے لیے۔
- *مثال*: کل موسم دھوپ والا **ہوگا**۔ (پیشین گوئی)
- *مثال*: میں اگلے سال 30 سال کا **ہو جاؤں گا**۔ (حقیقت)

**2. فوری فیصلہ:** بولنے کے وقت کوئی فیصلہ کرنے کے لیے۔
- *مثال*: (فون بجتا ہے) میں اسے اٹھاتا ہوں! - I'll get it!

**3. وعدہ یا پیشکش:**
- *مثال*: میں تم سے ہمیشہ محبت **کروں گا**۔ (وعدہ)
- *مثال*: میں تمہارے ہوم ورک میں تمہاری مدد **کروں گا**۔ (پیشکش)`,
            Marathi: `**१. भविष्यातील कृती/अंदाज:** भविष्याबद्दल बोलण्यासाठी.
- *उदाहरण*: उद्या ऊन **असेल**. (अंदाज)
- *उदाहरण*: मी पुढच्या वर्षी ३० वर्षांचा **होईन**. (सत्य)

**२. उत्स्फूर्त निर्णय:** बोलण्याच्या क्षणी निर्णय घेण्यासाठी.
- *उदाहरण*: (फोन वाजतो) मी उचलतो! - I'll get it!

**३. वचन किंवा प्रस्ताव:**
- *उदाहरण*: मी तुझ्यावर नेहमी प्रेम **करीन**. (वचन)
- *उदाहरण*: मी तुला तुझ्या गृहपाठात मदत **करीन**. (प्रस्ताव)`,
        }
    },
    {
        id: 'would',
        name: 'Would',
        explanation: {
            English: `**1. Polite Offer/Request:** Used to make polite offers and requests.
- *Example*: **Would** you like a cup of coffee? (Offer)
- *Example*: **Would** you mind closing the door? (Request)

**2. Hypothetical Situations:** Used in conditional sentences (imaginary situations).
- *Example*: If I had a million dollars, I **would** travel the world.

**3. Past Habits:** To talk about repeated actions in the past.
- *Example*: When we were kids, we **would** spend hours playing outside.`,
            Urdu: `**1. شائستہ پیشکش/درخواست:** شائستہ پیشکش اور درخواست کرنے کے لیے استعمال ہوتا ہے۔
- *مثال*: **کیا** آپ ایک کپ کافی **لینا پسند کریں گے**؟ (پیشکش)
- *مثال*: **کیا** آپ دروازہ بند کرنے کا برا **نہ مانیں گے**؟ (درخواست)

**2. فرضی صورتحال:** شرطیہ جملوں (خیالی صورتحال) میں استعمال ہوتا ہے۔
- *مثال*: اگر میرے پاس دس لاکھ ڈالر ہوتے، تو میں دنیا کا سفر **کرتا**۔

**3. ماضی کی عادات:** ماضی میں بار بار ہونے والے کاموں کے بارے میں بات کرنے کے لیے۔
- *مثال*: جب ہم بچے تھے، ہم باہر کھیلنے میں گھنٹوں **گزارتے تھے**۔`,
            Marathi: `**१. विनम्र प्रस्ताव/विनंती:** विनम्र प्रस्ताव आणि विनंत्या करण्यासाठी वापरले जाते.
- *उदाहरण*: **तुम्हाला** एक कप कॉफी **आवडेल का**? (प्रस्ताव)
- *उदाहरण*: **तुम्ही** कृपया दार बंद **कराल का**? (विनंती)

**२. काल्पनिक परिस्थिती:** شرطिया वाक्यांमध्ये (काल्पनिक परिस्थिती) वापरले जाते.
- *उदाहरण*: माझ्याकडे दहा लाख रुपये असते, तर मी जगभर प्रवास **केला असता**.

**३. भूतकाळातील सवयी:** भूतकाळात वारंवार होणाऱ्या क्रियांबद्दल बोलण्यासाठी.
- *उदाहरण*: आम्ही लहान असताना, आम्ही बाहेर खेळण्यात तास घालवत **असू**.`,
        }
    },
    {
        id: 'shall',
        name: 'Shall',
        explanation: {
            English: `**1. Suggestion (with 'I' or 'we'):** To make a suggestion.
- *Example*: It's warm today. **Shall** we go to the beach?

**2. Formal Future / Obligation (with 'I' or 'we'):** Used in very formal contexts, especially in legal documents. (Less common in modern English).
- *Example*: I **shall** inform the board of your decision.
- *Example*: The defendant **shall** pay a fine.`,
            Urdu: `**1. تجویز ('I' یا 'we' کے ساتھ):** کوئی تجویز پیش کرنے کے لیے۔
- *مثال*: آج موسم گرم ہے۔ **کیا** ہم ساحل پر **چلیں**؟

**2. رسمی مستقبل / ذمہ داری ('I' یا 'we' کے ساتھ):** بہت رسمی سیاق و سباق میں استعمال ہوتا ہے، خاص طور پر قانونی دستاویزات میں۔ (جدید انگریزی میں کم عام)۔
- *مثال*: میں بورڈ کو آپ کے فیصلے سے **آگاہ کروں گا**۔
- *مثال*: مدعا علیہ جرمانہ **ادا کرے گا**۔`,
            Marathi: `**१. सूचना ('I' किंवा 'we' सोबत):** सूचना देण्यासाठी.
- *उदाहरण*: आज उबदार आहे. आपण समुद्रकिनाऱ्यावर **जाऊया का**?

**२. औपचारिक भविष्य / बंधन ('I' किंवा 'we' सोबत):** खूप औपचारिक संदर्भात, विशेषतः कायदेशीर कागदपत्रांमध्ये वापरले जाते. (आधुनिक इंग्रजीमध्ये कमी सामान्य).
- *उदाहरण*: मी तुमच्या निर्णयाची माहिती मंडळाला **देईन**.
- *उदाहरण*: प्रतिवादी दंड **भरेल**.`,
        }
    },
    {
        id: 'should',
        name: 'Should',
        explanation: {
            English: `**1. Advice or Recommendation:** The most common use is to give advice.
- *Example*: You **should** eat more vegetables.
- *Example*: He **should** study for his exam.

**2. Expectation:** To say that something is expected to happen.
- *Example*: The train **should** be here soon.
- *Example*: My package **should** arrive today.`,
            Urdu: `**1. مشورہ یا سفارش:** سب سے عام استعمال مشورہ دینا ہے۔
- *مثال*: آپ کو زیادہ سبزیاں **کھانی چاہئیں**۔
- *مثال*: اسے اپنے امتحان کے لیے **پڑھنا چاہیے**۔

**2. توقع:** یہ کہنے کے لیے کہ کسی چیز کے ہونے کی توقع ہے۔
- *مثال*: ٹرین جلد ہی یہاں **پہنچ جانی چاہیے**۔
- *مثال*: میرا پیکیج آج **پہنچ جانا چاہیے**۔`,
            Marathi: `**१. सल्ला किंवा शिफारस:** सर्वात सामान्य वापर सल्ला देण्यासाठी आहे.
- *उदाहरण*: तुम्ही अधिक भाज्या **खायला हव्यात**.
- *उदाहरण*: त्याने त्याच्या परीक्षेसाठी **अभ्यास करायला हवा**.

**२. अपेक्षा:** काहीतरी घडण्याची अपेक्षा आहे हे सांगण्यासाठी.
- *उदाहरण*: ट्रेन लवकरच येथे **यायला हवी**.
- *उदाहरण*: माझे पॅकेज आज **यायला हवे**.`,
        }
    },
    {
        id: 'must',
        name: 'Must',
        explanation: {
            English: `**1. Strong Obligation or Necessity:** To express that something is necessary, often from the speaker's point of view.
- *Example*: I **must** finish this report by 5 PM. (Internal obligation)
- *Example*: You **must** wear a seatbelt in the car. (Strong rule/law)

**2. Logical Conclusion/Certainty:** To express a strong belief that something is true.
- *Example*: He's been working all day. He **must** be tired.
- *Example*: The lights are off. They **must** not be home.`,
            Urdu: `**1. مضبوط ذمہ داری یا ضرورت:** یہ ظاہر کرنے کے لیے کہ کچھ ضروری ہے، اکثر بولنے والے کے نقطہ نظر سے۔
- *مثال*: مجھے یہ رپورٹ شام 5 بجے تک **ضرور ختم کرنی ہے**۔ (اندرونی ذمہ داری)
- *مثال*: آپ کو کار میں سیٹ بیلٹ **ضرور پہننا ہوگا**۔ (مضبوط اصول/قانون)

**2. منطقی نتیجہ/یقین:** یہ ظاہر کرنے کے لیے کہ کچھ سچ ہے اس پر پختہ یقین ہے۔
- *مثال*: وہ سارا دن کام کر رہا ہے۔ وہ **یقیناً** تھکا ہوا **ہوگا**۔
- *مثال*: بتیاں بند ہیں۔ وہ **یقیناً** گھر پر نہیں **ہوں گے**۔`,
            Marathi: `**१. तीव्र बंधन किंवा गरज:** काहीतरी आवश्यक आहे हे व्यक्त करण्यासाठी, अनेकदा बोलणाऱ्याच्या दृष्टिकोनातून.
- *उदाहरण*: मला हा अहवाल संध्याकाळी ५ वाजेपर्यंत **पूर्ण करायलाच हवा**. (अंतर्गत बंधन)
- *उदाहरण*: तुम्ही गाडीत सीटबेल्ट **घातलाच पाहिजे**. (कडक नियम/कायदा)

**२. तार्किक निष्कर्ष/निश्चितता:** काहीतरी खरे आहे यावर दृढ विश्वास व्यक्त करण्यासाठी.
- *उदाहरण*: तो दिवसभर काम करत आहे. तो **थकलाच असणार**.
- *उदाहरण*: दिवे बंद आहेत. ते घरी **नसावेत**.`,
        }
    }
];

export const causativeVerbs: CausativeVerb[] = [
    {
        id: 'let',
        name: 'Let',
        explanation: {
            English: `**Meaning:** To allow or permit someone to do something.
**Structure:** LET + Person/Thing + Base Form of Verb
- *Example*: My parents **let** me **stay** out late on weekends.
- *Example*: She didn't **let** her son **watch** the scary movie.
- *Example*: **Let** me **know** if you need anything.`,
            Urdu: `**مطلب:** کسی کو کچھ کرنے کی اجازت دینا۔
**ساخت:** LET + شخص/چیز + فعل کی بنیادی شکل
- *مثال*: میرے والدین مجھے ہفتے کے آخر میں دیر تک باہر **رہنے دیتے ہیں**۔
- *مثال*: اس نے اپنے بیٹے کو ڈراؤنی فلم **نہیں دیکھنے دی**۔
- *مثال*: اگر آپ کو کسی چیز کی ضرورت ہو تو مجھے **بتائیں**۔`,
            Marathi: `**अर्थ:** एखाद्याला काहीतरी करण्याची परवानगी देणे.
**रचना:** LET + व्यक्ती/वस्तू + क्रियापदाचे मूळ रूप
- *उदाहरण*: माझे पालक मला आठवड्याच्या शेवटी उशिरापर्यंत बाहेर **थांबू देतात**.
- *उदाहरण*: तिने तिच्या मुलाला भयानक चित्रपट **पाहू दिला नाही**.
- *उदाहरण*: तुम्हाला काही लागले तर मला **कळवा**.`,
        }
    },
    {
        id: 'make',
        name: 'Make',
        explanation: {
            English: `**Meaning:** To force or compel someone to do something.
**Structure:** MAKE + Person + Base Form of Verb
- *Example*: The teacher **made** the students **apologize** for their behavior.
- *Example*: The sad movie **made** me **cry**.
- *Example*: My boss **makes** us **work** hard.`,
            Urdu: `**مطلب:** کسی کو کچھ کرنے پر مجبور کرنا۔
**ساخت:** MAKE + شخص + فعل کی بنیادی شکل
- *مثال*: استاد نے طالب علموں سے ان کے رویے پر **معافی منگوائی**۔
- *مثال*: اداس فلم نے مجھے **رلا دیا**۔
- *مثال*: میرا باس ہم سے سخت **کام کرواتا ہے**۔`,
            Marathi: `**अर्थ:** एखाद्याला काहीतरी करण्यास भाग पाडणे किंवा सक्ती करणे.
**रचना:** MAKE + व्यक्ती + क्रियापदाचे मूळ रूप
- *उदाहरण*: शिक्षकांनी विद्यार्थ्यांना त्यांच्या वागणुकीबद्दल **माफी मागायला लावली**.
- *उदाहरण*: त्या दुःखी चित्रपटाने मला **रडवले**.
- *उदाहरण*: माझे बॉस आमच्याकडून कठोर **काम करून घेतात**.`,
        }
    },
    {
        id: 'have',
        name: 'Have',
        explanation: {
            English: `**Meaning:** To arrange for someone to do something for you (often a professional service).
**Structure:** HAVE + Person + Base Form of Verb
- *Example*: I **had** the mechanic **check** my car.
- *Example*: She **will have** her assistant **call** you to schedule a meeting.
- *Example*: We **have** the gardener **trim** the hedges every month.`,
            Urdu: `**مطلب:** کسی سے اپنے لیے کوئی کام کروانے کا انتظام کرنا (اکثر پیشہ ورانہ خدمت)۔
**ساخت:** HAVE + شخص + فعل کی بنیادی شکل
- *مثال*: میں نے مکینک سے اپنی کار **چیک کروائی**۔
- *مثال*: وہ میٹنگ کا وقت طے کرنے کے لیے اپنے اسسٹنٹ سے آپ کو **کال کروائے گی**۔
- *مثال*: ہم ہر مہینے مالی سے جھاڑیاں **ترشواتے ہیں**۔`,
            Marathi: `**अर्थ:** एखाद्याकडून तुमच्यासाठी काहीतरी करून घेण्याची व्यवस्था करणे (अनेकदा व्यावसायिक सेवा).
**रचना:** HAVE + व्यक्ती + क्रियापदाचे मूळ रूप
- *उदाहरण*: मी मेकॅनिककडून माझी गाडी **तपासून घेतली**.
- *उदाहरण*: ती मीटिंगची वेळ ठरवण्यासाठी तिच्या सहाय्यकाला तुम्हाला **कॉल करायला लावेल**.
- *उदाहरण*: आम्ही दर महिन्याला माळ्याकडून झुडपे **कापून घेतो**.`,
        }
    },
    {
        id: 'get',
        name: 'Get',
        explanation: {
            English: `**Meaning:** To persuade or convince someone to do something.
**Structure:** GET + Person + TO + Base Form of Verb (Infinitive)
- *Example*: I **got** my friend **to help** me move the furniture.
- *Example*: How can we **get** all employees **to attend** the training?
- *Example*: She **got** her brother **to lend** her his car.`,
            Urdu: `**مطلب:** کسی کو کچھ کرنے کے لیے راضی کرنا یا قائل کرنا۔
**ساخت:** GET + شخص + TO + فعل کی بنیادی شکل (Infinitive)
- *مثال*: میں نے اپنے دوست کو فرنیچر منتقل کرنے میں میری **مدد کرنے کے لیے راضی کیا**۔
- *مثال*: ہم تمام ملازمین کو تربیت میں **شامل ہونے کے لیے کیسے راضی کر سکتے ہیں**؟
- *مثال*: اس نے اپنے بھائی کو اپنی کار **ادھار دینے کے لیے راضی کر لیا**۔`,
            Marathi: `**अर्थ:** एखाद्याला काहीतरी करण्यास पटवणे किंवा मनवणे.
**रचना:** GET + व्यक्ती + TO + क्रियापदाचे मूळ रूप (Infinitive)
- *उदाहरण*: मी माझ्या मित्राला फर्निचर हलवण्यासाठी **मदत करायला लावले**.
- *उदाहरण*: आपण सर्व कर्मचाऱ्याना प्रशिक्षणास **उपस्थित राहण्यासाठी कसे तयार करू शकतो**?
- *उदाहरण*: तिने तिच्या भावाला तिची गाडी **उधार द्यायला लावली**.`,
        }
    },
    {
        id: 'help',
        name: 'Help',
        explanation: {
            English: `**Meaning:** To assist someone in doing something.
**Structure:** HELP + Person + (TO) + Base Form of Verb (Both with and without 'to' are correct)
- *Example*: He **helped** me **(to) carry** the boxes.
- *Example*: Reading before bed **helps** me **(to) relax**.
- *Example*: Can you **help** me **find** my keys?`,
            Urdu: `**مطلب:** کسی کی کچھ کرنے میں مدد کرنا۔
**ساخت:** HELP + شخص + (TO) + فعل کی بنیادی شکل ('to' کے ساتھ اور بغیر دونوں صحیح ہیں)
- *مثال*: اس نے ڈبے **اٹھانے میں** میری **مدد کی**۔
- *مثال*: سونے سے پہلے پڑھنا مجھے **آرام کرنے میں مدد کرتا ہے**۔
- *مثال*: کیا آپ میری چابیاں **ڈھونڈنے میں** میری **مدد کر سکتے ہیں**؟`,
            Marathi: `**अर्थ:** एखाद्याला काहीतरी करण्यास मदत करणे.
**रचना:** HELP + व्यक्ती + (TO) + क्रियापदाचे मूळ रूप ('to' सह आणि 'to' शिवाय दोन्ही बरोबर आहेत)
- *उदाहरण*: त्याने मला बॉक्स **उचलण्यास मदत केली**.
- *उदाहरण*: झोपण्यापूर्वी वाचणे मला **आराम करण्यास मदत करते**.
- *उदाहरण*: तुम्ही मला माझ्या चाव्या **शोधण्यात मदत करू शकता का**?`,
        }
    }
];

export const chapterExplanations: { [key: string]: Explanation } = {
    'tenses': {
        English: `Tenses are a category in grammar that express time reference. The main tenses are Present, Past, and Future. Each of these tenses can take four aspects: simple, continuous (or progressive), perfect, and perfect continuous.
        
1.  **Present Tense**: Refers to the present time.
    -   *Example*: She **sings** a song. (Present Simple)

2.  **Past Tense**: Refers to the past time.
    -   *Example*: She **sang** a song. (Past Simple)

3.  **Future Tense**: Refers to the future time.
    -   *Example*: She **will sing** a song. (Future Simple)

Understanding tenses is crucial for forming correct sentences and conveying the intended meaning.`,
        Urdu: `Tenses گرامر میں ایک ایسی کیٹیگری ہیں جو وقت کا حوالہ دیتی ہیں۔ اہم زمانے حال (Present)، ماضی (Past)، اور مستقبل (Future) ہیں۔ ان میں سے ہر زمانہ چار پہلو لے सकता ہے: simple, continuous (یا progressive), perfect, and perfect continuous۔
        
1.  **زمانۂ حال (Present Tense)**: موجودہ وقت کا حوالہ دیتا ہے۔
    -   *مثال*: وہ گانا **گاتی ہے**۔ (Present Simple)

2.  **زمانۂ ماضی (Past Tense)**: گزرے ہوئے وقت کا حوالہ دیتا ہے۔
    -   *مثال*: اس نے گانا **گایا**۔ (Past Simple)

3.  **زمانۂ مستقبل (Future Tense)**: آنے والے وقت کا حوالہ دیتا ہے۔
    -   *مثال*: وہ گانا **گائے گی**۔ (Future Simple)

صحیح جملے بنانے اور مطلوبہ معنی پہنچانے کے لیے زمانوں کو سمجھنا بہت ضروری ہے۔`,
        Marathi: `काळ (Tenses) हे व्याकरणात एक अशी श्रेणी आहे जी वेळेचा संदर्भ व्यक्त करते. मुख्य काळ म्हणजे वर्तमान (Present), भूतकाळ (Past) आणि भविष्यकाळ (Future). या प्रत्येक काळाचे चार प्रकार असू शकतात: simple, continuous (किंवा progressive), perfect, आणि perfect continuous.
        
1.  **वर्तमान काळ (Present Tense)**: सध्याच्या वेळेचा संदर्भ देतो.
    -   *उदाहरण*: ती गाणे **गाते**. (Present Simple)

2.  **भूतकाळ (Past Tense)**: होऊन गेलेल्या वेळेचा संदर्भ देतो.
    -   *उदाहरण*: तिने गाणे **गायले**. (Past Simple)

3.  **भविष्यकाळ (Future Tense)**: येणाऱ्या वेळेचा संदर्भ देतो.
    -   *उदाहरण*: ती गाणे **गाईल**. (Future Simple)

योग्य वाक्ये तयार करण्यासाठी आणि अपेक्षित अर्थ पोहोचवण्यासाठी काळ समजून घेणे अत्यंत महत्त्वाचे आहे.`
    },
    'present-simple': {
        English: `The Present Simple tense is one of the most fundamental tenses in English. We use it to talk about things that are generally true, habits, and fixed schedules.

1.  **General Truths & Facts**: Used for universal facts that do not change.
    -   *Example*: The Earth **revolves** around the Sun.
    -   *Example*: Water **boils** at 100 degrees Celsius.

2.  **Habits & Routines**: Describes actions that happen regularly.
    -   *Example*: I **wake up** at 7 AM every day.
    -   *Example*: She **goes** to the library on weekends.

3.  **Fixed Schedules & Timetables**: Used for future events that are part of an official schedule.
    -   *Example*: The train **leaves** at 5 PM.
    -   *Example*: Our flight **departs** from Gate 3.

**Forming the Present Simple:**
-   For I, you, we, they: Use the base form of the verb (e.g., "I walk," "they play").
-   For he, she, it: Add -s or -es to the base verb (e.g., "he walks," "she plays").`,
        Urdu: `Present Simple زمانہ حال کا سب سے بنیادی زمانہ ہے۔ ہم اسے عام طور پر سچی باتوں، عادات اور مقررہ نظام الاوقات کے بارے میں بات کرنے کے لیے استعمال کرتے ہیں۔

1.  **عمومی سچائیاں اور حقائق**: آفاقی حقائق کے لیے استعمال ہوتا ہے جو تبدیل نہیں ہوتے۔
    -   *مثال*: زمین سورج کے گرد **گھومتی ہے**۔
    -   *مثال*: پانی 100 ڈگری سیلسیس پر **ابلتا ہے**۔

2.  **عادات اور معمولات**: ان کاموں کو بیان کرتا ہے جو باقاعدگی سے ہوتے ہیں۔
    -   *مثال*: میں ہر روز صبح 7 بجے **اٹھتا ہوں**۔
    -   *مثال*: وہ ہفتے کے آخر میں لائبریری **جاتی ہے**۔

3.  **مقررہ نظام الاوقات اور ٹائم ٹیبلز**: مستقبل کے ان واقعات کے لیے استعمال ہوتا ہے جو کسی سرکاری شیڈول کا حصہ ہیں۔
    -   *مثال*: ٹرین شام 5 بجے **روانہ ہوتی ہے**۔
    -   *مثال*: ہماری پرواز گیٹ 3 سے **روانہ ہوگی**۔

**Present Simple بنانے کا طریقہ:**
-   I, you, we, they کے لیے: فعل کی بنیادی شکل استعمال کریں (جیسے "I walk," "they play")۔
-   he, she, it کے لیے: بنیادی فعل میں -s یا -es کا اضافہ کریں (جیسے "he walks," "she plays")۔`,
        Marathi: `Present Simple टेन्स इंग्रजीतील सर्वात मूलभूत काळांपैकी एक आहे. आपण याचा उपयोग सामान्यतः सत्य असलेल्या गोष्टी, सवयी आणि निश्चित वेळापत्रकांसाठी करतो.

1.  **सामान्य सत्य आणि तथ्ये**: वैश्विक सत्यांसाठी वापरले जाते जे बदलत नाहीत.
    -   *उदाहरण*: पृथ्वी सूर्याभोवती **फिरते**.
    -   *उदाहरण*: पाणी 100 अंश सेल्सिअसवर **उकळते**.

2.  **सवयी आणि दिनचर्या**: नियमितपणे होणाऱ्या क्रियांचे वर्णन करते.
    -   *उदाहरण*: मी दररोज सकाळी ७ वाजता **उठतो**.
    -   *उदाहरण*: ती आठवड्याच्या शेवटी ग्रंथालयात **जाते**.

3.  **निश्चित वेळापत्रक**: भविष्यातील अशा घटनांसाठी वापरले जाते जे अधिकृत वेळापत्रकाचा भाग आहेत.
    -   *उदाहरण*: ट्रेन संध्याकाळी ५ वाजता **सुटते**.
    -   *उदाहरण*: आमचे विमान गेट ३ वरून **निघेल**.

**Present Simple तयार करण्याची पद्धत:**
-   I, you, we, they साठी: क्रियापदाचे मूळ रूप वापरा (उदा. "I walk," "they play").
-   he, she, it साठी: मूळ क्रियापदात -s किंवा -es जोडा (उदा. "he walks," "she plays").`
    },
    'present-continuous': {
        English: `The Present Continuous tense (also called Present Progressive) is used to talk about actions that are happening at the moment of speaking or are in progress around the present time.

1.  **Actions Happening Now**: Describes an action that is in progress at the exact moment of speaking.
    -   *Example*: You **are learning** English now.
    -   *Example*: She **is cooking** dinner.

2.  **Temporary Situations**: Describes an action that is happening for a limited period of time.
    -   *Example*: I **am living** in London for a few months.
    -   *Example*: He **is working** on a new project this week.

3.  **Future Plans**: Used for definite arrangements in the near future.
    -   *Example*: We **are meeting** them tomorrow.
    -   *Example*: I **am going** to the cinema tonight.

**Forming the Present Continuous:**
-   Structure: subject + am/is/are + verb-ing.
    -   *Example*: I **am reading**.
    -   *Example*: He **is playing**.
    -   *Example*: They **are sleeping**.`,
        Urdu: `Present Continuous زمانہ (جسے Present Progressive بھی کہا جاتا ہے) ان کاموں کے بارے میں بات کرنے کے لیے استعمال ہوتا ہے جو بولنے کے وقت ہو رہے ہیں یا موجودہ وقت کے آس پاس جاری ہیں۔

1.  **ابھی ہونے والے کام**: اس کام کی وضاحت کرتا ہے جو بولنے کے عین وقت پر جاری ہے۔
    -   *مثال*: آپ اب انگریزی **سیکھ रहे ہیں**۔
    -   *مثال*: وہ رات کا کھانا **پکا رہی ہے**۔

2.  **عارضی صورتحال**: اس کام کی وضاحت کرتا ہے جو محدود مدت کے لیے ہو رہا ہے۔
    -   *مثال*: میں کچھ مہینوں کے لیے لندن میں **رہ رہا ہوں**۔
    -   *مثال*: وہ اس ہفتے ایک نئے پروجیکٹ پر **کام کر رہا ہے**۔

3.  **مستقبل کے منصوبے**: مستقبل قریب میں یقینی انتظامات کے لیے استعمال ہوتا ہے۔
    -   *مثال*: ہم کل ان سے **مل رہے ہیں**۔
    -   *مثال*: میں آج رات سینما **جا رہا ہوں**۔

**Present Continuous بنانے کا طریقہ:**
-   ساخت: subject + am/is/are + فعل-ing.
    -   *مثال*: میں **پڑھ رہا ہوں**۔
    -   *مثال*: وہ **کھیل رہا ہے**۔
    -   *مثال*: وہ **سو رہے ہیں**۔`,
        Marathi: `Present Continuous काळ (ज्याला Present Progressive असेही म्हणतात) बोलण्याच्या क्षणी घडणाऱ्या किंवा सध्याच्या वेळेच्या आसपास चालू असलेल्या क्रियांबद्दल बोलण्यासाठी वापरला जातो.

1.  **आता घडणाऱ्या क्रिया**: बोलण्याच्या अचूक क्षणी चालू असलेल्या क्रियेचे वर्णन करते.
    -   *उदाहरण*: तुम्ही आता इंग्रजी **शिकत आहात**.
    -   *उदाहरण*: ती रात्रीचे जेवण **बनवत आहे**.

2.  **तात्पुरती परिस्थिती**: मर्यादित कालावधीसाठी घडणाऱ्या क्रियेचे वर्णन करते.
    -   *उदाहरण*: मी काही महिन्यांसाठी लंडनमध्ये **राहत आहे**.
    -   *उदाहरण*: तो या आठवड्यात एका नवीन प्रकल्पावर **काम करत आहे**.

3.  **भविष्यातील योजना**: नजीकच्या भविष्यातील निश्चित व्यवस्थांसाठी वापरले जाते.
    -   *उदाहरण*: आम्ही उद्या त्यांना **भेटत आहोत**.
    -   *उदाहरण*: मी आज रात्री चित्रपटाला **जात आहे**.

**Present Continuous तयार करण्याची पद्धत:**
-   रचना: subject + am/is/are + verb-ing.
    -   *उदाहरण*: मी **वाचत आहे**.
    -   *उदाहरण*: तो **खेळत आहे**.
    -   *उदाहरण*: ते **झोपत आहेत**.`
    },
    'present-perfect': {
        English: `The Present Perfect tense is used to talk about actions that happened at an unspecified time in the past, or actions that started in the past and continue to the present.

1.  **Past Actions, Present Result**: The action happened in the past, but its result is important in the present.
    -   *Example*: I **have lost** my keys. (The result is I can't get into my house now).
    -   *Example*: She **has finished** her homework. (The result is she is free now).

2.  **Life Experiences**: To talk about experiences or things you have or have not done in your life.
    -   *Example*: I **have been** to Paris.
    -   *Example*: He **has never eaten** sushi.

3.  **Unfinished Time Period**: Used with words like 'today', 'this week', 'this year' to talk about actions in a period that is not over yet.
    -   *Example*: We **have seen** two movies this week.

**Forming the Present Perfect:**
-   Structure: subject + have/has + past participle (verb 3rd form).
    -   *Example*: I **have seen** that movie.
    -   *Example*: She **has lived** here for three years.`,
        Urdu: `Present Perfect زمانہ ان کاموں کے بارے میں بات کرنے کے لیے استعمال ہوتا ہے جو ماضی میں کسی غیر متعین وقت پر ہوئے، یا وہ کام جو ماضی میں شروع ہوئے اور حال تک جاری ہیں۔

1.  **ماضی کے کام، موجودہ نتیجہ**: کام ماضی میں ہوا، لیکن اس کا نتیجہ حال میں اہم ہے۔
    -   *مثال*: میں نے اپنی چابیاں **کھو دی ہیں**۔ (نتیجہ یہ ہے کہ میں اب اپنے گھر میں داخل نہیں ہو سکتا)۔
    -   *مثال*: اس نے اپنا ہوم ورک **ختم کر لیا ہے**۔ (نتیجہ یہ ہے کہ وہ اب فارغ ہے)۔

2.  **زندگی کے تجربات**: اپنی زندگی میں کیے گئے یا نہ کیے گئے تجربات یا چیزوں کے بارے میں بات کرنے کے لیے۔
    -   *مثال*: میں پیرس **گیا ہوں**۔
    -   *مثال*: اس نے کبھی سوشی **نہیں کھائی ہے**۔

3.  **نامکمل وقت کی مدت**: 'آج'، 'اس ہفتے'، 'اس سال' جیسے الفاظ کے ساتھ ایسے کاموں کے بارے میں بات کرنے کے لیے استعمال ہوتا ہے جو ابھی ختم نہیں ہوئے ہیں۔
    -   *مثال*: ہم نے اس ہفتے دو فلمیں **دیکھی ہیں**۔

**Present Perfect بنانے کا طریقہ:**
-   ساخت: subject + have/has + past participle (فعل کی تیسری شکل)۔
    -   *مثال*: میں نے وہ فلم **دیکھی ہے**۔
    -   *مثال*: وہ یہاں تین سال سے **رہی ہے**۔`,
        Marathi: `Present Perfect काळ हा भूतकाळात एका अनिर्दिष्ट वेळी घडलेल्या क्रियांबद्दल किंवा भूतकाळात सुरू होऊन वर्तमानात चालू असलेल्या क्रियांबद्दल बोलण्यासाठी वापरला जातो.

1.  **भूतकाळातील क्रिया, वर्तमान परिणाम**: क्रिया भूतकाळात घडली, परंतु तिचा परिणाम वर्तमानात महत्त्वाचा आहे.
    -   *उदाहरण*: मी माझ्या चाव्या **हरवल्या आहेत**. (परिणाम असा आहे की मी आता माझ्या घरात जाऊ शकत नाही).
    -   *उदाहरण*: तिने तिचा गृहपाठ **पूर्ण केला आहे**. (परिणाम असा आहे की ती आता मोकळी आहे).

2.  **आयुष्यातील अनुभव**: तुमच्या आयुष्यात तुम्ही केलेल्या किंवा न केलेल्या अनुभवांबद्दल बोलण्यासाठी.
    -   *उदाहरण*: मी पॅरिसला **गेलो आहे**.
    -   *उदाहरण*: त्याने कधीही सुशी **खाल्ली नाहीये**.

3.  **अपूर्ण कालावधी**: 'आज', 'या आठवड्यात', 'या वर्षी' यांसारख्या शब्दांसह अद्याप संपलेल्या नसलेल्या कालावधीतील क्रियांसाठी वापरला जातो.
    -   *उदाहरण*: आम्ही या आठवड्यात दोन चित्रपट **पाहिले आहेत**.

**Present Perfect तयार करण्याची पद्धत:**
-   रचना: subject + have/has + past participle (क्रियापदाचे तिसरे रूप).
    -   *उदाहरण*: मी तो चित्रपट **पाहिला आहे**.
    -   *उदाहरण*: ती येथे तीन वर्षांपासून **राहिली आहे**.`
    },
    'past-simple': {
        English: `The Past Simple tense is used to talk about completed actions in the past. The time of the action is usually specified.

1.  **Completed Actions in the Past**: Describes an action that started and finished at a specific time in the past.
    -   *Example*: We **visited** our grandparents last weekend.
    -   *Example*: He **bought** a new car yesterday.

2.  **A Series of Completed Actions**: To list a sequence of actions that happened one after another in the past.
    -   *Example*: She **woke up**, **brushed** her teeth, and **had** breakfast.

3.  **Past Habits**: Can be used to talk about habits or repeated actions that are now over.
    -   *Example*: I **played** the piano when I was a child.

**Forming the Past Simple:**
-   **Regular Verbs**: Add -ed to the base form (e.g., walk -> walked, play -> played).
-   **Irregular Verbs**: Have a unique past tense form that must be memorized (e.g., go -> went, see -> saw).
    -   *Example*: I **went** to the store.
    -   *Example*: They **saw** the new movie.`,
        Urdu: `Past Simple زمانہ ماضی میں مکمل ہونے والے کاموں کے بارے میں بات کرنے کے لیے استعمال ہوتا ہے۔ کام کا وقت عام طور پر بتایا جاتا ہے۔

1.  **ماضی میں مکمل ہونے والے کام**: اس کام کی وضاحت کرتا ہے جو ماضی میں ایک مخصوص وقت پر شروع اور ختم ہوا۔
    -   *مثال*: ہم نے پچھلے ہفتے کے آخر میں اپنے دادا دادی سے **ملاقات کی**۔
    -   *مثال*: اس نے کل ایک نئی کار **خریدی**۔

2.  **مکمل کاموں کا سلسلہ**: ماضی میں یکے بعد دیگرے ہونے والے کاموں کی فہرست بنانے کے لیے۔
    -   *مثال*: وہ **اٹھی**، دانت **صاف کیے**، اور ناشتہ **کیا**۔

3.  **ماضی کی عادات**: ان عادات یا بار بار ہونے والے کاموں کے بارے میں بات کرنے کے لیے استعمال کیا جا सकता ہے جو اب ختم ہو چکے ہیں۔
    -   *مثال*: جب میں بچہ تھا تو میں پیانو **بجاتا تھا**۔

**Past Simple بنانے کا طریقہ:**
-   **باقاعدہ فعل (Regular Verbs)**: بنیادی شکل میں -ed کا اضافہ کریں (جیسے walk -> walked, play -> played)۔
-   **بے قاعدہ فعل (Irregular Verbs)**: ان کی ماضی کی ایک منفرد شکل ہوتی ہے جسے یاد کرنا پڑتا ہے (جیسے go -> went, see -> saw)۔
    -   *مثال*: میں دکان پر **گیا**۔
    -   *مثال*: انہوں نے نئی فلم **دیکھی**۔`,
        Marathi: `Past Simple काळ भूतकाळात पूर्ण झालेल्या क्रियांबद्दल बोलण्यासाठी वापरला जातो. क्रियेची वेळ सहसा निर्दिष्ट केली जाते.

1.  **भूतकाळात पूर्ण झालेल्या क्रिया**: भूतकाळात एका विशिष्ट वेळी सुरू झालेल्या आणि संपलेल्या क्रियेचे वर्णन करते.
    -   *उदाहरण*: आम्ही गेल्या आठवड्याच्या शेवटी आमच्या आजी-आजोबांना **भेट दिली**.
    -   *उदाहरण*: त्याने काल एक नवीन कार **खरेदी केली**.

2.  **पूर्ण झालेल्या क्रियांची मालिका**: भूतकाळात एकापाठोपाठ एक घडलेल्या क्रियांची यादी करण्यासाठी.
    -   *उदाहरण*: ती **उठली**, दात **घासले**, आणि नाश्ता **केला**.

3.  **भूतकाळातील सवयी**: आता संपलेल्या सवयी किंवा वारंवार होणाऱ्या क्रियांबद्दल बोलण्यासाठी वापरले जाऊ शकते.
    -   *उदाहरण*: मी लहानपणी पियानो **वाजवायचो**.

**Past Simple तयार करण्याची पद्धत:**
-   **Regular Verbs**: मूळ रूपात -ed जोडा (उदा. walk -> walked, play -> played).
-   **Irregular Verbs**: यांचे एक विशिष्ट भूतकाळाचे रूप असते जे लक्षात ठेवावे लागते (उदा. go -> went, see -> saw).
    -   *उदाहरण*: मी दुकानात **गेलो**.
    -   *उदाहरण*: त्यांनी नवीन चित्रपट **पाहिला**.`
    },
     'modal-verbs': {
        English: `Modal verbs are special verbs that are used to express ability, possibility, permission, or obligation. Common modal verbs include **can, could, may, might, must, shall, should, will, and would**.

- **Can** is used to express ability or permission. (*I can speak English.*)
- **Could** is used for past ability, polite requests, or possibility. (*I could swim when I was young.*)
- **May** is used for formal permission or possibility. (*May I come in?*)
- **Might** is used for a weaker possibility. (*It might rain tomorrow.*)
- **Must** is used for strong obligation or logical certainty. (*You must wear a helmet.*)
- **Shall** is used for suggestions or formal future. (*Shall we go now?*)
- **Should** is used for advice. (*You should see a doctor.*)
- **Will** is used for future actions or promises. (*I will help you.*)
- **Would** is used for polite requests, hypothetical situations, or past habits. (*Would you like some tea?*)`,
        Urdu: `Modal verbs خاص فعل ہیں جو قابلیت، امکان، اجازت، یا ذمہ داری کو ظاہر کرنے کے لیے استعمال ہوتے ہیں۔ عام modal verbs میں **can, could, may, might, must, shall, should, will, and would** شامل ہیں۔

- **Can** قابلیت یا اجازت کے اظہار کے لیے استعمال ہوتا ہے۔ (*میں انگریزی بول سکتا ہوں۔*)
- **Could** ماضی کی قابلیت، شائستہ درخواستوں، یا امکان کے لیے استعمال ہوتا ہے۔ (*جب میں جوان تھا تو میں تیر سکتا تھا۔*)
- **May** رسمی اجازت یا امکان کے لیے استعمال ہوتا ہے۔ (*کیا میں اندر آ سکتا ہوں؟*)
- **Might** کمزور امکان کے لیے استعمال ہوتا ہے۔ (*کل بارش ہو سکتی ہے۔*)
- **Must** مضبوط ذمہ داری یا منطقی یقین کے لیے استعمال ہوتا ہے۔ (*آپ کو ہیلمٹ ضرور پہننا چاہیے۔*)
- **Shall** تجاویز یا رسمی مستقبل کے لیے استعمال ہوتا ہے۔ (*کیا ہم اب چلیں؟*)
- **Should** مشورے کے لیے استعمال ہوتا ہے۔ (*آپ کو ڈاکٹر سے ملنا چاہیے۔*)
- **Will** مستقبل کے اعمال یا وعدوں کے لیے استعمال ہوتا ہے۔ (*میں آپ کی مدد کروں گا۔*)
- **Would** شائستہ درخواستوں، فرضی صورتحال، یا ماضی کی عادات کے لیے استعمال ہوتا ہے۔ (*کیا آپ چائے لیں گے؟*)`,
        Marathi: `Modal verbs ही विशेष क्रियापदे आहेत जी क्षमता, शक्यता, परवानगी किंवा बंधन व्यक्त करण्यासाठी वापरली जातात. सामान्य modal verbs मध्ये **can, could, may, might, must, shall, should, will, आणि would** यांचा समावेश होतो.

- **Can** क्षमता किंवा परवानगी व्यक्त करण्यासाठी वापरले जाते. (*मी इंग्रजी बोलू शकतो.*)
- **Could** भूतकाळातील क्षमता, विनम्र विनंत्या किंवा शक्यतेसाठी वापरले जाते. (*मी लहान असताना पोहू शकत होतो.*)
- **May** औपचारिक परवानगी किंवा शक्यतेसाठी वापरले जाते. (*मी आत येऊ का?*)
- **Might** कमकुवत शक्यतेसाठी वापरले जाते. (*उद्या पाऊस पडू शकतो.*)
- **Must** तीव्र बंधन किंवा तार्किक निश्चिततेसाठी वापरले जाते. (*तुम्ही हेल्मेट घातलेच पाहिजे.*)
- **Shall** सूचना किंवा औपचारिक भविष्यासाठी वापरले जाते. (*आपण आता जाऊया का?*)
- **Should** सल्ल्यासाठी वापरले जाते. (*तुम्ही डॉक्टरांना भेटायला हवे.*)
- **Will** भविष्यातील कृती किंवा वचनांसाठी वापरले जाते. (*मी तुला मदत करेन.*)
- **Would** विनम्र विनंत्या, काल्पनिक परिस्थिती किंवा भूतकाळातील सवयींसाठी वापरले जाते. (*तुम्हाला चहा आवडेल का?*)`
    },
    'causative-verbs': {
        English: `Causative verbs are verbs used to indicate that one person or thing causes another person or thing to do something. The main causative verbs are **Let, Make, Have, Get, and Help**.

- **Let** means to allow or permit. (*My mom let me go to the party.*)
- **Make** means to force or compel. (*The movie made me cry.*)
- **Have** means to arrange for someone to do something. (*I had the mechanic fix my car.*)
- **Get** means to persuade or convince. (*I got him to do my homework.*)
- **Help** means to assist someone. (*She helped me (to) finish the project.*)`,
        Urdu: `Causative verbs وہ فعل ہیں جو یہ ظاہر کرنے کے لیے استعمال ہوتے ہیں کہ ایک شخص یا چیز دوسرے شخص یا چیز کو کچھ کرنے کا سبب بنتی ہے۔ اہم causative verbs **Let, Make, Have, Get, اور Help** ہیں۔

- **Let** کا مطلب ہے اجازت دینا۔ (*میری ماں نے مجھے پارٹی میں جانے دیا۔*)
- **Make** کا مطلب ہے مجبور کرنا۔ (*فلم نے مجھے رلا دیا۔*)
- **Have** کا مطلب ہے کسی سے کوئی کام کروانے کا انتظام کرنا۔ (*میں نے مکینک سے اپنی کار ٹھیک کروائی۔*)
- **Get** کا مطلب ہے راضی کرنا یا قائل کرنا۔ (*میں نے اس سے اپنا ہوم ورک کروا لیا۔*)
- **Help** کا مطلب ہے کسی کی مدد کرنا۔ (*اس نے پروجیکٹ ختم کرنے میں میری مدد کی۔*)`,
        Marathi: `Causative verbs ही क्रियापदे आहेत जी दर्शवतात की एक व्यक्ती किंवा वस्तू दुसऱ्या व्यक्तीला किंवा वस्तूला काहीतरी करण्यास प्रवृत्त करते. मुख्य causative verbs **Let, Make, Have, Get, आणि Help** आहेत.

- **Let** म्हणजे परवानगी देणे. (*माझ्या आईने मला पार्टीत जाऊ दिले.*)
- **Make** म्हणजे सक्ती करणे किंवा भाग पाडणे. (*चित्रपटाने मला रडवले.*)
- **Have** म्हणजे एखाद्याकडून काहीतरी करून घेण्याची व्यवस्था करणे. (*मी मेकॅनिककडून माझी गाडी दुरुस्त करून घेतली.*)
- **Get** म्हणजे पटवणे किंवा मनवणे. (*मी त्याला माझा गृहपाठ करायला लावला.*)
- **Help** म्हणजे एखाद्याला मदत करणे. (*तिने मला प्रकल्प पूर्ण करण्यास मदत केली.*)`
    },
    'nouns': {
        English: `A Noun is a word that represents a person, place, thing, or idea. Nouns are fundamental building blocks of sentences.

**Types of Nouns:**

1.  **Proper Nouns**: Specific names of people, places, or organizations. They always start with a capital letter.
    -   *Examples*: **John**, **London**, **Google**.

2.  **Common Nouns**: General names for people, places, things, or ideas.
    -   *Examples*: **man**, **city**, **company**.

3.  **Concrete Nouns**: Nouns that can be perceived through the five senses (sight, sound, smell, taste, touch).
    -   *Examples*: **table**, **music**, **flower**.

4.  **Abstract Nouns**: Nouns that represent ideas, qualities, or states that cannot be perceived by the senses.
    -   *Examples*: **love**, **courage**, **happiness**.

5.  **Countable Nouns**: Nouns that can be counted and have both singular and plural forms.
    -   *Examples*: one **book**, two **books**.

6.  **Uncountable Nouns**: Nouns that cannot be counted and usually do not have a plural form.
    -   *Examples*: **water**, **information**, **advice**.

7.  **Collective Nouns**: A word that refers to a group of people or things.
    -   *Examples*: **team**, **family**, **flock**.`,
        Urdu: `اسم (Noun) وہ لفظ ہے جو کسی شخص، جگہ، چیز، یا خیال کی نمائندگی کرتا ہے۔ اسم جملوں کے بنیادی تعمیراتی بلاکس ہیں۔

**اسم کی اقسام:**

1.  **اسم معرفہ (Proper Nouns)**: لوگوں، جگہوں، یا تنظیموں کے مخصوص نام۔ یہ ہمیشہ بڑے حرف سے شروع ہوتے ہیں۔
    -   *مثالیں*: **جان**، **لندن**، **گوگل**۔

2.  **اسم نکرہ (Common Nouns)**: لوگوں، جگہوں، چیزوں، یا خیالات کے عمومی نام۔
    -   *مثالیں*: **آدمی**، **شہر**، **کمپنی**۔

3.  **اسم ٹھوس (Concrete Nouns)**: وہ اسم جنہیں پانچ حواس (نظر، آواز، بو، ذائقہ، لمس) سے محسوس کیا جا سکے۔
    -   *مثالیں*: **میز**، **موسیقی**، **پھول**۔

4.  **اسم مجرد (Abstract Nouns)**: وہ اسم جو ایسے خیالات، خصوصیات، یا حالتوں کی نمائندگی کرتے ہیں جنہیں حواس سے محسوس نہیں کیا جا سکتا۔
    -   *مثالیں*: **محبت**، **ہمت**، **خوشی**۔

5.  **قابل شمار اسم (Countable Nouns)**: وہ اسم جنہیں گنا جا سکتا ہے اور ان کی واحد اور جمع دونوں شکلیں ہوتی ہیں۔
    -   *مثالیں*: ایک **کتاب**، دو **کتابیں**۔

6.  **ناقابل شمار اسم (Uncountable Nouns)**: وہ اسم جنہیں گنا نہیں جا सकता اور عام طور پر ان کی جمع شکل نہیں ہوتی۔
    -   *مثالیں*: **پانی**، **معلومات**، **مشورہ**۔

7.  **اسم جمع (Collective Nouns)**: ایک لفظ جو لوگوں یا چیزوں کے گروہ کا حوالہ دیتا ہے۔
    -   *مثالیں*: **ٹیم**، **خاندان**، **ریوڑ**۔`,
        Marathi: `नाम (Noun) हा एक शब्द आहे जो व्यक्ती, स्थान, वस्तू किंवा कल्पना दर्शवतो. नाम वाक्यांचे मूलभूत घटक आहेत.

**नामांचे प्रकार:**

1.  **विशेष नाम (Proper Nouns)**: व्यक्ती, स्थळे किंवा संस्थांची विशिष्ट नावे. ते नेहमी मोठ्या अक्षराने सुरू होतात.
    -   *उदाहरणे*: **जॉन**, **लंडन**, **गुगल**.

2.  **सामान्य नाम (Common Nouns)**: व्यक्ती, स्थळे, वस्तू किंवा कल्पनांसाठी सामान्य नावे.
    -   *उदाहरणे*: **माणूस**, **शहर**, **कंपनी**.

3.  **मूर्त नाम (Concrete Nouns)**: अशी नामे जी पाच इंद्रियांद्वारे (दृष्टी, ध्वनी, गंध, चव, स्पर्श) ओळखली जाऊ शकतात.
    -   *उदाहरणे*: **टेबल**, **संगीत**, **फूल**.

4.  **भाववाचक नाम (Abstract Nouns)**: अशी नामे जी इंद्रियांनी ओळखल्या जाऊ न शकणाऱ्या कल्पना, गुण किंवा अवस्था दर्शवतात.
    -   *उदाहरणे*: **प्रेम**, **धैर्य**, **आनंद**.

5.  **गणनीय नाम (Countable Nouns)**: अशी नामे जी मोजली जाऊ शकतात आणि त्यांची एकवचनी आणि अनेकवचनी दोन्ही रूपे असतात.
    -   *उदाहरणे*: एक **पुस्तक**, दोन **पुस्तके**.

6.  **अगणनीय नाम (Uncountable Nouns)**: अशी नामे जी मोजली जाऊ शकत नाहीत आणि सामान्यतः त्यांचे अनेकवचनी रूप नसते.
    -   *उदाहरणे*: **पाणी**, **माहिती**, **सल्ला**.

7.  **समूहवाचक नाम (Collective Nouns)**: एक शब्द जो लोकांच्या किंवा वस्तूंच्या गटाचा संदर्भ देतो.
    -   *उदाहरणे*: **संघ**, **कुटुंब**, **कळप**.`
    },
    'verbs': {
        English: `A Verb is a word that describes an action, occurrence, or state of being. It is the heart of a sentence.

**Types of Verbs:**

1.  **Action Verbs (Dynamic Verbs)**: Show an action that someone or something is doing.
    -   *Examples*: **run**, **jump**, **think**, **sing**.
    -   *Sentence*: The dog **chased** the ball.

2.  **Stative Verbs**: Describe a state, condition, or feeling, not an action. They are not usually used in continuous tenses.
    -   *Examples*: **be**, **seem**, **love**, **own**, **believe**.
    -   *Sentence*: She **knows** the answer. (NOT: She is knowing the answer.)

3.  **Linking Verbs**: Connect the subject of a sentence to a noun or adjective that describes it. They do not show action.
    -   *Examples*: **be** (is, am, are, was, were), **become**, **seem**, **appear**, **feel**.
    -   *Sentence*: He **is** a doctor. The soup **tastes** good.

4.  **Auxiliary Verbs (Helping Verbs)**: Used with a main verb to form tenses, moods, or voices.
    -   **Primary auxiliaries**: *be*, *do*, *have*.
    -   **Modal auxiliaries**: *can*, *could*, *may*, *might*, *will*, *would*, *shall*, *should*, *must*.
    -   *Sentence*: She **is walking**. You **must finish** your work.`,
        Urdu: `فعل (Verb) وہ لفظ ہے جو کسی عمل، واقعہ، یا حالت کو بیان کرتا ہے۔ یہ جملے کا دل ہوتا ہے۔

**فعل کی اقسام:**

1.  **عملی فعل (Action Verbs)**: وہ عمل دکھاتے ہیں جو کوئی شخص یا چیز کر رہا ہے۔
    -   *مثالیں*: **دوڑنا**، **کودنا**، **سوچنا**، **گانا**۔
    -   *جملہ*: کتے نے گیند کا **پیچھا کیا**۔

2.  **حالتی فعل (Stative Verbs)**: یہ کسی حالت، کیفیت یا احساس کو بیان کرتے ہیں، عمل کو نہیں۔ यह عام طور پر continuous tenses میں استعمال نہیں होते۔
    -   *مثالیں*: **ہونا**، **لگنا**، **محبت کرنا**، **مالک ہونا**، **یقین کرنا**۔
    -   *جملہ*: وہ جواب **جانتی ہے**۔ (نہ کہ: She is knowing the answer.)

3.  **ربطی فعل (Linking Verbs)**: جملے کے موضوع کو ایک اسم یا صفت سے جوڑتے ہیں جو اس کی وضاحت करता ہے۔ यह عمل نہیں دکھاتے۔
    -   *مثالیں*: **ہونا** (is, am, are, was, were)، **بننا**، **لگنا**، **ظاہر ہونا**، **محسوس کرنا**۔
    -   *جملہ*: وہ ایک ڈاکٹر **ہے**۔ سوپ کا ذائقہ اچھا **ہے**۔

4.  **معاون فعل (Auxiliary Verbs)**: زمانے، مزاج یا آواز بنانے کے لیے ایک اہم فعل کے ساتھ استعمال ہوتے ہیں۔
    -   **بنیادی معاون فعل**: *be*, *do*, *have*.
    -   **طریقہ کار معاون فعل**: *can*, *could*, *may*, *might*, *will*, *would*, *shall*, *should*, *must*.
    -   *جملہ*: وہ **چل رہی ہے**۔ تمہیں اپنا کام **ختم کرنا چاہئے**۔`,
        Marathi: `क्रियापद (Verb) हा एक शब्द आहे जो क्रिया, घटना किंवा अस्तित्वाची स्थिती वर्णन करतो. हे वाक्याचे हृदय आहे.

**क्रियापदांचे प्रकार:**

1.  **क्रियावाचक क्रियापद (Action Verbs)**: कोणीतरी किंवा काहीतरी करत असलेली क्रिया दर्शवतात.
    -   *उदाहरणे*: **धावणे**, **उडी मारणे**, **विचार करणे**, **गाणे**.
    -   *वाक्य*: कुत्रा चेंडूच्या मागे **धावला**.

2.  **स्थितिवाचक क्रियापद (Stative Verbs)**: क्रिया नव्हे, तर स्थिती, अवस्था किंवा भावना वर्णन करतात. ते सहसा continuous tenses मध्ये वापरले जात नाहीत.
    -   *उदाहरणे*: **असणे**, **वाटणे**, **प्रेम करणे**, **मालक असणे**, **विश्वास ठेवणे**.
    -   *वाक्य*: तिला उत्तर **माहित आहे**. (असे नाही: She is knowing the answer.)

3.  **जोड क्रियापद (Linking Verbs)**: वाक्याच्या कर्त्याला त्याचे वर्णन करणाऱ्या नाम किंवा विशेषणाशी जोडतात. ते क्रिया दर्शवत नाहीत.
    -   *उदाहरणे*: **असणे** (is, am, are, was, were), **होणे**, **वाटणे**, **दिसणे**, **अनुभवणे**.
    -   *वाक्य*: तो डॉक्टर **आहे**. सूपची चव छान **लागते**.

4.  **सहाय्यक क्रियापद (Auxiliary Verbs)**: काळ, मनःस्थिती किंवा आवाज तयार करण्यासाठी मुख्य क्रियापदासह वापरले जातात।
    -   **प्राथमिक सहाय्यक**: *be*, *do*, *have*.
    -   **Modal सहाय्यक**: *can*, *could*, *may*, *might*, *will*, *would*, *shall*, *should*, *must*.
    -   *वाक्य*: ती **चालत आहे**. तू तुझे काम **पूर्ण केले पाहिजे**.`
    },
    'pronouns': {
        English: `A Pronoun is a word used in place of a noun or noun phrase to avoid repetition.

**Types of Pronouns:**

1.  **Personal Pronouns**: Refer to a specific person or thing.
    -   *Subject Pronouns*: I, you, he, she, it, we, they. (e.g., **He** is smart.)
    -   *Object Pronouns*: me, you, him, her, it, us, them. (e.g., Give the book to **me**.)

2.  **Possessive Pronouns**: Show ownership.
    -   *Examples*: mine, yours, his, hers, its, ours, theirs.
    -   *Sentence*: The blue car is **mine**.

3.  **Reflexive Pronouns**: Refer back to the subject of the sentence. They end in -self or -selves.
    -   *Examples*: myself, yourself, himself, herself, itself, ourselves, yourselves, themselves.
    -   *Sentence*: I made the cake **myself**.

4.  **Demonstrative Pronouns**: Point to specific things.
    -   *Examples*: this, that, these, those.
    -   *Sentence*: **This** is my chair.

5.  **Interrogative Pronouns**: Used to ask questions.
    -   *Examples*: who, whom, whose, which, what.
    -   *Sentence*: **Who** is at the door?

6.  **Relative Pronouns**: Introduce a relative clause (a clause that describes a noun).
    -   *Examples*: who, whom, whose, which, that.
    -   *Sentence*: The man **who** called you is my brother.`,
        Urdu: `ضمیر (Pronoun) وہ لفظ ہے جو تکرار سے بچنے کے لیے کسی اسم یا اسمی فقرے کی جگہ استعمال ہوتا ہے۔

**ضمیر کی اقسام:**

1.  **شخصی ضمیر (Personal Pronouns)**: کسی مخصوص شخص یا چیز کا حوالہ دیتے ہیں۔
    -   *فاعلی ضمیر*: I, you, he, she, it, we, they. (مثال: **وہ** ہوشیار ہے۔)
    -   *مفعولی ضمیر*: me, you, him, her, it, us, them. (مثال: کتاب **مجھے** دو۔)

2.  **ملکیتی ضمیر (Possessive Pronouns)**: ملکیت ظاہر کرتے ہیں۔
    -   *مثالیں*: mine, yours, his, hers, its, ours, theirs.
    -   *جملہ*: نیلی کار **میری** ہے۔

3.  **انعکاسی ضمیر (Reflexive Pronouns)**: جملے کے فاعل کی طرف واپس حوالہ دیتے ہیں۔ یہ -self یا -selves پر ختم ہوتے ہیں۔
    -   *مثالیں*: myself, yourself, himself, herself, itself, ourselves, yourselves, themselves.
    -   *جملہ*: میں نے کیک **خود** بنایا۔

4.  **اشاراتی ضمیر (Demonstrative Pronouns)**: مخصوص چیزوں کی طرف اشارہ کرتے ہیں۔
    -   *مثالیں*: this, that, these, those.
    -   *جملہ*: **یہ** میری کرسی ہے۔

5.  **استفہامی ضمیر (Interrogative Pronouns)**: سوال پوچھنے کے لیے استعمال ہوتے ہیں۔
    -   *مثالیں*: who, whom, whose, which, what.
    -   *جملہ*: دروازے پر **کون** ہے؟

6.  **موصولی ضمیر (Relative Pronouns)**: ایک موصولی جملے کا تعارف کراتے ہیں (ایک جملہ جو کسی اسم کی وضاحت کرتا ہے)۔
    -   *مثالیں*: who, whom, whose, which, that.
    -   *جملہ*: وہ آدمی **جو** تمہیں بلایا تھا میرا بھائی ہے۔`,
        Marathi: `सर्वनाम (Pronoun) हा एक शब्द आहे जो पुनरावृत्ती टाळण्यासाठी नाम किंवा नाम वाक्यांशाच्या जागी वापरला जातो.

**सर्वनामांचे प्रकार:**

1.  **पुरुषवाचक सर्वनाम (Personal Pronouns)**: एका विशिष्ट व्यक्ती किंवा वस्तूचा संदर्भ देतात.
    -   *कर्ता सर्वनाम*: I, you, he, she, it, we, they. (उदा. **तो** हुशार आहे.)
    -   *कर्म सर्वनाम*: me, you, him, her, it, us, them. (उदा. पुस्तक **मला** दे.)

2.  **स्वामीत्वदर्शक सर्वनाम (Possessive Pronouns)**: मालकी दर्शवतात.
    -   *उदाहरणे*: mine, yours, his, hers, its, ours, theirs.
    -   *वाक्य*: निळी गाडी **माझी** आहे.

3.  **आत्मवाचक सर्वनाम (Reflexive Pronouns)**: वाक्याच्या कर्त्याकडे परत संदर्भ देतात। ते -self किंवा -selves मध्ये संपतात.
    -   *उदाहरणे*: myself, yourself, himself, herself, itself, ourselves, yourselves, themselves.
    -   *वाक्य*: मी केक **स्वतः** बनवला.

4.  **दर्शक सर्वनाम (Demonstrative Pronouns)**: विशिष्ट गोष्टींकडे निर्देश करतात.
    -   *उदाहरणे*: this, that, these, those.
    -   *वाक्य*: **ही** माझी खुर्ची आहे.

5.  **प्रश्नार्थक सर्वनाम (Interrogative Pronouns)**: प्रश्न विचारण्यासाठी वापरले जातात.
    -   *उदाहरणे*: who, whom, whose, which, what.
    -   *वाक्य*: दारावर **कोण** आहे?

6.  **संबंधी सर्वनाम (Relative Pronouns)**: एक संबंधी उपवाक्य (जे नामाचे वर्णन करते) सुरू करतात.
    -   *उदाहरणे*: who, whom, whose, which, that.
    -   *वाक्य*: तो माणूस **जो** तुला बोलावला होता, माझा भाऊ आहे.`
    },
    'adjectives': {
        English: `An Adjective is a word that describes or modifies a noun or pronoun. It provides more information about its quality, size, color, etc.

**Types & Positions of Adjectives:**

1.  **Attributive Adjectives**: Come before the noun they modify.
    -   *Example*: a **beautiful** flower
    -   *Example*: a **smart** student

2.  **Predicative Adjectives**: Come after a linking verb (like *be*, *seem*, *feel*) and modify the subject.
    -   *Example*: The flower is **beautiful**.
    -   *Example*: The student seems **smart**.

**Order of Adjectives:**
When you use multiple adjectives before a noun, they usually follow a specific order:
**Opinion -> Size -> Age -> Shape -> Color -> Origin -> Material -> Purpose**
    -   *Example*: a **lovely old Italian** clock
    -   *Example*: a **small round wooden** table

**Comparative & Superlative Adjectives:**
Adjectives can be used to compare nouns.
-   **Comparative**: Compares two things. (usually ends in -er or uses 'more')
    -   *Example*: He is **taller** than his brother.
    -   *Example*: This book is **more interesting** than that one.
-   **Superlative**: Compares three or more things. (usually ends in -est or uses 'most')
    -   *Example*: He is the **tallest** in the class.
    -   *Example*: This is the **most interesting** book I have ever read.`,
        Urdu: `صفت (Adjective) وہ لفظ ہے جو کسی اسم یا ضمیر کی وضاحت یا ترمیم کرتا ہے۔ یہ اس کے معیار، سائز، رنگ وغیرہ کے بارے میں مزید معلومات فراہم کرتا ہے۔

**صفت کی اقسام اور جگہیں:**

1.  **صفت توصیفی (Attributive Adjectives)**: جس اسم کی ترمیم کرتے ہیں اس سے پہلے آتے ہیں۔
    -   *مثال*: ایک **خوبصورت** پھول
    -   *مثال*: ایک **ہوشیار** طالب علم

2.  **صفت خبری (Predicative Adjectives)**: ایک ربطی فعل (جیسے *be*, *seem*, *feel*) کے بعد آتے ہیں اور موضوع کی ترمیم کرتے ہیں۔
    -   *مثال*: پھول **خوبصورت** ہے۔
    -   *مثال*: طالب علم **ہوشیار** لگتا ہے۔

**صفتوں کی ترتیب:**
جب آپ کسی اسم سے پہلے متعدد صفتیں استعمال کرتے ہیں، تو وہ عام طور پر ایک مخصوص ترتیب پر عمل کرتی ہیں:
**رائے -> سائز -> عمر -> شکل -> رنگ -> اصل -> مواد -> مقصد**
    -   *مثال*: ایک **پیاری پرانی اطالوی** گھڑی
    -   *مثال*: ایک **چھوٹی گول لکڑی کی** میز

**تقابلی اور تفضیلی صفتیں:**
صفتوں کا استعمال اسموں کا موازنہ کرنے کے لیے کیا جا सकता ہے۔
-   **تقابلی (Comparative)**: دو چیزوں کا موازنہ کرتی ہے۔ (عام طور پر -er پر ختم ہوتی ہے یا 'more' کا استعمال کرتی ہے)
    -   *مثال*: وہ اپنے بھائی سے **لمبا** ہے۔
    -   *مثال*: یہ کتاب اس سے **زیادہ دلچسپ** ہے۔
-   **تفضیلی (Superlative)**: تین یا زیادہ چیزوں کا موازنہ کرتی ہے۔ (عام طور پر -est پر ختم ہوتی ہے یا 'most' کا استعمال کرتی ہے)
    -   *مثال*: وہ کلاس میں سب سے **لمبا** ہے۔
    -   *مثال*: یہ سب سے **زیادہ دلچسپ** کتاب ہے جو میں نے کبھی پڑھی ہے۔`,
        Marathi: `विशेषण (Adjective) हा एक शब्द आहे जो नाम किंवा सर्वनामाचे वर्णन करतो किंवा त्यात बदल करतो. ते त्याच्या गुणवत्ता, आकार, रंग इत्यादींबद्दल अधिक माहिती प्रदान करते.

**विशेषणांचे प्रकार आणि स्थान:**

1.  **Attributive Adjectives**: ज्या नामाचे ते वर्णन करतात, त्याच्या आधी येतात.
    -   *उदाहरण*: एक **सुंदर** फूल
    -   *उदाहरण*: एक **हुशार** विद्यार्थी

2.  **Predicative Adjectives**: एका जोड क्रियापदानंतर (जसे *be*, *seem*, *feel*) येतात आणि कर्त्याचे वर्णन करतात.
    -   *उदाहरण*: फूल **सुंदर** आहे.
    -   *उदाहरण*: विद्यार्थी **हुशार** वाटतो.

**विशेषणांचा क्रम:**
जेव्हा तुम्ही एका नामापूर्वी अनेक विशेषणे वापरता, तेव्हा ते सहसा एका विशिष्ट क्रमाचे पालन करतात:
**मत -> आकार -> वय -> आकार -> रंग -> मूळ -> साहित्य -> उद्देश**
    -   *उदाहरण*: एक **सुंदर जुने इटालियन** घड्याळ
    -   *उदाहरण*: एक **छोटे गोल लाकडी** टेबल

**तुलनात्मक आणि श्रेष्ठतम विशेषणे:**
विशेषणांचा उपयोग नामांची तुलना करण्यासाठी केला जाऊ शकतो।
-   **तुलनात्मक (Comparative)**: दोन गोष्टींची तुलना करते. (सहसा -er मध्ये संपते किंवा 'more' वापरते)
    -   *उदाहरण*: तो त्याच्या भावापेक्षा **उंच** आहे.
    -   *उदाहरण*: हे पुस्तक त्यापेक्षा **अधिक मनोरंजक** आहे.
-   **श्रेष्ठतम (Superlative)**: तीन किंवा अधिक गोष्टींची तुलना करते. (सहसा -est मध्ये संपते किंवा 'most' वापरते)
    -   *उदाहरण*: तो वर्गात सर्वात **उंच** आहे.
    -   *उदाहरण*: हे मी वाचलेले सर्वात **मनोरंजक** पुस्तक आहे.`
    },
    'adverbs': {
        English: `An Adverb is a word that modifies a verb, an adjective, or another adverb. It tells us how, when, where, why, or to what extent an action is performed. Many adverbs end in -ly.

**Types of Adverbs:**

1.  **Adverbs of Manner**: Describe how an action is done.
    -   *Examples*: slowly, quickly, carefully, well.
    -   *Sentence*: He drives **carefully**.

2.  **Adverbs of Time**: Describe when an action is done.
    -   *Examples*: now, yesterday, soon, later, tomorrow.
    -   *Sentence*: I will call you **later**.

3.  **Adverbs of Place**: Describe where an action is done.
    -   *Examples*: here, there, everywhere, outside, inside.
    -   *Sentence*: She looked **everywhere** for her keys.

4.  **Adverbs of Frequency**: Describe how often an action is done.
    -   *Examples*: always, often, sometimes, never, daily.
    -   *Sentence*: He **never** eats meat.

5.  **Adverbs of Degree**: Describe the intensity or degree of an action, adjective, or another adverb.
    -   *Examples*: very, too, extremely, quite, almost.
    -   *Sentence*: It is **very** hot today. She runs **incredibly** fast.`,
        Urdu: `متعلق فعل (Adverb) وہ لفظ ہے جو کسی فعل، صفت، یا دوسرے متعلق فعل کی ترمیم کرتا ہے۔ یہ ہمیں بتاتا ہے کہ کوئی عمل کیسے، کب، کہاں، کیوں، یا کس حد تک انجام پایا ہے۔ بہت سے متعلق فعل -ly پر ختم ہوتے ہیں۔

**متعلق فعل کی اقسام:**

1.  **متعلق فعل تمیز (Adverbs of Manner)**: بیان کرتے ہیں کہ کوئی عمل کیسے کیا جاتا ہے۔
    -   *مثالیں*: آہستہ سے، تیزی سے، احتیاط سے، اچھی तरह۔
    -   *جملہ*: وہ **احتیاط سے** گاڑی چلاتا ہے۔

2.  **متعلق فعل زمان (Adverbs of Time)**: بیان کرتے ہیں کہ کوئی عمل کب کیا جاتا ہے۔
    -   *مثالیں*: اب، کل، جلد ہی، बाद میں، کل۔
    -   *جملہ*: میں تمہیں **بعد میں** کال کروں گا۔

3.  **متعلق فعل مکان (Adverbs of Place)**: بیان کرتے ہیں کہ کوئی عمل کہاں کیا جاتا ہے۔
    -   *مثالیں*: یہاں، وہاں، ہر جگہ، باہر، اندر۔
    -   *جملہ*: اس نے اپنی چابیوں کے لیے **ہر جگہ** دیکھا۔

4.  **متعلق فعل تعدد (Adverbs of Frequency)**: بیان کرتے ہیں کہ کوئی عمل کتنی بار کیا جاتا ہے۔
    -   *مثالیں*: ہمیشہ، اکثر، کبھی کبھی، کبھی نہیں، روزانہ۔
    -   *جملہ*: وہ **کبھی نہیں** گوشت کھاتا۔

5.  **متعلق فعل مقدار (Adverbs of Degree)**: کسی عمل، صفت، یا دوسرے متعلق فعل کی شدت یا درجہ بیان کرتے ہیں۔
    -   *مثالیں*: بہت، بھی، انتہائی، کافی، تقریباً۔
    -   *جملہ*: آج **بہت** گرمی ہے۔ وہ **ناقابل یقین حد تک** تیز دوڑتی ہے۔`,
        Marathi: `क्रियाविशेषण (Adverb) हा एक शब्द आहे जो क्रियापद, विशेषण किंवा दुसऱ्या क्रियाविशेषणाचे वर्णन करतो. ते आपल्याला सांगते की क्रिया कशी, केव्हा, कुठे, का किंवा कोणत्या मर्यादेपर्यंत केली जाते. अनेक क्रियाविशेषणे -ly मध्ये संपतात.

**क्रियाविशेषणांचे प्रकार:**

1.  **रीतिवाचक क्रियाविशेषण (Adverbs of Manner)**: क्रिया कशी केली जाते याचे वर्णन करतात.
    -   *उदाहरणे*: हळू, लवकर, काळजीपूर्वक, चांगले.
    -   *वाक्य*: तो **काळजीपूर्वक** गाडी चालवतो.

2.  **कालवाचक क्रियाविशेषण (Adverbs of Time)**: क्रिया केव्हा केली जाते याचे वर्णन करतात.
    -   *उदाहरणे*: आता, काल, लवकरच, नंतर, उद्या.
    -   *वाक्य*: मी तुला **नंतर** कॉल करेन.

3.  **स्थलवाचक क्रियाविशेषण (Adverbs of Place)**: क्रिया कुठे केली जाते याचे वर्णन करतात.
    -   *उदाहरणे*: येथे, तेथे, सर्वत्र, बाहेर, आत.
    -   *वाक्य*: तिने तिच्या चाव्यांसाठी **सर्वत्र** पाहिले.

4.  **वारंवारतावाचक क्रियाविशेषण (Adverbs of Frequency)**: क्रिया किती वेळा केली जाते याचे वर्णन करतात.
    -   *उदाहरणे*: नेहमी, अनेकदा, कधीकधी, कधीही नाही, दररोज.
    -   *वाक्य*: तो **कधीही** मांस खात नाही.

5.  **परिमाणवाचक क्रियाविशेषण (Adverbs of Degree)**: क्रिया, विशेषण किंवा दुसऱ्या क्रियाविशेषणाची तीव्रता किंवा प्रमाण वर्णन करतात.
    -   *उदाहरणे*: खूप, पण, अत्यंत, बऱ्यापैकी, जवळजवळ.
    -   *वाक्य*: आज **खूप** गरम आहे। ती **अविश्वसनीयपणे** वेगाने धावते.`
    },
    'prepositions': {
        English: `A Preposition is a word used to link nouns, pronouns, or phrases to other words within a sentence. They often indicate location, direction, or time.

**Common Prepositions:**

1.  **Prepositions of Time**:
    -   **at**: for precise times (e.g., **at** 3 o'clock, **at** night).
    -   **in**: for months, years, centuries, and long periods (e.g., **in** May, **in** 2020, **in** the morning).
    -   **on**: for days and dates (e.g., **on** Sunday, **on** March 15th).

2.  **Prepositions of Place (Position and Direction)**:
    -   **in**: enclosed space (e.g., **in** the box, **in** the car).
    -   **at**: a specific point (e.g., **at** the corner, **at** the bus stop).
    -   **on**: a surface (e.g., **on** the table, **on** the wall).
    -   **under**: below something (e.g., **under** the bridge).
    -   **over**: above something (e.g., a bird flew **over** the house).
    -   **to**: movement towards a destination (e.g., go **to** school).
    -   **from**: movement starting from a point (e.g., come **from** the office).

3.  **Other Common Prepositions**:
    -   **of**: showing possession or relation (e.g., a friend **of** mine).
    -   **with**: accompaniment or using something (e.g., I am **with** my friend. Write **with** a pen).
    -   **for**: reason or purpose (e.g., a gift **for** you).
    -   **about**: a topic (e.g., we talked **about** our plans).`,
        Urdu: `حرف جار (Preposition) وہ لفظ ہے جو اسموں، ضمیروں، یا فقروں کو جملے کے دوسرے الفاظ سے جوڑنے کے لیے استعمال ہوتا ہے۔ یہ اکثر مقام، سمت، یا وقت کی نشاندہی کرتے ہیں۔

**عام حروف جار:**

1.  **وقت کے حروف جار (Prepositions of Time)**:
    -   **at**: عین وقت کے لیے (مثال: **at** 3 o'clock, **at** night)۔
    -   **in**: مہینوں، سالوں، صدیوں، اور طویل مدت کے لیے (مثال: **in** May, **in** 2020, **in** the morning)۔
    -   **on**: دنوں اور تاریخوں کے لیے (مثال: **on** Sunday, **on** March 15th)۔

2.  **جگہ کے حروف جار (Prepositions of Place)**:
    -   **in**: بند جگہ (مثال: **in** the box, **in** the car)۔
    -   **at**: ایک مخصوص نقطہ (مثال: **at** the corner, **at** the bus stop)۔
    -   **on**: ایک سطح (مثال: **on** the table, **on** the wall)۔
    -   **under**: کسی چیز کے نیچے (مثال: **under** the bridge)۔
    -   **over**: کسی چیز کے اوپر (مثال: ایک پرندہ گھر کے **اوپر** اڑا)۔
    -   **to**: منزل کی طرف حرکت (مثال: اسکول **جاؤ**)۔
    -   **from**: ایک نقطہ سے شروع ہونے والی حرکت (مثال: دفتر **سے** آؤ)۔

3.  **دیگر عام حروف جار**:
    -   **of**: ملکیت یا تعلق دکھانا (مثال: میرا ایک دوست - a friend **of** mine)۔
    -   **with**: ساتھ یا کسی چیز کا استعمال (مثال: میں اپنے دوست کے **ساتھ** ہوں۔ قلم **سے** لکھو)۔
    -   **for**: وجہ یا مقصد (مثال: آپ کے **لیے** ایک تحفہ)۔
    -   **about**: ایک موضوع (مثال: ہم نے اپنے منصوبوں کے **بارے میں** بات کی)۔`,
        Marathi: `शब्दयोगी अव्यय (Preposition) हा एक शब्द आहे जो नाम, सर्वनाम किंवा वाक्यांशांना वाक्यातील इतर शब्दांशी जोडण्यासाठी वापरला जातो. ते अनेकदा स्थान, दिशा किंवा वेळ दर्शवतात.

**सामान्य शब्दयोगी अव्यये:**

1.  **वेळेचे शब्दयोगी अव्यय (Prepositions of Time)**:
    -   **at**: अचूक वेळेसाठी (उदा. **at** 3 o'clock, **at** night).
    -   **in**: महिने, वर्षे, शतके आणि दीर्घ कालावधीसाठी (उदा. **in** May, **in** 2020, **in** the morning).
    -   **on**: दिवस आणि तारखांसाठी (उदा. **on** Sunday, **on** March 15th).

2.  **स्थानाचे शब्दयोगी अव्यय (Prepositions of Place)**:
    -   **in**: बंदिस्त जागा (उदा. **in** the box, **in** the car).
    -   **at**: एक विशिष्ट बिंदू (उदा. **at** the corner, **at** the bus stop).
    -   **on**: एक पृष्ठभाग (उदा. **on** the table, **on** the wall).
    -   **under**: एखाद्या गोष्टीच्या खाली (उदा. **under** the bridge).
    -   **over**: एखाद्या गोष्टीच्या वर (उदा. एक पक्षी घरा**वरून** उडाला).
    -   **to**: गंतव्यस्थानाकडे हालचाल (उदा. शाळे**त** जा).
    -   **from**: एका बिंदूपासून सुरू होणारी हालचाल (उदा. कार्यालया**तून** ये).

3.  **इतर सामान्य शब्दयोगी अव्यये**:
    -   **of**: मालकी किंवा संबंध दर्शवणे (उदा. माझा एक मित्र - a friend **of** mine).
    -   **with**: सोबत किंवा काहीतरी वापरणे (उदा. मी माझ्या मित्रा**सोबत** आहे. पेनाने लिहा - Write **with** a pen).
    -   **for**: कारण किंवा उद्देश (उदा. तुझ्या**साठी** एक भेट).
    -   **about**: एक विषय (उदा. आम्ही आमच्या योजनां**बद्दल** बोललो).`
    },
    'conjunctions': {
        English: `A Conjunction is a word that connects words, phrases, or clauses in a sentence.

**Types of Conjunctions:**

1.  **Coordinating Conjunctions**: Connect words, phrases, or independent clauses that are of equal grammatical rank. Remember the acronym FANBOYS.
    -   **F**or, **A**nd, **N**or, **B**ut, **O**r, **Y**et, **S**o.
    -   *Example*: I like tea, **but** my brother likes coffee.
    -   *Example*: You can have the apple **or** the banana.

2.  **Subordinating Conjunctions**: Connect an independent clause with a dependent (subordinate) clause. A subordinate clause cannot stand alone as a sentence.
    -   *Examples*: because, since, although, while, if, when, after, before, unless.
    -   *Example*: I went to bed **because** I was tired. (The main clause is "I went to bed").
    -   *Example*: **Although** it was raining, he went for a walk.

3.  **Correlative Conjunctions**: These are pairs of conjunctions that work together to connect two parts of a sentence.
    -   *Examples*: either...or, neither...nor, both...and, not only...but also.
    -   *Example*: You can have **either** the cake **or** the ice cream.
    -   *Example*: **Not only** is he smart, **but also** he is kind.`,
        Urdu: `حرف عطف (Conjunction) وہ لفظ ہے جو جملے میں الفاظ، فقروں یا جملوں کو جوڑتا ہے۔

**حروف عطف کی اقسام:**

1.  **ہم پلہ حروف عطف (Coordinating Conjunctions)**: ایسے الفاظ، فقروں یا آزاد جملوں کو جوڑتے ہیں جو گرامر کے لحاظ سے برابر درجے کے ہوں۔ مخفف FANBOYS کو یاد رکھیں۔
    -   **F**or, **A**nd, **N**or, **B**ut, **O**r, **Y**et, **S**o.
    -   *مثال*: مجھے چائے پسند ہے، **لیکن** میرے بھائی کو کافی پسند ہے۔
    -   *مثال*: آپ سیب **یا** کیلا لے सकते ہیں۔

2.  **ماتحت حروف عطف (Subordinating Conjunctions)**: ایک آزاد جملے کو ایک منحصر (ماتحت) جملے سے جوڑتے ہیں۔ ماتحت جملہ خود ایک جملے کے طور پر کھڑا نہیں ہو सकता۔
    -   *مثالیں*: because, since, although, while, if, when, after, before, unless.
    -   *مثال*: میں سو گیا **کیونکہ** میں تھکا ہوا تھا۔ (اہم جملہ "میں سو گیا" ہے)۔
    -   *مثال*: **اگرچہ** بارش ہو رہی تھی، وہ سیر کے لیے گیا۔

3.  **باہمی حروف عطف (Correlative Conjunctions)**: यह حروف عطف کے جوڑے ہیں جو جملے کے دو حصوں کو جوڑنے کے لیے مل کر کام کرتے ہیں۔
    -   *مثالیں*: either...or, neither...nor, both...and, not only...but also.
    -   *مثال*: آپ **یا تو** کیک **یا** آئس کریم لے سکتے ہیں۔
    -   *مثال*: وہ **نہ صرف** ہوشیار ہے، **بلکہ** مہربان بھی ہے۔`,
        Marathi: `उभयान्वयी अव्यय (Conjunction) हा एक शब्द आहे जो वाक्यातील शब्द, वाक्यांश किंवा उपवाक्ये जोडतो.

**उभयान्वयी अव्ययांचे प्रकार:**

1.  **Coordinating Conjunctions**: समान व्याकरणीय दर्जाचे शब्द, वाक्यांश किंवा स्वतंत्र उपवाक्ये जोडतात. FANBOYS हे संक्षिप्त रूप लक्षात ठेवा.
    -   **F**or, **A**nd, **N**or, **B**ut, **O**r, **Y**et, **S**o.
    -   *उदाहरण*: मला चहा आवडतो, **पण** माझ्या भावाला कॉफी आवडते.
    -   *उदाहरण*: तुम्ही सफरचंद **किंवा** केळे घेऊ शकता.

2.  **Subordinating Conjunctions**: एका स्वतंत्र उपवाक्याला एका आश्रित (गौण) उपवाक्याशी जोडतात। गौण उपवाक्य स्वतः एक वाक्य म्हणून उभे राहू शकत नाही.
    -   *उदाहरणे*: because, since, although, while, if, when, after, before, unless.
    -   *उदाहरण*: मी झोपायला गelo **कारण** मी थकलो होतो. (मुख्य उपवाक्य "मी झोपायला गelo" आहे).
    -   *उदाहरण*: **जरी** पाऊस पडत होता, तरी तो फिरायला गेला।

3.  **Correlative Conjunctions**: ही उभयान्वयी अव्ययांची जोडी आहे जी वाक्याचे दोन भाग जोडण्यासाठी एकत्र काम करते.
    -   *उदाहरणे*: either...or, neither...nor, both...and, not only...but also.
    -   *उदाहरण*: तुम्ही **एकतर** केक **किंवा** आईस्क्रीम घेऊ शकता.
    -   *उदाहरण*: तो **केवळ** हुशारच नाही, **तर** दयाळूही आहे.`
    },
    'interjections': {
        English: `An Interjection is a word or phrase that expresses a strong emotion or feeling. It is often followed by an exclamation mark.

**Common Interjections:**

1.  **Expressing Joy**:
    -   *Examples*: Wow!, Hurray!, Yay!
    -   *Sentence*: **Wow!** That's a beautiful car.

2.  **Expressing Surprise**:
    -   *Examples*: Oh!, What!, Gosh!
    -   *Sentence*: **Oh!** I didn't see you there.

3.  **Expressing Pain or Sadness**:
    -   *Examples*: Ouch!, Alas!, Oh no!
    -   *Sentence*: **Ouch!** That hurts.

4.  **Expressing Agreement or Realization**:
    -   *Examples*: Ah!, Aha!, Well!
    -   *Sentence*: **Aha!** Now I understand the problem.

5.  **Expressing Hesitation**:
    -   *Examples*: Um..., Er..., Hmm...
    -   *Sentence*: **Um...** I'm not sure what to do.

Interjections are grammatically independent from the rest of the sentence.`,
        Urdu: `حرف ندائیہ (Interjection) وہ لفظ یا فقرہ ہے جو شدید جذبے یا احساس کا اظہار کرتا ہے۔ اس کے بعد अक्सर فجائیہ کا نشان (!) آتا ہے۔

**عام حروف ندائیہ:**

1.  **خوشی کا اظہار**:
    -   *مثالیں*: Wow!, Hurray!, Yay!
    -   *جملہ*: **واہ!** وہ ایک خوبصورت کار ہے۔

2.  **حیرت کا اظہار**:
    -   *مثالیں*: Oh!, What!, Gosh!
    -   *جملہ*: **اوہ!** میں نے تمہیں وہاں نہیں دیکھا۔

3.  **درد یا غم کا اظہار**:
    -   *مثالیں*: Ouch!, Alas!, Oh no!
    -   *جملہ*: **آہ!** اس سے تکلیف ہوتی ہے۔

4.  **اتفاق یا احساس کا اظہار**:
    -   *مثالیں*: Ah!, Aha!, Well!
    -   *جملہ*: **آہا!** اب میں مسئلہ سمجھ گیا۔

5.  **ہچکچاہٹ کا اظہار**:
    -   *مثالیں*: Um..., Er..., Hmm...
    -   *جملہ*: **ام...** مجھے یقین نہیں ہے کہ کیا کرنا ہے۔

حروف ندائیہ گرامر کے لحاظ سے باقی جملے سے آزاد ہوتے ہیں۔`,
        Marathi: `केवलप्रयोगी अव्यय (Interjection) हा एक शब्द किंवा वाक्यांश आहे जो तीव्र भावना व्यक्त करतो. त्याच्यानंतर अनेकदा उद्गारवाचक चिन्ह (!) येते.

**सामान्य केवलप्रयोगी अव्यये:**

1.  **आनंद व्यक्त करणे**:
    -   *उदाहरणे*: Wow!, Hurray!, Yay!
    -   *वाक्य*: **व्वा!** ती एक सुंदर गाडी आहे.

2.  **आश्चर्य व्यक्त करणे**:
    -   *उदाहरणे*: Oh!, What!, Gosh!
    -   *वाक्य*: **अरे!** मी तुला तिथे पाहिले नाही.

3.  **वेदना किंवा दुःख व्यक्त करणे**:
    -   *उदाहरणे*: Ouch!, Alas!, Oh no!
    -   *वाक्य*: **आई!** ते दुखते.

4.  **संमती किंवा बोध व्यक्त करणे**:
    -   *उदाहरणे*: Ah!, Aha!, Well!
    -   *वाक्य*: **अच्छा!** आता मला समस्या समजली.

5.  **संकोच व्यक्त करणे**:
    -   *उदाहरणे*: Um..., Er..., Hmm...
    -   *वाक्य*: **अं...** काय करावे हे मला नक्की माहित नाही।

केवलप्रयोगी अव्यये व्याकरणाच्या दृष्टीने उर्वरित वाक्यापासून स्वतंत्र असतात।`
    },
     'parts-of-speech': {
        English: `Parts of speech are the categories to which words are assigned based on their syntactic functions. The main parts of speech are Noun, Pronoun, Verb, Adjective, Adverb, Preposition, Conjunction, and Interjection.

1.  **Noun**: Names a person, place, thing, or idea. (e.g., *teacher*, *school*, *book*, *freedom*)
2.  **Pronoun**: Replaces a noun. (e.g., *he*, *it*, *they*)
3.  **Verb**: Shows an action or state of being. (e.g., *run*, *is*, *seems*)
4.  **Adjective**: Describes a noun. (e.g., *happy*, *red*, *tall*)
5.  **Adverb**: Describes a verb, adjective, or another adverb. (e.g., *quickly*, *very*, *well*)
6.  **Preposition**: Shows the relationship between a noun and another word. (e.g., *in*, *on*, *at*, *with*)
7.  **Conjunction**: Connects words, phrases, or clauses. (e.g., *and*, *but*, *or*)
8.  **Interjection**: Expresses strong emotion. (e.g., *Wow!*, *Ouch!*, *Oh!*)

Understanding parts of speech is the first step to understanding grammar and constructing sentences correctly.
Example Sentence Breakdown:
"**Wow!** **The** **big** **dog** **runs** **quickly** **and** **he** **jumps** **over** **the** **fence**."
- **Wow!**: Interjection
- **The**: Article (often grouped with Adjectives)
- **big**: Adjective
- **dog**: Noun
- **runs**: Verb
- **quickly**: Adverb
- **and**: Conjunction
- **he**: Pronoun
- **jumps**: Verb
- **over**: Preposition
- **fence**: Noun`,
        Urdu: `اجزائے کلام (Parts of speech) وہ زمرے ہیں جن میں الفاظ کو ان کے نحوی افعال کی بنیاد پر تفویض کیا جاتا ہے۔ اہم اجزائے کلام اسم، ضمیر، فعل، صفت، متعلق فعل، حرف جار، حرف عطف، اور حرف ندائیہ ہیں۔

1.  **اسم (Noun)**: کسی شخص، جگہ، چیز، یا خیال کا نام۔ (مثال: *استاد*، *اسکول*، *کتاب*، *آزادی*)
2.  **ضمیر (Pronoun)**: اسم کی جگہ لیتا ہے۔ (مثال: *وہ*، *یہ*، *وہ لوگ*)
3.  **فعل (Verb)**: کسی عمل یا حالت کو ظاہر کرتا ہے۔ (مثال: *دوڑنا*، *ہے*، *لگتا ہے*)
4.  **صفت (Adjective)**: اسم کی وضاحت کرتا ہے۔ (مثال: *خوش*، *لال*، *لمبا*)
5.  **متعلق فعل (Adverb)**: فعل، صفت، یا دوسرے متعلق فعل کی وضاحت کرتا ہے۔ (مثال: *تیزی سے*، *بہت*، *اچھی طرح*)
6.  **حرف جار (Preposition)**: اسم اور دوسرے لفظ کے درمیان تعلق ظاہر کرتا ہے۔ (مثال: *میں*، *پر*، *پر*، *کے ساتھ*)
7.  **حرف عطف (Conjunction)**: الفاظ، فقروں، یا جملوں کو جوڑتا ہے۔ (مثال: *اور*، *لیکن*، *یا*)
8.  **حرف ندائیہ (Interjection)**: شدید جذبات کا اظہار کرتا ہے۔ (مثال: *واہ!*، *آہ!*، *اوہ!*)

اجزائے کلام کو سمجھنا گرامر کو سمجھنے اور جملوں کو صحیح طریقے سے بنانے کا پہلا قدم ہے۔
مثال کے طور پر جملے کی تقسیم:
"**واہ!** **ایک** **بڑا** **کتا** **تیزی سے** **دوڑتا ہے** **اور** **وہ** **باڑ** **کے اوپر** **کودتا ہے**۔"
- **واہ!**: حرف ندائیہ
- **ایک**: حرف تنکیر (اکثر صفتوں کے ساتھ گروپ کیا جاتا ہے)
- **بڑا**: صفت
- **کتا**: اسم
- **دوڑتا ہے**: فعل
- **تیزی سے**: متعلق فعل
- **اور**: حرف عطف
- **وہ**: ضمیر
- **کودتا ہے**: فعل
- **کے اوپر**: حرف جار
- **باڑ**: اسم`,
        Marathi: `शब्दांच्या जाती (Parts of speech) हे असे प्रवर्ग आहेत ज्यात शब्दांना त्यांच्या वाक्यात्मक कार्यांच्या आधारे विभागले जाते. शब्दांच्या मुख्य जाती म्हणजे नाम, सर्वनाम, क्रियापद, विशेषण, क्रियाविशेषण, शब्दयोगी अव्यय, उभयान्वयी अव्यय आणि केवलप्रयोगी अव्यय।

1.  **नाम (Noun)**: व्यक्ती, स्थान, वस्तू किंवा कल्पना यांचे नाव. (उदा. *शिक्षक*, *शाळा*, *पुस्तक*, *स्वातंत्र्य*)
2.  **सर्वनाम (Pronoun)**: नामाच्या जागी येते। (उदा. *तो*, *ते*, *ते लोक*)
3.  **क्रियापद (Verb)**: क्रिया किंवा स्थिती दर्शवते. (उदा. *धावणे*, *आहे*, *वाटते*)
4.  **विशेषण (Adjective)**: नामाचे वर्णन करते। (उदा. *आनंदी*, *लाल*, *उंच*)
5.  **क्रियाविशेषण (Adverb)**: क्रियापद, विशेषण किंवा दुसऱ्या क्रियाविशेषणाचे वर्णन करते। (उदा. *लवकर*, *खूप*, *चांगले*)
6.  **शब्दयोगी अव्यय (Preposition)**: नाम आणि दुसऱ्या शब्दात संबंध दर्शवते। (उदा. *मध्ये*, *वर*, *येथे*, *सोबत*)
7.  **उभयान्वयी अव्यय (Conjunction)**: शब्द, वाक्यांश किंवा उपवाक्य जोडते। (उदा. *आणि*, *पण*, *किंवा*)
8.  **केवलप्रयोगी अव्यय (Interjection)**: तीव्र भावना व्यक्त करते। (उदा. *व्वा!*, *आई!*, *अरे!*)

शब्दांच्या जाती समजणे हे व्याकरण समजण्याचा आणि वाक्ये योग्यरित्या तयार करण्याचा पहिला टप्पा आहे.
उदाहरण वाक्याचे विश्लेषण:
"**व्वा!** **तो** **मोठा** **कुत्रा** **वेगाने** **धावतो** **आणि** **तो** **कुंपणा** **वरून** **उडी मारतो**।"
- **व्वा!**: केवलप्रयोगी अव्यय
- **तो**: (येथे 'The' साठी) उपपद (बऱ्याचदा विशेषणांसोबत गटबद्ध)
- **मोठा**: विशेषण
- **कुत्रा**: नाम
- **धावतो**: क्रियापद
- **वेगाने**: क्रियाविशेषण
- **आणि**: उभयान्वयी अव्यय
- **तो**: सर्वनाम
- **उडी मारतो**: क्रियापद
- **वरून**: शब्दयोगी अव्यय
- **कुंपण**: नाम`
    },
    'articles': {
        English: `Articles are words that define a noun as specific or unspecific. The English articles are **the** and **a/an**.

1.  **The (Definite Article)**: Used to refer to specific or particular nouns.
    -   *Example*: "**The** book on the table is mine." (Refers to a specific book).
    -   *Example*: "**The** sun is very bright today." (Refers to a unique noun).

2.  **A/An (Indefinite Article)**: Used to refer to non-specific or non-particular nouns.
    -   Use **'a'** before a word that starts with a consonant sound.
        -   *Example*: "**a** cat", "**a** university" (university starts with a 'y' sound).
    -   Use **'an'** before a word that starts with a vowel sound.
        -   *Example*: "**an** apple", "**an** hour" (hour starts with a vowel sound).
    -   *Sentence*: "I need **a** pencil." (Any pencil, not a specific one).`,
        Urdu: `Articles وہ الفاظ ہیں جو کسی اسم کو مخصوص یا غیر مخصوص کے طور پر بیان کرتے ہیں۔ انگریزی articles **the** اور **a/an** ہیں۔

1.  **The (Definite Article)**: مخصوص یا خاص اسموں کا حوالہ دینے کے لیے استعمال ہوتا ہے۔
    -   *مثال*: "**The** book on the table is mine." (ایک مخصوص کتاب کا حوالہ دیتا ہے)۔
    -   *مثال*: "**The** sun is very bright today." (ایک منفرد اسم کا حوالہ دیتا ہے)۔

2.  **A/An (Indefinite Article)**: غیر مخصوص یا غیر خاص اسموں کا حوالہ دینے کے لیے استعمال ہوتا ہے۔
    -   **'a'** کا استعمال اس لفظ سے پہلے کریں جو व्यंजन کی آواز سے شروع ہوتا ہے۔
        -   *مثال*: "**a** cat", "**a** university" (university 'y' کی آواز سے شروع ہوتا ہے)۔
    -   **'an'** کا استعمال اس لفظ سے پہلے کریں جو حرف علت کی آواز سے شروع ہوتا ہے۔
        -   *مثال*: "**an** apple", "**an** hour" (hour حرف علت کی آواز سے شروع ہوتا ہے)۔
    -   *جملہ*: "I need **a** pencil." (کوئی بھی پنسل، کوئی مخصوص نہیں)۔`,
        Marathi: `Articles हे शब्द आहेत जे नाम विशिष्ट आहे की अविशिष्ट हे सांगतात. इंग्रजी Articles म्हणजे **the** आणि **a/an**.

1.  **The (Definite Article)**: विशिष्ट किंवा विशेष नामांचा संदर्भ देण्यासाठी वापरले जाते.
    -   *उदाहरण*: "**The** book on the table is mine." (एका विशिष्ट पुस्तकाचा संदर्भ देते).
    -   *उदाहरण*: "**The** sun is very bright today." (एका अद्वितीय नामाचा संदर्भ देते).

2.  **A/An (Indefinite Article)**: अविशिष्ट किंवा अ-विशेष नामांचा संदर्भ देण्यासाठी वापरले जाते.
    -   **'a'** चा वापर व्यंजनाच्या ध्वनीने सुरू होणाऱ्या शब्दापूर्वी करा.
        -   *उदाहरण*: "**a** cat", "**a** university" (university 'y' च्या ध्वनीने सुरू होते).
    -   **'an'** चा वापर स्वराच्या ध्वनीने सुरू होणाऱ्या शब्दापूर्वी करा.
        -   *उदाहरण*: "**an** apple", "**an** hour" (hour स्वराच्या ध्वनीने सुरू होते).
    -   *वाक्य*: "I need **a** pencil." (कोणतीही पेन्सिल, विशिष्ट नाही).`
    },
    'subject-verb-agreement': {
        English: `Subject-verb agreement means that a subject and its verb must agree in number. This means a singular subject needs a singular verb, and a plural subject needs a plural verb.

1.  **Singular Subject -> Singular Verb**:
    -   The **dog barks**. (dog is singular, barks is singular)
    -   **She runs** every day. (She is singular, runs is singular)

2.  **Plural Subject -> Plural Verb**:
    -   The **dogs bark**. (dogs is plural, bark is plural)
    -   **They run** every day. (They is plural, run is plural)

**Special Cases:**
-   **Compound Subjects (joined by 'and')**: Usually take a plural verb.
    -   *Example*: **A car and a bike are** my favorite modes of transport.
-   **Compound Subjects (joined by 'or'/'nor')**: The verb agrees with the subject closer to it.
    -   *Example*: Neither my brothers nor my **sister is** coming.
-   **Collective Nouns**: Can be singular or plural depending on whether the group is acting as a single unit or as individuals.
    -   *Example*: The **team is** playing well. (acting as one unit)
    -   *Example*: The **team are** arguing among themselves. (acting as individuals)`,
        Urdu: `Subject-verb agreement کا مطلب ہے کہ فاعل اور اس کا فعل تعداد میں متفق ہوں۔ اس کا مطلب ہے کہ واحد فاعل کے لیے واحد فعل اور جمع فاعل کے لیے جمع فعل کی ضرورت ہوتی ہے۔

1.  **واحد فاعل -> واحد فعل**:
    -   **کتا بھونکتا ہے**۔ (کتا واحد ہے، بھونکتا ہے واحد ہے)
    -   **وہ** ہر روز **دوڑتی ہے**۔ (وہ واحد ہے، دوڑتی ہے واحد ہے)

2.  **جمع فاعل -> جمع فعل**:
    -   **کتے بھونکتے ہیں**۔ (کتے جمع ہیں، بھونکتے ہیں جمع ہے)
    -   **وہ** ہر روز **دوڑتے ہیں**۔ (وہ جمع ہیں، دوڑتے ہیں جمع ہے)

**خصوصی معاملات:**
-   **مرکب فاعل ('and' سے جڑے ہوئے)**: عام طور پر جمع فعل لیتے ہیں۔
    -   *مثال*: **ایک کار اور ایک بائیک** میری پسندیدہ ذرائع آمد و رفت **ہیں**۔
-   **مرکب فاعل ('or'/'nor' سے جڑے ہوئے)**: فعل اس فاعل کے مطابق ہوتا ہے جو اس کے قریب ہو۔
    -   *مثال*: نہ میرے بھائی اور نہ ہی میری **بہن آ رہی ہے**۔
-   **اسم جمع**: واحد یا جمع ہو سکتے ہیں اس پر منحصر ہے کہ گروپ ایک واحد اکائی کے طور پر کام کر رہا ہے یا افراد کے طور پر۔
    -   *مثال*: **ٹیم** اچھا **کھیل رہی ہے**۔ (ایک اکائی کے طور پر کام کر رہی ہے)
    -   *مثال*: **ٹیم** آپس میں **بحث کر رہی ہے**۔ (افراد کے طور پر کام کر रही ہے)`,
        Marathi: `Subject-verb agreement म्हणजे कर्ता आणि त्याचे क्रियापद वचनानुसार जुळले पाहिजे. याचा अर्थ एकवचनी कर्त्याला एकवचनी क्रियापद आणि अनेकवचनी कर्त्याला अनेकवचनी क्रियापद लागते.

1.  **एकवचनी कर्ता -> एकवचनी क्रियापद**:
    -   ** कुत्रा भुंकतो**. (कुत्रा एकवचनी आहे, भुंकतो एकवचनी आहे)
    -   **ती** दररोज **धावते**. (ती एकवचनी आहे, धावते एकवचनी आहे)

2.  **अनेकवचनी कर्ता -> अनेकवचनी क्रियापद**:
    -   **कुत्री भुंकतात**. (कुत्री अनेकवचनी आहेत, भुंकतात अनेकवचनी आहे)
    -   **ते** दररोज **धावतात**. (ते अनेकवचनी आहेत, धावतात अनेकवचनी आहे)

**विशेष प्रकरणे:**
-   **संयुक्त कर्ते ('and' ने जोडलेले)**: सामान्यतः अनेकवचनी क्रियापद घेतात.
    -   *उदाहरण*: **एक कार आणि एक बाईक** माझी आवडती वाहतुकीची साधने **आहेत**.
-   **संयुक्त कर्ते ('or'/'nor' ने जोडलेले)**: क्रियापद त्याच्या जवळच्या कर्त्यानुसार बदलते.
    -   *उदाहरण*: माझे भाऊ किंवा माझी **बहीण येत नाही**.
-   **समूहवाचक नामे**: एकवचनी किंवा अनेकवचनी असू शकतात, हे गट एक एकक म्हणून काम करत आहे की व्यक्ती म्हणून यावर अवलंबून असते.
    -   *उदाहरण*: **संघ** चांगला **खेळत आहे**. (एक एकक म्हणून काम करत आहे)
    -   *उदाहरण*: **संघातील खेळाडू** आपापसात **वाद घालत आहेत**. (व्यक्ती म्हणून काम करत आहेत)`
    },
    'present-perfect-continuous': {
        English: `The Present Perfect Continuous tense is used for an action that started in the past, has been continuing up until now, and may still be in progress. It emphasizes the duration of the action.

1.  **Duration of an Action from Past to Present**:
    -   *Example*: I **have been waiting** for you for two hours.
    -   *Example*: She **has been working** here since 2015.

2.  **Recent Actions with Present Results**: Used for actions that have recently stopped but have a result that is visible in the present.
    -   *Example*: Why are you so tired? - I **have been running**.
    -   *Example*: His clothes are dirty because he **has been playing** football.

**Forming the Present Perfect Continuous:**
-   Structure: subject + have/has + been + verb-ing.
    -   *Example*: I **have been studying**.
    -   *Example*: He **has been sleeping** all morning.`,
        Urdu: `Present Perfect Continuous زمانہ اس کام کے لیے استعمال ہوتا ہے جو ماضی میں شروع ہوا، اب تک جاری ہے، اور اب بھی جاری ہو سکتا ہے۔ یہ کام کی مدت پر زور دیتا ہے۔

1.  **ماضی سے حال تک کام کی مدت**:
    -   *مثال*: میں دو گھنٹے سے تمہارا **انتظار کر رہا ہوں**۔
    -   *مثال*: وہ 2015 سے یہاں **کام کر رہی ہے**۔

2.  **موجودہ نتائج کے ساتھ حالیہ کام**: ان کاموں کے لیے استعمال ہوتا ہے جو حال ہی میں رکے ہیں لیکن ان کا نتیجہ حال میں نظر آتا ہے۔
    -   *مثال*: تم اتنے تھکے ہوئے کیوں ہو؟ - میں **دوڑ رہا تھا**۔
    -   *مثال*: اس کے کپڑے گندے ہیں کیونکہ وہ فٹ بال **کھیل رہا تھا**۔

**Present Perfect Continuous بنانے کا طریقہ:**
-   ساخت: subject + have/has + been + verb-ing.
    -   *مثال*: میں **پڑھتا رہا ہوں**۔
    -   *مثال*: وہ ساری صبح **سوتا رہا ہے**۔`,
        Marathi: `Present Perfect Continuous काळ हा भूतकाळात सुरू झालेल्या, आतापर्यंत चालू असलेल्या आणि अजूनही चालू असलेल्या क्रियेसाठी वापरला जातो. तो क्रियेच्या कालावधीवर जोर देतो.

1.  **भूतकाळापासून वर्तमानापर्यंत क्रियेचा कालावधी**:
    -   *उदाहरण*: मी दोन तासांपासून तुझी **वाट पाहत आहे**.
    -   *उदाहरण*: ती २०१५ पासून येथे **काम करत आहे**.

2.  **वर्तमान परिणामांसह अलीकडील क्रिया**: नुकत्याच थांबलेल्या पण ज्यांचा परिणाम वर्तमानात दिसतो अशा क्रियांसाठी वापरला जातो.
    -   *उदाहरण*: तू इतका का थकला आहेस? - मी **धावत होतो**.
    -   *उदाहरण*: त्याचे कपडे घाणेरडे आहेत कारण तो फुटबॉल **खेळत होता**.

**Present Perfect Continuous तयार करण्याची पद्धत:**
-   रचना: subject + have/has + been + verb-ing.
    -   *उदाहरण*: मी **अभ्यास करत आलो आहे**.
    -   *उदाहरण*: तो सकाळभर **झोपत राहिला आहे**.`
    },
    'past-continuous': {
        English: `The Past Continuous tense (also called Past Progressive) is used to describe a continuing action that was happening at some point in the past.

1.  **An Action in Progress at a Specific Time in the Past**:
    -   *Example*: Yesterday at 7 PM, I **was watching** TV.
    -   *Example*: What **were you doing** at midnight?

2.  **Two Actions Happening at the Same Time**: To describe two or more actions that were in progress simultaneously.
    -   *Example*: I **was studying** while my brother **was playing** video games.

3.  **An Interrupted Action in the Past**: Used for a long action that was interrupted by a shorter action (which is in the Past Simple).
    -   *Example*: I **was walking** home when I saw the accident.
    -   *Example*: He **was cooking** when the phone rang.

**Forming the Past Continuous:**
-   Structure: subject + was/were + verb-ing.
    -   *Example*: I/She/He **was reading**.
    -   *Example*: You/We/They **were sleeping**.`,
        Urdu: `Past Continuous زمانہ (جسے Past Progressive بھی کہا جاتا ہے) اس جاری کام کو بیان کرنے کے لیے استعمال ہوتا ہے جو ماضی میں کسی وقت ہو رہا تھا۔

1.  **ماضی میں ایک مخصوص وقت پر جاری کام**:
    -   *مثال*: کل شام 7 بجے، میں ٹی وی **دیکھ رہا تھا**۔
    -   *مثال*: تم آدھی رات کو کیا **کر رہے تھے**؟

2.  **ایک ہی وقت میں ہونے والے دو کام**: دو یا زیادہ کاموں کو بیان کرنے کے لیے جو ایک ساتھ جاری تھے۔
    -   *مثال*: میں **پڑھ رہا تھا** جب کہ میرا بھائی ویڈیو گیمز **کھیل رہا تھا**۔

3.  **ماضی میں ایک روکا ہوا کام**: ایک لمبے کام کے لیے استعمال ہوتا ہے جسے ایک چھوٹے کام نے روکا ہو (جو Past Simple میں ہوتا ہے)۔
    -   *مثال*: میں گھر **جا رہا تھا** جب میں نے حادثہ دیکھا۔
    -   *مثال*: وہ **پکا رہا تھا** جب فون بجا۔

**Past Continuous بنانے کا طریقہ:**
-   ساخت: subject + was/were + verb-ing.
    -   *مثال*: I/She/He **was reading**.
    -   *مثال*: You/We/They **were sleeping**.`,
        Marathi: `Past Continuous काळ (ज्याला Past Progressive असेही म्हणतात) भूतकाळात काही क्षणी चालू असलेल्या क्रियेचे वर्णन करण्यासाठी वापरला जातो.

1.  **भूतकाळात एका विशिष्ट वेळी चालू असलेली क्रिया**:
    -   *उदाहरण*: काल संध्याकाळी ७ वाजता, मी टीव्ही **पाहत होतो**.
    -   *उदाहरण*: तू मध्यरात्री काय **करत होतास**?

2.  **एकाच वेळी घडणाऱ्या दोन क्रिया**: एकाच वेळी चालू असलेल्या दोन किंवा अधिक क्रियांचे वर्णन करण्यासाठी.
    -   *उदाहरण*: माझा भाऊ व्हिडिओ गेम्स **खेळत असताना** मी **अभ्यास करत होतो**.

3.  **भूतकाळात व्यत्यय आलेली क्रिया**: एका लांब क्रियेसाठी वापरला जातो ज्यात एका लहान क्रियेने व्यत्यय आणला (जी Past Simple मध्ये असते).
    -   *उदाहरण*: मी अपघात पाहिला तेव्हा मी घरी **चालत होतो**.
    -   *उदाहरण*: फोन वाजला तेव्हा तो **स्वयंपाक करत होता**.

**Past Continuous तयार करण्याची पद्धत:**
-   रचना: subject + was/were + verb-ing.
    -   *उदाहरण*: मी/ती/तो **वाचत होता/होती**.
    -   *उदाहरण*: तुम्ही/आम्ही/ते **झोपत होते**.`
    },
    'past-perfect': {
        English: `The Past Perfect tense is used to talk about an action that was completed before another action or time in the past. It clarifies which action happened first.

1.  **An Action Before Another Past Action**:
    -   *Example*: The train **had left** when I arrived at the station. (First action: train left. Second action: I arrived).
    -   *Example*: She told me she **had met** him before.

2.  **An Action Before a Specific Time in the Past**:
    -   *Example*: By 2010, I **had finished** my studies.

**Forming the Past Perfect:**
-   Structure: subject + had + past participle (verb 3rd form).
    -   *Example*: He **had gone** home.
    -   *Example*: They **had eaten** dinner.`,
        Urdu: `Past Perfect زمانہ اس کام کے بارے میں بات کرنے کے لیے استعمال ہوتا ہے جو ماضی میں کسی دوسرے کام یا وقت سے پہلے مکمل ہو چکا تھا۔ یہ واضح کرتا ہے کہ کون سا کام پہلے ہوا۔

1.  **دوسرے ماضی کے کام سے پہلے ایک کام**:
    -   *مثال*: جب میں اسٹیشن پہنچا تو ٹرین **جا چکی تھی**۔ (پہلا کام: ٹرین گئی. دوسرا کام: میں پہنچا)۔
    -   *مثال*: اس نے مجھے بتایا کہ وہ اس سے پہلے **مل چکی تھی**۔

2.  **ماضی میں ایک مخصوص وقت سے پہلے ایک کام**:
    -   *مثال*: 2010 تک، میں نے اپنی تعلیم **مکمل کر لی تھی**۔

**Past Perfect بنانے کا طریقہ:**
-   ساخت: subject + had + past participle (فعل کی تیسری شکل)۔
    -   *مثال*: وہ گھر **جا چکا تھا**۔
    -   *مثال*: انہوں نے رات کا کھانا **کھا لیا تھا**۔`,
        Marathi: `Past Perfect काळ हा भूतकाळातील दुसरी क्रिया किंवा वेळेपूर्वी पूर्ण झालेल्या क्रियेबद्दल बोलण्यासाठी वापरला जातो. कोणती क्रिया आधी घडली हे स्पष्ट करते.

1.  **दुसऱ्या भूतकाळातील क्रियेपूर्वी एक क्रिया**:
    -   *उदाहरण*: मी स्टेशनवर पोहोचलो तेव्हा ट्रेन **निघून गेली होती**. (पहिली क्रिया: ट्रेन निघून गेली. दुसरी क्रिया: मी पोहोचलो).
    -   *उदाहरण*: तिने मला सांगितले की ती त्याला यापूर्वी **भेटली होती**.

2.  **भूतकाळात एका विशिष्ट वेळेपूर्वी एक क्रिया**:
    -   *उदाहरण*: २०१० पर्यंत, मी माझा अभ्यास **पूर्ण केला होता**.

**Past Perfect तयार करण्याची पद्धत:**
-   रचना: subject + had + past participle (क्रियापदाचे तिसरे रूप).
    -   *उदाहरण*: तो घरी **गेला होता**.
    -   *उदाहरण*: त्यांनी रात्रीचे जेवण **केले होते**.`
    },
    'past-perfect-continuous': {
        English: `The Past Perfect Continuous tense is used for an action that was happening for a period of time before another action in the past. It emphasizes the duration of the first action.

1.  **Duration Before Another Past Event**:
    -   *Example*: I **had been waiting** for two hours when the bus finally arrived.
    -   *Example*: She **had been working** at the company for five years before she got promoted.

2.  **Cause of a Past Action**: To show the cause of a past action or situation.
    -   *Example*: He was tired because he **had been studying** all night.

**Forming the Past Perfect Continuous:**
-   Structure: subject + had + been + verb-ing.
    -   *Example*: They **had been playing** for hours.
    -   *Example*: I **had been looking** for my keys for a long time.`,
        Urdu: `Past Perfect Continuous زمانہ اس کام کے لیے استعمال ہوتا ہے جو ماضی میں کسی دوسرے کام سے پہلے کچھ مدت تک ہو رہا تھا۔ یہ پہلے کام کی مدت پر زور دیتا ہے۔

1.  **ماضی کے دوسرے واقعہ سے پہلے کی مدت**:
    -   *مثال*: میں دو گھنٹے سے **انتظار کر رہا تھا** جب بس آخر کار پہنچی۔
    -   *مثال*: ترقی پانے سے پہلے وہ کمپنی میں پانچ سال سے **کام کر رہی تھی**۔

2.  **ماضی کے کام کی وجہ**: ماضی کے کسی کام یا صورت حال کی وجہ دکھانے کے لیے۔
    -   *مثال*: وہ تھکا ہوا تھا کیونکہ وہ ساری رات **پڑھتا رہا تھا**۔

**Past Perfect Continuous بنانے کا طریقہ:**
-   ساخت: subject + had + been + verb-ing.
    -   *مثال*: وہ گھنٹوں سے **کھیلتے رہے تھے**۔
    -   *مثال*: میں کافی دیر سے اپنی چابیاں **ڈھونڈتا رہا تھا**۔`,
        Marathi: `Past Perfect Continuous काळ हा भूतकाळातील दुसऱ्या क्रियेपूर्वी काही काळासाठी चालू असलेल्या क्रियेसाठी वापरला जातो. तो पहिल्या क्रियेच्या कालावधीवर जोर देतो.

1.  **दुसऱ्या भूतकाळातील घटनेपूर्वीचा कालावधी**:
    -   *उदाहरण*: बस अखेरीस आली तेव्हा मी दोन तासांपासून **वाट पाहत होतो**.
    -   *उदाहरण*: तिला पदोन्नती मिळण्यापूर्वी ती कंपनीत पाच वर्षांपासून **काम करत होती**.

2.  **भूतकाळातील क्रियेचे कारण**: भूतकाळातील क्रिया किंवा परिस्थितीचे कारण दर्शविण्यासाठी.
    -   *उदाहरण*: तो रात्रभर **अभ्यास करत राहिल्यामुळे** थकला होता.

**Past Perfect Continuous तयार करण्याची पद्धत:**
-   रचना: subject + had + been + verb-ing.
    -   *उदाहरण*: ते तासनतास **खेळत राहिले होते**.
    -   *उदाहरण*: मी खूप वेळ माझ्या चाव्या **शोधत राहिलो होतो**.`
    },
    'future-simple': {
        English: `The Future Simple tense is used to talk about things that haven't happened yet.

1.  **Predictions**: To predict a future event.
    -   *Example*: It **will rain** tomorrow.

2.  **Spontaneous Decisions**: For decisions made at the moment of speaking.
    -   *Example*: I'm thirsty. I think I **will buy** a drink.

3.  **Promises, Offers, Threats**:
    -   *Example*: I **will help** you with your project. (Offer/Promise)
    -   *Example*: I **will call** you later. (Promise)

**Forming the Future Simple:**
-   Structure: subject + will + base verb.
-   "Shall" is sometimes used with "I" and "we" in formal contexts.
    -   *Example*: I **will go** to the party.
    -   *Example*: She **will not (won't) be** happy.`,
        Urdu: `Future Simple زمانہ ان چیزوں کے بارے میں بات کرنے کے لیے استعمال ہوتا ہے جو ابھی تک نہیں ہوئی ہیں۔

1.  **پیشین گوئیاں**: مستقبل کے کسی واقعہ کی پیشین گوئی کرنے کے لیے۔
    -   *مثال*: کل بارش **ہوگی**۔

2.  **فوری فیصلے**: بولنے کے وقت کیے گئے فیصلوں کے لیے۔
    -   *مثال*: میں پیاسا ہوں۔ میرا خیال ہے میں ایک مشروب **خریدوں گا**۔

3.  **وعدے، پیشکش، دھمکیاں**:
    -   *مثال*: میں تمہارے پروجیکٹ میں تمہاری **مدد کروں گا**۔ (پیشکش/وعدہ)
    -   *مثال*: میں تمہیں بعد میں **کال کروں گا**۔ (وعدہ)

**Future Simple بنانے کا طریقہ:**
-   ساخت: subject + will + base verb.
-   "Shall" کبھی کبھی "I" اور "we" کے ساتھ رسمی سیاق و سباق میں استعمال ہوتا ہے۔
    -   *مثال*: میں پارٹی میں **جاؤں گا**۔
    -   *مثال*: وہ خوش **نہیں ہوگی** (won't be)۔`,
        Marathi: `Future Simple काळ हा अजून न घडलेल्या गोष्टींबद्दल बोलण्यासाठी वापरला जातो.

1.  **अंदाज**: भविष्यातील घटनेचा अंदाज घेण्यासाठी.
    -   *उदाहरण*: उद्या पाऊस **पडेल**.

2.  **उत्स्फूर्त निर्णय**: बोलण्याच्या क्षणी घेतलेल्या निर्णयासाठी.
    -   *उदाहरण*: मला तहान लागली आहे. मला वाटते मी एक पेय **विकत घेईन**.

3.  **वचन, प्रस्ताव, धमक्या**:
    -   *उदाहरण*: मी तुला तुझ्या प्रकल्पात **मदत करेन**. (प्रस्ताव/वचन)
    -   *उदाहरण*: मी तुला नंतर **कॉल करेन**. (वचन)

**Future Simple तयार करण्याची पद्धत:**
-   रचना: subject + will + base verb.
-   "Shall" कधीकधी "I" आणि "we" सोबत औपचारिक संदर्भात वापरले जाते.
    -   *उदाहरण*: मी पार्टीला **जाईन**.
    -   *उदाहरण*: ती आनंदी **नसेल** (won't be).`
    },
    'future-continuous': {
        English: `The Future Continuous tense is used to describe an action that will be in progress at a specific time in the future.

1.  **Action in Progress at a Future Time**:
    -   *Example*: This time next week, I **will be lying** on a beach.
    -   *Example*: At 10 AM tomorrow, he **will be working**.

2.  **Polite Questions about Future Plans**: To ask about someone's plans without trying to influence them.
    -   *Example*: **Will you be using** the car this afternoon?

**Forming the Future Continuous:**
-   Structure: subject + will + be + verb-ing.
    -   *Example*: They **will be arriving** soon.
    -   *Example*: **Will you be joining** us for dinner?`,
        Urdu: `Future Continuous زمانہ اس کام کو بیان کرنے کے لیے استعمال ہوتا ہے جو مستقبل میں ایک مخصوص وقت پر جاری ہوگا۔

1.  **مستقبل کے وقت میں جاری کام**:
    -   *مثال*: اگلے ہفتے اس وقت، میں ساحل پر **لیٹا ہوں گا**۔
    -   *مثال*: کل صبح 10 بجے، وہ **کام کر رہا ہوگا**۔

2.  **مستقبل کے منصوبوں کے بارے میں شائستہ سوالات**: کسی کے منصوبوں کے بارے میں پوچھنے کے لیے بغیر ان پر اثر انداز ہونے کی کوشش کیے۔
    -   *مثال*: کیا آپ آج دوپہر کو کار **استعمال کر رہے ہوں گے**؟

**Future Continuous بنانے کا طریقہ:**
-   ساخت: subject + will + be + verb-ing.
    -   *مثال*: وہ جلد ہی **پہنچ رہے ہوں گے**۔
    -   *مثال*: کیا آپ رات کے کھانے کے لیے ہمارے ساتھ **شامل ہو رہے ہوں گے**؟`,
        Marathi: `Future Continuous काळ हा भविष्यात एका विशिष्ट वेळी चालू असलेल्या क्रियेचे वर्णन करण्यासाठी वापरला जातो.

1.  **भविष्यातील वेळेत चालू असलेली क्रिया**:
    -   *उदाहरण*: पुढच्या आठवड्यात या वेळी, मी समुद्रकिनाऱ्यावर **पडून असेन**.
    -   *उदाहरण*: उद्या सकाळी १० वाजता, तो **काम करत असेल**.

2.  **भविष्यातील योजनांबद्दल विनम्र प्रश्न**: एखाद्याच्या योजनांबद्दल त्यांना प्रभावित करण्याचा प्रयत्न न करता विचारण्यासाठी.
    -   *उदाहरण*: तुम्ही आज दुपारी गाडी **वापरणार आहात का**?

**Future Continuous तयार करण्याची पद्धत:**
-   रचना: subject + will + be + verb-ing.
    -   *उदाहरण*: ते लवकरच **येत असतील**.
    -   *उदाहरण*: तुम्ही रात्रीच्या जेवणासाठी आमच्यासोबत **सामील होणार आहात का**?`
    },
    'future-perfect': {
        English: `The Future Perfect tense is used to describe an action that will be completed before a specific time or another action in the future.

1.  **Action Completed Before a Future Time/Event**:
    -   *Example*: By the time you arrive, I **will have finished** my homework.
    -   *Example*: By next year, she **will have graduated**.
    -   *Example*: They **will have built** the bridge by 2025.

**Forming the Future Perfect:**
-   Structure: subject + will + have + past participle (verb 3rd form).
    -   *Example*: He **will have left** by 10 PM.
    -   *Example*: You **will have completed** the course by next month.`,
        Urdu: `Future Perfect زمانہ اس کام کو بیان کرنے کے لیے استعمال ہوتا ہے جو مستقبل میں ایک مخصوص وقت یا دوسرے کام سے پہلے مکمل ہو چکا ہوگا۔

1.  **مستقبل کے وقت/واقعہ سے پہلے مکمل ہونے والا کام**:
    -   *مثال*: جب تک تم پہنچو گے، میں اپنا ہوم ورک **ختم کر چکا ہوں گا**۔
    -   *مثال*: اگلے سال تک، وہ **گریجویٹ ہو چکی ہوگی**۔
    -   *مثال*: وہ 2025 تک پل **بنا چکے ہوں گے**۔

**Future Perfect بنانے کا طریقہ:**
-   ساخت: subject + will + have + past participle (فعل کی تیسری شکل)۔
    -   *مثال*: وہ رات 10 بجے تک **جا چکا ہوگا**۔
    -   *مثال*: تم اگلے مہینے تک کورس **مکمل کر چکے ہو گے**۔`,
        Marathi: `Future Perfect काळ हा भविष्यात एका विशिष्ट वेळेपूर्वी किंवा दुसऱ्या क्रियेपूर्वी पूर्ण होणाऱ्या क्रियेचे वर्णन करण्यासाठी वापरला जातो.

1.  **भविष्यातील वेळ/घटनेपूर्वी पूर्ण झालेली क्रिया**:
    -   *उदाहरण*: तुम्ही पोहोचेपर्यंत, मी माझा गृहपाठ **पूर्ण केलेला असेल**.
    -   *उदाहरण*: पुढच्या वर्षापर्यंत, ती **पदवीधर झालेली असेल**.
    -   *उदाहरण*: ते २०२५ पर्यंत पूल **बांधून पूर्ण करतील**.

**Future Perfect तयार करण्याची पद्धत:**
-   रचना: subject + will + have + past participle (क्रियापदाचे तिसरे रूप).
    -   *उदाहरण*: तो रात्री १० वाजेपर्यंत **निघून गेलेला असेल**.
    -   *उदाहरण*: तुम्ही पुढच्या महिन्यापर्यंत अभ्यासक्रम **पूर्ण केलेला असेल**.`
    },
    'future-perfect-continuous': {
        English: `The Future Perfect Continuous tense describes an action that will have been in progress for a duration of time up to a specific point in the future. It emphasizes the duration.

1.  **Duration of an Action up to a Future Point**:
    -   *Example*: By next month, I **will have been working** here for five years.
    -   *Example*: When he turns 60, he **will have been playing** the guitar for 50 years.

**Forming the Future Perfect Continuous:**
-   Structure: subject + will + have + been + verb-ing.
    -   *Example*: In June, we **will have been living** here for a decade.`,
        Urdu: `Future Perfect Continuous زمانہ اس کام کو بیان کرتا ہے جو مستقبل میں ایک مخصوص نقطہ تک ایک مدت کے لیے جاری رہا ہوگا۔ یہ مدت پر زور دیتا ہے۔

1.  **مستقبل کے نقطہ تک کام کی مدت**:
    -   *مثال*: اگلے مہینے تک، میں یہاں پانچ سال سے **کام کر رہا ہوں گا**۔
    -   *مثال*: جب وہ 60 سال کا ہوگا، تو وہ 50 سال سے گٹار **بجا رہا ہوگا**۔

**Future Perfect Continuous بنانے کا طریقہ:**
-   ساخت: subject + will + have + been + verb-ing.
    -   *مثال*: جون میں، ہم یہاں ایک دہائی سے **رہ رہے ہوں گے**۔`,
        Marathi: `Future Perfect Continuous काळ हा भविष्यात एका विशिष्ट बिंदूपर्यंत काही कालावधीसाठी चालू असलेल्या क्रियेचे वर्णन करतो. तो कालावधीवर जोर देतो.

1.  **भविष्यातील बिंदूपर्यंत क्रियेचा कालावधी**:
    -   *उदाहरण*: पुढच्या महिन्यापर्यंत, मी येथे पाच वर्षांपासून **काम करत आलेलो असेन**.
    -   *उदाहरण*: जेव्हा तो ६० वर्षांचा होईल, तेव्हा तो ५० वर्षांपासून गिटार **वाजवत आलेला असेल**.

**Future Perfect Continuous तयार करण्याची पद्धत:**
-   रचना: subject + will + have + been + verb-ing.
    -   *उदाहरण*: जूनमध्ये, आम्ही येथे एक दशकापासून **राहत आलेलो असू**.`
    },
    'gerunds-and-infinitives': {
      English: `A **Gerund** is a verb that acts like a noun and ends in -ing (e.g., 'swimming is fun'). An **Infinitive** is the base form of a verb, often preceded by 'to' (e.g., 'I want to swim').

**Usage:**
-   **Gerunds as Subjects**: **Smoking** is bad for you.
-   **Infinitives for Purpose**: I came here **to study**.
-   **Verbs followed by Gerunds**: I **enjoy reading**. (enjoy, finish, avoid, suggest)
-   **Verbs followed by Infinitives**: I **want to go**. (want, hope, decide, promise)`,
      Urdu: `**Gerund** ایک فعل ہے جو اسم کی طرح کام کرتا ہے اور -ing پر ختم ہوتا ہے (مثلاً، 'swimming is fun')۔ **Infinitive** فعل کی بنیادی شکل ہے, اکثر اس سے پہلے 'to' آتا ہے (مثلاً، 'I want to swim')۔

**استعمال:**
-   **موضوع کے طور پر Gerunds**: **Smoking** is bad for you.
-   **مقصد کے لیے Infinitives**: I came here **to study**.
-   **Gerunds کے بعد آنے والے فعل**: I **enjoy reading**. (enjoy, finish, avoid, suggest)
-   **Infinitives کے بعد آنے والے فعل**: I **want to go**. (want, hope, decide, promise)`,
      Marathi: `**Gerund** हे एक क्रियापद आहे जे नामाप्रमाणे कार्य करते आणि -ing मध्ये संपते (उदा., 'swimming is fun'). **Infinitive** हे क्रियापदाचे मूळ रूप आहे, ज्याच्या आधी अनेकदा 'to' येते (उदा., 'I want to swim').

**वापर:**
-   **कर्ता म्हणून Gerunds**: **Smoking** is bad for you.
-   **उद्देशासाठी Infinitives**: I came here **to study**.
-   **Gerunds नंतर येणारी क्रियापदे**: I **enjoy reading**. (enjoy, finish, avoid, suggest)
-   **Infinitives नंतर येणारी क्रियापदे**: I **want to go**. (want, hope, decide, promise)`
    },
    'active-and-passive-voice': {
      English: `**Active Voice**: The subject performs the action. (e.g., "The cat chased the mouse.")
**Passive Voice**: The subject receives the action. The focus is on the action, not the doer. (e.g., "The mouse was chased by the cat.")

**When to use Passive Voice:**
-   When the doer of the action is unknown or unimportant. (e.g., "My wallet was stolen.")
-   In scientific or formal writing. (e.g., "The water was heated to 100°C.")

**Form**: subject + auxiliary verb (be) + past participle.`,
      Urdu: `**Active Voice**: فاعل کام انجام دیتا ہے۔ (مثال: "بلی نے چوہے کا پیچھا کیا۔")
**Passive Voice**: مفعول پر کام کیا جاتا ہے۔ توجہ کام پر ہوتی ہے، کرنے والے پر نہیں۔ (مثال: "چوہے کا پیچھا بلی نے کیا۔")

**Passive Voice کب استعمال کریں:**
-   جب کام کرنے والا نامعلوم یا غیر اہم ہو۔ (مثال: "میرا بٹوہ چوری ہو گیا۔")
-   سائنسی یا رسمی تحریر میں۔ (مثال: "پانی کو 100 ڈگری سینٹی گریڈ تک گرم کیا گیا۔")

**ساخت**: subject + معاون فعل (be) + past participle.`,
      Marathi: `**Active Voice**: कर्ता क्रिया करतो. (उदा., "मांजराने उंदराचा पाठलाग केला.")
**Passive Voice**: कर्त्यावर क्रिया केली जाते. क्रिया करणाऱ्यावर नव्हे, तर क्रियेवर लक्ष केंद्रित केले जाते. (उदा., "उंदराचा पाठलाग मांजराने केला.")

**Passive Voice केव्हा वापरावा:**
-   जेव्हा क्रिया करणारा अज्ञात किंवा कमी महत्त्वाचा असतो. (उदा., "माझे पाकीट चोरले गेले.")
-   वैज्ञानिक किंवा औपचारिक लेखनात. (उदा., "पाणी 100°C पर्यंत गरम केले गेले.")

**रचना**: subject + सहाय्यक क्रियापद (be) + past participle.`
    },
    'direct-and-indirect-speech': {
        English: `**Direct Speech**: Reports the exact words of the speaker, enclosed in quotation marks.
-   *Example*: He said, "I am tired."

**Indirect Speech (Reported Speech)**: Reports what the speaker said without quoting their exact words. Tenses, pronouns, and time expressions often change.
-   *Example*: He said that he was tired.

**Key Changes (Direct to Indirect):**
-   Present Simple -> Past Simple ("I am" -> "he was")
-   Present Continuous -> Past Continuous
-   Present Perfect -> Past Perfect
-   'will' -> 'would'
-   'can' -> 'could'
-   'today' -> 'that day'
-   'tomorrow' -> 'the next day'`,
        Urdu: `**Direct Speech**: بولنے والے کے عین الفاظ کو واوین (quotation marks) میں بیان کرتا ہے۔
-   *مثال*: اس نے کہا، "میں تھکا ہوا ہوں۔"

**Indirect Speech (Reported Speech)**: بولنے والے کی بات کو اس کے عین الفاظ کے بغیر بیان کرتا ہے۔ زمانے، ضمیر، اور وقت کے تاثرات اکثر بدل جاتے ہیں۔
-   *مثال*: اس نے کہا کہ وہ تھکا ہوا تھا۔

**اہم تبدیلیاں (Direct سے Indirect):**
-   Present Simple -> Past Simple ("I am" -> "he was")
-   Present Continuous -> Past Continuous
-   Present Perfect -> Past Perfect
-   'will' -> 'would'
-   'can' -> 'could'
-   'today' -> 'that day'
-   'tomorrow' -> 'the next day'`,
        Marathi: `**Direct Speech**: बोलणाऱ्याचे अचूक शब्द अवतरण चिन्हांमध्ये नोंदवते.
-   *उदाहरण*: तो म्हणाला, "मी थकलो आहे."

**Indirect Speech (Reported Speech)**: बोलणाऱ्याने काय म्हटले ते त्यांच्या अचूक शब्दांशिवाय नोंदवते. काळ, सर्वनामे आणि वेळेची अभिव्यक्ती अनेकदा बदलतात.
-   *उदाहरण*: तो म्हणाला की तो थकला होता.

**मुख्य बदल (Direct to Indirect):**
-   Present Simple -> Past Simple ("I am" -> "he was")
-   Present Continuous -> Past Continuous
-   Present Perfect -> Past Perfect
-   'will' -> 'would'
-   'can' -> 'could'
-   'today' -> 'that day'
-   'tomorrow' -> 'the next day'`
    },
    'clauses': {
      English: `A **Clause** is a group of words that contains a subject and a verb.

**Types of Clauses:**

1.  **Independent Clause**: Expresses a complete thought and can stand alone as a sentence.
    -   *Example*: **She sang a song**.

2.  **Dependent (or Subordinate) Clause**: Does not express a complete thought and cannot stand alone. It often starts with a subordinating conjunction (e.g., because, although, when).
    -   *Example*: ...**because she was happy**.

*Full Sentence*: **She sang a song** (Independent) **because she was happy** (Dependent).`,
      Urdu: `**Clause** الفاظ کا ایک گروہ ہے جس میں ایک فاعل اور ایک فعل ہوتا ہے۔

**Clauses کی اقسام:**

1.  **آزاد جملہ (Independent Clause)**: ایک مکمل خیال کا اظہار کرتا ہے اور ایک جملے کے طور پر اکیلے کھڑا ہو سکتا ہے۔
    -   *مثال*: **اس نے ایک گانا گایا**۔

2.  **منحصر جملہ (Dependent or Subordinate) Clause**: ایک مکمل خیال کا اظہار نہیں کرتا اور اکیلے کھڑا نہیں ہو سکتا۔ यह اکثر ایک ماتحت حرف عطف (जैसे because, although, when) سے شروع ہوتا ہے۔
    -   *مثال*: ...**کیونکہ وہ خوش تھی**۔

*پورا جملہ*: **اس نے ایک گانا گایا** (آزاد) **کیونکہ وہ خوش تھی** (منحصر)۔`,
      Marathi: `**Clause** हा शब्दांचा एक गट आहे ज्यात एक कर्ता आणि एक क्रियापद असते.

**Clauses चे प्रकार:**

1.  **Independent Clause**: एक पूर्ण विचार व्यक्त करतो आणि एक वाक्य म्हणून स्वतः उभा राहू शकतो.
    -   *उदाहरण*: **तिने एक गाणे गायले**.

2.  **Dependent (or Subordinate) Clause**: एक पूर्ण विचार व्यक्त करत नाही आणि स्वतः उभा राहू शकत नाही. हे अनेकदा एका गौण उभयान्वयी अव्ययाने (उदा., because, although, when) सुरू होते.
    -   *उदाहरण*: ...**कारण ती आनंदी होती**.

*पूर्ण वाक्य*: **तिने एक गाणे गायले** (Independent) **कारण ती आनंदी होती** (Dependent).`
    }
};

const englishGrammarChapters: Chapter[] = [
    { id: 'parts-of-speech', name: 'Parts of Speech' },
    { id: 'nouns', name: 'Nouns' },
    { id: 'pronouns', name: 'Pronouns' },
    { id: 'verbs', name: 'Verbs' },
    { id: 'adjectives', name: 'Adjectives' },
    { id: 'adverbs', name: 'Adverbs' },
    { id: 'prepositions', name: 'Prepositions' },
    { id: 'conjunctions', name: 'Conjunctions' },
    { id: 'interjections', name: 'Interjections' },
    { id: 'articles', name: 'Articles' },
    { id: 'subject-verb-agreement', name: 'Subject-Verb Agreement' },
    { id: 'tenses', name: 'Tenses' },
    { id: 'present-simple', name: 'Present Simple' },
    { id: 'present-continuous', name: 'Present Continuous' },
    { id: 'present-perfect', name: 'Present Perfect' },
    { id: 'present-perfect-continuous', name: 'Present Perfect Continuous' },
    { id: 'past-simple', name: 'Past Simple' },
    { id: 'past-continuous', name: 'Past Continuous' },
    { id: 'past-perfect', name: 'Past Perfect' },
    { id: 'past-perfect-continuous', name: 'Past Perfect Continuous' },
    { id: 'future-simple', name: 'Future Simple' },
    { id: 'future-continuous', name: 'Future Continuous' },
    { id: 'future-perfect', name: 'Future Perfect' },
    { id: 'future-perfect-continuous', name: 'Future Perfect Continuous' },
    { id: 'modal-verbs', name: 'Modal Verbs', hasSubChapters: true },
    { id: 'causative-verbs', name: 'Causative Verbs', hasSubChapters: true },
    { id: 'gerunds-and-infinitives', name: 'Gerunds & Infinitives' },
    { id: 'active-and-passive-voice', name: 'Active and Passive Voice' },
    { id: 'direct-and-indirect-speech', name: 'Direct and Indirect Speech' },
    { id: 'clauses', name: 'Clauses' },
    { id: 'conditional-sentences', name: 'Conditional Sentences' },
    { id: 'simple-sentences', name: 'Simple Sentences' },
    { id: 'compound-sentences', name: 'Compound Sentences' },
    { id: 'complex-sentences', name: 'Complex Sentences' },
    { id: 'degrees-of-comparison', name: 'Degrees of Comparison' },
    { id: 'determiners', name: 'Determiners' },
    { id: 'question-tags', name: 'Question Tags' },
    { id: 'wh-questions', name: 'WH Questions' },
    { id: 'phrasal-verbs', name: 'Phrasal Verbs' },
    { id: 'collocations', name: 'Collocations' },
    { id: 'idioms-and-phrases', name: 'Idioms & Phrases' },
    { id: 'synonyms', name: 'Synonyms' },
    { id: 'antonyms', name: 'Antonyms' },
    { id: 'vocabulary-building', name: 'Vocabulary Building' },
    { id: 'sentence-structure', name: 'Sentence Structure' },
    { id: 'paragraph-structure', name: 'Paragraph Structure' },
    { id: 'capitalization-rules', name: 'Capitalization Rules' },
    { id: 'punctuation', name: 'Punctuation' },
    { id: 'spelling-rules', name: 'Spelling Rules' },
    { id: 'time-expressions', name: 'Time Expressions' },
    { id: 'frequency-expressions', name: 'Frequency Expressions' },
    { id: 'formal-vs-informal-english', name: 'Formal vs Informal English' },
    { id: 'academic-grammar', name: 'Academic Grammar' },
    { id: 'business-english', name: 'Business English' },
    { id: 'report-writing-grammar', name: 'Report Writing Grammar' },
    { id: 'email-grammar', name: 'Email Grammar' },
    { id: 'essay-grammar', name: 'Essay Grammar' },
    { id: 'nominalization', name: 'Nominalization' },
    { id: 'inversion', name: 'Inversion' },
    { id: 'ellipsis', name: 'Ellipsis' },
    { id: 'cleft-sentences', name: 'Cleft Sentences' },
    { id: 'subjunctive-mood', name: 'Subjunctive Mood' },
    { id: 'relative-pronouns', name: 'Relative Pronouns' },
    { id: 'relative-clauses', name: 'Relative Clauses' },
    { id: 'purpose-clauses', name: 'Purpose Clauses' },
    { id: 'time-clauses', name: 'Time Clauses' },
    { id: 'reduced-clauses', name: 'Reduced Clauses' },
    { id: 'parallelism', name: 'Parallelism' },
    { id: 'prefixes', name: 'Prefixes' },
    { id: 'suffixes', name: 'Suffixes' },
    { id: 'word-formation-patterns', name: 'Word Formation Patterns' }
];

const orderedChapters: Chapter[] = [
    { id: 'tenses', name: 'Tenses' },
    { id: 'present-simple', name: 'Present Simple' },
    { id: 'present-continuous', name: 'Present Continuous' },
    { id: 'present-perfect', name: 'Present Perfect' },
    { id: 'present-perfect-continuous', name: 'Present Perfect Continuous' },
    { id: 'past-simple', name: 'Past Simple' },
    { id: 'past-continuous', name: 'Past Continuous' },
    { id: 'past-perfect', name: 'Past Perfect' },
    { id: 'past-perfect-continuous', name: 'Past Perfect Continuous' },
    { id: 'future-simple', name: 'Future Simple' },
    { id: 'future-continuous', name: 'Future Continuous' },
    { id: 'future-perfect', name: 'Future Perfect' },
    { id: 'future-perfect-continuous', name: 'Future Perfect Continuous' },
    { id: 'modal-verbs', name: 'Modal Verbs', hasSubChapters: true },
    { id: 'causative-verbs', name: 'Causative Verbs', hasSubChapters: true },
    { id: 'parts-of-speech', name: 'Parts of Speech' },
    { id: 'nouns', name: 'Nouns' },
    { id: 'pronouns', name: 'Pronouns' },
    { id: 'verbs', name: 'Verbs' },
    { id: 'adjectives', name: 'Adjectives' },
    { id: 'adverbs', name: 'Adverbs' },
    { id: 'prepositions', name: 'Prepositions' },
    { id: 'conjunctions', name: 'Conjunctions' },
    { id: 'interjections', name: 'Interjections' },
    { id: 'articles', name: 'Articles' },
    { id: 'subject-verb-agreement', name: 'Subject-Verb Agreement' },
    { id: 'gerunds-and-infinitives', name: 'Gerunds & Infinitives' },
    { id: 'active-and-passive-voice', name: 'Active and Passive Voice' },
    { id: 'direct-and-indirect-speech', name: 'Direct and Indirect Speech' },
    { id: 'clauses', name: 'Clauses' },
    { id: 'conditional-sentences', name: 'Conditional Sentences' },
    { id: 'simple-sentences', name: 'Simple Sentences' },
    { id: 'compound-sentences', name: 'Compound Sentences' },
    { id: 'complex-sentences', name: 'Complex Sentences' },
    { id: 'degrees-of-comparison', name: 'Degrees of Comparison' },
    { id: 'determiners', name: 'Determiners' },
    { id: 'question-tags', name: 'Question Tags' },
    { id: 'wh-questions', name: 'WH Questions' },
    { id: 'phrasal-verbs', name: 'Phrasal Verbs' },
    { id: 'collocations', name: 'Collocations' },
    { id: 'idioms-and-phrases', name: 'Idioms & Phrases' },
    { id: 'synonyms', name: 'Synonyms' },
    { id: 'antonyms', name: 'Antonyms' },
    { id: 'vocabulary-building', name: 'Vocabulary Building' },
    { id: 'sentence-structure', name: 'Sentence Structure' },
    { id: 'paragraph-structure', name: 'Paragraph Structure' },
    { id: 'capitalization-rules', name: 'Capitalization Rules' },
    { id: 'punctuation', name: 'Punctuation' },
    { id: 'spelling-rules', name: 'Spelling Rules' },
    { id: 'time-expressions', name: 'Time Expressions' },
    { id: 'frequency-expressions', name: 'Frequency Expressions' },
    { id: 'formal-vs-informal-english', name: 'Formal vs Informal English' },
    { id: 'academic-grammar', name: 'Academic Grammar' },
    { id: 'business-english', name: 'Business English' },
    { id: 'report-writing-grammar', name: 'Report Writing Grammar' },
    { id: 'email-grammar', name: 'Email Grammar' },
    { id: 'essay-grammar', name: 'Essay Grammar' },
    { id: 'nominalization', name: 'Nominalization' },
    { id: 'inversion', name: 'Inversion' },
    { id: 'ellipsis', name: 'Ellipsis' },
    { id: 'cleft-sentences', name: 'Cleft Sentences' },
    { id: 'subjunctive-mood', name: 'Subjunctive Mood' },
    { id: 'relative-pronouns', name: 'Relative Pronouns' },
    { id: 'relative-clauses', name: 'Relative Clauses' },
    { id: 'purpose-clauses', name: 'Purpose Clauses' },
    { id: 'time-clauses', name: 'Time Clauses' },
    { id: 'reduced-clauses', name: 'Reduced Clauses' },
    { id: 'parallelism', name: 'Parallelism' },
    { id: 'prefixes', name: 'Prefixes' },
    { id: 'suffixes', name: 'Suffixes' },
    { id: 'word-formation-patterns', name: 'Word Formation Patterns' }
].filter((chapter, index, self) => 
    index === self.findIndex((c) => (
        c.id === chapter.id
    ))
);


export const classSubjects: ClassSubjects[] = [
    {
        class: '5th',
        subjects: [
            { id: 'english', name: 'English Grammar', icon: 'BookOpen', chapters: orderedChapters }
        ]
    },
    {
        class: '6th',
        subjects: [
            { id: 'english', name: 'English Grammar', icon: 'BookOpen', chapters: orderedChapters }
        ]
    },
    {
        class: '7th',
        subjects: [
            { id: 'english', name: 'English Grammar', icon: 'BookOpen', chapters: orderedChapters }
        ]
    },
    {
        class: '8th',
        subjects: [
            { id: 'english', name: 'English Grammar', icon: 'BookOpen', chapters: orderedChapters }
        ]
    },
    {
        class: '9th',
        subjects: [
            { id: 'english', name: 'English Grammar', icon: 'BookOpen', chapters: orderedChapters }
        ]
    },
    {
        class: '10th',
        subjects: [
            { id: 'english', name: 'English Grammar', icon: 'BookOpen', chapters: orderedChapters }
        ]
    }
];

const createPresentSimpleTest = (testId: string, difficulty: 'Easy' | 'Hard', numQuestions: number): AppTest => {
    const questionPool = [
        { 
            question: { English: 'She ___ (work) in a hospital.', Urdu: 'وہ ہسپتال میں ___ (کام) کرتی ہے۔', Marathi: 'ती हॉस्पिटलमध्ये ___ (काम) करते.' }, 
            options: ['work', 'works', 'is working', 'worked'], 
            correctAnswer: 'works', 
            explanation: {
                English: 'Correct! For third-person singular subjects like "She", we add -s to the verb in the Present Simple.',
                Urdu: 'درست! "She" جیسے تیسرے شخص واحد فاعل کے لیے، ہم حال سادہ میں فعل میں -s کا اضافہ کرتے ہیں۔',
                Marathi: 'बरोबर! "She" सारख्या तृतीय-पुरुष एकवचनी कर्त्यांसाठी, आपण वर्तमान साध्या काळात क्रियापदाला -s जोडतो.'
            }
        },
        { 
            question: { English: 'They ___ (play) football every Sunday.', Urdu: 'وہ ہر اتوار کو فٹ بال ___ (کھیلتے) ہیں۔', Marathi: 'ते दर रविवारी फुटबॉल ___ (खेळतात).' }, 
            options: ['play', 'plays', 'are playing', 'played'], 
            correctAnswer: 'play',
            explanation: {
                English: 'Excellent! For plural subjects like "They", we use the base form of the verb.',
                Urdu: 'بہت خوب! "They" جیسے جمع فاعل کے لیے، ہم فعل کی بنیادی شکل استعمال کرتے ہیں۔',
                Marathi: 'उत्तम! "They" सारख्या अनेकवचनी कर्त्यांसाठी, आपण क्रियापदाचे मूळ रूप वापरतो.'
            }
        },
        { 
            question: { English: 'Choose the correct sentence.', Urdu: 'صحیح جملہ منتخب کریں۔', Marathi: 'बरोबर वाक्य निवडा.' }, 
            options: ['He go to school by bus.', 'He goes to school by bus.', 'He is go to school by bus.', 'He going to school by bus.'], 
            correctAnswer: 'He goes to school by bus.',
            explanation: {
                English: 'That\'s right! With the third-person singular subject "He", the verb "go" becomes "goes".',
                Urdu: 'بالکل درست! تیسرے شخص واحد فاعل "He" کے ساتھ، فعل "go" کا "goes" بن جاتا ہے۔',
                Marathi: 'अगदी बरोबर! तृतीय-पुरुष एकवचनी कर्ता "He" सोबत, "go" क्रियापदाचे "goes" होते.'
            }
        },
        { 
            question: { English: "Translate to English: 'ہم ہر روز انگریزی سیکھتے ہیں۔'", Urdu: "انگریزی میں ترجمہ کریں: 'ہم ہر روز انگریزی سیکھتے ہیں۔'", Marathi: "इंग्रजीत भाषांतर करा: 'आम्ही दररोज इंग्रजी शिकतो.'" }, 
            options: ['We learn English every day.', 'We learns English every day.', 'We are learning English every day.', 'We learning English every day.'], 
            correctAnswer: 'We learn English every day.',
            explanation: {
                English: 'Perfect! For the plural subject "We", we use the base form of the verb "learn".',
                Urdu: 'کامل! جمع فاعل "We" کے لیے، ہم فعل "learn" کی بنیادی شکل استعمال کرتے ہیں۔',
                Marathi: 'उत्तम! अनेकवचनी कर्ता "We" साठी, आपण "learn" क्रियापदाचे मूळ रूप वापरतो.'
            }
        },
        {
            question: { English: 'The sun ___ (rise) in the east.', Urdu: 'سورج مشرق سے ___ (طلوع) ہوتا ہے۔', Marathi: 'सूर्य पूर्वेला ___ (उगवतो).' }, 
            options: ['rise', 'rises', 'is rising', 'rose'], 
            correctAnswer: 'rises',
            explanation: {
                English: 'Correct! "The sun" is a third-person singular subject, so we add -s to the verb for general truths.',
                Urdu: 'درست! "The sun" ایک تیسرا شخص واحد فاعل ہے، اس لیے ہم عمومی سچائیوں کے لیے فعل میں -s کا اضافہ करते ہیں۔',
                Marathi: 'बरोबर! "The sun" हा तृतीय-पुरुष एकवचनी कर्ता आहे, म्हणून आपण सामान्य सत्यांसाठी क्रियापदाला -s जोडतो.'
            }
        },
        { 
            question: { English: 'I ___ (not like) coffee.', Urdu: 'مجھے کافی ___ (پسند نہیں) ہے۔', Marathi: 'मला कॉफी ___ (आवडत नाही).' }, 
            options: ['do not like', 'does not like', 'am not liking', 'not like'], 
            correctAnswer: 'do not like',
            explanation: {
                English: 'Good job! To make a negative sentence with "I", we use "do not" + the base verb.',
                Urdu: 'بہت اچھا! "I" کے ساتھ منفی جملہ بنانے کے لیے، ہم "do not" + بنیادی فعل استعمال کرتے ہیں۔',
                Marathi: 'छान काम! "I" सह नकारात्मक वाक्य बनवण्यासाठी, आपण "do not" + क्रियापदाचे मूळ रूप वापरतो.'
            }
        },
        { 
            question: { English: 'Choose the correct sentence.', Urdu: 'صحیح جملہ منتخب کریں۔', Marathi: 'बरोबर वाक्य निवडा.' }, 
            options: ['They does not have a car.', 'They do not has a car.', 'They do not have a car.', 'They not have a car.'], 
            correctAnswer: 'They do not have a car.',
            explanation: {
                English: 'You got it! For the plural subject "They", the correct negative form is "do not have".',
                Urdu: 'آپ نے صحیح سمجھا! جمع فاعل "They" کے لیے، صحیح منفی شکل "do not have" ہے۔',
                Marathi: 'तुम्ही बरोबर ओळखले! अनेकवचनी कर्ता "They" साठी, योग्य नकारात्मक रूप "do not have" आहे.'
            }
        },
        { 
            question: { English: "Translate to English: 'کیا وہ فٹ بال کھیلتا ہے؟'", Urdu: "انگریزی میں ترجمہ کریں: 'کیا وہ فٹ بال کھیلتا ہے؟'", Marathi: "इंग्रजीत भाषांतर करा: 'तो फुटबॉल खेळतो का?'" }, 
            options: ['Does he plays football?', 'Do he play football?', 'Does he play football?', 'Is he play football?'], 
            correctAnswer: 'Does he play football?',
            explanation: {
                English: 'Correct! In a question with "does", the main verb must be in its base form ("play", not "plays").',
                Urdu: 'درست! "does" والے سوال میں، اہم فعل اپنی بنیادی شکل میں ہونا چاہیے ("play"، نہ کہ "plays")۔',
                Marathi: '"does" असलेल्या प्रश्नात, मुख्य क्रियापद त्याच्या मूळ रूपात ("play", "plays" नाही) असावे.'
            }
        },
        { 
            question: { English: 'My parents ___ (live) in a small town.', Urdu: 'میرے والدین ایک چھوٹے سے شہر میں ___ (رہتے) ہیں۔', Marathi: 'माझे पालक एका छोट्या शहरात ___ (राहतात).' }, 
            options: ['live', 'lives', 'are living', 'lived'], 
            correctAnswer: 'live',
            explanation: {
                English: 'That\'s right! "My parents" is a plural subject, so we use the base form of the verb "live".',
                Urdu: 'بالکل درست! "My parents" ایک جمع فاعل ہے، اس لیے ہم فعل "live" کی بنیادی شکل استعمال کرتے ہیں۔',
                Marathi: 'अगदी बरोबर! "My parents" हा अनेकवचनी कर्ता आहे, म्हणून आपण "live" क्रियापदाचे मूळ रूप वापरतो.'
            }
        },
        { 
            question: { English: 'What time ___ the movie start?', Urdu: 'فلم کس وقت ___ شروع ہوتی ہے؟', Marathi: 'चित्रपट किती वाजता ___ सुरू होतो?' }, 
            options: ['do', 'does', 'is', 'are'], 
            correctAnswer: 'does',
            explanation: {
                English: 'Perfect! When forming a question about a third-person singular subject ("the movie"), we use "does".',
                Urdu: 'کامل! جب تیسرے شخص واحد فاعل ("the movie") کے بارے میں سوال بناتے ہیں، تو ہم "does" استعمال کرتے ہیں۔',
                Marathi: 'उत्तम! जेव्हा तृतीय-पुरुष एकवचनी कर्त्याबद्दल ("the movie") प्रश्न बनवतो, तेव्हा आपण "does" वापरतो.'
            }
        }
    ];
    
    const shuffledPool = [...questionPool].sort(() => 0.5 - Math.random());
    const selectedQuestions = shuffledPool.slice(0, numQuestions);

    const questions = selectedQuestions.map(q => ({
        question: q.question,
        options: q.options.map((opt: string) => ({ English: opt, Urdu: opt, Marathi: opt })),
        correctAnswer: q.correctAnswer,
        explanation: q.explanation,
    }));

    return {
        id: testId,
        title: `Present Simple Test (${difficulty})`,
        subject: 'English',
        difficulty: difficulty,
        questions: questions,
        chapterId: 'present-simple',
    };
};

const createGenericTest = (chapterId: string, difficulty: 'Easy' | 'Hard', numQuestions: number = 10): AppTest => {
    const chapter = englishGrammarChapters.find(c => c.id === chapterId);
    const explanation = chapterExplanations[chapterId];
    return {
        id: `${chapterId}-${difficulty.toLowerCase()}`,
        title: `${chapter?.name} Test (${difficulty})`,
        subject: 'English',
        difficulty: difficulty,
        questions: explanation ? Array.from({ length: numQuestions }, (_, i) => ({
            question: { English: `This is a placeholder for ${chapter?.name} - Q${i+1}.`, Urdu: `یہ ${chapter?.name} کے لیے ایک جگہ ہے۔ - Q${i+1}`, Marathi: `हे ${chapter?.name} साठी एक जागा आहे. - Q${i+1}`},
            options: ['Option 1', 'Option 2', 'Option 3', 'Option 4'].map(o => ({ English: o, Urdu: o, Marathi: o})),
            correctAnswer: 'Option 1',
            explanation: explanation
        })) : [],
        chapterId: chapterId,
    };
};

const allTests: AppTest[] = [];

allTests.push(createPresentSimpleTest('present-simple-easy', 'Easy', 10));
allTests.push(createPresentSimpleTest('present-simple-hard', 'Hard', 10));


orderedChapters.forEach(chapter => {
    if (chapter.id !== 'present-simple') {
        allTests.push(createGenericTest(chapter.id, 'Easy'));
        allTests.push(createGenericTest(chapter.id, 'Hard'));
    }
});


export const mockTests: ClassTests[] = [
    ...['5th', '6th', '7th', '8th', '9th', '10th'].map(className => ({
        class: className,
        tests: allTests
    }))
];
