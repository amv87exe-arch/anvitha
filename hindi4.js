'use strict';
/* Hindi Class 4 layer (ICSE second language). Every item here is new: nothing repeats the Class 3 lists in langdata.js. */
(() => {
  const { h, pick, shuffle } = A;

  const D = {
    nounTypes: { v: 'व्यक्तिवाचक', j: 'जातिवाचक', b: 'भाववाचक' },
    nounHelp: { v: 'one particular person, place or thing', j: 'a whole kind or group', b: 'a feeling, quality or state you cannot touch' },
    nouns: [
      ['बेंगलुरु', 'v'], ['गंगा', 'v'], ['हिमालय', 'v'], ['अन्विता', 'v'], ['भारत', 'v'], ['इटली', 'v'], ['कावेरी', 'v'], ['ताजमहल', 'v'], ['रामायण', 'v'], ['मैसूर', 'v'],
      ['लड़का', 'j'], ['नदी', 'j'], ['पहाड़', 'j'], ['शहर', 'j'], ['किताब', 'j'], ['पेड़', 'j'], ['गाय', 'j'], ['पक्षी', 'j'], ['देश', 'j'], ['बच्चा', 'j'],
      ['मिठास', 'b'], ['बचपन', 'b'], ['खुशी', 'b'], ['ईमानदारी', 'b'], ['दोस्ती', 'b'], ['बुढ़ापा', 'b'], ['थकान', 'b'], ['सच्चाई', 'b'], ['वीरता', 'b'], ['प्यार', 'b']
    ],
    /* word → भाववाचक संज्ञा */
    bhav: [['मीठा', 'मिठास'], ['बच्चा', 'बचपन'], ['सुंदर', 'सुंदरता'], ['बूढ़ा', 'बुढ़ापा'], ['अच्छा', 'अच्छाई'], ['मित्र', 'मित्रता'], ['ईमानदार', 'ईमानदारी'], ['थकना', 'थकान'], ['हँसना', 'हँसी'], ['वीर', 'वीरता'], ['सच्चा', 'सच्चाई'], ['चतुर', 'चतुराई'], ['ऊँचा', 'ऊँचाई'], ['लंबा', 'लंबाई'], ['दोस्त', 'दोस्ती']],

    pronSent: [['[वह] बाज़ार गई।', 'she went to the market'], ['[मैं] चित्र बना रही हूँ।', 'I am drawing a picture'], ['माँ ने [हमें] कहानी सुनाई।', 'Mother told us a story'], ['[तुम] बहुत अच्छा गाते हो।', 'you sing very well'], ['दादाजी, [आप] चाय लेंगे?', 'Grandpa, will you have tea?'], ['रीना ने [उसे] किताब दी।', 'Reena gave him/her a book'], ['[वे] कल मैसूर जाएँगे।', 'they will go to Mysuru tomorrow']],
    pronFill: [['___ अन्विता हूँ।', 'मैं', 'हूँ goes only with मैं'], ['___ कहाँ रहते हो?', 'तुम', 'हो goes with तुम'], ['___ कल बेंगलुरु जाऊँगी।', 'मैं', 'जाऊँगी: I will go'], ['दादाजी, ___ चाय लेंगे?', 'आप', 'आप is the polite "you" for elders'], ['___ मेरे साथ खेलोगे?', 'तुम', 'खेलोगे goes with तुम'], ['रीना कहाँ है? ___ बाज़ार गई है।', 'वह', 'वह = he/she/that, for one person not here']],
    pronPoss: [['मैं', 'मेरा', 'my'], ['हम', 'हमारा', 'our'], ['तुम', 'तुम्हारा', 'your'], ['आप', 'आपका', 'your (polite)'], ['वह', 'उसका', 'his / her'], ['वे', 'उनका', 'their'], ['यह', 'इसका', 'his / her / its (near)']],

    /* [sentence with [विशेषण], विशेष्य] */
    adjSent: [['आसमान में [सफ़ेद] बादल हैं।', 'बादल'], ['मेज़ पर [दो] पेंसिलें हैं।', 'पेंसिलें'], ['आम [मीठा] है।', 'आम'], ['[लंबी] रेलगाड़ी पुल से गुज़री।', 'रेलगाड़ी'], ['दादी ने [गरम] दूध दिया।', 'दूध'], ['बगीचे में [रंग-बिरंगे] फूल खिले हैं।', 'फूल'], ['राजू [ईमानदार] लड़का है।', 'लड़का'], ['[छोटी] बिल्ली सो रही है।', 'बिल्ली'], ['मुझे [ठंडा] पानी चाहिए।', 'पानी'], ['स्कूल का मैदान [बड़ा] है।', 'मैदान']],
    /* noun → विशेषण */
    adjMake: [['भूख', 'भूखा'], ['प्यास', 'प्यासा'], ['ज़हर', 'ज़हरीला'], ['चमक', 'चमकीला'], ['बल', 'बलवान'], ['दया', 'दयालु'], ['धन', 'धनवान'], ['सुख', 'सुखी'], ['दुख', 'दुखी'], ['लालच', 'लालची'], ['समझ', 'समझदार'], ['पहाड़', 'पहाड़ी'], ['रंग', 'रंगीन'], ['नमक', 'नमकीन']],

    kaalNames: { past: 'भूतकाल', pres: 'वर्तमान काल', fut: 'भविष्यत् काल' },
    kaalHelp: { past: 'already happened: था, थी, ने … -या', pres: 'happening now or every day: है, हैं, रहा है', fut: 'will happen: -गा, -गी, -गे' },
    kaalSent: [
      ['मैं कल पार्क गई थी।', 'past'], ['पापा ने खाना बनाया।', 'past'], ['मैंने चिट्ठी लिखी।', 'past'], ['चिड़िया पेड़ पर बैठी थी।', 'past'], ['राजू ने किताब पढ़ी।', 'past'],
      ['अन्विता गाना गा रही है।', 'pres'], ['माँ चाय पीती हैं।', 'pres'], ['बच्चे मैदान में खेल रहे हैं।', 'pres'], ['मैं रोज़ स्कूल जाती हूँ।', 'pres'], ['सूरज पूरब में उगता है।', 'pres'],
      ['हम अगले साल भारत जाएँगे।', 'fut'], ['कल बारिश होगी।', 'fut'], ['दादी कहानी सुनाएँगी।', 'fut'], ['तुम शाम को क्या करोगे?', 'fut'], ['हम ट्रेन से मैसूर जाएँगे।', 'fut']
    ],
    /* [present, past, future] */
    kaalSets: [
      ['मैं खाना खाती हूँ।', 'मैंने खाना खाया।', 'मैं खाना खाऊँगी।'], ['वह गाना गाता है।', 'उसने गाना गाया।', 'वह गाना गाएगा।'],
      ['हम पार्क जाते हैं।', 'हम पार्क गए।', 'हम पार्क जाएँगे।'], ['बच्चे किताब पढ़ते हैं।', 'बच्चों ने किताब पढ़ी।', 'बच्चे किताब पढ़ेंगे।'],
      ['माँ चाय बनाती हैं।', 'माँ ने चाय बनाई।', 'माँ चाय बनाएँगी।'], ['चिड़िया उड़ती है।', 'चिड़िया उड़ी।', 'चिड़िया उड़ेगी।']
    ],

    /* अनेक शब्दों के लिए एक शब्द */
    ek: [
      ['जो पढ़ाता है', 'अध्यापक'], ['जो सच बोलता है', 'सत्यवादी'], ['जिसके माता-पिता न हों', 'अनाथ'], ['जो दिखाई न दे', 'अदृश्य'], ['जो पढ़ा-लिखा न हो', 'अनपढ़'],
      ['जो खेती करता है', 'किसान'], ['जो कपड़े सिलता है', 'दर्ज़ी'], ['जो मिट्टी के बर्तन बनाता है', 'कुम्हार'], ['जो सोने-चाँदी के गहने बनाता है', 'सुनार'], ['जो रोगियों का इलाज करता है', 'चिकित्सक'],
      ['जो बहुत बोलता है', 'बातूनी'], ['जो कम बोलता है', 'मितभाषी'], ['जो दूसरों पर दया करता है', 'दयालु'], ['जो ईश्वर में विश्वास करता है', 'आस्तिक'], ['जो हर सप्ताह होता है', 'साप्ताहिक'],
      ['जो हर दिन होता है', 'दैनिक'], ['जो कभी न मरे', 'अमर'], ['जिसका कोई अंत न हो', 'अनंत'], ['जो देश से प्रेम करता है', 'देशभक्त'], ['जो बहुत मेहनत करता है', 'परिश्रमी'],
      ['जहाँ पुस्तकें रखी जाती हैं', 'पुस्तकालय'], ['जो विदेश से आया हो', 'विदेशी'], ['जहाँ पढ़ाई होती है', 'विद्यालय'], ['जहाँ रोगियों का इलाज होता है', 'चिकित्सालय'], ['जो किसी से नहीं डरता', 'निडर']
    ],

    /* [idiom, meaning, example sentence, English] */
    muh: [
      ['आँखों का तारा', 'बहुत प्यारा', 'अन्विता अपने दादा-दादी की आँखों का तारा है।', 'apple of the eye'],
      ['नौ दो ग्यारह होना', 'भाग जाना', 'पुलिस को देखते ही चोर नौ दो ग्यारह हो गया।', 'to run away'],
      ['दाँत खट्टे करना', 'बुरी तरह हराना', 'भारतीय सैनिकों ने दुश्मन के दाँत खट्टे कर दिए।', 'to defeat badly'],
      ['ईद का चाँद होना', 'बहुत दिनों बाद दिखना', 'तुम तो ईद का चाँद हो गए हो, कहाँ थे?', 'to be seen rarely'],
      ['आग बबूला होना', 'बहुत गुस्सा होना', 'टूटा गिलास देखकर मालिक आग बबूला हो गया।', 'to be furious'],
      ['हाथ बँटाना', 'मदद करना', 'अन्विता रसोई में माँ का हाथ बँटाती है।', 'to lend a hand'],
      ['पानी-पानी होना', 'बहुत शर्मिंदा होना', 'झूठ पकड़े जाने पर वह पानी-पानी हो गया।', 'to be ashamed'],
      ['नाक में दम करना', 'बहुत परेशान करना', 'शरारती बंदरों ने सबकी नाक में दम कर दिया।', 'to pester'],
      ['फूला न समाना', 'बहुत खुश होना', 'इनाम पाकर रीना फूली न समाई।', 'to be overjoyed'],
      ['मुँह में पानी आना', 'खाने का मन करना', 'गरम जलेबियाँ देखकर मुँह में पानी आ गया।', 'mouth-watering'],
      ['घर सिर पर उठा लेना', 'बहुत शोर मचाना', 'बच्चों ने खेल-खेल में घर सिर पर उठा लिया।', 'to make a racket'],
      ['कमर कसना', 'तैयार होना', 'परीक्षा के लिए सबने कमर कस ली।', 'to get ready'],
      ['दिन-रात एक करना', 'बहुत मेहनत करना', 'किसान ने दिन-रात एक करके फ़सल उगाई।', 'to work very hard'],
      ['हाथ-पैर फूलना', 'घबरा जाना', 'साँप देखकर उसके हाथ-पैर फूल गए।', 'to panic'],
      ['टेढ़ी खीर', 'बहुत कठिन काम', 'पहाड़ की चोटी पर चढ़ना टेढ़ी खीर है।', 'a hard nut to crack']
    ],

    /* पर्यायवाची: [word, synonym 1, synonym 2, English] */
    syn: [
      ['आग', 'अग्नि', 'अनल', 'fire'], ['नदी', 'सरिता', 'तटिनी', 'river'], ['पहाड़', 'पर्वत', 'गिरि', 'mountain'], ['समुद्र', 'सागर', 'जलधि', 'sea'],
      ['दिन', 'दिवस', 'वासर', 'day'], ['राजा', 'नृप', 'भूप', 'king'], ['घोड़ा', 'अश्व', 'घोटक', 'horse'], ['शेर', 'सिंह', 'केसरी', 'lion'],
      ['कमल', 'जलज', 'पंकज', 'lotus'], ['दूध', 'दुग्ध', 'पय', 'milk'], ['सोना', 'स्वर्ण', 'कनक', 'gold'], ['शरीर', 'देह', 'तन', 'body'],
      ['बेटा', 'पुत्र', 'सुत', 'son'], ['बेटी', 'पुत्री', 'सुता', 'daughter'], ['भगवान', 'ईश्वर', 'प्रभु', 'God'], ['पक्षी', 'खग', 'विहग', 'bird'],
      ['मनुष्य', 'मानव', 'नर', 'human'], ['गाय', 'धेनु', 'गौ', 'cow'], ['बिजली', 'विद्युत', 'दामिनी', 'lightning']
    ],
    /* विलोम: [word, opposite, English] */
    opp: [
      ['आदर', 'अनादर', 'respect'], ['आशा', 'निराशा', 'hope'], ['उदय', 'अस्त', 'rise / set'], ['उचित', 'अनुचित', 'proper'], ['ऊँचा', 'नीचा', 'high'],
      ['गुण', 'अवगुण', 'virtue'], ['जन्म', 'मृत्यु', 'birth'], ['ज्ञान', 'अज्ञान', 'knowledge'], ['देश', 'विदेश', 'own country / abroad'], ['नया', 'पुराना', 'new'],
      ['पाप', 'पुण्य', 'sin / good deed'], ['प्रश्न', 'उत्तर', 'question'], ['मित्र', 'शत्रु', 'friend'], ['सुख', 'दुख', 'joy'], ['सफल', 'असफल', 'successful'],
      ['लाभ', 'हानि', 'profit'], ['आरंभ', 'अंत', 'beginning'], ['कठिन', 'सरल', 'difficult'], ['पास', 'दूर', 'near'], ['शांति', 'अशांति', 'peace']
    ],

    /* शुद्ध वर्तनी: [correct, wrong, wrong, wrong, tip] */
    spell: [
      ['पुस्तक', 'पूस्तक', 'पुसतक', 'पुस्ताक', 'पु has a short उ'], ['विद्यालय', 'विदयालय', 'विद्यलय', 'वीद्यालय', 'द्य is a joined letter'],
      ['अध्यापक', 'अधयापक', 'आध्यापक', 'अध्यापिक', 'ध्य is a joined letter'], ['परीक्षा', 'परिक्षा', 'परीकशा', 'परीच्छा', 'री has a long ई'],
      ['मिठाई', 'मीठाई', 'मिठायी', 'मिठाइ', 'मि has a short इ'], ['कृपया', 'कृप्या', 'क्रपया', 'किरपया', 'कृ uses the ृ sign; प and या are separate'],
      ['आशीर्वाद', 'आर्शीवाद', 'आशिर्वाद', 'आशीरवाद', 'the र्‍ hook sits on वा: र्वा'], ['उज्ज्वल', 'उज्जवल', 'उज्वल', 'उजवल', 'ज् + ज्व: two half letters'],
      ['सप्ताह', 'सपताह', 'साप्ताह', 'सप्ताहा', 'प्त is a joined letter'], ['प्रार्थना', 'प्राथना', 'पार्थना', 'प्रार्थाना', 'प्रा + र्थ + ना'],
      ['रविवार', 'रवीवार', 'रविवर', 'रवीवर', 'वि has a short इ'], ['सूर्य', 'सुर्य', 'सूरय', 'सूय्र', 'सू long ऊ, then र्य'],
      ['स्वास्थ्य', 'स्वास्थ', 'स्वस्थ्य', 'सवास्थ्य', 'ends in थ्य'], ['व्यायाम', 'वयायाम', 'व्यायम', 'व्यामाम', 'व्या + या + म'],
      ['इच्छा', 'ईच्छा', 'इछा', 'इच्चा', 'च् + छ = च्छ'], ['ऋषि', 'रिषि', 'रिशी', 'ऋशि', 'starts with the vowel ऋ']
    ],

    /* विराम चिह्न */
    marks: [['।', 'पूर्ण विराम', 'full stop: ends a statement'], ['?', 'प्रश्नवाचक चिह्न', 'question mark'], ['!', 'विस्मयादिबोधक चिह्न', 'exclamation: surprise, joy, fear'], [',', 'अल्प विराम', 'comma: a short pause'], ['“ ”', 'उद्धरण चिह्न', 'quotation marks: someone’s exact words'], ['-', 'योजक चिह्न', 'hyphen: joins word pairs like माता-पिता']],
    endSent: [['तुम कहाँ जा रहे हो', '?'], ['मैं रोज़ स्कूल जाती हूँ', '।'], ['क्या आज बारिश होगी', '?'], ['वाह, कितना सुंदर फूल है', '!'], ['हमारा देश भारत है', '।'], ['तुम्हारा नाम क्या है', '?'], ['शाबाश, तुमने बहुत अच्छा किया', '!'], ['सूरज पूरब में उगता है', '।'], ['अरे, कितना बड़ा साँप', '!']],
    commaSent: [
      ['मैंने आम, केले, अंगूर और सेब खरीदे।', 'मैंने आम केले, अंगूर, और सेब खरीदे।', 'मैंने, आम केले अंगूर और सेब खरीदे।'],
      ['रीना, मीना और टीना बहनें हैं।', 'रीना मीना, और टीना बहनें हैं।', 'रीना मीना और, टीना बहनें हैं।'],
      ['हमने लाल, नीले, पीले और हरे गुब्बारे उड़ाए।', 'हमने लाल नीले, पीले, और हरे गुब्बारे उड़ाए।', 'हमने, लाल नीले पीले और हरे गुब्बारे उड़ाए।']
    ],

    num51: ['इक्यावन', 'बावन', 'तिरपन', 'चौवन', 'पचपन', 'छप्पन', 'सत्तावन', 'अट्ठावन', 'उनसठ', 'साठ', 'इकसठ', 'बासठ', 'तिरसठ', 'चौंसठ', 'पैंसठ', 'छियासठ', 'सड़सठ', 'अड़सठ', 'उनहत्तर', 'सत्तर', 'इकहत्तर', 'बहत्तर', 'तिहत्तर', 'चौहत्तर', 'पचहत्तर', 'छिहत्तर', 'सतहत्तर', 'अठहत्तर', 'उनासी', 'अस्सी', 'इक्यासी', 'बयासी', 'तिरासी', 'चौरासी', 'पचासी', 'छियासी', 'सत्तासी', 'अट्ठासी', 'नवासी', 'नब्बे', 'इक्यानवे', 'बानवे', 'तिरानवे', 'चौरानवे', 'पचानवे', 'छियानवे', 'सत्तानवे', 'अट्ठानवे', 'निन्यानवे', 'सौ'],

    passages: [
      { title: 'लालबाग की सैर', en: 'A trip to Lalbagh', text: 'रविवार को अन्विता अपने माता-पिता के साथ लालबाग गई। लालबाग बेंगलुरु का एक बहुत बड़ा और सुंदर बगीचा है। वहाँ काँच का एक घर है, जिसमें हर साल फूलों की प्रदर्शनी लगती है। अन्विता ने झील में बत्तखें देखीं और पेड़ों की छाँव में बैठकर इडली खाई। घर लौटते समय उसने कहा, “अगले रविवार हम फिर यहाँ आएँगे।”',
        trans: 'On Sunday Anvitha went to Lalbagh with her parents. Lalbagh is a very big, beautiful garden in Bengaluru. It has a glass house where a flower show is held every year. Anvitha saw ducks in the lake and ate idli sitting in the shade of the trees. On the way home she said, "We will come here again next Sunday."',
        qs: [['अन्विता लालबाग कब गई? (When did she go?)', 'रविवार को', 'सोमवार को', 'शनिवार को'], ['लालबाग किस शहर में है? (Which city?)', 'बेंगलुरु', 'मैसूर', 'दिल्ली'], ['काँच के घर में क्या लगती है? (What is held in the glass house?)', 'फूलों की प्रदर्शनी', 'किताबों का मेला', 'खिलौनों की दुकान'], ['अन्विता ने झील में क्या देखा? (What did she see in the lake?)', 'बत्तखें', 'नावें', 'मछुआरे'], ['“सुंदर” किस प्रकार का शब्द है? (What kind of word is सुंदर?)', 'विशेषण', 'संज्ञा', 'क्रिया']] },
      { title: 'नई जगह, नए दोस्त', en: 'New place, new friends', text: 'अन्विता कुछ सालों से इटली के फ़ोर्ली शहर में रहती है। वहाँ के लोग इतालवी भाषा बोलते हैं। अब उसका परिवार भारत लौट रहा है। अन्विता थोड़ी उदास है, क्योंकि उसे अपने इतालवी दोस्तों की याद आएगी। माँ ने समझाया, “बेंगलुरु में तुम्हारा नया स्कूल होगा, और वहाँ भी तुम नए दोस्त बनाओगी।” यह सुनकर अन्विता मुस्कुराई और उसने अपने दोस्तों के लिए एक सुंदर कार्ड बनाया।',
        trans: 'Anvitha has lived in Forlì, Italy, for a few years. People there speak Italian. Now her family is returning to India. Anvitha is a little sad because she will miss her Italian friends. Mother explained, "You will have a new school in Bengaluru, and you will make new friends there too." Hearing this, Anvitha smiled and made a beautiful card for her friends.',
        qs: [['अन्विता अभी किस शहर में रहती है? (Which city does she live in now?)', 'फ़ोर्ली', 'रोम', 'बेंगलुरु'], ['अन्विता उदास क्यों है? (Why is she sad?)', 'उसे दोस्तों की याद आएगी', 'उसे भूख लगी है', 'उसका खिलौना टूट गया'], ['माँ के अनुसार, बेंगलुरु में अन्विता क्या करेगी? (What will she do in Bengaluru?)', 'नए दोस्त बनाएगी', 'इतालवी पढ़ाएगी', 'घर पर ही रहेगी'], ['अन्विता ने दोस्तों के लिए क्या बनाया? (What did she make?)', 'कार्ड', 'केक', 'पतंग'], ['“उदास” का विलोम क्या है? (Opposite of उदास?)', 'खुश', 'दुखी', 'थका']] },
      { title: 'चींटी और कबूतर', en: 'The ant and the dove', text: 'एक दिन एक प्यासी चींटी नदी के किनारे पानी पीने गई। अचानक उसका पैर फिसला और वह पानी में गिर गई। पेड़ पर बैठे एक कबूतर ने उसे देखा। उसने जल्दी से एक पत्ता तोड़कर पानी में गिरा दिया। चींटी पत्ते पर चढ़ गई और बच गई। कुछ दिन बाद एक शिकारी कबूतर पर निशाना लगा रहा था। चींटी ने शिकारी के पैर में ज़ोर से काटा। शिकारी का निशाना चूक गया और कबूतर उड़ गया। सच है, भलाई का बदला भलाई से मिलता है।',
        trans: 'One day a thirsty ant went to the riverbank to drink water. Suddenly she slipped and fell into the water. A dove sitting in a tree saw her. It quickly plucked a leaf and dropped it into the water. The ant climbed onto the leaf and was saved. A few days later a hunter was aiming at the dove. The ant bit the hunter hard on the foot. The hunter missed and the dove flew away. It is true: kindness is repaid with kindness.',
        qs: [['चींटी नदी के किनारे क्यों गई? (Why did the ant go to the river?)', 'पानी पीने', 'खाना ढूँढने', 'खेलने'], ['कबूतर ने चींटी को कैसे बचाया? (How did the dove save her?)', 'पत्ता गिराकर', 'पानी में कूदकर', 'शिकारी को बुलाकर'], ['चींटी ने शिकारी के साथ क्या किया? (What did the ant do?)', 'पैर में काटा', 'उसे धक्का दिया', 'उसका जाल तोड़ा'], ['इस कहानी से क्या सीख मिलती है? (What is the lesson?)', 'भलाई का बदला भलाई से मिलता है', 'हमेशा जल्दी सोना चाहिए', 'नदी से दूर रहना चाहिए'], ['“प्यासी” किस प्रकार का शब्द है? (What kind of word is प्यासी?)', 'विशेषण', 'सर्वनाम', 'क्रिया']] }
    ]
  };

  const EM = e => `<span class="qemoji">${e}</span>`;
  const mark = s => s.replace(/\[(.+?)\]/, '<mark>$1</mark>');
  const plain = s => s.replace(/[\[\]]/g, '');
  const inner = s => s.match(/\[(.+?)\]/)[1];
  const others = (ans, pool, n = 3) => shuffle([...new Set(pool)].filter(x => x !== ans)).slice(0, n);
  const mix = (...f) => () => pick(f)();
  const nat = (c, n) => String(n).split('').map(d => c.digits[+d][0]).join('');
  const q = (c, prompt, answer, wrongs, extra = {}) => ({ prompt, options: [answer, ...wrongs], answer, speak: extra.say ? { text: extra.say, lang: c.code } : undefined, ...extra });

  /* ---------- quiz generators ---------- */
  const GEN = c => ({
    sangya: { title: 'संज्ञा के भेद', icon: '🏷️', gen: mix(
      () => { const [w, t] = pick(D.nouns); return q(c, `“${w}” कौन-सी संज्ञा है? (Which kind of noun?)`, D.nounTypes[t], Object.entries(D.nounTypes).filter(([k]) => k !== t).map(x => x[1]), { big: true, say: w, explain: `${w}: ${D.nounTypes[t]}, ${D.nounHelp[t]}` }); },
      () => { const [w, b] = pick(D.bhav); return q(c, `“${w}” से भाववाचक संज्ञा बनाइए। (Make the abstract noun)`, b, others(b, D.bhav.map(x => x[1])), { say: b, explain: `${w} → ${b}` }); },
      () => { const t = pick(['v', 'j', 'b']), w = pick(D.nouns.filter(x => x[1] === t))[0]; return q(c, `इनमें से ${D.nounTypes[t]} संज्ञा कौन-सी है? (Pick the ${D.nounHelp[t]})`, w, others(w, D.nouns.filter(x => x[1] !== t).map(x => x[0])), { say: w, explain: `${w} is ${D.nounTypes[t]}` }); }) },
    sarv: { title: 'सर्वनाम', icon: '👤', gen: mix(
      () => { const [s, e] = pick(D.pronSent), p = inner(s), words = plain(s).replace(/[।?,]/g, '').split(' ').filter(w => w !== p && w.length > 1); return q(c, 'इस वाक्य में सर्वनाम कौन-सा है? (Which word is the pronoun?)', p, [...others(p, words), ...others(p, ['किताब', 'घर', 'दोस्त', 'पानी', 'पेड़'])].slice(0, 3), { promptHtml: `<div class="qsent">${plain(s)}</div>`, say: plain(s), explain: `${p}: ${e}` }); },
      () => { const [s, a, why] = pick(D.pronFill); return q(c, 'सही सर्वनाम चुनिए। (Fill the gap)', a, others(a, ['मैं', 'तुम', 'वह', 'आप']), { promptHtml: `<div class="qsent">${s}</div>`, explain: `${s.replace('___', a)} (${why})` }); },
      () => { const [p, poss, e] = pick(D.pronPoss); return q(c, `“${p}” से बनता है … (${p} → ?)`, poss, others(poss, D.pronPoss.map(x => x[1])), { big: true, say: poss, explain: `${p} → ${poss} (${e})` }); }) },
    vish: { title: 'विशेषण', icon: '🎨', gen: mix(
      () => { const [s] = pick(D.adjSent), a = inner(s), words = plain(s).replace(/[।?,]/g, '').split(' ').filter(w => w !== a && !['है', 'हैं', 'में', 'पर', 'से', 'का', 'की', 'के', 'ने', 'रही'].includes(w)); return q(c, 'इस वाक्य में विशेषण कौन-सा है? (Which word describes?)', a, [...others(a, words), ...others(a, D.adjSent.map(x => x[1]).filter(x => !words.includes(x)))].slice(0, 3), { promptHtml: `<div class="qsent">${plain(s)}</div>`, say: plain(s), explain: `${a} tells us about the noun` }); },
      () => { const [s, n] = pick(D.adjSent), a = inner(s), words = plain(s).replace(/[।?,]/g, '').split(' ').filter(w => w !== n && w !== a && !['है', 'हैं', 'में', 'पर', 'से', 'का', 'की', 'के', 'ने', 'रही'].includes(w)); return q(c, `“${a}” किसकी विशेषता बताता है? (Which noun does it describe? This is the विशेष्य)`, n, [...others(n, words), ...others(n, D.adjSent.map(x => x[1]).filter(x => !words.includes(x)))].slice(0, 3), { promptHtml: `<div class="qsent">${mark(s)}</div>`, explain: `${a} ${n}: ${n} is the विशेष्य` }); },
      () => { const [n, a] = pick(D.adjMake); return q(c, `“${n}” से विशेषण बनाइए। (Make the describing word)`, a, others(a, D.adjMake.map(x => x[1])), { big: true, say: a, explain: `${n} → ${a}` }); }) },
    kaal: { title: 'काल', icon: '⏳', gen: mix(
      () => { const [s, t] = pick(D.kaalSent); return q(c, 'यह वाक्य किस काल में है? (Which tense?)', D.kaalNames[t], Object.entries(D.kaalNames).filter(([k]) => k !== t).map(x => x[1]), { promptHtml: `<div class="qsent">${s}</div>`, say: s, explain: `${D.kaalNames[t]}: ${D.kaalHelp[t]}` }); },
      () => { const set = pick(D.kaalSets), i = pick([1, 2]), name = i === 1 ? 'भूतकाल' : 'भविष्यत् काल'; return q(c, `इसे ${name} में बदलिए। (Change to ${i === 1 ? 'past' : 'future'})`, set[i], [set[3 - i], ...others(set[i], D.kaalSets.filter(x => x !== set).map(x => x[i]), 2)], { promptHtml: `<div class="qsent">${set[0]}</div>`, say: set[i], explain: `${set[0]} → ${set[i]}` }); }) },
    ek: { title: 'अनेक शब्दों के लिए एक शब्द', icon: '🎯', gen: mix(
      () => { const [p, w] = pick(D.ek); return q(c, `एक शब्द: “${p}”`, w, others(w, D.ek.map(x => x[1])), { say: w, explain: `${p} = ${w}` }); },
      () => { const [p, w] = pick(D.ek); return q(c, `“${w}” का अर्थ क्या है? (What does it mean?)`, p, others(p, D.ek.map(x => x[0])), { big: true, say: w, explain: `${w} = ${p}` }); }) },
    muh: { title: 'मुहावरे', icon: '💬', gen: mix(
      () => { const [m, a, , e] = pick(D.muh); return q(c, `“${m}” का अर्थ? (Meaning of the idiom)`, a, others(a, D.muh.map(x => x[1])), { say: m, explain: `${m} = ${a} (${e})` }); },
      () => { const [m, a, s] = pick(D.muh); return q(c, `किस मुहावरे का अर्थ है “${a}”?`, m, others(m, D.muh.map(x => x[0])), { say: s, explain: s }); }) },
    syn: { title: 'पर्यायवाची', icon: '🟰', gen: mix(
      () => { const s = pick(D.syn), a = pick([s[1], s[2]]); return q(c, `“${s[0]}” का पर्यायवाची? (Same meaning)`, a, others(a, D.syn.filter(x => x !== s).flatMap(x => [x[1], x[2]])), { big: true, say: a, explain: `${s[0]} = ${s[1]} = ${s[2]} (${s[3]})` }); },
      () => { const s = pick(D.syn), odd = pick(D.syn.filter(x => x !== s))[1]; return q(c, `कौन-सा शब्द “${s[0]}” का पर्यायवाची नहीं है? (Which one is NOT?)`, odd, [s[1], s[2], s[0]], { explain: `${s[0]} = ${s[1]} = ${s[2]}; ${odd} means something else` }); }) },
    opp: { title: 'विलोम शब्द', icon: '↔️', gen: mix(
      () => { const [w, o, e] = pick(D.opp); return q(c, `“${w}” का विलोम? (Opposite)`, o, others(o, D.opp.map(x => x[1])), { big: true, say: o, explain: `${w} ↔ ${o} (${e})` }); },
      () => { const [w, o, e] = pick(D.opp); return q(c, `किसका विलोम “${o}” है?`, w, others(w, D.opp.map(x => x[0])), { big: true, say: w, explain: `${w} ↔ ${o} (${e})` }); }) },
    spell: { title: 'शुद्ध वर्तनी', icon: '✍️', gen: () => { const s = pick(D.spell); return q(c, 'सही वर्तनी वाला शब्द चुनिए। (Pick the correct spelling)', s[0], s.slice(1, 4), { optClass: 'bigopt', say: s[0], explain: `${s[0]}: ${s[4]}` }); } },
    viram: { title: 'विराम चिह्न', icon: '❗', gen: mix(
      () => { const [m, n, e] = pick(D.marks); return q(c, `इस चिह्न का नाम क्या है?  ${m}`, n, others(n, D.marks.map(x => x[1])), { explain: `${m} ${n}: ${e}` }); },
      () => { const [s, m] = pick(D.endSent); return q(c, 'वाक्य के अंत में कौन-सा चिह्न लगेगा? (Which mark ends it?)', m, others(m, ['।', '?', '!']).concat(','), { promptHtml: `<div class="qsent">${s} ___</div>`, optClass: 'bigopt', explain: s + m }); },
      () => { const s = pick(D.commaSent); return q(c, 'किस वाक्य में अल्प विराम (,) सही लगा है?', s[0], s.slice(1), { explain: s[0] }); }) },
    num: { title: 'गिनती 51–100', icon: '🔢', gen: mix(
      () => { const n = 51 + Math.floor(Math.random() * 50), w = D.num51[n - 51], near = [n - 1, n + 1, n + 10, n - 10, n + 2].filter(x => x >= 51 && x <= 100).map(x => D.num51[x - 51]); return q(c, `${n} को हिंदी में क्या कहते हैं?`, w, others(w, near), { big: true, say: w, explain: `${n} = ${w}` }); },
      () => { const n = 51 + Math.floor(Math.random() * 50), w = D.num51[n - 51], near = [n - 1, n + 1, n + 10, n - 10, n + 2].filter(x => x >= 51 && x <= 100).map(String); return q(c, `“${w}” = ?`, String(n), others(String(n), near), { optClass: 'bigopt', say: w, explain: `${w} = ${n}` }); },
      () => { const n = 51 + Math.floor(Math.random() * 50), w = D.num51[n - 51], near = [n - 1, n + 1, n + 10, n - 10, n + 2].filter(x => x >= 51 && x <= 100).map(x => nat(c, x)); return q(c, `“${w}” को हिंदी अंकों में लिखिए।`, nat(c, n), others(nat(c, n), near), { optClass: 'bigopt', say: w, explain: `${w} = ${nat(c, n)} = ${n}` }); }) },
    read: { title: 'अपठित गद्यांश (Class 4)', icon: '📜', gen: () => { const p = pick(D.passages), x = pick(p.qs); return q(c, x[0], x[1], x.slice(2), { promptHtml: `<div class="passage"><b>${p.title}</b>${p.text}</div>`, speak: { text: p.text, lang: c.code }, explain: p.trans }); } }
  });

  /* [id, title, short, local, description] */
  const ST = [
    ['sangya', 'Kinds of nouns', 'Nouns', 'संज्ञा के भेद', 'व्यक्तिवाचक, जातिवाचक, भाववाचक; मीठा → मिठास'],
    ['sarv', 'Pronouns', 'Pronouns', 'सर्वनाम', 'मैं, तुम, आप, वह; मेरा, तुम्हारा, उसका'],
    ['vish', 'Adjectives', 'Adjectives', 'विशेषण', 'विशेषण and विशेष्य; भूख → भूखा, दया → दयालु'],
    ['kaal', 'Tenses', 'Tenses', 'काल', 'भूत, वर्तमान, भविष्यत्: खाया, खाती हूँ, खाऊँगी'],
    ['ek', 'One word for many', 'One word', 'अनेक शब्दों के लिए एक शब्द', 'जो खेती करता है = किसान'],
    ['muh', 'Idioms', 'Idioms', 'मुहावरे', 'आँखों का तारा, नौ दो ग्यारह होना…'],
    ['syn', 'Synonyms (Class 4)', 'Synonyms', 'पर्यायवाची', 'आग = अग्नि = अनल; two for every word'],
    ['opp', 'Opposites (Class 4)', 'Opposites', 'विलोम शब्द', 'आशा ↔ निराशा, लाभ ↔ हानि'],
    ['spell', 'Correct spelling', 'Spelling', 'शुद्ध वर्तनी', 'परीक्षा not परिक्षा, उज्ज्वल not उज्जवल'],
    ['viram', 'Punctuation', 'Punctuation', 'विराम चिह्न', '। ? ! , “ ” - and when to use them'],
    ['num', 'Numbers 51–100', '51–100', 'गिनती', 'इक्यावन to सौ, with Hindi numerals'],
    ['read', 'Unseen passages', 'Reading', 'अपठित गद्यांश', 'Longer passages with grammar questions']
  ];

  /* ---------- pages ---------- */
  const spk = (c, t) => A.speak(t, c.code);
  const card = (c, say, ...kids) => h('button', { class: 'vcard', onclick: () => spk(c, say) }, ...kids);
  const panel = (title, ...kids) => h('div', { class: 'panel' }, h('h3', {}, title), ...kids);
  const cards = (c, list, f) => h('div', { class: 'vocab' }, list.map(x => { const [say, w, r, n] = f(x); return card(c, say, h('div', { class: 'w' }, w), r ? h('div', { class: 'r' }, r) : null, n ? h('div', { class: 'n' }, n) : null); }));
  const sents = (c, list) => h('ul', { class: 'psent' }, list.map(s => h('li', { html: mark(s), onclick: () => spk(c, plain(s)) })));

  const BODY = {
    sangya: c => [panel('संज्ञा के तीन भेद · Three kinds of noun', h('p', { class: 'note' }, 'व्यक्तिवाचक names one special person or place (बेंगलुरु). जातिवाचक names a whole kind (शहर). भाववाचक names a feeling or quality you cannot touch (खुशी).'),
      h('div', { class: 'cols2' }, ['v', 'j', 'b'].map(t => h('div', {}, h('h4', {}, `${D.nounTypes[t]} · ${D.nounHelp[t]}`), cards(c, D.nouns.filter(x => x[1] === t), x => [x[0], x[0]]))))),
      panel('भाववाचक संज्ञा बनाना · Making abstract nouns', cards(c, D.bhav, x => [x[1], `${x[0]} → ${x[1]}`]))],
    sarv: c => [panel('सर्वनाम · Words used instead of a name', h('p', { class: 'note' }, 'Instead of saying “Reena went, Reena ate”, we say “वह गई, उसने खाया”. The pronoun is marked in each sentence.'), sents(c, D.pronSent.map(x => x[0]))),
      panel('मेरा, तुम्हारा, उसका · Whose?', cards(c, D.pronPoss, x => [x[1], `${x[0]} → ${x[1]}`, null, x[2]])),
      panel('मैं हूँ, तुम हो, आप हैं · The verb must match', h('p', { class: 'note' }, 'मैं → हूँ · तुम → हो · वह → है · आप / हम / वे → हैं. Use आप for elders and teachers.'), sents(c, D.pronFill.map(x => x[0].replace('___', `[${x[1]}]`))))],
    vish: c => [panel('विशेषण और विशेष्य', h('p', { class: 'note' }, 'विशेषण describes a noun (सफ़ेद, दो, मीठा). The noun it describes is the विशेष्य (बादल, पेंसिलें, आम).'), sents(c, D.adjSent.map(x => x[0]))),
      panel('विशेषण बनाना · Making describing words', h('p', { class: 'note' }, 'Common endings: -आ (भूखा), -ईला (चमकीला), -वान (बलवान), -ई (सुखी), -ईन (रंगीन), -दार (समझदार), -आलु (दयालु).'), cards(c, D.adjMake, x => [x[1], `${x[0]} → ${x[1]}`]))],
    kaal: c => [panel('काल के तीन भेद · Three tenses', h('div', { class: 'cols2' }, ['past', 'pres', 'fut'].map(t => h('div', {}, h('h4', {}, `${D.kaalNames[t]} · ${D.kaalHelp[t]}`), h('ul', { class: 'psent' }, D.kaalSent.filter(x => x[1] === t).map(x => h('li', { onclick: () => spk(c, x[0]) }, x[0]))))))),
      panel('एक वाक्य, तीन काल · One sentence, three tenses', h('div', { class: 'vocab' }, D.kaalSets.map(s => card(c, s.join(' '), h('div', { class: 'n' }, 'वर्तमान'), h('div', { class: 'w' }, s[0]), h('div', { class: 'n' }, 'भूत'), h('div', { class: 'r' }, s[1]), h('div', { class: 'n' }, 'भविष्यत्'), h('div', { class: 'r' }, s[2])))))],
    ek: c => [panel('अनेक शब्दों के लिए एक शब्द', h('p', { class: 'note' }, 'Cover the bold word and ask her to say it from the phrase.'), cards(c, D.ek, x => [x[1], x[1], null, x[0]]))],
    muh: c => [panel('मुहावरे · Idioms', h('p', { class: 'note' }, 'A मुहावरा does not mean what its words say. Use each one in a sentence of her own.'),
      h('div', { class: 'vocab' }, D.muh.map(m => card(c, `${m[0]}. ${m[2]}`, h('div', { class: 'w' }, m[0]), h('div', { class: 'r' }, `${m[1]} · ${m[3]}`), h('div', { class: 'n' }, m[2])))))],
    syn: c => [panel('पर्यायवाची · Same meaning', h('p', { class: 'note' }, 'Class 3 had one synonym each. Class 4 asks for two.'), cards(c, D.syn, x => [x.slice(0, 3).join(', '), `${x[0]} = ${x[1]}, ${x[2]}`, null, x[3]]))],
    opp: c => [panel('विलोम शब्द · Opposites', h('p', { class: 'note' }, 'Many opposites are made with a prefix: अ- (असफल), अन- (अनादर), नि- (निराशा), अव- (अवगुण), वि- (विदेश).'), cards(c, D.opp, x => [`${x[0]}. ${x[1]}`, `${x[0]} ↔ ${x[1]}`, null, x[2]]))],
    spell: c => [panel('शुद्ध वर्तनी · Words often misspelt', h('p', { class: 'note' }, 'She reads the correct word, closes her eyes, spells it aloud, then writes it once.'), cards(c, D.spell, x => [x[0], x[0], `✗ ${x[1]}`, x[4]]))],
    viram: c => [panel('विराम चिह्न · Punctuation marks', h('div', { class: 'vocab' }, D.marks.map(m => card(c, m[1], h('div', { class: 'e digit' }, m[0]), h('div', { class: 'w' }, m[1]), h('div', { class: 'n' }, m[2]))))),
      panel('देखिए · Examples', h('ul', { class: 'psent' }, [...D.endSent.map(x => x[0] + x[1]), D.commaSent[0][0], 'माँ ने कहा, “जल्दी आओ।”'].map(s => h('li', { onclick: () => spk(c, s) }, s))))],
    num: c => [panel('गिनती 51 से 100', h('p', { class: 'note' }, 'Every number up to 100 has its own name. Learn one row of ten a week; the 9s (उनसठ, उनहत्तर, उनासी, निन्यानवे) mean “one less than” the next ten.'),
      h('div', { class: 'vocab' }, D.num51.map((w, i) => card(c, w, h('div', { class: 'e digit' }, nat(c, i + 51)), h('div', { class: 'w' }, w), h('div', { class: 'n' }, String(i + 51))))))],
    read: c => { let i = 0; const out = h('div'); const paint = () => { const p = D.passages[i]; out.replaceChildren(
      h('div', { class: 'tabs' }, D.passages.map((x, k) => h('button', { class: k === i ? 'on' : '', onclick: () => { i = k; paint(); } }, `${x.title} · ${x.en}`))),
      h('div', { class: 'passage', role: 'button', tabindex: '0', onclick: () => spk(c, p.text) }, h('b', {}, p.title), p.text),
      h('details', {}, h('summary', {}, 'Show English (for the parent)'), h('p', {}, p.trans)),
      h('h4', {}, 'Ask her (answer aloud, then try the quiz):'), h('ol', {}, p.qs.map(x => h('li', {}, x[0])))); }; paint(); return [panel('अपठित गद्यांश · Read and answer', out)]; }
  };

  A.hi4 = {
    gens: c => Object.fromEntries(Object.entries(GEN(c)).map(([k, g]) => ['c4' + k, g])),
    stations: () => ST.map(([id, title, short, local, desc]) => ({ key: `hi-c4${id}`, quiz: 'c4' + id, page: 'c4/' + id, title, short, local, desc, href: `#/hi/c4/${id}` })),
    topics: () => ST.map(s => [s[0], s[3]]),
    page: (root, c, p) => {
      const id = ST.some(s => s[0] === p[0]) ? p[0] : ST[0][0], s = ST.find(x => x[0] === id), g = GEN(c)[id];
      root.append(h('nav', { class: 'crumbs', 'aria-label': 'Breadcrumb' }, h('a', { href: '#/hi' }, 'Hindi line'), h('span', {}, '›'), h('span', {}, `Class 4 · ${s[1]}`)),
        h('h1', {}, `${g.icon} ${s[3]} · ${s[1]}`), h('p', { class: 'sub' }, `Class 4 · ${s[4]}. Tap any card or sentence to hear it.`),
        h('div', { class: 'tabs c4tabs' }, ST.map(x => h('a', { class: x[0] === id ? 'on' : '', href: `#/hi/c4/${x[0]}` }, x[3]))),
        ...BODY[id](c),
        h('section', { class: 'panel practice wide' }, h('h3', {}, '🎯 Practise this station'), h('p', { class: 'sub' }, '10 questions. Score 8 or more to light the station on the map.'),
          h('div', { class: 'qlinks' }, h('a', { class: 'qlink', href: `#/hi/quiz/c4${id}` }, h('span', { 'aria-hidden': 'true' }, g.icon), h('b', {}, g.title), A.stopBadge(`hi-c4${id}`))),
          A.resetBtn(`hi-c4${id}`, s[1])));
    }
  };
})();
