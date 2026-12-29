import type { DraftSchema } from "./drafts";

const schema: DraftSchema = {
    "lang": "hi",
    "common": {
        "testnetOnly": "{{service}} सिर्फ़ टेस्टनेट पर उपलब्ध है",
        "mainnetOnly": "{{service}} सिर्फ़ मेननेट पर उपलब्ध है",
        "and": "और",
        "accept": "स्वीकार करें",
        "start": "शुरू करें",
        "continue": "जारी रखें",
        "continueAnyway": "फिर भी जारी रखें",
        "back": "वापस",
        "logout": "लॉग आउट करें",
        "logoutFrom": "{{name}} से लॉग आउट करें",
        "cancel": "रद्द करें",
        "balance": "बैलेंस",
        "totalBalance": "कुल बैलेंस",
        "walletAddress": "वॉलेट का पता",
        "recipientAddress": "प्राप्तकर्ता का पता",
        "recipient": "प्राप्तकर्ता",
        "copy": "कॉपी करें",
        "copiedAlert": "क्लिपबोर्ड पर कॉपी किया गया",
        "copied": "कॉपी किया गया",
        "share": "शेयर करें",
        "send": "भेजें",
        "yes": "हाँ",
        "no": "नहीं",
        "amount": "राशि",
        "today": "आज",
        "yesterday": "कल",
        "comment": "टिप्पणी",
        "products": "उत्पाद",
        "confirm": "पुष्टि करें",
        "soon": "जल्द ही",
        "in": "में",
        "max": "अधिकतम",
        "close": "बंद करें",
        "delete": "हटाएँ",
        "apply": "लागू करें",
        "domainOrAddress": "वॉलेट का पता या डोमेन",
        "domainOrAddressOrContact": "पता, डोमेन या नाम",
        "domain": "डोमेन",
        "search": "खोजें",
        "termsOfService": "सेवा की शर्तें",
        "privacyPolicy": "गोपनीयता नीति",
        "apy": "APY",
        "tx": "लेनदेन",
        "add": "जोड़ें",
        "connect": "कनेक्ट करें",
        "gotIt": "समझ गया",
        "error": "गड़बड़ी",
        "wallet": "वॉलेट",
        "wallets": "वॉलेट",
        "cards": "कार्ड",
        "later": "बाद में",
        "select": "चुनें",
        "show": "दिखाएँ",
        "hide": "छिपाएँ",
        "showAll": "सभी दिखाएँ",
        "hideAll": "सभी छिपाएँ",
        "done": "हो गया",
        "mainWallet": "मुख्य वॉलेट",
        "walletName": "वॉलेट का नाम",
        "from": "से",
        "to": "को",
        "transaction": "लेनदेन",
        "somethingWentWrong": "कुछ गड़बड़ हुई",
        "checkInternetConnection": "अपना इंटरनेट कनेक्शन जाँचें",
        "reload": "फिर से लोड करें",
        "errorOccurred": "गड़बड़ी हुई: {{error}}",
        "recent": "हाल के",
        "ok": "ठीक है",
        "attention": "ध्यान दें",
        "save": "सेव करें",
        "assets": "एसेट",
        "message": "संदेश",
        "messages": "संदेश",
        "airdrop": "एयरड्रॉप",
        "myWallets": "मेरे वॉलेट",
        "showMore": "और दिखाएँ",
        "balances": "बैलेंस",
        "loading": "लोड हो रहा है...",
        "notFound": "नहीं मिला",
        "unverified": "सत्यापित नहीं है",
        "addressBook": "पता पुस्तिका",
        "gasless": "टोकन से भुगतान",
        "address": "पता",
        "poolAddress": "पूल का पता",
        "currencyChanged": "मुद्रा बदल गई",
        "required": "ज़रूरी",
        "operation": "कार्रवाई",
        "description": "विवरण",
        "openSettings": "सेटिंग खोलें",
        "exchanges": "एक्सचेंज",
        "directDepositAddress": "सीधे जमा करने का पता",
        "goBackTo": "{{name}} पर वापस जाएँ",
        "viewIn": "{{name}} में देखें",
        "moreAbout": "{{name}} के बारे में और जानें"
    },
    "syncStatus": {
        "connecting": "कनेक्ट हो रहा है",
        "updating": "अपडेट हो रहा है",
        "online": "कनेक्ट है"
    },
    "home": {
        "home": "होम",
        "history": "इतिहास",
        "browser": "ब्राउज़र",
        "settings": "सेटिंग"
    },
    "settings": {
        "version": "वर्शन {{version}}",
        "title": "और",
        "backupKeys": "वॉलेट का बैकअप लें",
        "holdersAccounts": "खर्च के खाते",
        "migrateOldWallets": "पुराने वॉलेट माइग्रेट करें",
        "termsOfService": "सेवा की शर्तें",
        "privacyPolicy": "गोपनीयता नीति",
        "developerTools": "डेवलपर टूल",
        "spamFilter": "स्पैम फ़िल्टर",
        "primaryCurrency": "मुख्य मुद्रा",
        "experimental": "प्रयोग के तौर पर",
        "support": {
            "title": "सहायता",
            "telegram": "Telegram",
            "form": "सहायता फ़ॉर्म",
            "holders": "बैंक कार्ड और खाते",
            "tonhub": "Tonhub"
        },
        "telegram": "हमारा Telegram चैनल सब्सक्राइब करें",
        "rateApp": "ऐप को रेट करें",
        "deleteAccount": "खाता हटाएँ",
        "theme": "थीम",
        "searchEngine": "सर्च इंजन",
        "deleteWallet": "वॉलेट हटाएँ",
        "deleteWalletWithName": "“{{name}}” वॉलेट हटाएँ",
        "disconnectWallet": "वॉलेट डिस्कनेक्ट करें",
        "disconnectWalletWithName": "“{{name}}” वॉलेट डिस्कनेक्ट करें",
        "language": "भाषा"
    },
    "walletImportSelector": {
        "description": "अपना रिकवरी फ़्रेज़ डालें या Ledger को सुरक्षित रूप से कनेक्ट करें",
        "title": "वॉलेट इंपोर्ट करें",
        "seed": "रिकवरी फ़्रेज़ के शब्द डालें"
    },
    "ledgerOnboarding": {
        "title": "सुरक्षा सेट अप करें",
        "description": "Ledger को कनेक्ट करने से पहले हम सुरक्षा सेटअप पूरा करने के लिए एक और वॉलेट बनाएँगे",
        "button": "वॉलेट बनाएँ"
    },
    "theme": {
        "title": "थीम",
        "light": "हल्की",
        "dark": "गहरी",
        "system": "सिस्टम के अनुसार"
    },
    "wallet": {
        "sync": "वॉलेट का डेटा डाउनलोड हो रहा है",
        "balanceTitle": "Gram बैलेंस",
        "owner": "मालिक",
        "mainAccount": "मुख्य खाता",
        "actions": {
            "receive": "पाएँ",
            "send": "भेजें",
            "buy": "खरीदें",
            "swap": "स्वैप करें",
            "deposit": "जमा करें",
            "payments": "भुगतान",
            "scan": "स्कैन करें"
        },
        "empty": {
            "message": "आपने अभी कोई लेनदेन नहीं किया है",
            "receive": "GRAM पाएँ",
            "description": "अपना पहला लेनदेन करें"
        },
        "pendingTransactions": "लंबित लेनदेन"
    },
    "transactions": {
        "title": "लेनदेन",
        "history": "इतिहास",
        "filter": {
            "holders": "कार्ड",
            "ton": "वॉलेट के लेनदेन",
            "any": "सभी",
            "type": "प्रकार",
            "accounts": "खर्च"
        }
    },
    "tx": {
        "sending": "भेज रहे हैं",
        "sent": "भेजा गया",
        "received": "मिला",
        "bounced": "वापस आया",
        "tokenTransfer": "टोकन ट्रांसफ़र",
        "airdrop": "एयरड्रॉप",
        "tokenMint": "टोकन मिंट करना",
        "failed": "विफल",
        "timeout": "समय समाप्त",
        "batch": "बैच"
    },
    "txPreview": {
        "sendAgain": "फिर से भेजें",
        "blockchainFee": "नेटवर्क शुल्क",
        "blockchainFeeDescription": "इस शुल्क को GAS भी कहते हैं। ब्लॉकचेन पर लेनदेन सफलतापूर्वक पूरा करने के लिए यह ज़रूरी है। GAS की राशि इस पर निर्भर करती है कि लेनदेन को ब्लॉक में शामिल करने के लिए वैलिडेटर को कितना काम करना पड़ता है।"
    },
    "receive": {
        "title": "पाएँ",
        "subtitleTon": "इस पते पर सिर्फ़ TON नेटवर्क के Gram और टोकन भेजें। ऐसा न करने पर आपके पैसे खो सकते हैं।",
        "subtitleSolana": "इस पते पर सिर्फ़ Solana नेटवर्क के SOL और SPL टोकन भेजें। ऐसा न करने पर आपके पैसे खो सकते हैं।",
        "share": {
            "title": "मेरा Tonhub पता",
            "button": "विवरण शेयर करें",
            "error": "पता शेयर नहीं हो सका। फिर कोशिश करें या सहायता टीम से संपर्क करें"
        },
        "holdersJettonWarning": "इस पते पर सिर्फ़ {{symbol}} भेजें। अगर आप कोई दूसरा टोकन भेजते हैं, तो वह खो जाएगा।",
        "assets": "टोकन और खाते",
        "fromExchange": "एक्सचेंज से जमा करें",
        "fromAnotherWallet": "दूसरे वॉलेट से रकम जमा करें",
        "otherCoins": "अन्य टोकन",
        "deposit": "यहाँ जमा करें"
    },
    "transfer": {
        "title": "भेजें",
        "titleAction": "कार्रवाई",
        "confirm": "क्या आप वाकई आगे बढ़ना चाहते हैं?",
        "error": {
            "invalidAddress": "पता अमान्य है",
            "invalidAddressMessage": "प्राप्तकर्ता का पता जाँचें",
            "invalidAmount": "राशि अमान्य है",
            "invalidDomain": "डोमेन अमान्य है",
            "invalidDomainString": "कम से कम 4 और अधिकतम 126 वर्ण रखें। लैटिन अक्षर (a-z), अंक (0-9) और हाइफ़न (-) इस्तेमाल कर सकते हैं। शुरुआत या अंत में हाइफ़न नहीं लगा सकते।",
            "sendingToYourself": "आप खुद को कॉइन नहीं भेज सकते",
            "zeroCoins": "माफ़ कीजिए, आप शून्य कॉइन नहीं भेज सकते",
            "zeroCoinsAlert": "आप शून्य कॉइन भेजने की कोशिश कर रहे हैं",
            "notEnoughCoins": "आपका बैलेंस पर्याप्त नहीं है",
            "addressIsForTestnet": "यह पता टेस्टनेट के लिए है",
            "addressCantReceive": "इस पते पर कॉइन नहीं मिल सकते",
            "addressIsNotActive": "इस वॉलेट का कोई इतिहास नहीं है",
            "addressIsNotActiveDescription": "यानी इस वॉलेट के पते से अब तक कोई लेनदेन नहीं हुआ है",
            "invalidTransaction": "लेनदेन अमान्य है",
            "invalidTransactionMessage": "लेनदेन का विवरण जाँचें",
            "memoRequired": "रकम खोने से बचने के लिए मेमो/टैग जोड़ें",
            "holdersMemoRequired": "टिप्पणी/MEMO",
            "memoChange": "मेमो/टैग बदलकर “{{memo}}” करें",
            "statusUnknown": "लेनदेन की स्थिति अज्ञात है। दो बार भुगतान से बचने के लिए दोबारा कोशिश करने से पहले अपने वॉलेट का इतिहास देखें।",
            "gaslessFailed": "लेनदेन भेजा नहीं जा सका",
            "gaslessFailedMessage": "फिर कोशिश करें या सहायता टीम से संपर्क करें",
            "gaslessFailedEstimate": "शुल्क का अनुमान नहीं लग सका। बाद में फिर कोशिश करें या सहायता टीम से संपर्क करें",
            "gaslessCooldown": "आप हर कुछ मिनट में सिर्फ़ एक बार टोकन से गैस शुल्क चुका सकते हैं। कृपया इंतज़ार करें या लेनदेन शुल्क GRAM में चुकाएँ।",
            "gaslessCooldownTitle": "अगले लेनदेन से पहले कुछ मिनट इंतज़ार करें",
            "gaslessCooldownWait": "इंतज़ार करना है",
            "gaslessCooldownPayTon": "गैस शुल्क GRAM में चुकाएँ",
            "gaslessNotEnoughFunds": "रकम पर्याप्त नहीं है",
            "gaslessNotEnoughFundsMessage": "टोकन से शुल्क चुकाने पर भेजी जाने वाली राशि और शुल्क का कुल जोड़ आपके बैलेंस से ज़्यादा है। कम राशि भेजकर देखें या सहायता टीम से संपर्क करें।",
            "gaslessTryLater": "बाद में फिर कोशिश करें",
            "gaslessTryLaterMessage": "आप बाद में फिर कोशिश कर सकते हैं या सहायता टीम से संपर्क कर सकते हैं",
            "gaslessNotEnoughCoins": "भेजने के लिए {{fee}} शुल्क चाहिए, {{missing}} कम हैं",
            "notEnoughJettons": "पर्याप्त {{symbol}} नहीं है",
            "jettonChange": "प्राप्तकर्ता सिर्फ़ {{symbol}} ट्रांसफ़र स्वीकार करता है। प्राप्तकर्ता या ट्रांसफ़र की मुद्रा बदलें",
            "ledgerErrorConnectionTitle": "Ledger कनेक्ट नहीं है",
            "ledgerErrorConnectionMessage": "Ledger कनेक्ट करके फिर कोशिश करें",
            "notEnoughGasTitle": "गैस शुल्क के लिए पर्याप्त GRAM नहीं है",
            "notEnoughGasMessage": "वॉलेट में और GRAM डालें (कम से कम {{diff}} GRAM और चाहिए) और फिर कोशिश करें"
        },
        "changeJetton": "{{symbol}} पर जाएँ",
        "sendAll": "अधिकतम",
        "scanQR": "QR कोड स्कैन करें",
        "sendTo": "इन्हें भेजें",
        "fee": "ब्लॉकचेन शुल्क: {{fee}}",
        "feeEmpty": "शुल्क की गणना बाद में होगी",
        "feeTitle": "ब्लॉकचेन शुल्क",
        "feeTotalTitle": "कुल ब्लॉकचेन शुल्क",
        "purpose": "लेनदेन का उद्देश्य",
        "comment": "संदेश (वैकल्पिक)",
        "commentDescription": "ब्लॉकचेन पर यह संदेश सभी को दिखाई देगा",
        "commentRequired": "भेजने से पहले मेमो/टैग जाँचें",
        "commentLabel": "संदेश",
        "checkComment": "भेजने से पहले जाँचें",
        "confirmTitle": "लेनदेन की पुष्टि करें",
        "confirmManyTitle": "{{count}} लेनदेन की पुष्टि करें",
        "unknown": "अज्ञात कार्रवाई",
        "moreDetails": "और जानकारी",
        "gasFee": "गैस शुल्क",
        "contact": "आपका संपर्क",
        "firstTime": "पहली बार भेज रहे हैं",
        "requestsToSign": "{{app}} ने आपके हस्ताक्षर माँगे हैं",
        "smartContract": "स्मार्ट कॉन्ट्रैक्ट की कार्रवाई",
        "txsSummary": "कुल",
        "txsTotal": "कुल राशि",
        "gasDetails": "गैस शुल्क का विवरण",
        "jettonGas": "टोकन भेजने का गैस शुल्क",
        "unusualJettonsGas": "गैस शुल्क सामान्य से ज़्यादा है",
        "unusualJettonsGasTitle": "टोकन भेजने का शुल्क {{amount}} GRAM है",
        "unusualJettonsGasMessage": "टोकन लेनदेन का शुल्क (गैस) सामान्य से ज़्यादा है",
        "addressNotActive": "इस वॉलेट से पहले कुछ नहीं भेजा गया",
        "wrongJettonTitle": "गलत टोकन",
        "wrongJettonMessage": "आप ऐसा टोकन भेजने की कोशिश कर रहे हैं जो आपके पास नहीं है",
        "notEnoughJettonsTitle": "पर्याप्त टोकन नहीं हैं",
        "notEnoughJettonsMessage": "आप अपने पास मौजूद टोकन से ज़्यादा भेजने की कोशिश कर रहे हैं",
        "aboutFees": "शुल्क के बारे में",
        "aboutFeesDescription": "ब्लॉकचेन पर लेनदेन शुल्क कई बातों पर निर्भर करता है, जैसे नेटवर्क पर ट्रैफ़िक, लेनदेन का आकार, गैस की कीमत और ब्लॉकचेन की कॉन्फ़िगरेशन सेटिंग। ब्लॉकचेन पर लेनदेन प्रोसेस करने की माँग जितनी ज़्यादा होगी या लेनदेन (संदेश/टिप्पणी) का आकार जितना बड़ा होगा, शुल्क उतना ही ज़्यादा होगा।",
        "gaslessTransferSwitch": "गैस शुल्क {{symbol}} में चुकाएँ",
        "solana": {
            "error": {
                "title": "Solana लेनदेन में गड़बड़ी",
                "networkRequestFailed": "नेटवर्क में गड़बड़ी। बाद में फिर कोशिश करें या सहायता टीम से संपर्क करें",
                "connectionTimeout": "कनेक्शन का समय समाप्त हो गया। बाद में फिर कोशिश करें या सहायता टीम से संपर्क करें",
                "connectionRefused": "कनेक्शन अस्वीकार हुआ। बाद में फिर कोशिश करें या सहायता टीम से संपर्क करें",
                "connectionReset": "कनेक्शन रीसेट हो गया। बाद में फिर कोशिश करें या सहायता टीम से संपर्क करें",
                "insufficientLamports": "पर्याप्त SOL नहीं है",
                "insufficientLamportsWithAmount": "पर्याप्त SOL नहीं है, {{amount}} और चाहिए",
                "insufficientTokenFunds": "टोकन बैलेंस पर्याप्त नहीं है",
                "rateLimited": "अभी बहुत ज़्यादा माँग है। बाद में फिर कोशिश करें या सहायता टीम से संपर्क करें",
                "signingFailed": "लेनदेन पर हस्ताक्षर नहीं हो सके",
                "insufficientFundsForRentTitle": "बैलेंस न्यूनतम सीमा से कम है",
                "insufficientFundsForRent": "{{address}} पर भेजने के लिए पर्याप्त SOL नहीं है। अनुमानित न्यूनतम बैलेंस: {{amount}}",
                "blockhashExpired": "लेनदेन की अवधि समाप्त हो गई। फिर कोशिश करें",
                "accountNotFound": "प्राप्तकर्ता का खाता नहीं मिला",
                "accountNotInitialized": "प्राप्तकर्ता का खाता अभी ब्लॉकचेन पर शुरू नहीं किया गया है",
                "insufficientFundsForFee": "लेनदेन शुल्क के लिए पर्याप्त SOL नहीं है",
                "customProgramError": "प्रोग्राम में गड़बड़ी (कोड: {{code}})",
                "transactionTooLarge": "लेनदेन का आकार बहुत बड़ा है",
                "duplicateTransaction": "यह लेनदेन पहले ही प्रोसेस हो चुका है",
                "simulationFailed": "लेनदेन का सिमुलेशन विफल रहा",
                "unknownError": "कोई अज्ञात गड़बड़ी हुई"
            }
        }
    },
    "auth": {
        "phoneVerify": "फ़ोन नंबर सत्यापित करें",
        "phoneNumber": "फ़ोन नंबर",
        "phoneTitle": "आपका नंबर",
        "phoneSubtitle": "आपका नंबर सत्यापित करने के लिए\nहम एक सत्यापन कोड भेजेंगे।",
        "codeTitle": "कोड डालें",
        "codeSubtitle": "हमने इस नंबर पर सत्यापन कोड भेजा है: ",
        "codeHint": "कोड",
        "title": "{{name}} में लॉग इन करें",
        "message": "आपके वॉलेट खाते {{wallet}} से कनेक्ट करने की अनुमति माँग रहा है",
        "hint": "ऐप को कोई रकम ट्रांसफ़र नहीं होगी और न ही उसे आपके कॉइन का ऐक्सेस मिलेगा।",
        "action": "अनुमति दें",
        "expired": "इस प्रमाणीकरण अनुरोध की अवधि समाप्त हो चुकी है",
        "failed": "प्रमाणीकरण विफल रहा",
        "completed": "यह प्रमाणीकरण अनुरोध पूरा हो चुका है",
        "authorized": "अनुमति का अनुरोध मंज़ूर हुआ",
        "authorizedDescription": "अब आप ऐप में वापस जा सकते हैं।",
        "noExtensions": "अभी कोई एक्सटेंशन नहीं है",
        "noApps": "अभी कोई ऐप कनेक्ट नहीं है",
        "name": "कनेक्ट किए गए ऐप",
        "yourWallet": "आपका वॉलेट",
        "revoke": {
            "title": "क्या आप वाकई ऐक्सेस वापस लेना चाहते हैं?",
            "message": "इससे आपके वॉलेट और ऐप का कनेक्शन टूट जाएगा, लेकिन आप कभी भी दोबारा कनेक्ट करने की कोशिश कर सकते हैं।",
            "action": "अनुमति वापस लें"
        },
        "apps": {
            "title": "भरोसेमंद ऐप",
            "delete": {
                "title": "यह एक्सटेंशन हटाएँ?",
                "message": "इससे आपके वॉलेट और एक्सटेंशन का कनेक्शन टूट जाएगा, लेकिन आप कभी भी दोबारा कनेक्ट करने की कोशिश कर सकते हैं।"
            },
            "description": "जिन ऐप या एक्सटेंशन को आपने अनुमति दी है, वे यहाँ दिखेंगे। आप किसी भी ऐप या एक्सटेंशन से ऐक्सेस की अनुमति कभी भी वापस ले सकते हैं।",
            "installExtension": "इस ऐप का एक्सटेंशन इंस्टॉल करके खोलें",
            "moreWallets": "और वॉलेट ({{count}})",
            "connectionSecureDescription": "ऐप को कोई रकम ट्रांसफ़र नहीं होगी और न ही उसे आपके कॉइन का ऐक्सेस मिलेगा",
            "invalidManifest": "ऐप के मैनिफ़ेस्ट में गड़बड़ी",
            "invalidManifestDescription": "यह ऐप आपके वॉलेट से कनेक्ट नहीं हो सका। कृपया ऐप की सहायता टीम से संपर्क करें।",
            "authorized": "{{name}} आपके वॉलेट से कनेक्ट हो गया है"
        },
        "consent": "“जारी रखें” पर टैप करके आप हमारी इन नीतियों और शर्तों को स्वीकार करते हैं:"
    },
    "install": {
        "title": "कनेक्शन का अनुरोध",
        "message": "<strong>{{name}}</strong> आपके खाते से कनेक्ट करना चाहता है",
        "action": "इंस्टॉल करें"
    },
    "sign": {
        "title": "हस्ताक्षर का अनुरोध",
        "message": "संदेश पर हस्ताक्षर करने का अनुरोध मिला है",
        "hint": "ऐप को कोई रकम ट्रांसफ़र नहीं होगी और न ही उसे आपके कॉइन का ऐक्सेस मिलेगा।",
        "action": "हस्ताक्षर करें",
        "binary": "बाइनरी पेलोड वाला संदेश",
        "binaryData": "बाइनरी डेटा",
        "cellSchema": "सेल का स्कीमा",
        "cellData": "सेल का डेटा"
    },
    "migrate": {
        "title": "पुराने वॉलेट माइग्रेट करें",
        "subtitle": "अगर आप पुराने वॉलेट इस्तेमाल करते थे, तो पुराने पतों से सारी रकम अपने आप ट्रांसफ़र कर सकते हैं।",
        "inProgress": "पुराने वॉलेट माइग्रेट हो रहे हैं...",
        "transfer": "{{address}} से कॉइन ट्रांसफ़र हो रहे हैं",
        "check": "पते की जाँच हो रही है: {{address}}",
        "keyStoreTitle": "सुरक्षा के नए तरीके पर जाएँ",
        "keyStoreSubtitle": "आपकी कुंजियाँ हमेशा सुरक्षित रहें, इसलिए हमने उनकी सुरक्षा का तरीका बदला है। कुंजियों को नए सुरक्षित स्टोरेज में ले जाने के लिए हमें आपकी अनुमति चाहिए।",
        "failed": "माइग्रेशन विफल रहा"
    },
    "qr": {
        "title": "कैमरा QR कोड की ओर करें",
        "requestingPermission": "कैमरा इस्तेमाल करने की अनुमति माँगी जा रही है...",
        "noPermission": "QR कोड स्कैन करने के लिए कैमरे का ऐक्सेस दें",
        "requestPermission": "सेटिंग खोलें",
        "failedToReadFromImage": "तस्वीर से QR कोड नहीं पढ़ा जा सका",
        "galleryPermissionTitle": "अनुमति चाहिए",
        "galleryPermissionMessage": "आपकी तस्वीरों में QR कोड स्कैन करने के लिए ऐप को गैलरी का ऐक्सेस चाहिए"
    },
    "products": {
        "addNew": "नया उत्पाद जोड़ें",
        "tonConnect": {
            "errors": {
                "connection": "कनेक्शन में गड़बड़ी",
                "invalidKey": "dApp कुंजी अमान्य है",
                "invalidSession": "सेशन अमान्य है",
                "invalidTestnetFlag": "नेटवर्क अमान्य है",
                "alreadyCompleted": "अनुरोध पहले ही पूरा हो चुका है",
                "unknown": "अज्ञात गड़बड़ी। फिर कोशिश करें या सहायता टीम से संपर्क करें"
            },
            "successAuth": "कनेक्ट है"
        },
        "savings": "बचत",
        "accounts": "टोकन",
        "services": "एक्सटेंशन",
        "oldWallets": {
            "title": "पुराने वॉलेट",
            "subtitle": "पुराने वॉलेट माइग्रेट करने के लिए टैप करें"
        },
        "transactionRequest": {
            "title": "लेनदेन का अनुरोध मिला",
            "subtitle": "अनुरोध देखने के लिए टैप करें",
            "groupTitle": "लेनदेन के अनुरोध",
            "wrongNetwork": "गलत नेटवर्क",
            "wrongFrom": "गलत प्रेषक",
            "invalidFrom": "प्रेषक का पता अमान्य है",
            "noConnection": "ऐप कनेक्ट नहीं है",
            "expired": "अनुरोध की अवधि समाप्त हो गई",
            "invalidRequest": "अनुरोध अमान्य है",
            "failedToReport": "लेनदेन भेज दिया गया, लेकिन Tonhub ऐप को नतीजा नहीं बता सका।",
            "failedToReportCanceled": "Tonhub ऐप को नतीजा नहीं बता सका।"
        },
        "signatureRequest": {
            "title": "हस्ताक्षर का अनुरोध मिला",
            "subtitle": "अनुरोध देखने के लिए टैप करें"
        },
        "staking": {
            "stakedUsde": "स्टेक किया गया USDe",
            "earnings": "कमाई",
            "title": "Gram (पहले TON) की स्टेकिंग",
            "usdeTitle": "USDe स्टेकिंग",
            "balance": "स्टेकिंग बैलेंस",
            "subtitle": {
                "join": "{{tokenName}} से {{apy}}% तक कमाएँ",
                "joined": "{{apy}}% तक कमाएँ",
                "rewards": "अनुमानित ब्याज",
                "apy": "जमा रकम का APY: ~13.3",
                "devPromo": "अपने टेस्ट कॉइन बढ़ाएँ"
            },
            "pools": {
                "title": "स्टेकिंग पूल",
                "active": "सक्रिय",
                "best": "सर्वश्रेष्ठ",
                "alternatives": "विकल्प",
                "private": "निजी पूल",
                "restrictedTitle": "पूल में भागीदारी सीमित है",
                "restrictedMessage": "यह स्टेकिंग पूल सिर्फ़ Whales Club के सदस्यों के लिए है",
                "viewClub": "Whales Club देखें",
                "nominators": "नॉमिनेटर",
                "nominatorsDescription": "सभी के लिए",
                "club": "क्लब",
                "clubDescription": "Whales Club के सदस्यों के लिए",
                "team": "टीम",
                "teamDescription": "Ton Whales की टीम और Whales Club के शीर्ष 15 सदस्यों के लिए",
                "joinClub": "शामिल हों",
                "joinTeam": "शामिल हों",
                "clubBanner": "हमारे क्लब में शामिल हों",
                "clubBannerLearnMore": "हमारे क्लब के बारे में जानें",
                "clubBannerDescription": "हमारे Whales Club के सदस्यों के लिए",
                "teamBanner": "हमारी टीम में शामिल हों",
                "teamBannerLearnMore": "हमारी टीम के बारे में जानें",
                "teamBannerDescription": "हमारी टीम और Whales Club के शीर्ष 15 सदस्यों के लिए",
                "epnPartners": "ePN पार्टनर",
                "epnPartnersDescription": "200,000 से ज़्यादा वेबमास्टरों से जुड़ें",
                "moreAboutEPN": "जानकारी",
                "lockups": "लॉकअप पूल",
                "lockupsDescription": "बड़ी मात्रा में TON लॉक करके रखने वालों को अतिरिक्त कमाई का अवसर देता है",
                "tonkeeper": "Tonkeeper",
                "tonkeeperDescription": "TON पर इस्तेमाल में आसान मोबाइल वॉलेट",
                "liquid": "लिक्विड स्टेकिंग",
                "liquidDescription": "स्टेकिंग के लिए GRAM भेजें और बदले में wsTON टोकन पाएँ",
                "rateTitle": "विनिमय दर",
                "liquidUsde": "USDe लिक्विड स्टेकिंग",
                "liquidUsdeDescription": "स्टेकिंग के लिए USDe भेजें और बदले में tsUSDe टोकन पाएँ",
                "ethenaPoints": "ज़्यादा रिवॉर्ड पाएँ",
                "ethenaPointsDescription": "स्टेकिंग रिवॉर्ड बढ़ाने के लिए सत्यापन पूरा करें"
            },
            "transfer": {
                "stakingWarning": "आप कभी भी मनचाही रकम से नई स्टेकिंग शुरू कर सकते हैं या मौजूदा स्टेक बढ़ा सकते हैं। न्यूनतम रकम का ध्यान रखें: {{minAmount}}",
                "depositStakeTitle": "स्टेकिंग",
                "depositStakeConfirmTitle": "स्टेकिंग की पुष्टि करें",
                "withdrawStakeTitle": "निकासी का अनुरोध",
                "withdrawStakeConfirmTitle": "निकासी की पुष्टि करें",
                "topUpTitle": "टॉप अप करें",
                "topUpConfirmTitle": "टॉप अप की पुष्टि करें",
                "notEnoughStaked": "माफ़ कीजिए, आपने पर्याप्त कॉइन स्टेक नहीं किए हैं",
                "confirmWithdraw": "निकासी का अनुरोध करें",
                "confirmWithdrawReady": "अभी निकालें",
                "restrictedTitle": "इस स्टेकिंग पूल में भागीदारी सीमित है",
                "restrictedMessage": "अगर आपके वॉलेट का पता अनुमति सूची में नहीं है, तो आपकी रकम स्टेक नहीं होगी। वह निकासी तक पूल के बैलेंस में रहेगी",
                "notEnoughCoinsFee": "आपके वॉलेट में शुल्क चुकाने के लिए पर्याप्त GRAM नहीं हैं। आपके मुख्य बैलेंस में {{amount}} GRAM से ज़्यादा होने चाहिए, स्टेकिंग बैलेंस में नहीं।",
                "notEnoughCoins": "स्टेकिंग बैलेंस में टॉप अप करने के लिए वॉलेट में पर्याप्त रकम नहीं है",
                "ledgerSignText": "स्टेकिंग: {{action}}"
            },
            "nextCycle": "अगला चक्र",
            "cycleNote": "सभी लेनदेन चक्र समाप्त होते ही लागू होंगे",
            "cycleNoteWithdraw": "आपका अनुरोध चक्र समाप्त होने के बाद पूरा होगा। आपको निकासी की दोबारा पुष्टि करनी होगी।",
            "buttonTitle": "स्टेक करें",
            "balanceTitle": "स्टेकिंग बैलेंस",
            "actions": {
                "deposit": "जमा करें",
                "top_up": "टॉप अप करें",
                "withdraw": "निकालें",
                "calc": "गणना करें",
                "swap": "तुरंत स्वैप करें"
            },
            "join": {
                "title": "TON वैलिडेटर बनें",
                "message": "स्टेकिंग से पूरे TON इकोसिस्टम को फ़ायदा होता है। आप नेटवर्क को सुरक्षित रखने में मदद करके रिवॉर्ड पा सकते हैं",
                "buttonTitle": "कमाई शुरू करें",
                "moreAbout": "Ton Whales स्टेकिंग पूल के बारे में और जानें",
                "earn": "अधिकतम कमाई",
                "onYourTons": "अपने GRAM पर",
                "apy": "13.3%",
                "yearly": "APY",
                "cycle": "हर 36 घंटे में स्टेकिंग रिवॉर्ड पाएँ",
                "ownership": "आपके स्टेक किए गए GRAM आपके ही रहते हैं",
                "withdraw": "कभी भी निकासी और टॉप अप करें",
                "successTitle": "{{amount}} GRAM स्टेक किए गए",
                "successEtimation": "आपकी अनुमानित सालाना कमाई {{amount}} GRAM (${{price}}) है।",
                "successNote": "अगला चक्र शुरू होते ही आपके स्टेक किए गए GRAM सक्रिय हो जाएँगे।"
            },
            "pool": {
                "balance": "कुल स्टेक",
                "members": "नॉमिनेटर",
                "profitability": "लाभ दर"
            },
            "empty": {
                "message": "आपने अभी कोई लेनदेन नहीं किया है"
            },
            "pending": "लंबित",
            "withdrawStatus": {
                "pending": "निकासी लंबित है",
                "ready": "निकासी के लिए तैयार",
                "withdrawNow": "अभी निकालने के लिए टैप करें"
            },
            "depositStatus": {
                "pending": "जमा लंबित है"
            },
            "withdraw": "निकालें",
            "sync": "स्टेकिंग डेटा डाउनलोड हो रहा है",
            "unstake": {
                "title": "क्या आप वाकई निकासी का अनुरोध करना चाहते हैं?",
                "message": "ध्यान दें, अगर आप निकासी का अनुरोध करते हैं, तो जमा होने के लिए लंबित सारी रकम भी लौटा दी जाएगी।"
            },
            "unstakeLiquid": {
                "title": "अपने wsTON निकालें",
                "message": "चक्र समाप्त होने पर आप सीधे रकम निकाल सकते हैं या wsTON को तुरंत GRAM में बदल सकते हैं यहाँ: "
            },
            "unstakeLiquidUsde": {
                "title": "अपने tsUSDe निकालें",
                "message": "लॉक की अवधि खत्म होते ही (अनस्टेक के पहले अनुरोध के 7 दिन बाद) आप सीधे रकम निकाल सकते हैं या tsUSDe को तुरंत USDe में बदल सकते हैं। एक्सचेंज के लिए: "
            },
            "learnMore": "जानकारी",
            "moreInfo": "और जानकारी",
            "calc": {
                "yearly": "सालाना रिवॉर्ड",
                "monthly": "मासिक रिवॉर्ड",
                "daily": "रोज़ाना रिवॉर्ड",
                "note": "गणना में सभी शुल्क शामिल हैं",
                "text": "कमाई का कैलकुलेटर",
                "yearlyTopUp": "टॉप अप के बाद लाभ",
                "yearlyTotal": "एक साल के कुल रिवॉर्ड",
                "yearlyCurrent": "मौजूदा लाभ (एक साल में)",
                "topUpTitle": "आपके सालाना रिवॉर्ड",
                "goToTopUp": "टॉप अप पर जाएँ"
            },
            "info": {
                "rate": "13.3% तक",
                "rateTitle": "APY",
                "frequency": "हर 36 घंटे में",
                "frequencyTitle": "रिवॉर्ड कितनी बार मिलते हैं",
                "minDeposit": "न्यूनतम जमा राशि",
                "poolFee": "3.3%",
                "poolFeeTitle": "पूल शुल्क",
                "depositFee": "जमा शुल्क",
                "withdrawFee": "निकासी शुल्क",
                "withdrawRequestFee": "निकासी अनुरोध शुल्क",
                "withdrawCompleteFee": "निकासी पूरी करने के अनुरोध का शुल्क",
                "depositFeeDescription": "GRAM जमा करने की फ़ीस। बची हुई रकम आपके वॉलेट में वापस आ जाएगी।",
                "withdrawFeeDescription": "निकासी की कार्रवाई का शुल्क चुकाने के लिए ज़रूरी GRAM ट्रांसफ़र राशि। बची हुई राशि आपके वॉलेट बैलेंस में लौटा दी जाएगी",
                "withdrawCompleteDescription": "निकासी पूरी करने की कार्रवाई का शुल्क चुकाने के लिए ज़रूरी GRAM ट्रांसफ़र राशि। बची हुई राशि आपके वॉलेट बैलेंस में लौटा दी जाएगी",
                "blockchainFee": "ब्लॉकचेन शुल्क",
                "cooldownTitle": "तुरंत लेनदेन की अवधि",
                "cooldownActive": "सक्रिय",
                "cooldownInactive": "निष्क्रिय",
                "cooldownDescription": "इस अवधि में सभी लेनदेन तुरंत लागू होते हैं",
                "cooldownAlert": "हर स्टेकिंग चक्र की शुरुआत में तुरंत लेनदेन की अवधि होती है। इस दौरान आप चक्र समाप्त होने का इंतज़ार किए बिना तुरंत निकासी या टॉप अप कर सकते हैं। निकासी के लिए दूसरा लेनदेन भी नहीं भेजना पड़ता, इसलिए निकासी शुल्क आधा हो जाता है। अगर दोनों पूल में यह अवधि चल रही है, तो आप चक्र का लाभ खोए बिना एक पूल से दूसरे में रकम ट्रांसफ़र कर सकते हैं",
                "lockedAlert": "स्टेकिंग चक्र के दौरान निकासी और जमा लंबित रहते हैं। सभी लेनदेन चक्र समाप्त होते ही लागू होते हैं"
            },
            "minAmountWarning": "न्यूनतम राशि {{minAmount}} GRAM है",
            "tryAgainLater": "कृपया बाद में फिर कोशिश करें",
            "banner": {
                "estimatedEarnings": "आपकी अनुमानित सालाना कमाई {{amount}} GRAM ({{price}}) घटेगी",
                "estimatedEarningsDev": "आपकी अनुमानित सालाना कमाई घटेगी",
                "message": "क्या आप वाकई स्टेकिंग बंद करना चाहते हैं?"
            },
            "activePools": "सक्रिय पूल",
            "analytics": {
                "operations": "कार्रवाइयाँ",
                "operationsDescription": "टॉप अप और निकासी",
                "analyticsTitle": "विश्लेषण",
                "analyticsSubtitle": "कुल लाभ",
                "labels": {
                    "week": "1 हफ़्ता",
                    "month": "1 महीना",
                    "year": "1 साल",
                    "allTime": "सभी"
                }
            }
        },
        "holders": {
            "title": "बैंक खाता",
            "loadingLongerTitle": "कनेक्शन में समस्या",
            "loadingLonger": "इंटरनेट कनेक्शन जाँचकर पेज फिर से लोड करें। समस्या बनी रहे तो सहायता टीम से संपर्क करें",
            "accounts": {
                "title": "खर्च",
                "prepaidTitle": "प्रीपेड कार्ड",
                "account": "खाता",
                "basicAccount": "खर्च का खाता",
                "proAccount": "Pro खाता",
                "noCards": "कोई कार्ड नहीं",
                "prepaidCard": "Tonhub प्रीपेड *{{lastFourDigits}}",
                "prepaidCardDescription": "रोज़मर्रा के लिए दोबारा रिचार्ज किया जा सकने वाला कार्ड",
                "hiddenCards": "छिपाए गए कार्ड",
                "hiddenAccounts": "छिपाए गए खाते",
                "primaryName": "मुख्य खाता",
                "paymentName": "खर्च का खाता {{accountIndex}}",
                "vestingName": "ट्रस्ट खाता {{accountIndex}}",
                "vestingPrimaryName": "ट्रस्ट खाता",
                "topUp": "खाते में रकम डालें",
                "addNew": "नया खाता जोड़ें",
                "network": "{{networkName}} नेटवर्क"
            },
            "physicalCard": {
                "supportMessage": "नमस्ते, मुझे अपने फ़िज़िकल Holders कार्ड की डिलीवरी के बारे में पूछना है।"
            },
            "pageTitles": {
                "general": "Tonhub कार्ड",
                "card": "Tonhub कार्ड",
                "cardDetails": "कार्ड का विवरण",
                "cardCredentials": "कार्ड का विवरण",
                "cardLimits": "कार्ड {{cardNumber}} की सीमाएँ",
                "cardLimitsDefault": "कार्ड की सीमाएँ",
                "cardDeposit": "GRAM टॉप अप करें",
                "transfer": "ट्रांसफ़र करें",
                "cardSmartContract": "कार्ड का स्मार्ट कॉन्ट्रैक्ट",
                "setUpCard": "कार्ड सेट अप करें",
                "pin": "PIN बदलें"
            },
            "card": {
                "card": "कार्ड",
                "cards": "Holders कार्ड",
                "title": "Tonhub कार्ड {{cardNumber}}",
                "defaultSubtitle": "कार्ड से कहीं भी USDT या GRAM में भुगतान करें",
                "defaultTitle": "Tonhub कार्ड",
                "eurSubtitle": "Tonhub EUR",
                "type": {
                    "physical": "फ़िज़िकल कार्ड",
                    "virtual": "वर्चुअल"
                },
                "notifications": {
                    "type": {
                        "card_ready": "कार्ड सक्रिय हुआ",
                        "deposit": "कार्ड टॉप अप",
                        "charge": "भुगतान",
                        "charge_failed": "भुगतान",
                        "limits_change": {
                            "pending": "सीमाएँ बदल रही हैं",
                            "completed": "सीमाएँ बदल गईं"
                        },
                        "card_withdraw": "वॉलेट में ट्रांसफ़र करें",
                        "contract_closed": "कॉन्ट्रैक्ट बंद हुआ",
                        "card_block": "कार्ड ब्लॉक हुआ",
                        "card_freeze": "कार्ड फ़्रीज़ हुआ",
                        "card_unfreeze": "कार्ड अनफ़्रीज़ हुआ",
                        "card_paid": "बैंक कार्ड जारी करना"
                    },
                    "category": {
                        "deposit": "टॉप अप",
                        "card_withdraw": "ट्रांसफ़र",
                        "charge": "खरीदारी",
                        "charge_failed": "खरीदारी",
                        "other": "अन्य"
                    },
                    "status": {
                        "charge_failed": {
                            "limit": {
                                "onetime": "विफल (प्रति लेनदेन सीमा पार हुई)",
                                "daily": "विफल (दैनिक सीमा पार हुई)",
                                "monthly": "विफल (मासिक सीमा पार हुई)"
                            },
                            "failed": "विफल"
                        },
                        "completed": "पूरा हुआ"
                    }
                }
            },
            "confirm": {
                "title": "क्या आप वाकई यह स्क्रीन बंद करना चाहते हैं?",
                "message": "इससे आपके सभी बदलाव रद्द हो जाएँगे"
            },
            "enroll": {
                "poweredBy": "TON पर आधारित, Holders द्वारा संचालित",
                "description_1": "सिर्फ़ आप ही स्मार्ट कॉन्ट्रैक्ट का प्रबंधन करते हैं",
                "description_2": "आपके अलावा किसी को भी आपकी रकम का ऐक्सेस नहीं है",
                "description_3": "अपने पैसे के असली मालिक आप हैं",
                "moreInfo": "Holders के बारे में और जानें",
                "buttonSub": "KYC और कार्ड जारी होने में करीब 5 मिनट लगते हैं",
                "failed": {
                    "title": "अनुमति नहीं मिल सकी",
                    "noAppData": "ऐप का डेटा नहीं है",
                    "noDomainKey": "डोमेन कुंजी नहीं है",
                    "createDomainKey": "डोमेन कुंजी बनाते समय",
                    "fetchToken": "टोकन लाते समय",
                    "createSignature": "हस्ताक्षर बनाते समय"
                },
                "ledger": {
                    "confirmTitle": "Ledger के साथ जारी रखें",
                    "confirmMessage": "अनुमति पर हस्ताक्षर करें और वॉलेट के पते की पुष्टि करें"
                }
            },
            "otpBanner": {
                "title": "भुगतान का नया अनुरोध",
                "accept": "स्वीकार करें",
                "decline": "अस्वीकार करें",
                "expired": "अवधि समाप्त"
            },
            "banner": {
                "fewMore": "बस कुछ और कदम बाकी हैं",
                "ready": "सत्यापन पूरा हुआ! आपका कार्ड तैयार है!",
                "readyAction": "अभी पाएँ",
                "emailAction": "ईमेल सत्यापित करें",
                "kycAction": "अपनी पहचान सत्यापित करें",
                "failedAction": "सत्यापन विफल रहा",
                "dogsTitle": "अब DOGS भी उपलब्ध है",
                "dogsSubtitle": "DOGS से आसानी से कार्ड टॉप अप करें"
            },
            "dogsbanner": {
                "subtitle": "DOGS से कार्ड को अपना अंदाज़ दें और अतिरिक्त सुविधाओं के साथ दुनिया भर में भुगतान करें।",
                "action": "कार्ड को अपने हिसाब से बदलें"
            },
            "transaction": {
                "type": {
                    "cardReady": "कार्ड सक्रिय हुआ",
                    "accountReady": "खाता सक्रिय हुआ",
                    "deposit": "खाते का टॉप अप",
                    "prepaidTopUp": "प्रीपेड टॉप अप",
                    "payment": "भुगतान",
                    "decline": "अस्वीकार करें",
                    "refund": "रिफ़ंड",
                    "limitsChanging": "सीमाएँ बदल रही हैं",
                    "limitsChanged": "सीमाएँ बदल गईं",
                    "cardWithdraw": "वॉलेट में ट्रांसफ़र करें",
                    "contractClosed": "कॉन्ट्रैक्ट बंद हुआ",
                    "cardBlock": "कार्ड ब्लॉक हुआ",
                    "cardFreeze": "कार्ड फ़्रीज़ हुआ",
                    "cardUnfreeze": "कार्ड अनफ़्रीज़ हुआ",
                    "cardPaid": "बैंक कार्ड जारी करना",
                    "unknown": "अज्ञात"
                },
                "rejectReason": {
                    "approve": "उपलब्ध नहीं",
                    "generic": "लगता है कोई समस्या है। फिर कोशिश करें। गड़बड़ी बनी रहे तो ग्राहक सहायता टीम से संपर्क करें",
                    "fraud_or_ban": "लगता है कोई समस्या है। फिर कोशिश करें। गड़बड़ी बनी रहे तो ग्राहक सहायता टीम से संपर्क करें",
                    "not_able_to_trace_back_to_original_transaction": "लगता है कोई समस्या है। फिर कोशिश करें। गड़बड़ी बनी रहे तो ग्राहक सहायता टीम से संपर्क करें",
                    "do_not_honour": "हम इस विक्रेता के लिए यह कार्रवाई नहीं कर सकते",
                    "card_not_effective": "कार्ड अभी ब्लॉक होने के कारण लेनदेन अस्वीकार हो गया। आगे बढ़ने के लिए मोबाइल ऐप से कार्ड अनब्लॉक करें या ग्राहक सहायता टीम से संपर्क करें",
                    "expired_card": "कार्ड की वैधता समाप्त हो गई है। मोबाइल ऐप से नया कार्ड मँगाएँ",
                    "incorrect_pin": "लगता है आपके PIN में कोई समस्या है। विवरण जाँचकर फिर कोशिश करें। समस्या बनी रहे तो ग्राहक सहायता टीम से संपर्क करें",
                    "cvc2_or_cvv2_incorrect": "CVV गलत है। कार्ड के पीछे दिया तीन अंकों का कोड जाँचकर फिर कोशिश करें",
                    "incorrect_expiry_date": "आपने गलत समाप्ति तिथि डाली है। कार्ड पर या मोबाइल ऐप में समाप्ति तिथि जाँचकर फिर कोशिश करें",
                    "invalid_card_number": "आपने गलत कार्ड नंबर डाला है। कार्ड पर या मोबाइल ऐप में नंबर जाँचकर फिर कोशिश करें",
                    "blocked_merchant_country_code": "इस देश में आपका कार्ड लेनदेन के लिए इस्तेमाल नहीं किया जा सकता",
                    "insufficient_funds": "इस लेनदेन को पूरा करने के लिए खाते में पर्याप्त रकम नहीं है। खाते में रकम डालकर फिर कोशिश करें",
                    "exceeds_contactless_payments_daily_limit": "खर्च की दैनिक सीमा पार होने से लेनदेन अस्वीकार हो गया। ग्राहक सहायता टीम से संपर्क करें या कल फिर कोशिश करें",
                    "exceeds_contactless_payments_monthly_limit": "खर्च की मासिक सीमा पार होने से लेनदेन अस्वीकार हो गया। ग्राहक सहायता टीम से संपर्क करें या बाद में फिर कोशिश करें",
                    "exceeds_contactless_payments_transaction_limit": "प्रति लेनदेन अधिकतम राशि पार होने से लेनदेन अस्वीकार हो गया। ग्राहक सहायता टीम से संपर्क करें",
                    "exceeds_contactless_payments_weekly_limit": "खर्च की साप्ताहिक सीमा पार होने से लेनदेन अस्वीकार हो गया। ग्राहक सहायता टीम से संपर्क करें या बाद में फिर कोशिश करें",
                    "exceeds_daily_overall_limit": "कार्ड से खर्च की दैनिक सीमा पार होने से लेनदेन अस्वीकार हो गया। ग्राहक सहायता टीम से संपर्क करें या कल फिर कोशिश करें",
                    "exceeds_internet_purchase_payments_daily_limit": "ऑनलाइन लेनदेन की दैनिक सीमा पार होने से लेनदेन अस्वीकार हो गया। ग्राहक सहायता टीम से संपर्क करें या कल फिर कोशिश करें",
                    "exceeds_internet_purchase_payments_monthly_limit": "ऑनलाइन लेनदेन की मासिक सीमा पार होने से लेनदेन अस्वीकार हो गया। ग्राहक सहायता टीम से संपर्क करें या बाद में फिर कोशिश करें",
                    "exceeds_internet_purchase_payments_transaction_limit": "प्रति लेनदेन अधिकतम राशि पार होने से लेनदेन अस्वीकार हो गया। ग्राहक सहायता टीम से संपर्क करें",
                    "exceeds_internet_purchase_payments_weekly_limit": "ऑनलाइन लेनदेन की साप्ताहिक सीमा पार होने से लेनदेन अस्वीकार हो गया। ग्राहक सहायता टीम से संपर्क करें या बाद में फिर कोशिश करें",
                    "exceeds_monthly_overall_limit": "कार्ड से खर्च की मासिक सीमा पार होने से लेनदेन अस्वीकार हो गया। ग्राहक सहायता टीम से संपर्क करें या बाद में फिर कोशिश करें",
                    "exceeds_purchases_daily_limit": "कार्ड से खर्च की दैनिक सीमा पार होने से लेनदेन अस्वीकार हो गया। ग्राहक सहायता टीम से संपर्क करें या कल फिर कोशिश करें",
                    "exceeds_purchases_monthly_limit": "कार्ड से खर्च की मासिक सीमा पार होने से लेनदेन अस्वीकार हो गया। ग्राहक सहायता टीम से संपर्क करें या बाद में फिर कोशिश करें",
                    "exceeds_purchases_transaction_limit": "प्रति लेनदेन अधिकतम राशि पार होने से लेनदेन अस्वीकार हो गया। ग्राहक सहायता टीम से संपर्क करें",
                    "exceeds_purchases_weekly_limit": "कार्ड से खर्च की साप्ताहिक सीमा पार होने से लेनदेन अस्वीकार हो गया। ग्राहक सहायता टीम से संपर्क करें या बाद में फिर कोशिश करें",
                    "exceeds_settlement_risk_limit": "प्रति लेनदेन की अधिकतम रकम से ज़्यादा होने के कारण लेनदेन अस्वीकार हो गया। मदद के लिए सहायता टीम से संपर्क करें।",
                    "exceeds_weekly_overall_limit": "कार्ड से खर्च की साप्ताहिक सीमा पार होने से लेनदेन अस्वीकार हो गया। ग्राहक सहायता टीम से संपर्क करें या बाद में फिर कोशिश करें",
                    "exceeds_withdrawal_amount_limit": "कार्ड से नकद निकासी की सीमा पार होने से लेनदेन अस्वीकार हो गया। ग्राहक सहायता टीम से संपर्क करें",
                    "exceeds_withdrawal_maximum_limit": "कार्ड से नकद निकासी की सीमा पार होने से लेनदेन अस्वीकार हो गया। ग्राहक सहायता टीम से संपर्क करें",
                    "exceeds_withdrawal_minimum_limit": "लेनदेन की रकम गलत है",
                    "exceeds_withdrawals_daily_limit": "कार्ड से नकद निकासी की दैनिक सीमा पार होने से लेनदेन अस्वीकार हो गया। ग्राहक सहायता टीम से संपर्क करें या कल फिर कोशिश करें",
                    "exceeds_withdrawals_monthly_limit": "कार्ड से नकद निकासी की मासिक सीमा पार होने से लेनदेन अस्वीकार हो गया। ग्राहक सहायता टीम से संपर्क करें या बाद में फिर कोशिश करें",
                    "exceeds_withdrawals_transaction_limit": "कार्ड से नकद निकासी की सीमा पार होने के कारण लेनदेन अस्वीकार हो गया। सहायता टीम से संपर्क करें या कल फिर कोशिश करें।",
                    "exceeds_withdrawals_weekly_limit": "कार्ड से नकद निकासी की साप्ताहिक सीमा पार होने से लेनदेन अस्वीकार हो गया। ग्राहक सहायता टीम से संपर्क करें या बाद में फिर कोशिश करें",
                    "transaction_not_permitted_to_card_holder": "इस तरह का लेनदेन समर्थित नहीं है। विक्रेता से संपर्क करें",
                    "blocked_merchant_category_code": "हम इस विक्रेता के लिए यह कार्रवाई नहीं कर सकते",
                    "blocked_merchant_id": "हम इस विक्रेता के लिए यह कार्रवाई नहीं कर सकते",
                    "blocked_merchant_name": "हम इस विक्रेता के लिए यह कार्रवाई नहीं कर सकते",
                    "blocked_terminal_id": "लगता है कोई समस्या है। फिर कोशिश करें। गड़बड़ी बनी रहे तो ग्राहक सहायता टीम से संपर्क करें",
                    "no_card_record": "लगता है कोई समस्या है। फिर कोशिश करें। गड़बड़ी बनी रहे तो ग्राहक सहायता टीम से संपर्क करें",
                    "suspected_fraud": "लगता है कोई समस्या है। फिर कोशिश करें। गड़बड़ी बनी रहे तो ग्राहक सहायता टीम से संपर्क करें",
                    "token_not_effective": "लगता है कोई समस्या है। फिर कोशिश करें। गड़बड़ी बनी रहे तो ग्राहक सहायता टीम से संपर्क करें",
                    "client_system_malfunction": "लगता है कोई समस्या है। फिर कोशिश करें। गड़बड़ी बनी रहे तो ग्राहक सहायता टीम से संपर्क करें",
                    "system_malfunction": "लगता है कोई समस्या है। फिर कोशिश करें। गड़बड़ी बनी रहे तो ग्राहक सहायता टीम से संपर्क करें",
                    "contactless_payments_switched_off": "कार्ड पर अभी कॉन्टैक्टलेस भुगतान बंद है, इसलिए लेनदेन अस्वीकार हो गया। ग्राहक सहायता टीम से संपर्क करें",
                    "internet_purchase_payments_switched_off": "कार्ड पर अभी ऑनलाइन खरीदारी बंद है, इसलिए लेनदेन अस्वीकार हो गया। ग्राहक सहायता टीम से संपर्क करें",
                    "withdrawals_switched_off": "कार्ड पर अभी नकद निकासी बंद है, इसलिए लेनदेन अस्वीकार हो गया। ग्राहक सहायता टीम से संपर्क करें",
                    "purchases_switched_off": "कार्ड पर अभी खरीदारी बंद है, इसलिए लेनदेन अस्वीकार हो गया। ग्राहक सहायता टीम से संपर्क करें",
                    "advice_acknowledged_no_financial_liability_accepted": "हम इस विक्रेता के लिए यह कार्रवाई नहीं कर सकते",
                    "merchant_without_3ds": "हम इस विक्रेता के लिए यह कार्रवाई नहीं कर सकते"
                },
                "to": {
                    "single": "को",
                    "prepaidCard": "प्रीपेड कार्ड में",
                    "wallet": "वॉलेट में",
                    "account": "खाते में"
                },
                "from": {
                    "single": "से",
                    "prepaidCard": "प्रीपेड कार्ड से",
                    "wallet": "वॉलेट से",
                    "account": "खाते से"
                },
                "category": {
                    "transfers": "निकासी",
                    "purchase": "खरीदारी",
                    "cash": "नकद निकासी",
                    "other": "अन्य",
                    "deposit": "टॉप अप"
                },
                "status": {
                    "failed": "विफल",
                    "overOnetimeFailed": "विफल (प्रति लेनदेन सीमा पार हुई)",
                    "overDailyFailed": "विफल (दैनिक सीमा पार हुई)",
                    "overMonthlyFailed": "विफल (मासिक सीमा पार हुई)",
                    "complete": "पूरा हुआ"
                },
                "statsBlock": {
                    "title": "लेनदेन",
                    "description": "{{month}} का खर्च",
                    "spent": "खर्च हुए",
                    "in": "{{month}} में"
                },
                "list": {
                    "emptyText": "अभी कोई लेनदेन नहीं हुआ"
                },
                "single": {
                    "report": "समस्या की रिपोर्ट करें"
                },
                "pendingPopover": {
                    "title": "लंबित लेनदेन",
                    "cancelButtonText": "लेनदेन का विवरण दिखाएँ",
                    "text": "ब्लॉकचेन पर सत्यापन चल रहा है। इसमें कुछ मिनट लग सकते हैं"
                }
            },
            "noDirectDeposit": {
                "warningTitle": "सीधे जमा करने की सुविधा नहीं है",
                "alertTitle": "हमने कॉन्ट्रैक्ट अपडेट किया है",
                "alertDescription": "नया खाता बनाकर अपनी सारी रकम और सभी कार्ड उसमें ट्रांसफ़र करें। यह ज़्यादा सुरक्षित है और इसमें सीधे रकम जमा कर सकते हैं",
                "buttonTitle": "नया खाता बनाएँ"
            },
            "dogsInvite": {
                "title": "अपने DOGS कार्ड से शुरुआत करें",
                "subtitle": "यहाँ आप DOGS कार्ड खोल सकते हैं और सीधे DOGS से टॉप अप कर सकते हैं। तेज़ सेटअप और आसानी से रकम डालने की सुविधा एक ही जगह।"
            }
        }
    },
    "welcome": {
        "title": "Tonhub",
        "titleDev": "Ton Sandbox वॉलेट",
        "subtitle": "सरल और सुरक्षित TON वॉलेट",
        "subtitleDev": "डेवलपर के लिए वॉलेट",
        "createWallet": "नया वॉलेट बनाएँ",
        "importWallet": "मेरे पास पहले से है",
        "slogan": "यह है नया Tonhub",
        "sloganDev": "यह है Ton Sandbox",
        "slide_1": {
            "title": "सुरक्षित",
            "subtitle": "भरोसेमंद स्मार्ट कॉन्ट्रैक्ट, पासकोड के साथ Touch ID या Face ID और सभी लेनदेन विकेंद्रीकृत ब्लॉकचेन पर"
        },
        "slide_2": {
            "title": "शानदार क्रिप्टो कार्ड के साथ",
            "subtitle": "अभी कार्ड ऑर्डर करें। मिनटों में आंतरिक ट्रांसफ़र और खरीदारी करें।\nयह सब Tonhub के अनोखे कार्ड से"
        },
        "slide_3": {
            "title": "तेज़",
            "subtitle": "TON की अनूठी संरचना की वजह से लेनदेन कुछ ही सेकंड में हो जाते हैं"
        }
    },
    "legal": {
        "title": "कानूनी जानकारी",
        "subtitle": "मैंने इन्हें पढ़ लिया है और मुझे ये स्वीकार हैं:",
        "create": "बैकअप बनाएँ",
        "createSubtitle": "अपना रिकवरी फ़्रेज़ सुरक्षित रखें और इसे किसी के साथ साझा न करें। अगर आपका डिवाइस खो जाता है, तो वॉलेट का ऐक्सेस पाने का यही एकमात्र तरीका है।",
        "privacyPolicy": "गोपनीयता नीति",
        "termsOfService": "सेवा की शर्तें"
    },
    "create": {
        "addNew": "नया वॉलेट बनाएँ",
        "inProgress": "बन रहा है...",
        "backupTitle": "आपका रिकवरी फ़्रेज़",
        "backupSubtitle": "ये 24 शब्द ठीक इसी क्रम में लिख लें और किसी गुप्त जगह पर रखें",
        "okSaved": "ठीक है, मैंने लिख लिया",
        "copy": "क्लिपबोर्ड पर कॉपी करें"
    },
    "import": {
        "title": "रिकवरी फ़्रेज़ डालें",
        "subtitle": "वॉलेट का ऐक्सेस बहाल करने के लिए वॉलेट बनाते समय लिखे गए 24 गुप्त शब्द डालें",
        "fullSeedPlaceholder": "24 गुप्त शब्द डालें",
        "fullSeedPaste": "या शब्दों के बीच स्पेस रखकर पूरा रिकवरी फ़्रेज़ पेस्ट करें"
    },
    "secure": {
        "title": "वॉलेट सुरक्षित करें",
        "titleUnprotected": "आपका डिवाइस सुरक्षित नहीं है",
        "subtitle": "बायोमेट्रिक्स से यह सुनिश्चित करने में मदद मिल सकती है कि सिर्फ़ आप ही ट्रांसफ़र मंज़ूर करें।",
        "subtitleUnprotected": "अपने एसेट की सुरक्षा के लिए डिवाइस का पासकोड ज़रूर चालू करें।",
        "subtitleNoBiometrics": "अपने एसेट की सुरक्षा के लिए डिवाइस पर बायोमेट्रिक्स ज़रूर चालू करें। इससे यह सुनिश्चित करने में मदद मिल सकती है कि सिर्फ़ आप ही ट्रांसफ़र मंज़ूर करें।",
        "messageNoBiometrics": "अपने एसेट की सुरक्षा के लिए डिवाइस पर बायोमेट्रिक्स ज़रूर चालू करें।",
        "protectFaceID": "Face ID चालू करें",
        "protectTouchID": "Touch ID चालू करें",
        "protectBiometrics": "बायोमेट्रिक्स चालू करें",
        "protectPasscode": "डिवाइस का पासकोड चालू करें",
        "upgradeTitle": "अपग्रेड ज़रूरी है",
        "upgradeMessage": "अपग्रेड के लिए ऐप को वॉलेट की कुंजियों का ऐक्सेस दें। इस अपग्रेड के दौरान कोई रकम ट्रांसफ़र नहीं होगी। सुनिश्चित करें कि आपने कुंजियों का बैकअप लिया है।",
        "allowUpgrade": "अपग्रेड की अनुमति दें",
        "backup": "गुप्त शब्दों का बैकअप लें",
        "onLaterTitle": "बाद में सेट अप करें",
        "onLaterMessage": "आप बाद में सेटिंग में सुरक्षा सेट अप कर सकते हैं",
        "onLaterButton": "बाद में सेट अप करें",
        "onBiometricsError": "बायोमेट्रिक प्रमाणीकरण में गड़बड़ी",
        "lockAppWithAuth": "ऐप में लॉग इन करते समय पहचान की पुष्टि करें",
        "methodPasscode": "पासकोड",
        "passcodeSetupDescription": "PIN आपके वॉलेट को बिना अनुमति के ऐक्सेस से बचाने में मदद करता है"
    },
    "backup": {
        "title": "आपका रिकवरी फ़्रेज़",
        "subtitle": "ये 24 शब्द नीचे दिए गए क्रम में लिख लें और किसी गुप्त और सुरक्षित जगह रखें।"
    },
    "backupIntro": {
        "title": "वॉलेट का बैकअप लें",
        "subtitle": "क्या आपको पूरा यकीन है कि आपने सभी 24 गुप्त शब्द सहेज लिए हैं?",
        "saved": "हाँ, मैंने लिख लिए हैं",
        "goToBackup": "नहीं, बैकअप पर जाएँ"
    },
    "errors": {
        "incorrectWords": {
            "title": "शब्द गलत हैं",
            "message": "आपने गलत गुप्त शब्द डाले हैं। इन्हें ध्यान से जाँचकर फिर कोशिश करें।"
        },
        "secureStorageError": {
            "title": "सुरक्षित स्टोरेज में गड़बड़ी",
            "message": "माफ़ कीजिए, डेटा सेव नहीं हो पा रहा है।"
        },
        "title": "अरे!",
        "invalidNumber": "यह मान्य नंबर नहीं है। दर्ज की गई जानकारी जाँचें और फिर कोशिश करें।",
        "codeTooManyAttempts": "आपने बहुत बार कोशिश की है। 15 मिनट बाद फिर कोशिश करें।",
        "codeInvalid": "डाला गया कोड अमान्य है। कोड जाँचकर फिर कोशिश करें।",
        "unknown": "भौं! यह तो अनजान गड़बड़ी है। सच में समझ नहीं आ रहा कि क्या हुआ। एक बार बंद करके फिर चालू करेंगे?"
    },
    "confirm": {
        "logout": {
            "title": "क्या आप वाकई इस ऐप से अपना वॉलेट डिसकनेक्ट करना और ऐप से अपना सारा डेटा मिटाना चाहते हैं?",
            "selectedWalletMessage": "इस डिवाइस से सिर्फ़ यही वॉलेट हटेगा। डिसकनेक्ट करने से पहले पक्का कर लें कि आपने इसका रिकवरी फ़्रेज़ सुरक्षित रख लिया है।",
            "message": "इस डिवाइस से सभी खाते हट जाएँगे। आगे बढ़ने से पहले पक्का कर लें कि आपने अपने 24 गुप्त शब्दों का बैकअप ले लिया है।"
        },
        "changeCurrency": "मुख्य मुद्रा बदलकर {{currency}} करें"
    },
    "neocrypto": {
        "buttonTitle": "खरीदें",
        "alert": {
            "title": "भुगतान कैसे होता है",
            "message": "ज़रूरी फ़ील्ड भरें -> क्रिप्टोकरेंसी चुनें और वॉलेट का पता और खरीदारी की रकम दर्ज करें -> भुगतान के लिए आगे बढ़ें -> बिलिंग की सही जानकारी भरें। हमारे पार्टनर आपके क्रेडिट कार्ड का भुगतान सुरक्षित तरीके से प्रोसेस करते हैं -> खरीदारी पूरी करें। खाता ज़रूरी नहीं है!"
        },
        "title": "क्रेडिट कार्ड से USD, EUR या RUB में GRAM खरीदें",
        "description": "आपको Neocrypto पर ले जाया जाएगा। भुगतान संबंधी सेवाएँ Neocrypto देता है, जो किसी तीसरे पक्ष के स्वामित्व वाला अलग प्लेटफ़ॉर्म है।\n\nसेवा इस्तेमाल करने से पहले Neocrypto की सेवा की शर्तें पढ़ें और स्वीकार करें",
        "doNotShow": "Neocrypto के लिए फिर न दिखाएँ",
        "termsAndPrivacy": "मैंने इन्हें पढ़ लिया है और मुझे ये स्वीकार हैं: ",
        "confirm": {
            "title": "क्या आप वाकई यह फ़ॉर्म बंद करना चाहते हैं?",
            "message": "इससे आपके सभी बदलाव रद्द हो जाएँगे"
        }
    },
    "known": {
        "deposit": "जमा",
        "depositOk": "जमा स्वीकार हुआ",
        "withdraw": "{{coins}} GRAM की निकासी का अनुरोध",
        "withdrawAll": "सभी कॉइन निकालने का अनुरोध करें",
        "withdrawLiquid": "निकासी",
        "withdrawCompleted": "निकासी पूरी हुई",
        "withdrawRequested": "निकासी का अनुरोध भेजा गया",
        "upgrade": "कोड को {{hash}} पर अपग्रेड करें",
        "upgradeOk": "अपग्रेड पूरा हुआ",
        "cashback": "टोकन वापसी",
        "tokenSent": "टोकन भेजा गया",
        "tokenReceived": "टोकन मिला",
        "holders": {
            "topUpTitle": "टॉप अप राशि",
            "accountTopUp": "{{amount}} GRAM का टॉप अप",
            "accountJettonTopUp": "खाते का टॉप अप",
            "limitsChange": "सीमाओं में बदलाव",
            "limitsTitle": "सीमाएँ",
            "limitsOneTime": "प्रति लेनदेन",
            "limitsDaily": "रोज़ाना",
            "limitsMonthly": "हर महीने",
            "accountLimitsChange": "सीमाओं में बदलाव"
        }
    },
    "jetton": {
        "token": "टोकन",
        "productButtonTitle": "टोकन",
        "productButtonSubtitle": "{{jettonName}} और {{count}} अन्य",
        "hidden": "छिपाए गए टोकन",
        "liquidPoolDescriptionDedust": "DeDust DEX पर {{name0}}/{{name1}} की लिक्विडिटी",
        "liquidPoolDescriptionStonFi": "STON.fi DEX पर {{name0}}/{{name1}} की लिक्विडिटी",
        "emptyBalance": "बैलेंस खाली है",
        "jettonsNotFound": "कोई टोकन नहीं मिला"
    },
    "connections": {
        "extensions": "एक्सटेंशन",
        "connections": "कनेक्शन"
    },
    "accounts": {
        "active": "सक्रिय",
        "noActive": "कोई सक्रिय खाता नहीं है",
        "disabled": "छिपा हुआ",
        "alertActive": "{{symbol}} को सक्रिय दिखाएँ",
        "alertDisabled": "{{symbol}} छिपाएँ",
        "description": "खाते की स्थिति बदलने के लिए होम स्क्रीन पर खाते का बटन दबाकर रखें या इस मेन्यू में उस पर टैप करें। खाता होम स्क्रीन पर जोड़ दिया जाएगा या छिपा दिया जाएगा।",
        "noAccounts": "आपका अभी कोई खाता नहीं है"
    },
    "spamFilter": {
        "minAmount": "न्यूनतम GRAM राशि",
        "dontShowComments": "स्पैम लेनदेन की टिप्पणियाँ न दिखाएँ",
        "minAmountDescription": "{{amount}} GRAM से कम के लेनदेन अपने आप स्पैम के रूप में चिह्नित हो जाएँगे",
        "applyConfig": "चुनी गई स्पैम फ़िल्टर सेटिंग लागू करें",
        "denyList": "मैन्युअल स्पैम फ़िल्टर",
        "denyListEmpty": "कोई पता ब्लॉक नहीं है",
        "unblockConfirm": "पता अनब्लॉक करें",
        "blockConfirm": "पते को स्पैम के रूप में चिह्नित करें",
        "description": "किसी पते को खुद ब्लॉक करने के लिए लेनदेन या पते का मेन्यू खोलें और “पते को स्पैम के रूप में चिह्नित करें” चुनें।"
    },
    "security": {
        "title": "सुरक्षा",
        "passcodeSettings": {
            "setupTitle": "PIN सेट करें",
            "confirmTitle": "PIN की पुष्टि करें",
            "changeTitle": "PIN बदलें",
            "resetTitle": "PIN रीसेट करें",
            "resetDescription": "PIN भूल गए हैं तो वॉलेट बनाते समय लिखे गए 24 गुप्त शब्द डालकर इसे रीसेट कर सकते हैं।",
            "resetAction": "रीसेट करें",
            "error": "गलत PIN",
            "tryAgain": "फिर कोशिश करें",
            "success": "PIN सेट हो गया",
            "enterNew": "PIN बनाएँ",
            "confirmNew": "नए PIN की पुष्टि करें",
            "enterCurrent": "अपना PIN डालें",
            "enterPrevious": "मौजूदा PIN डालें",
            "enterNewDescription": "PIN सेट करने से ऐप इस्तेमाल करते समय अतिरिक्त सुरक्षा मिलती है",
            "changeLength": "{{length}} अंकों का PIN इस्तेमाल करें",
            "forgotPasscode": "PIN भूल गए?",
            "logoutAndReset": "लॉग आउट करें और इस डिवाइस से वॉलेट का सारा डेटा मिटाएँ"
        },
        "auth": {
            "biometricsPermissionCheck": {
                "title": "अनुमति चाहिए",
                "message": "प्रमाणीकरण के लिए ऐप को बायोमेट्रिक्स इस्तेमाल करने की अनुमति दें",
                "openSettings": "सेटिंग खोलें",
                "authenticate": "पासकोड से पहचान की पुष्टि करें"
            },
            "biometricsSetupAgain": {
                "title": "नए बायोमेट्रिक्स मिले",
                "message": "सुरक्षा सेटिंग में बायोमेट्रिक्स फिर से सेट अप करें",
                "setup": "सेट अप करें",
                "authenticate": "पासकोड के साथ जारी रखें"
            },
            "biometricsReenable": {
                "title": "बायोमेट्रिक्स फिर चालू करें?",
                "message": "डिवाइस के बायोमेट्रिक्स बदलने के कारण बायोमेट्रिक प्रमाणीकरण बंद कर दिया गया था। अब आप इसे फिर चालू कर सकते हैं।",
                "enable": "चालू करें",
                "notNow": "अभी नहीं"
            },
            "biometricsCooldown": {
                "title": "बायोमेट्रिक्स अस्थायी रूप से बंद हैं",
                "message": "बाद में फिर कोशिश करें या बायोमेट्रिक्स चालू करने के लिए डिवाइस लॉक करके डिवाइस के पासकोड से अनलॉक करें"
            },
            "biometricsCorrupted": {
                "title": "बायोमेट्रिक्स उपलब्ध नहीं हैं और PIN सेट नहीं है",
                "message": "“बहाल करें” पर टैप करने से पहले देख लें कि आपके पास सभी 24 गुप्त शब्द हैं। “बहाल करें” पर टैप करते ही आप लॉग आउट हो जाएँगे और इस डिवाइस से वॉलेट का डेटा मिट जाएगा। वॉलेट बहाल करने के लिए उन्हीं शब्दों का इस्तेमाल करें।",
                "messageLogout": "“लॉग आउट करें” पर टैप करने से इस डिवाइस से सभी वॉलेट हट जाएँगे। पहले पक्का कर लें कि आप उन सभी को बहाल कर सकते हैं।",
                "logout": "लॉग आउट करें",
                "restore": "बहाल करें"
            },
            "canceled": {
                "title": "रद्द किया गया",
                "message": "प्रमाणीकरण रद्द हो गया। फिर कोशिश करें"
            }
        }
    },
    "report": {
        "title": "रिपोर्ट करें",
        "scam": "धोखाधड़ी",
        "bug": "बग",
        "spam": "स्पैम",
        "offense": "आपत्तिजनक सामग्री",
        "posted": "आपकी रिपोर्ट भेज दी गई है",
        "error": "रिपोर्ट भेजने में गड़बड़ी",
        "message": "संदेश (ज़रूरी)",
        "reason": "रिपोर्ट का कारण"
    },
    "review": {
        "title": "एक्सटेंशन की समीक्षा करें",
        "rating": "रेटिंग",
        "review": "समीक्षा (वैकल्पिक)",
        "heading": "शीर्षक",
        "error": "समीक्षा पोस्ट करने में गड़बड़ी",
        "posted": "सुझाव के लिए धन्यवाद!",
        "postedDescription": "जाँच के बाद आपकी समीक्षा प्रकाशित होगी"
    },
    "deleteAccount": {
        "title": "क्या आप वाकई अपना खाता हटाना चाहते हैं?",
        "action": "खाता और सारा डेटा हटाएँ",
        "logOutAndDelete": "लॉग आउट करें और सारा डेटा हटाएँ",
        "description": "इस डिवाइस से सारा डेटा और चुना हुआ वॉलेट हट जाएगा। आपका ब्लॉकचेन खाता भी हट जाएगा।\nआपको अपने सभी GRAM कॉइन दूसरे वॉलेट में भेजने होंगे। आगे बढ़ने से पहले पक्का कर लें कि लेनदेन पूरा करने के लिए आपके खाते में {{amount}} GRAM से ज़्यादा हैं।",
        "complete": "खाता हटा दिया गया",
        "error": {
            "hasNfts": "आपके वॉलेट में NFT हैं। खाता हटाने के लिए इन्हें दूसरे वॉलेट में भेजें।",
            "fetchingNfts": "पता नहीं चल पाया कि वॉलेट में NFT हैं या नहीं। खाता हटाने के लिए सुनिश्चित करें कि इसमें कोई NFT नहीं है।",
            "hasUSDTBalanceTitle": "आपके वॉलेट में USDT बैलेंस है",
            "hasUSDTBalanceMessage": "खाता हटाने के लिए अपने USDT दूसरे वॉलेट में भेजें।"
        },
        "confirm": {
            "selectedWalletTitle": "चुना हुआ वॉलेट हटाएँ?",
            "selectedWalletMessage": "ऐप से सिर्फ़ यही वॉलेट हटेगा। इस वॉलेट के सभी GRAM आपके बताए गए पते पर भेज दिए जाएँगे।\nआगे बढ़ने से पहले पाने वाले का पता ध्यान से जाँचें। इस लेनदेन पर ब्लॉकचेन की मानक फ़ीस लगेगी।",
            "title": "क्या आप वाकई इस ऐप से अपना खाता और सारा डेटा हटाना चाहते हैं?",
            "message": "इस ऐप से आपका खाता और सारा डेटा हट जाएगा और आपके सभी GRAM कॉइन आपके बताए गए वॉलेट पते पर भेज दिए जाएँगे।\nआगे बढ़ने से पहले पाने वाले का पता ध्यान से जाँचें। इस लेनदेन पर ब्लॉकचेन की मानक फ़ीस लगेगी।"
        },
        "checkRecipient": "प्राप्तकर्ता जाँचें",
        "checkRecipientDescription": "खाता निष्क्रिय करने के लिए सारी रकम दूसरे वॉलेट (प्राप्तकर्ता के पते) पर ट्रांसफ़र करनी होगी। आगे बढ़ने से पहले पता ध्यान से जाँचें"
    },
    "logout": {
        "title": "क्या आप वाकई {{name}} से लॉग आउट करना चाहते हैं?",
        "logoutDescription": "वॉलेट का ऐक्सेस बंद हो जाएगा। क्या आपने अपना रिकवरी फ़्रेज़ सुरक्षित रख लिया है?"
    },
    "contacts": {
        "title": "संपर्क",
        "contact": "संपर्क",
        "unknown": "अज्ञात",
        "contacts": "मेरे संपर्क",
        "name": "नाम",
        "lastName": "उपनाम",
        "company": "कंपनी",
        "add": "संपर्क जोड़ें",
        "edit": "बदलें",
        "save": "सेव करें",
        "notes": "नोट",
        "alert": {
            "name": "गलत नाम",
            "nameDescription": "संपर्क का नाम खाली या 126 वर्णों से लंबा नहीं हो सकता",
            "notes": "गलत फ़ील्ड",
            "notesDescription": "संपर्क की किसी भी फ़ील्ड में 280 से ज़्यादा वर्ण नहीं हो सकते"
        },
        "delete": "संपर्क हटाएँ",
        "empty": "अभी कोई संपर्क नहीं है",
        "description": "संपर्कों में पता जोड़ने के लिए किसी लेनदेन या पते को दबाकर रखें, उपलब्ध होने पर “संपर्क जोड़ें” बटन इस्तेमाल करें या नीचे हाल के लेनदेन में कोई पता चुनें।",
        "contactAddress": "संपर्क का पता",
        "search": "नाम या वॉलेट का पता",
        "new": "नया संपर्क"
    },
    "currency": {
        "USD": "अमेरिकी डॉलर",
        "EUR": "यूरो",
        "RUB": "रूसी रूबल",
        "GBP": "ब्रिटिश पाउंड",
        "CHF": "स्विस फ़्रैंक",
        "CNY": "चीनी युआन",
        "KRW": "दक्षिण कोरियाई वॉन",
        "IDR": "इंडोनेशियाई रुपिया",
        "INR": "भारतीय रुपया",
        "JPY": "जापानी येन"
    },
    "txActions": {
        "addressShare": "पता शेयर करें",
        "addressContact": "पता संपर्कों में जोड़ें",
        "addressContactEdit": "संपर्क संपादित करें",
        "addressMarkSpam": "पते को स्पैम के रूप में चिह्नित करें",
        "viewInExplorer": "एक्सप्लोरर में देखें",
        "txShare": "लेनदेन शेयर करें",
        "txRepeat": "लेनदेन दोहराएँ",
        "view": "Tonviewer में देखें",
        "share": {
            "address": "TON पता",
            "transaction": "TON लेनदेन"
        }
    },
    "hardwareWallet": {
        "ledger": "Ledger",
        "title": "Ledger कनेक्ट करें",
        "description": "आपका Ledger हार्डवेयर वॉलेट",
        "installationIOS": "Ledger अनलॉक करें, Bluetooth से अपने स्मार्टफ़ोन से कनेक्ट करें और Tonhub को ऐक्सेस दें।",
        "installationAndroid": "Ledger अनलॉक करें, Bluetooth या USB केबल से अपने स्मार्टफ़ोन से कनेक्ट करें और Tonhub को ऐक्सेस दें।",
        "installationGuide": "TON से Ledger कनेक्ट करने की गाइड",
        "connectionDescriptionAndroid": "Ledger को USB या Bluetooth से कनेक्ट करें",
        "connectionDescriptionIOS": "Ledger को Bluetooth से कनेक्ट करें",
        "connectionHIDDescription_1": "1. Ledger चालू करके अनलॉक करें",
        "connectionHIDDescription_2": "2. “जारी रखें” पर टैप करें",
        "openTheAppDescription": "Ledger पर TON ऐप खोलें",
        "unlockLedgerDescription": "Ledger अनलॉक करें",
        "chooseAccountDescription": "वह खाता चुनें जिसे आप इस्तेमाल करना चाहते हैं",
        "bluetoothScanDescription_1": "1. Ledger चालू करके अनलॉक करें",
        "bluetoothScanDescription_2": "2. सुनिश्चित करें कि Bluetooth चालू है",
        "bluetoothScanDescription_3": "3. उपलब्ध डिवाइस खोजने के लिए “स्कैन करें” पर टैप करें और सही Ledger Nano X चुनें",
        "bluetoothScanDescription_3_and": "3. उपलब्ध डिवाइस खोजने के लिए “स्कैन करें” पर टैप करें (हमें डिवाइस की लोकेशन का ऐक्सेस और आस-पास के डिवाइस खोजने की अनुमति चाहिए)",
        "bluetoothScanDescription_4_and": "4. फिर सही Ledger Nano X चुनें",
        "openAppVerifyAddress": "चुने गए खाते का पता जाँचें और संकेत मिलने पर Ledger के TON ऐप में पते की पुष्टि करें",
        "devices": "आपके डिवाइस",
        "connection": "कनेक्शन",
        "actions": {
            "connect": "Ledger कनेक्ट करें",
            "selectAccount": "खाता चुनें",
            "account": "खाता #{{account}}",
            "loadAddress": "पता सत्यापित करें",
            "connectHid": "USB से Ledger कनेक्ट करें",
            "connectBluetooth": "Bluetooth से Ledger कनेक्ट करें",
            "scanBluetooth": "फिर स्कैन करें",
            "confirmOnLedger": "Ledger पर सत्यापित करें",
            "sending": "लेनदेन का इंतज़ार है",
            "sent": "लेनदेन भेज दिया गया",
            "mainAddress": "मुख्य पता",
            "givePermissions": "अनुमतियाँ दें"
        },
        "confirm": {
            "add": "क्या आप वाकई यह ऐप जोड़ना चाहते हैं?",
            "remove": "क्या आप वाकई यह ऐप हटाना चाहते हैं?"
        },
        "errors": {
            "bleTitle": "Bluetooth में गड़बड़ी",
            "noDevice": "कोई डिवाइस नहीं मिला",
            "appNotOpen": "Ledger पर TON ऐप खुला नहीं है",
            "openApp": "Ledger पर TON ऐप खोलें",
            "turnOnBluetooth": "Bluetooth चालू करके फिर कोशिश करें",
            "lostConnection": "Ledger से कनेक्शन टूट गया",
            "transactionNotFound": "लेनदेन नहीं मिला",
            "transactionRejected": "लेनदेन अस्वीकार हुआ",
            "transferFailed": "ट्रांसफ़र विफल रहा",
            "permissions": "Bluetooth और लोकेशन का ऐक्सेस दें",
            "unknown": "अज्ञात गड़बड़ी",
            "reboot": "डिवाइस रीस्टार्ट करके फिर कोशिश करें",
            "turnOnLocation": "लोकेशन सेवाएँ चालू करके फिर कोशिश करें। आस-पास के डिवाइस स्कैन करने के लिए ये ज़रूरी हैं",
            "locationServicesUnauthorized": "लोकेशन सेवाओं की अनुमति नहीं है",
            "bluetoothScanFailed": "Bluetooth स्कैन विफल रहा",
            "unsafeTransfer": "TON Ledger ऐप में ब्लाइंड साइनिंग की अनुमति दें",
            "userCanceled": "Ledger पर अस्वीकार हुआ",
            "updateApp": "Ledger Live में TON ऐप को नए वर्शन पर अपडेट करें",
            "permissionsIos": "Bluetooth का ऐक्सेस दें"
        },
        "moreAbout": "Ledger के बारे में और जानें",
        "verifyAddress": {
            "title": "Ledger पर पते की पुष्टि करें",
            "message": "Ledger डिवाइस पर इस पते की पुष्टि करें: {{address}}",
            "action": "सत्यापित करें",
            "invalidAddressTitle": "पता अमान्य है",
            "invalidAddressMessage": "यह पता अमान्य है। पता जाँचकर फिर कोशिश करें",
            "failed": "पता सत्यापित नहीं हो सका",
            "failedMessage": "Ledger दोबारा कनेक्ट करके फिर कोशिश करें",
            "verifying": "Ledger पर पुष्टि करें",
            "validAddressTitle": "यह पता मान्य है"
        }
    },
    "devTools": {
        "webView": {
            "domainKey": "डोमेन कुंजी",
            "createDomainKey": "डोमेन कुंजी बनाएँ",
            "exists": "मौजूद है",
            "missing": "डोमेन कुंजी नहीं है",
            "mainButtonApi": "मुख्य बटन का API",
            "statusBarApi": "स्टेटस बार का API",
            "toasterApi": "टोस्ट नोटिफ़िकेशन API",
            "queryApi": "क्वेरी API"
        },
        "logs": {
            "empty": "भेजने के लिए कोई गड़बड़ी नहीं है",
            "result": "भेजे गए: {{sent}}, विफल: {{failed}}",
            "confirmClear": "क्या आप वाकई सेव की गई सभी गड़बड़ियों के रिकॉर्ड मिटाना चाहते हैं?",
            "clear": "सभी गड़बड़ियाँ मिटाएँ",
            "cleared": "सभी गड़बड़ियाँ मिटा दी गईं",
            "title": "गड़बड़ियों के लॉग",
            "stored": "सेव की गई गड़बड़ियाँ",
            "sending": "भेज रहे हैं… ({{sent}}/{{total}})",
            "sendAll": "सभी गड़बड़ियाँ भेजें",
            "refresh": "रीफ़्रेश करें",
            "recent": "हाल की गड़बड़ियाँ"
        },
        "storage": {
            "kind": "स्टोरेज का प्रकार",
            "ref": "स्टोरेज का संदर्भ",
            "key": "स्टोरेज कुंजी",
            "biometrics": "बायोमेट्रिक्स की स्थिति",
            "unset": "सेट नहीं है",
            "passcode": "पासकोड की स्थिति",
            "check": "कुंजियों के स्टोरेज की स्थिति फिर जाँचें",
            "local": "WebView का लोकल स्टोरेज",
            "openHolders": "स्थिति जाँचने के लिए पहले Holders खाता खोलें",
            "object": "LocalStorage ऑब्जेक्ट",
            "readWrite": "LocalStorage में पढ़ना/लिखना",
            "size": "LocalStorage का आकार",
            "count": "कुंजियों की संख्या",
            "noKeys": "कोई कुंजी नहीं"
        },
        "unavailable": "उपलब्ध नहीं",
        "available": "उपलब्ध",
        "copyPrivateKeyTitle": "निजी कुंजी क्लिपबोर्ड पर कॉपी करें",
        "copyPrivateKeyWarning": "चेतावनी! निजी कुंजी को क्लिपबोर्ड पर कॉपी करना सुरक्षित नहीं है। अपने जोखिम पर ही आगे बढ़ें। इसका इस्तेमाल सिर्फ़ Phantom वॉलेट में एक्सपोर्ट करने के लिए करें।",
        "copySolanaKey": "Solana की निजी कुंजी कॉपी करें",
        "clearCache": "कैश साफ़ करके रीसेट करें",
        "storageStatus": "स्टोरेज की स्थिति",
        "screenProtector": "स्क्रीन सुरक्षा",
        "enabled": "चालू",
        "disabled": "बंद",
        "refetchCards": "कार्ड फिर से लाएँ",
        "refetchStatus": "स्थिति फिर से लाएँ",
        "devWebView": "डेवलपर WebView",
        "exportWallets": "🔐 PGP से वॉलेट एक्सपोर्ट करें",
        "importWallets": "📥 PGP से वॉलेट इंपोर्ट करें",
        "openLedgerSignData": "LedgerSignData खोलें",
        "storeCode": "स्टोर कोड",
        "countryCode": "देश का कोड",
        "holdersChat": "Holders AI चैट",
        "greeting": "नमस्ते, कैसे हैं आप?",
        "flags": {
            "endpoint": "Whales Connect एंडपॉइंट",
            "resetTo": "{{endpoint}} पर रीसेट करें?",
            "flag": "फ़्लैग: {{key}}",
            "restart": "बदलाव लागू करने के लिए ऐप रीस्टार्ट करें।",
            "reset": "रीसेट करें",
            "defaultValue": "{{value}} (डिफ़ॉल्ट)",
            "prompt": "डिफ़ॉल्ट: {{endpoint}}। डिफ़ॉल्ट बहाल करने के लिए खाली छोड़ें।"
        },
        "ledger": {
            "notConnected": "कनेक्ट नहीं है",
            "title": "Ledger से ऐप के डेटा पर हस्ताक्षर करें",
            "dataCell": "डेटा सेल (Base64)",
            "extCell": "एक्सटेंशन सेल (Base64)",
            "request": "अनुरोध",
            "signature": "हस्ताक्षर",
            "cell": "सेल",
            "timestamp": "टाइमस्टैम्प"
        },
        "pgp": {
            "noWallet": "कोई वॉलेट नहीं चुना",
            "enterKey": "प्राप्तकर्ता की सार्वजनिक PGP कुंजी डालें",
            "invalidKey": "सार्वजनिक PGP कुंजी का फ़ॉर्मैट अमान्य है",
            "encrypted": "एन्क्रिप्शन पूरा हुआ!",
            "encryptFailed": "वॉलेट एन्क्रिप्ट नहीं हो सका",
            "exportTitle": "PGP एक्सपोर्ट",
            "exportHint": "मौजूदा वॉलेट का रिकवरी फ़्रेज़ PGP से एन्क्रिप्ट करें। एन्क्रिप्टेड बैकअप बनाने के लिए प्राप्तकर्ता की सार्वजनिक कुंजी डालें।",
            "wallet": "एक्सपोर्ट करने के लिए वॉलेट",
            "recipientKey": "प्राप्तकर्ता की सार्वजनिक PGP कुंजी",
            "encrypting": "एन्क्रिप्ट हो रहा है...",
            "encrypt": "🔐 एन्क्रिप्ट करें",
            "message": "एन्क्रिप्टेड संदेश",
            "sendHint": "कॉपी करने के लिए टैप करें। यह एन्क्रिप्टेड संदेश प्राप्तकर्ता को भेजें।",
            "loadFailed": "PGP कुंजी जोड़ी लोड नहीं हुई",
            "created": "PGP कुंजी जोड़ी बन गई!",
            "createFailed": "PGP कुंजी जोड़ी नहीं बन सकी",
            "paste": "एन्क्रिप्टेड संदेश पेस्ट करें",
            "missingKeys": "कुंजी जोड़ी उपलब्ध नहीं है। कोई जोड़ी लोड करें या बनाएँ।",
            "invalidMessage": "PGP से एन्क्रिप्ट किए गए संदेश का फ़ॉर्मैट अमान्य है",
            "walletMissing": "डिक्रिप्ट किए गए डेटा में वॉलेट नहीं मिला",
            "invalidPhrase": "एन्क्रिप्टेड डेटा में रिकवरी फ़्रेज़ अमान्य है",
            "alreadyExists": "वॉलेट के दोनों वर्शन पहले से मौजूद हैं",
            "imported": "“{{name}}” वॉलेट इंपोर्ट हो गया",
            "decryptFailed": "संदेश डिक्रिप्ट नहीं हो सका। सुनिश्चित करें कि संदेश आपकी सार्वजनिक कुंजी से एन्क्रिप्ट किया गया था।",
            "importTitle": "PGP इंपोर्ट",
            "importHint": "PGP से एन्क्रिप्ट किए गए बैकअप से वॉलेट इंपोर्ट करें। प्रेषक से अपनी सार्वजनिक कुंजी शेयर करें और नीचे एन्क्रिप्टेड संदेश पेस्ट करें।",
            "publicKey": "आपकी सार्वजनिक कुंजी",
            "noKeypair": "आपके पास अभी PGP कुंजी जोड़ी नहीं है। वॉलेट के एन्क्रिप्टेड बैकअप पाने के लिए एक जोड़ी बनाएँ।",
            "creating": "बन रहा है...",
            "create": "🔐 PGP कुंजी जोड़ी बनाएँ",
            "unlockHint": "आपकी PGP कुंजी जोड़ी सुरक्षित रखी गई है। सार्वजनिक कुंजी देखने के लिए अनलॉक करें।",
            "unlock": "🔓 PGP कुंजी जोड़ी अनलॉक करें",
            "share": "इसे प्रेषक से शेयर करें ताकि वे आपके लिए बैकअप एन्क्रिप्ट कर सकें।",
            "copyPublic": "📋 सार्वजनिक कुंजी कॉपी करें",
            "pasteHint": "आपको मिला एन्क्रिप्टेड संदेश पेस्ट करें।",
            "importing": "इंपोर्ट हो रहा है...",
            "importWallet": "📥 वॉलेट इंपोर्ट करें",
            "complete": "✅ इंपोर्ट पूरा हुआ"
        },
        "switchNetwork": "नेटवर्क",
        "switchNetworkAlertTitle": "{{network}} नेटवर्क पर जा रहे हैं",
        "switchNetworkAlertMessage": "क्या आप वाकई नेटवर्क बदलना चाहते हैं?",
        "switchNetworkAlertAction": "बदलें",
        "copySeed": "रिकवरी फ़्रेज़ कॉपी करें",
        "copySeedAlertTitle": "क्या 24 शब्दों का रिकवरी फ़्रेज़ क्लिपबोर्ड पर कॉपी करें?",
        "copySeedAlertMessage": "चेतावनी! 24 शब्दों के रिकवरी फ़्रेज़ को क्लिपबोर्ड पर कॉपी करना सुरक्षित नहीं है। अपने जोखिम पर ही आगे बढ़ें।",
        "copySeedAlertAction": "कॉपी करें",
        "holdersOfflineApp": "Holders ऑफ़लाइन ऐप"
    },
    "wallets": {
        "choose_versions": "जोड़ने के लिए वॉलेट चुनें",
        "noVersionTitle": "वर्शन चुनें",
        "noVersionDescription": "वॉलेट का वर्शन नहीं चुना",
        "switchToAlertTitle": "{{wallet}} पर जा रहे हैं",
        "switchToAlertMessage": "क्या आप वाकई वॉलेट बदलना चाहते हैं?",
        "switchToAlertAction": "बदलें",
        "addNewTitle": "वॉलेट जोड़ें",
        "addNewAlertTitle": "नया वॉलेट जोड़ा जा रहा है",
        "addNewAlertMessage": "क्या आप वाकई नया वॉलेट जोड़ना चाहते हैं?",
        "addNewAlertAction": "जोड़ें",
        "alreadyExistsAlertTitle": "वॉलेट पहले से मौजूद है",
        "alreadyExistsAlertMessage": "इस पते वाला वॉलेट पहले से मौजूद है",
        "settings": {
            "changeAvatar": "अवतार बदलें",
            "selectAvatarTitle": "तस्वीर",
            "selectColorTitle": "बैकग्राउंड का रंग"
        }
    },
    "webView": {
        "errorWithCode": "गड़बड़ी {{code}}: {{error}}",
        "checkInternetAndReload": "इंटरनेट कनेक्शन जाँचकर पेज फिर से लोड करने की कोशिश करें",
        "contactSupportOrTryToReload": "सहायता टीम से संपर्क करें या पेज फिर से लोड करके देखें",
        "contactSupport": "सहायता टीम से संपर्क करें"
    },
    "appAuth": {
        "description": "ऐप में लॉग इन जारी रखने के लिए"
    },
    "screenCapture": {
        "title": "वाह, स्क्रीनशॉट तो बढ़िया है, लेकिन यह सुरक्षित नहीं है",
        "description": "हम आपको रिकवरी फ़्रेज़ की डिजिटल कॉपी बिना एन्क्रिप्शन के रखने की सलाह बिल्कुल नहीं देते। इसमें कंप्यूटर या ऑनलाइन खाते में सेव करना और स्क्रीनशॉट लेना भी शामिल है।",
        "action": "ठीक है, मुझे जोखिम मंज़ूर है"
    },
    "onboarding": {
        "avatar": "यहाँ आप वॉलेट का अवतार और नाम बदल सकते हैं",
        "wallet": "यहाँ आप नया वॉलेट जोड़ सकते हैं या दूसरे वॉलेट पर जा सकते हैं",
        "price": "यहाँ आप मुख्य मुद्रा बदल सकते हैं"
    },
    "newAddressFormat": {
        "title": "पते का फ़ॉर्मैट",
        "fragmentTitle": "नए तरह का पता",
        "learnMore": "नए पतों के बारे में और जानें",
        "shortDescription": "पते के अपडेट से TON ब्लॉकचेन और सुरक्षित और स्थिर होगी। पुराने पते पर भेजे गए सभी एसेट आपके वॉलेट में आते रहेंगे।",
        "description_0_0": "हाल ही में TON ",
        "description_0_link": "ने पतों के लिए इस अपडेट की घोषणा की",
        "description_0_1": " और सभी वॉलेट से इसे अपनाने का अनुरोध किया।",
        "title_1": "क्यों?",
        "description_1": "इस अपडेट से डेवलपर वॉलेट और कॉन्ट्रैक्ट के पतों में फ़र्क कर सकते हैं और लेनदेन भेजते समय गलतियों से बच सकते हैं।",
        "title_2": "आपको क्या करना है?",
        "description_2": "पिछली स्क्रीन पर बटन टैप करके हमें ऐप में सभी पते नए फ़ॉर्मैट में दिखाने की अनुमति दें। आप सेटिंग में पुराने फ़ॉर्मैट पर वापस जा सकेंगे।",
        "title_3": "पुराने पते का क्या होगा?",
        "description_3": "पुराने पते पर भेजे गए सभी GRAM, टोकन, NFT और दूसरे एसेट आपके वॉलेट में आते रहेंगे।",
        "description_4": "अपग्रेड की तकनीकी जानकारी यहाँ मिलेगी:",
        "action": "{{format}} इस्तेमाल करें",
        "oldAddress": "पुराना पता",
        "newAddress": "नया पता",
        "bannerTitle": "अपना पता अपडेट करें",
        "bannerDescription": "EQ से UQ पर"
    },
    "changelly": {
        "title": "Changelly क्रिप्टोकरेंसी की तुरंत अदला-बदली की सेवा है जो आपके फ़ंड अपने पास नहीं रखती",
        "description": "आप Changelly की सेवा इस्तेमाल करने वाले हैं। इसे एक स्वतंत्र पक्ष चलाता है जिसका Tonhub से कोई संबंध नहीं है।\nआगे बढ़ने के लिए उपयोग की शर्तें और गोपनीयता नीति स्वीकार करना ज़रूरी है",
        "dontShowTitle": "Changelly के लिए फिर न दिखाएँ",
        "bannerTitle": "USDC जमा",
        "bannerDescription": "Tron, Solana, Ethereum और Polygon उपलब्ध हैं!",
        "tonhubBannerTitle": "Tonhub में Changelly!",
        "tonhubBannerDescription": "दूसरी ब्लॉकचेन से जमा करें",
        "minimumAmount": "न्यूनतम राशि: {{amount}}",
        "maximumAmount": "अधिकतम राशि: {{amount}}"
    },
    "order": {
        "enterAmount": "ट्रांसफ़र की राशि डालें",
        "give": "दें",
        "get": "पाएँ",
        "exchangeRate": "विनिमय दर",
        "networkServiceFee": "नेटवर्क और सेवा शुल्क",
        "serviceFee": "सेवा शुल्क",
        "poweredBy": "सेवा प्रदाता",
        "continue": "जारी रखें",
        "sendToDeposit": "जमा पते पर {{currency}} भेजें",
        "waitingTransfer": "ट्रांसफ़र का इंतज़ार है...",
        "amount": "राशि",
        "address": "पता",
        "network": "नेटवर्क",
        "youSend": "आप भेजेंगे",
        "wallet": "वॉलेट",
        "youGet": "आपको मिलेगा",
        "closeOrder": "ऑर्डर बंद करें",
        "deposit": "जमा करें",
        "underReview": "जाँच जारी है",
        "reviewDescription": "Changelly आपके ट्रांसफ़र की जाँच कर रहा है। कृपया इंतज़ार करें और दोबारा पैसे न भेजें।",
        "waitingForTransfer": "ट्रांसफ़र का इंतज़ार है",
        "chooseCrypto": "क्रिप्टो चुनें",
        "chooseAsset": "वह एसेट चुनें जो आप पाना चाहते हैं:",
        "orderCloseTitle": "क्या आप वाकई यह ऑर्डर बंद करना चाहते हैं?",
        "orderCloseDescription": "ऑर्डर बंद होने पर दिए गए पते पर पहले ही भेजी गई सारी रकम हमेशा के लिए खो जाएगी और वापस नहीं मिल सकेगी।\n\nकोई समस्या या सवाल हो तो हमारी सहायता टीम से संपर्क करें।",
        "orderCloseConfirm": "हाँ, मुझे ऑर्डर बंद करना मंज़ूर है",
        "contactSupport": "सहायता टीम से संपर्क करें",
        "info": {
            "title": {
                "pending": "जमा रकम आ रही है",
                "success": "रकम जमा हो गई",
                "failure": "रकम जमा नहीं हुई"
            },
            "description": {
                "pending": "भुगतान मिल गया। बैलेंस में रकम जुड़ने में 5 मिनट से 10 घंटे लगेंगे।",
                "success": "आपके खाते में क्रिप्टो",
                "failure": "भुगतान नहीं हुआ। सहायता टीम से संपर्क करें।"
            },
            "notifications": {
                "amountCopiedSuccess": "राशि कॉपी हो गई",
                "payAddressCopiedSuccess": "पता कॉपी हो गया",
                "orderClosedSuccess": "ऑर्डर बंद हो गया"
            },
            "status": {
                "pending": "रास्ते में है",
                "success": "भुगतान सफल रहा",
                "failure": "भुगतान नहीं हुआ"
            }
        }
    },
    "w5": {
        "banner": {
            "title": "W5 वॉलेट जोड़ें",
            "description": "GRAM में गैस शुल्क चुकाए बिना USDT भेजें"
        },
        "update": {
            "title": "वॉलेट को W5 में अपडेट करें",
            "subtitle_1": "GRAM में गैस शुल्क चुकाए बिना USDT भेजें",
            "description_1": "अब USDT भेजने के लिए GRAM की ज़रूरत नहीं है। लेनदेन का शुल्क आपके टोकन बैलेंस से चुकाया जा सकता है।",
            "subtitle_2": "शुल्क पर बचत करें",
            "description_2": "W5 से आप एक ही लेनदेन में कार्रवाइयों की संख्या 60 गुना बढ़ा सकते हैं और फ़ीस पर काफ़ी बचत कर सकते हैं।",
            "subtitle_3": "आपका रिकवरी फ़्रेज़ नहीं बदला है",
            "description_3": "V4 और W5 वॉलेट का रिकवरी फ़्रेज़ एक ही है। मुख्य स्क्रीन पर सबसे ऊपर मनचाहा पता चुनकर आप कभी भी वर्शन बदल सकते हैं।",
            "switch_button": "W5 पर जाएँ"
        },
        "gaslessInfo": "इस टोकन को भेजते समय गैस शुल्क चुकाने के लिए GRAM की ज़रूरत नहीं है। शुल्क सीधे आपके टोकन बैलेंस से काटा जाएगा।"
    },
    "browser": {
        "suggestions": {
            "tonviewer": "Tonviewer का TON एक्सप्लोरर: ब्लॉकचेन विश्लेषण",
            "stonFi": "STON.fi — TON ब्लॉकचेन के लिए AMM DEX",
            "domains": ".ton डोमेन खरीदें",
            "cryptoBlog": "Crypto Penetration ब्लॉग 🔩",
            "getgems": "Getgems — TON पर NFT बाज़ार"
        },
        "listings": {
            "categories": {
                "other": "अन्य",
                "exchange": "एक्सचेंज",
                "defi": "DeFi",
                "nft": "NFT",
                "games": "गेम",
                "social": "सोशल",
                "utils": "उपयोगी टूल",
                "services": "सेवाएँ"
            },
            "title": "आपके लिए"
        },
        "refresh": "फिर से लोड करें",
        "back": "वापस",
        "forward": "आगे",
        "share": "शेयर करें",
        "search": {
            "placeholder": "खोजें",
            "invalidUrl": "URL अमान्य है",
            "urlNotReachable": "URL नहीं खुल रहा है",
            "suggestions": {
                "web": "{{engine}} में खोजें",
                "ddg": "DuckDuckGo",
                "google": "Google"
            }
        },
        "alertModal": {
            "message": "आप किसी तीसरे पक्ष का वेब ऐप खोलने वाले हैं। तीसरे पक्ष के ऐप की सामग्री या सुरक्षा के लिए हम ज़िम्मेदार नहीं हैं।",
            "action": "खोलें"
        }
    },
    "swap": {
        "title": "DeDust.io — The Open Network पर AMM DEX",
        "description": "आप DeDust.io की सेवा इस्तेमाल करने वाले हैं। इसे एक स्वतंत्र पक्ष चलाता है जिसका Tonhub से कोई संबंध नहीं है।\nआगे बढ़ने के लिए उपयोग की शर्तें और गोपनीयता नीति स्वीकार करना ज़रूरी है",
        "termsAndPrivacy": "मैंने इन्हें पढ़ लिया है और मुझे ये स्वीकार हैं: ",
        "dontShowTitle": "DeDust.io के लिए फिर न दिखाएँ"
    },
    "mandatoryAuth": {
        "title": "अपना बैकअप जाँचें",
        "description": "वॉलेट खोलते समय सत्यापन चालू करें। इससे बैंक कार्ड का विवरण सुरक्षित रखने में मदद मिलेगी।",
        "alert": "वॉलेट सेटिंग के “सुरक्षा” सेक्शन में दिए 24 गुप्त शब्द लिख लें। फ़ोन खोने या PIN भूलने पर इनसे ऐक्सेस वापस पाने में मदद मिलेगी।",
        "confirmDescription": "मैंने अपने वॉलेट के 24 गुप्त शब्द लिखकर सुरक्षित जगह रख लिए हैं",
        "action": "चालू करें",
        "settingsDescription": "ऐप बैंकिंग उत्पाद दिखाता है, इसलिए प्रमाणीकरण का अनुरोध ज़रूरी है। प्रमाणीकरण चालू करने तक संवेदनशील डेटा छिपा रहेगा"
    },
    "update": {
        "callToAction": "Tonhub अपडेट करें",
        "forceTitle": "अपडेट ज़रूरी है",
        "forceDescription": "Tonhub का यह वर्शन अब समर्थित नहीं है। जारी रखने के लिए ऐप अपडेट करें।",
        "forceSupport": "सहायता टीम से संपर्क करें"
    },
    "savings": {
        "ton": "GRAM बचत खाता",
        "usdt": "USDT बचत खाता",
        "general": "{{symbol}} बचत खाता"
    },
    "spending": {
        "ton": "GRAM खर्च खाता",
        "usdt": "USDT खर्च खाता",
        "general": "{{symbol}} खर्च खाता"
    },
    "solana": {
        "instructions": {
            "createAssociatedTokenAccount": "ATA बनाएँ",
            "unknown": "अज्ञात निर्देश",
            "systemTransfer": "SOL ट्रांसफ़र",
            "createAccount": "खाता बनाएँ",
            "tokenTransfer": "टोकन ट्रांसफ़र",
            "depositCard": "खाते में जमा",
            "closeCard": "कार्ड बंद करें",
            "updateCardLimits": "कार्ड की सीमाएँ अपडेट करें",
            "executeWithdrawal": "निकासी पूरी करें",
            "cancelWithdrawal": "निकासी रद्द करें",
            "allocateWithdrawals": "निकासियाँ आवंटित करें",
            "deleteCard": "कार्ड हटाएँ",
            "updateCardStateV2": "कार्ड की स्थिति अपडेट करें",
            "createRoot": "रूट बनाएँ",
            "issueCard": "कार्ड जारी करें",
            "refund": "रिफ़ंड",
            "syncCardBalance": "कार्ड बैलेंस सिंक करें",
            "updateCardState": "कार्ड की स्थिति अपडेट करें",
            "withdrawFromTreasure": "कोष से रकम निकालें",
            "addToWhitelist": "अनुमति सूची में जोड़ें",
            "removeFromWhitelist": "अनुमति सूची से हटाएँ",
            "resetWhitelist": "अनुमति सूची रीसेट करें",
            "changeController": "कंट्रोलर बदलें",
            "changeGracefulPeriod": "मोहलत की अवधि बदलें",
            "assignNewTreasureAuthority": "कोष का नया प्रभारी नियुक्त करें",
            "setSupportAuthority": "सहायता का प्रभारी तय करें",
            "setWithdrawalConfig": "निकासी की सेटिंग तय करें",
            "fixIncorrectDeposit": "गलत जमा सुधारें",
            "instruction-12": "ट्रांसफ़र करें"
        },
        "banner": {
            "title": "अब Solana उपलब्ध है",
            "description": "SOL और USDC पाएँ, रखें और भेजें"
        }
    },
    "iban": {
        "banner": {
            "title": "IBAN से जमा",
            "description": "जल्दी ऐक्सेस पाएँ"
        }
    },
    "walletRequests": {
        "title": "कोई आपको रकम भेजना चाहता है। पुष्टि करें कि यह आपका पता है",
        "description": "अगर इस पते के मालिक Tonhub इस्तेमाल करते हैं, तो आप उनसे पुष्टि करने को कह सकते हैं कि पता सही है और उन्हीं का है",
        "request": "पुष्टि का अनुरोध करें",
        "confirmed": "पते की पुष्टि हुई!",
        "declined": "अनुरोध अस्वीकार हुआ",
        "expired": "अनुरोध की अवधि समाप्त हो गई",
        "pending": "पुष्टि का इंतज़ार है..."
    },
    "aiChat": {
        "title": "AI सहायक",
        "sessionId": "सेशन",
        "connecting": "कनेक्ट हो रहा है...",
        "noConnection": "कनेक्शन नहीं है",
        "welcomeTitle": "AI चैट में स्वागत है!",
        "welcomeSubtitle": "अपने खर्चों के बारे में पूछें या सलाह लें",
        "placeholder": "संदेश लिखें...",
        "characterCount": "{{count}}/1000",
        "recoveringRequest": "अनुरोध बहाल हो रहा है...",
        "clearHistory": "इतिहास मिटाएँ",
        "reconnect": "दोबारा कनेक्ट करें",
        "messageTooLong": "संदेश बहुत लंबा है। अधिकतम 1000 वर्ण लिख सकते हैं।",
        "notConnected": "चैट सर्वर से कनेक्ट नहीं है",
        "loadingProfile": "प्रोफ़ाइल लोड हो रही है...",
        "profileNotAvailable": "प्रोफ़ाइल उपलब्ध नहीं है। अपना Holders खाता जाँचें।",
        "errors": {
            "certificateError": "सर्टिफ़िकेट का सत्यापन विफल रहा। सर्वर की SSL सेटिंग जाँचें।",
            "connectionError": "WebSocket कनेक्शन में गड़बड़ी",
            "sessionNotFound": "सेशन नहीं मिला",
            "invalidUserId": "यूज़र ID का फ़ॉर्मैट अमान्य है"
        },
        "initMessage": {
            "holdersTx": "इस लेनदेन के बारे में और बताएँ: {{tx}}"
        },
        "banner": {
            "title": "स्मार्ट वित्त",
            "description": "अपने खर्च को बेहतर समझने के स्मार्ट तरीके"
        },
        "tx": {
            "transaction": "{{type}} लेनदेन",
            "categories": {
                "any": "कोई भी",
                "culture": "संस्कृति",
                "entertainment": "मनोरंजन",
                "finance": "वित्त",
                "groceries": "किराने का सामान",
                "health_and_beauty": "स्वास्थ्य और सौंदर्य",
                "home_and_utilities": "घर और ज़रूरी सेवाएँ",
                "professional_services": "पेशेवर सेवाएँ",
                "public_administrations": "सरकारी विभाग",
                "restaurants": "रेस्टोरेंट",
                "shopping": "खरीदारी",
                "software": "सॉफ़्टवेयर",
                "transport": "परिवहन",
                "travel": "यात्रा",
                "withdrawal": "निकासी",
                "purchase": "खरीदारी",
                "general": "सामान्य",
                "purchase_reversal": "रिफ़ंड",
                "deposit": "जमा",
                "other": "सिस्टम"
            }
        }
    }
};

export default schema;
