import type { DraftSchema } from "./drafts";

const schema: DraftSchema = {
    "lang": "ur",
    "common": {
        "testnetOnly": "{{service}} صرف ٹیسٹ نیٹ پر دستیاب ہے",
        "mainnetOnly": "{{service}} صرف مین نیٹ پر دستیاب ہے",
        "and": "اور",
        "accept": "قبول کریں",
        "start": "شروع کریں",
        "continue": "جاری رکھیں",
        "continueAnyway": "پھر بھی جاری رکھیں",
        "back": "واپس",
        "logout": "لاگ آؤٹ کریں",
        "logoutFrom": "{{name}} سے لاگ آؤٹ کریں",
        "cancel": "منسوخ کریں",
        "balance": "بیلنس",
        "totalBalance": "کل بیلنس",
        "walletAddress": "والیٹ کا پتہ",
        "recipientAddress": "وصول کنندہ کا پتہ",
        "recipient": "وصول کنندہ",
        "copy": "کاپی کریں",
        "copiedAlert": "کلپ بورڈ پر کاپی ہو گیا",
        "copied": "کاپی ہو گیا",
        "share": "شیئر کریں",
        "send": "بھیجیں",
        "yes": "ہاں",
        "no": "نہیں",
        "amount": "رقم",
        "today": "آج",
        "yesterday": "گزشتہ روز",
        "comment": "تبصرہ",
        "products": "پروڈکٹس",
        "confirm": "تصدیق کریں",
        "soon": "جلد",
        "in": "میں",
        "max": "زیادہ سے زیادہ",
        "close": "بند کریں",
        "delete": "حذف کریں",
        "apply": "لاگو کریں",
        "domainOrAddress": "والیٹ کا پتہ یا ڈومین",
        "domainOrAddressOrContact": "پتہ، ڈومین یا نام",
        "domain": "ڈومین",
        "search": "تلاش کریں",
        "termsOfService": "استعمال کی شرائط",
        "privacyPolicy": "رازداری کی پالیسی",
        "apy": "APY",
        "tx": "ٹرانزیکشن",
        "add": "شامل کریں",
        "connect": "منسلک کریں",
        "gotIt": "سمجھ گیا",
        "error": "خرابی",
        "wallet": "والیٹ",
        "wallets": "والیٹس",
        "cards": "کارڈز",
        "later": "بعد میں",
        "select": "منتخب کریں",
        "show": "دکھائیں",
        "hide": "چھپائیں",
        "showAll": "سب دکھائیں",
        "hideAll": "سب چھپائیں",
        "done": "ہو گیا",
        "mainWallet": "مرکزی والیٹ",
        "walletName": "والیٹ کا نام",
        "from": "سے",
        "to": "کو",
        "transaction": "ٹرانزیکشن",
        "somethingWentWrong": "کچھ غلط ہو گیا",
        "checkInternetConnection": "انٹرنیٹ کنکشن چیک کریں",
        "reload": "دوبارہ لوڈ کریں",
        "errorOccurred": "خرابی پیش آئی: {{error}}",
        "recent": "حالیہ",
        "ok": "ٹھیک ہے",
        "attention": "توجہ دیں",
        "save": "محفوظ کریں",
        "assets": "اثاثے",
        "message": "پیغام",
        "messages": "پیغامات",
        "airdrop": "ایئر ڈراپ",
        "myWallets": "میرے والیٹس",
        "showMore": "مزید دکھائیں",
        "balances": "بیلنس کی تفصیل",
        "loading": "لوڈ ہو رہا ہے…",
        "notFound": "نہیں ملا",
        "unverified": "غیر تصدیق شدہ",
        "addressBook": "ایڈریس بک",
        "gasless": "ٹوکن سے فیس ادا کریں",
        "address": "پتہ",
        "poolAddress": "پول کا پتہ",
        "currencyChanged": "کرنسی بدل گئی",
        "required": "لازمی",
        "operation": "کارروائی",
        "description": "تفصیل",
        "openSettings": "ترتیبات کھولیں",
        "exchanges": "ایکسچینجز",
        "directDepositAddress": "براہ راست ڈپازٹ کا پتہ",
        "goBackTo": "{{name}} پر واپس جائیں",
        "viewIn": "{{name}} میں دیکھیں",
        "moreAbout": "{{name}} کے بارے میں مزید"
    },
    "syncStatus": {
        "connecting": "کنکشن بن رہا ہے",
        "updating": "اپ ڈیٹ ہو رہا ہے",
        "online": "منسلک ہے"
    },
    "home": {
        "home": "ہوم",
        "history": "ہسٹری",
        "browser": "براؤزر",
        "settings": "ترتیبات"
    },
    "settings": {
        "version": "ورژن {{version}}",
        "title": "مزید",
        "backupKeys": "والیٹ کا بیک اپ بنائیں",
        "holdersAccounts": "ادائیگی کے اکاؤنٹس",
        "migrateOldWallets": "پرانے والیٹس منتقل کریں",
        "termsOfService": "استعمال کی شرائط",
        "privacyPolicy": "رازداری کی پالیسی",
        "developerTools": "ڈویلپر ٹولز",
        "spamFilter": "اسپام فلٹر",
        "primaryCurrency": "بنیادی کرنسی",
        "experimental": "تجرباتی",
        "support": {
            "title": "سپورٹ",
            "telegram": "Telegram",
            "form": "سپورٹ فارم",
            "holders": "بینک کارڈ اور اکاؤنٹس",
            "tonhub": "Tonhub"
        },
        "telegram": "ہمارا Telegram چینل جوائن کریں",
        "rateApp": "ایپ کی درجہ بندی کریں",
        "deleteAccount": "اکاؤنٹ حذف کریں",
        "theme": "تھیم",
        "searchEngine": "سرچ انجن",
        "deleteWallet": "والیٹ حذف کریں",
        "deleteWalletWithName": "والیٹ «{{name}}» حذف کریں",
        "disconnectWallet": "والیٹ کا کنکشن ختم کریں",
        "disconnectWalletWithName": "والیٹ «{{name}}» کا کنکشن ختم کریں",
        "language": "زبان"
    },
    "walletImportSelector": {
        "description": "بازیابی کا جملہ درج کریں یا Ledger کو محفوظ طریقے سے منسلک کریں",
        "title": "والیٹ امپورٹ کریں",
        "seed": "بازیابی کے الفاظ درج کریں"
    },
    "ledgerOnboarding": {
        "title": "سیکیورٹی سیٹ اپ",
        "description": "Ledger کو منسلک کرنے سے پہلے ہم سیکیورٹی سیٹ اپ مکمل کرنے کے لیے ایک اور والیٹ بنائیں گے",
        "button": "والیٹ بنائیں"
    },
    "theme": {
        "title": "تھیم",
        "light": "لائٹ",
        "dark": "ڈارک",
        "system": "سسٹم کے مطابق"
    },
    "wallet": {
        "sync": "والیٹ کا ڈیٹا ڈاؤن لوڈ ہو رہا ہے",
        "balanceTitle": "Gram بیلنس",
        "owner": "مالک",
        "mainAccount": "مرکزی اکاؤنٹ",
        "actions": {
            "receive": "وصول کریں",
            "send": "بھیجیں",
            "buy": "خریدیں",
            "swap": "تبدیل کریں",
            "deposit": "جمع کریں",
            "payments": "ادائیگیاں",
            "scan": "اسکین کریں"
        },
        "empty": {
            "message": "ابھی کوئی ٹرانزیکشن نہیں ہوئی",
            "receive": "GRAM وصول کریں",
            "description": "اپنی پہلی ٹرانزیکشن کریں"
        },
        "pendingTransactions": "زیر التوا ٹرانزیکشنز"
    },
    "transactions": {
        "title": "ٹرانزیکشنز",
        "history": "ہسٹری",
        "filter": {
            "holders": "کارڈز",
            "ton": "والیٹ کی ٹرانزیکشنز",
            "any": "سب",
            "type": "قسم",
            "accounts": "اخراجات"
        }
    },
    "tx": {
        "sending": "بھیجا جا رہا ہے",
        "sent": "بھیج دیا گیا",
        "received": "موصول ہوا",
        "bounced": "واپس آ گیا",
        "tokenTransfer": "ٹوکن ٹرانسفر",
        "airdrop": "ایئر ڈراپ",
        "tokenMint": "ٹوکن کا اجرا",
        "failed": "ناکام",
        "timeout": "وقت ختم ہو گیا",
        "batch": "بیچ"
    },
    "txPreview": {
        "sendAgain": "دوبارہ بھیجیں",
        "blockchainFee": "نیٹ ورک فیس",
        "blockchainFeeDescription": "اس فیس کو GAS بھی کہتے ہیں۔ بلاک چین پر ٹرانزیکشن کامیابی سے مکمل کرنے کے لیے یہ ضروری ہے۔ GAS کی مقدار کا انحصار اس کام پر ہے جو ویلیڈیٹرز کو ٹرانزیکشن بلاک میں شامل کرنے کے لیے کرنا پڑتا ہے۔"
    },
    "receive": {
        "title": "وصول کریں",
        "subtitleTon": "اس پتے پر صرف TON نیٹ ورک کے ذریعے Gram اور ٹوکن بھیجیں۔ ورنہ آپ اپنی رقم کھو سکتے ہیں۔",
        "subtitleSolana": "اس پتے پر صرف Solana نیٹ ورک کے ذریعے SOL اور SPL ٹوکن بھیجیں۔ ورنہ آپ اپنی رقم کھو سکتے ہیں۔",
        "share": {
            "title": "میرا Tonhub پتہ",
            "button": "تفصیلات شیئر کریں",
            "error": "پتہ شیئر نہیں ہو سکا۔ دوبارہ کوشش کریں یا سپورٹ سے رابطہ کریں"
        },
        "holdersJettonWarning": "اس پتے پر صرف {{symbol}} بھیجیں۔ اگر آپ کوئی دوسرا ٹوکن بھیجیں گے تو وہ ضائع ہو جائے گا۔",
        "assets": "ٹوکنز اور اکاؤنٹس",
        "fromExchange": "ایکسچینج سے جمع کریں",
        "fromAnotherWallet": "دوسرے والیٹ سے رقم جمع کریں",
        "otherCoins": "دیگر ٹوکنز",
        "deposit": "یہاں جمع کریں"
    },
    "transfer": {
        "title": "بھیجیں",
        "titleAction": "عمل",
        "confirm": "کیا آپ واقعی آگے بڑھنا چاہتے ہیں؟",
        "error": {
            "invalidAddress": "پتہ درست نہیں",
            "invalidAddressMessage": "وصول کنندہ کا پتہ چیک کریں",
            "invalidAmount": "رقم درست نہیں",
            "invalidDomain": "ڈومین درست نہیں",
            "invalidDomainString": "4 سے 126 حروف درکار ہیں۔ لاطینی حروف (a-z)، ہندسے (0-9) اور ہائفن (-) استعمال کر سکتے ہیں۔ شروع یا آخر میں ہائفن نہیں آ سکتا۔",
            "sendingToYourself": "خود کو کوائن نہیں بھیج سکتے",
            "zeroCoins": "صفر کوائن نہیں بھیج سکتے",
            "zeroCoinsAlert": "آپ صفر کوائن بھیج رہے ہیں",
            "notEnoughCoins": "آپ کا بیلنس ناکافی ہے",
            "addressIsForTestnet": "یہ پتہ ٹیسٹ نیٹ کا ہے",
            "addressCantReceive": "اس پتے پر کوائن وصول نہیں ہو سکتے",
            "addressIsNotActive": "اس والیٹ کی کوئی ہسٹری نہیں",
            "addressIsNotActiveDescription": "یعنی اس والیٹ کے پتے سے اب تک کوئی ٹرانزیکشن نہیں ہوئی",
            "invalidTransaction": "ٹرانزیکشن درست نہیں",
            "invalidTransactionMessage": "ٹرانزیکشن کی تفصیلات چیک کریں",
            "memoRequired": "رقم کے نقصان سے بچنے کے لیے میمو یا ٹیگ شامل کریں",
            "holdersMemoRequired": "تبصرہ/MEMO",
            "memoChange": "میمو یا ٹیگ کو «{{memo}}» میں بدلیں",
            "statusUnknown": "ٹرانزیکشن کی صورتحال معلوم نہیں۔ دو بار ادائیگی سے بچنے کے لیے دوبارہ کوشش کرنے سے پہلے اپنے والیٹ کی ہسٹری چیک کریں۔",
            "gaslessFailed": "ٹرانزیکشن بھیجی نہیں جا سکی",
            "gaslessFailedMessage": "دوبارہ کوشش کریں یا سپورٹ سے رابطہ کریں",
            "gaslessFailedEstimate": "فیس کا تخمینہ نہیں لگ سکا۔ بعد میں دوبارہ کوشش کریں یا سپورٹ سے رابطہ کریں",
            "gaslessCooldown": "ٹوکن میں گیس فیس ہر چند منٹ میں صرف ایک بار ادا کر سکتے ہیں۔ انتظار کریں یا ٹرانزیکشن فیس GRAM میں ادا کریں۔",
            "gaslessCooldownTitle": "اگلی ٹرانزیکشن سے پہلے چند منٹ انتظار کریں",
            "gaslessCooldownWait": "انتظار کروں گا",
            "gaslessCooldownPayTon": "گیس فیس GRAM میں دیں",
            "gaslessNotEnoughFunds": "بیلنس ناکافی ہے",
            "gaslessNotEnoughFundsMessage": "گیس کی الگ ادائیگی کے بغیر ٹرانسفر کی رقم فیس سمیت آپ کے بیلنس سے زیادہ ہے۔ کم رقم بھیجیں یا سپورٹ سے رابطہ کریں",
            "gaslessTryLater": "بعد میں دوبارہ کوشش کریں",
            "gaslessTryLaterMessage": "بعد میں دوبارہ کوشش کریں یا سپورٹ سے رابطہ کریں",
            "gaslessNotEnoughCoins": "بھیجنے کی فیس: ⁦{{fee}}⁩، کمی: ⁦{{missing}}⁩",
            "notEnoughJettons": "{{symbol}} ناکافی ہے",
            "jettonChange": "وصول کنندہ صرف {{symbol}} قبول کرتا ہے۔ وصول کنندہ یا کرنسی بدلیں",
            "ledgerErrorConnectionTitle": "Ledger منسلک نہیں",
            "ledgerErrorConnectionMessage": "Ledger منسلک کر کے دوبارہ کوشش کریں",
            "notEnoughGasTitle": "گیس فیس کے لیے GRAM ناکافی ہیں",
            "notEnoughGasMessage": "والیٹ میں GRAM ڈالیں (کم از کم مزید ⁦{{diff}} GRAM⁩ درکار ہیں) اور دوبارہ کوشش کریں"
        },
        "changeJetton": "{{symbol}} پر سوئچ کریں",
        "sendAll": "زیادہ سے زیادہ",
        "scanQR": "QR کوڈ اسکین کریں",
        "sendTo": "بھیجیں بنام",
        "fee": "بلاک چین فیس: ⁦{{fee}}⁩",
        "feeEmpty": "فیس کا حساب بعد میں ہو گا",
        "feeTitle": "بلاک چین فیس",
        "feeTotalTitle": "بلاک چین کی کل فیس",
        "purpose": "ٹرانزیکشن کا مقصد",
        "comment": "پیغام (اختیاری)",
        "commentDescription": "بلاک چین پر یہ پیغام سب کو نظر آئے گا",
        "commentRequired": "بھیجنے سے پہلے میمو یا ٹیگ چیک کریں",
        "commentLabel": "پیغام",
        "checkComment": "بھیجنے سے پہلے چیک کریں",
        "confirmTitle": "ٹرانزیکشن کی تصدیق کریں",
        "confirmManyTitle": "{{count}} ٹرانزیکشنز کی تصدیق کریں",
        "unknown": "نامعلوم کارروائی",
        "moreDetails": "مزید تفصیلات",
        "gasFee": "گیس فیس",
        "contact": "آپ کا رابطہ",
        "firstTime": "پہلی بار بھیج رہے ہیں",
        "requestsToSign": "{{app}} نے آپ کے دستخط مانگے ہیں",
        "smartContract": "اسمارٹ کنٹریکٹ کی کارروائی",
        "txsSummary": "کل",
        "txsTotal": "کل رقم",
        "gasDetails": "گیس کی تفصیل",
        "jettonGas": "ٹوکن بھیجنے کی گیس فیس",
        "unusualJettonsGas": "گیس فیس معمول سے زیادہ ہے",
        "unusualJettonsGasTitle": "ٹوکن بھیجنے کی فیس ⁦{{amount}} GRAM⁩ ہے",
        "unusualJettonsGasMessage": "ٹوکن ٹرانزیکشن کی فیس (گیس) معمول سے زیادہ ہے",
        "addressNotActive": "اس والیٹ سے کوئی ٹرانزیکشن نہیں بھیجی گئی",
        "wrongJettonTitle": "غلط ٹوکن",
        "wrongJettonMessage": "جو ٹوکن آپ بھیج رہے ہیں وہ آپ کے پاس نہیں ہے",
        "notEnoughJettonsTitle": "ٹوکنز ناکافی ہیں",
        "notEnoughJettonsMessage": "آپ دستیاب ٹوکنز سے زیادہ بھیج رہے ہیں",
        "aboutFees": "فیس کے بارے میں",
        "aboutFeesDescription": "بلاک چین پر ٹرانزیکشن فیس نیٹ ورک کے بوجھ، ٹرانزیکشن کے سائز، گیس کی قیمت اور بلاک چین کی ترتیبات جیسے عوامل پر منحصر ہے۔ ٹرانزیکشنز کی پروسیسنگ کی طلب یا ٹرانزیکشن (پیغام یا تبصرے) کا سائز جتنا زیادہ ہو گا، فیس اتنی ہی زیادہ ہو گی۔",
        "gaslessTransferSwitch": "گیس فیس {{symbol}} میں دیں",
        "solana": {
            "error": {
                "title": "Solana ٹرانزیکشن میں خرابی",
                "networkRequestFailed": "نیٹ ورک میں خرابی۔ بعد میں دوبارہ کوشش کریں یا سپورٹ سے رابطہ کریں",
                "connectionTimeout": "کنکشن کا وقت ختم ہو گیا۔ بعد میں دوبارہ کوشش کریں یا سپورٹ سے رابطہ کریں",
                "connectionRefused": "کنکشن مسترد ہو گیا۔ بعد میں دوبارہ کوشش کریں یا سپورٹ سے رابطہ کریں",
                "connectionReset": "کنکشن ری سیٹ ہو گیا۔ بعد میں دوبارہ کوشش کریں یا سپورٹ سے رابطہ کریں",
                "insufficientLamports": "SOL ناکافی ہیں",
                "insufficientLamportsWithAmount": "SOL ناکافی ہیں، مزید ⁦{{amount}}⁩ درکار ہیں",
                "insufficientTokenFunds": "ٹوکنز ناکافی ہیں",
                "rateLimited": "اس وقت طلب زیادہ ہے۔ بعد میں دوبارہ کوشش کریں یا سپورٹ سے رابطہ کریں",
                "signingFailed": "ٹرانزیکشن پر دستخط نہیں ہو سکے",
                "insufficientFundsForRentTitle": "بیلنس کم از کم حد سے کم ہے",
                "insufficientFundsForRent": "⁦{{address}}⁩ پر بھیجنے کے لیے SOL ناکافی ہیں۔ کم از کم متوقع بیلنس: ⁦{{amount}}⁩",
                "blockhashExpired": "ٹرانزیکشن کی میعاد ختم ہو گئی۔ دوبارہ کوشش کریں",
                "accountNotFound": "وصول کنندہ کا اکاؤنٹ نہیں ملا",
                "accountNotInitialized": "وصول کنندہ کا اکاؤنٹ ابھی بلاک چین پر فعال نہیں ہوا",
                "insufficientFundsForFee": "ٹرانزیکشن فیس کے لیے SOL ناکافی ہیں",
                "customProgramError": "پروگرام میں خرابی (کوڈ: {{code}})",
                "transactionTooLarge": "ٹرانزیکشن کا سائز بہت بڑا ہے",
                "duplicateTransaction": "یہ ٹرانزیکشن پہلے ہی پراسیس ہو چکی ہے",
                "simulationFailed": "ٹرانزیکشن کی سیمولیشن ناکام رہی",
                "unknownError": "نامعلوم خرابی پیش آئی"
            }
        }
    },
    "auth": {
        "phoneVerify": "فون نمبر کی تصدیق کریں",
        "phoneNumber": "فون نمبر",
        "phoneTitle": "آپ کا نمبر",
        "phoneSubtitle": "آپ کے نمبر کی تصدیق کے لیے\nہم ایک تصدیقی کوڈ بھیجیں گے۔",
        "codeTitle": "کوڈ درج کریں",
        "codeSubtitle": "تصدیقی کوڈ اس نمبر پر بھیجا گیا ہے: ",
        "codeHint": "کوڈ",
        "title": "{{name}} میں لاگ ان کریں",
        "message": "آپ کے والیٹ اکاؤنٹ {{wallet}} سے منسلک ہونا چاہتی ہے",
        "hint": "ایپ کو کوئی رقم منتقل نہیں ہو گی اور نہ ہی اسے آپ کے کوائنز تک رسائی ملے گی۔",
        "action": "اجازت دیں",
        "expired": "تصدیق کی اس درخواست کی میعاد ختم ہو چکی ہے",
        "failed": "تصدیق ناکام رہی",
        "completed": "تصدیق کی یہ درخواست پہلے ہی مکمل ہو چکی ہے",
        "authorized": "اجازت کی درخواست منظور ہو گئی",
        "authorizedDescription": "اب آپ ایپ پر واپس جا سکتے ہیں۔",
        "noExtensions": "ابھی کوئی ایکسٹینشن نہیں",
        "noApps": "ابھی کوئی ایپ منسلک نہیں",
        "name": "منسلک ایپس",
        "yourWallet": "آپ کا والیٹ",
        "revoke": {
            "title": "کیا آپ واقعی رسائی کی اجازت واپس لینا چاہتے ہیں؟",
            "message": "والیٹ اور ایپ کا کنکشن ختم ہو جائے گا، لیکن آپ کسی بھی وقت دوبارہ منسلک ہونے کی کوشش کر سکتے ہیں۔",
            "action": "رسائی واپس لیں"
        },
        "apps": {
            "title": "قابل اعتماد ایپس",
            "delete": {
                "title": "یہ ایکسٹینشن حذف کریں؟",
                "message": "والیٹ اور ایکسٹینشن کا کنکشن ختم ہو جائے گا، لیکن آپ کسی بھی وقت دوبارہ منسلک ہونے کی کوشش کر سکتے ہیں۔"
            },
            "description": "جن ایپس یا ایکسٹینشنز کو آپ نے اجازت دی ہے وہ یہاں دکھائی دیں گی۔ آپ کسی بھی وقت کسی کی بھی رسائی واپس لے سکتے ہیں۔",
            "installExtension": "اس ایپ کی ایکسٹینشن انسٹال کر کے کھولیں",
            "moreWallets": "مزید والیٹس ({{count}})",
            "connectionSecureDescription": "ایپ کو کوئی رقم منتقل نہیں ہو گی اور نہ ہی اسے آپ کے کوائنز تک رسائی ملے گی۔",
            "invalidManifest": "ایپ مینی فیسٹ میں خرابی",
            "invalidManifestDescription": "ایپ آپ کے والیٹ سے منسلک نہیں ہو سکی۔ اس کی سپورٹ ٹیم سے رابطہ کریں۔",
            "authorized": "{{name}} آپ کے والیٹ سے منسلک ہو گئی"
        },
        "consent": "«جاری رکھیں» دبانے سے آپ ہماری یہ شرائط قبول کرتے ہیں:"
    },
    "install": {
        "title": "کنکشن کی درخواست",
        "message": "<strong>{{name}}</strong> آپ کے اکاؤنٹ سے منسلک ہونا چاہتی ہے",
        "action": "انسٹال کریں"
    },
    "sign": {
        "title": "دستخط کی درخواست",
        "message": "پیغام پر دستخط کی درخواست موصول ہوئی",
        "hint": "ایپ کو کوئی رقم منتقل نہیں کی جائے گی اور نہ ہی اسے آپ کے سکوں تک رسائی دی جائے گی۔",
        "action": "دستخط کریں",
        "binary": "بائنری ڈیٹا والا پیغام",
        "binaryData": "بائنری ڈیٹا",
        "cellSchema": "سیل کا خاکہ",
        "cellData": "سیل کا ڈیٹا"
    },
    "migrate": {
        "title": "پرانے والیٹس منتقل کریں",
        "subtitle": "اگر آپ پرانے والیٹس استعمال کرتے تھے تو اپنے پرانے پتوں سے تمام رقم خودکار طور پر منتقل کر سکتے ہیں۔",
        "inProgress": "پرانے والیٹس منتقل ہو رہے ہیں…",
        "transfer": "⁦{{address}}⁩ سے کوائن منتقل ہو رہے ہیں",
        "check": "پتہ ⁦{{address}}⁩ چیک ہو رہا ہے",
        "keyStoreTitle": "سیکیورٹی کے نئے طریقے پر منتقلی",
        "keyStoreSubtitle": "ہم نے آپ کی کلیدیں ہمیشہ محفوظ رکھنے کے لیے ان کے تحفظ کا طریقہ اپ ڈیٹ کیا ہے۔ کلیدیں نئی محفوظ اسٹوریج میں منتقل کرنے کے لیے آپ کی اجازت درکار ہے۔",
        "failed": "منتقلی ناکام رہی"
    },
    "qr": {
        "title": "کیمرہ QR کوڈ کی طرف کریں",
        "requestingPermission": "کیمرے تک رسائی کی درخواست ہو رہی ہے…",
        "noPermission": "QR کوڈ اسکین کرنے کے لیے کیمرے تک رسائی دیں",
        "requestPermission": "ترتیبات کھولیں",
        "failedToReadFromImage": "تصویر سے QR کوڈ پڑھا نہیں جا سکا",
        "galleryPermissionTitle": "اجازت درکار ہے",
        "galleryPermissionMessage": "تصاویر سے QR کوڈ اسکین کرنے کے لیے ایپ کو گیلری تک رسائی درکار ہے"
    },
    "products": {
        "addNew": "نیا پروڈکٹ شامل کریں",
        "tonConnect": {
            "errors": {
                "connection": "کنکشن میں خرابی",
                "invalidKey": "dApp کلید درست نہیں",
                "invalidSession": "سیشن درست نہیں",
                "invalidTestnetFlag": "نیٹ ورک درست نہیں",
                "alreadyCompleted": "درخواست پہلے ہی مکمل ہو چکی ہے",
                "unknown": "نامعلوم خرابی پیش آئی۔ دوبارہ کوشش کریں یا سپورٹ سے رابطہ کریں"
            },
            "successAuth": "منسلک ہے"
        },
        "savings": "بچت",
        "accounts": "ٹوکنز",
        "services": "ایکسٹینشنز",
        "oldWallets": {
            "title": "پرانے والیٹس",
            "subtitle": "پرانے والیٹس منتقل کرنے کے لیے دبائیں"
        },
        "transactionRequest": {
            "title": "ٹرانزیکشن کی درخواست موصول ہوئی",
            "subtitle": "درخواست دیکھنے کے لیے دبائیں",
            "groupTitle": "ٹرانزیکشن کی درخواستیں",
            "wrongNetwork": "غلط نیٹ ورک",
            "wrongFrom": "غلط بھیجنے والا",
            "invalidFrom": "بھیجنے والے کا پتہ درست نہیں",
            "noConnection": "ایپ منسلک نہیں",
            "expired": "درخواست کی میعاد ختم ہو گئی",
            "invalidRequest": "درخواست درست نہیں",
            "failedToReport": "ٹرانزیکشن بھیج دی گئی مگر Tonhub ایپ کو اطلاع نہیں دے سکا۔",
            "failedToReportCanceled": "Tonhub ایپ کو نتیجہ نہیں بتا سکا۔"
        },
        "signatureRequest": {
            "title": "دستخط کی درخواست موصول ہوئی",
            "subtitle": "درخواست دیکھنے کے لیے دبائیں"
        },
        "staking": {
            "stakedUsde": "اسٹیک شدہ USDe",
            "earnings": "آمدنی",
            "title": "Gram (پہلے TON) کی اسٹیکنگ",
            "usdeTitle": "USDe اسٹیکنگ",
            "balance": "اسٹیکنگ بیلنس",
            "subtitle": {
                "join": "{{tokenName}} سے ⁦{{apy}}%⁩ تک کمائیں",
                "joined": "⁦{{apy}}%⁩ تک کمائیں",
                "rewards": "تخمینی منافع",
                "apy": "جمع رقم پر سالانہ منافع (APY): ⁦~13.3⁩",
                "devPromo": "اپنے ٹیسٹ کوائنز کئی گنا بڑھائیں"
            },
            "pools": {
                "title": "اسٹیکنگ پولز",
                "active": "فعال",
                "best": "بہترین",
                "alternatives": "متبادل",
                "private": "نجی پولز",
                "restrictedTitle": "پول تک رسائی محدود ہے",
                "restrictedMessage": "یہ اسٹیکنگ پول صرف Whales Club کے اراکین کے لیے ہے",
                "viewClub": "Whales Club دیکھیں",
                "nominators": "نامزد کنندگان",
                "nominatorsDescription": "سب کے لیے",
                "club": "کلب",
                "clubDescription": "Whales Club کے اراکین کے لیے",
                "team": "ٹیم",
                "teamDescription": "Ton Whales کی ٹیم اور Whales Club کے سرفہرست 15 اراکین کے لیے",
                "joinClub": "شامل ہوں",
                "joinTeam": "شامل ہوں",
                "clubBanner": "ہمارے کلب میں شامل ہوں",
                "clubBannerLearnMore": "ہمارے کلب کے بارے میں جانیں",
                "clubBannerDescription": "Whales Club کے اراکین کے لیے",
                "teamBanner": "ہماری ٹیم میں شامل ہوں",
                "teamBannerLearnMore": "ہماری ٹیم کے بارے میں جانیں",
                "teamBannerDescription": "ہماری ٹیم اور Whales Club کے سرفہرست 15 اراکین کے لیے",
                "epnPartners": "ePN پارٹنرز",
                "epnPartnersDescription": "200,000 سے زیادہ ویب ماسٹرز میں شامل ہوں",
                "moreAboutEPN": "معلومات",
                "lockups": "لاک شدہ اثاثوں کا پول",
                "lockupsDescription": "TON میں بڑی رقم لاک کرنے والے اضافی آمدنی حاصل کر سکتے ہیں",
                "tonkeeper": "Tonkeeper",
                "tonkeeperDescription": "TON پر استعمال میں آسان موبائل والیٹ",
                "liquid": "لیکوئڈ اسٹیکنگ",
                "liquidDescription": "GRAM اسٹیک کریں اور بدلے میں wsTON ٹوکنز پائیں",
                "rateTitle": "شرح تبادلہ",
                "liquidUsde": "USDe لیکوئڈ اسٹیکنگ",
                "liquidUsdeDescription": "USDe اسٹیک کریں اور بدلے میں tsUSDe ٹوکنز پائیں",
                "ethenaPoints": "مزید انعامات پائیں",
                "ethenaPointsDescription": "اسٹیکنگ کے انعامات بڑھانے کے لیے تصدیق مکمل کریں"
            },
            "transfer": {
                "stakingWarning": "آپ کسی بھی وقت اپنی مرضی کی رقم سے نئی اسٹیکنگ شروع کر سکتے ہیں یا موجودہ رقم بڑھا سکتے ہیں۔ کم از کم رقم کا خیال رکھیں: ⁦{{minAmount}}⁩",
                "depositStakeTitle": "اسٹیکنگ",
                "depositStakeConfirmTitle": "اسٹیکنگ کی تصدیق کریں",
                "withdrawStakeTitle": "رقم نکالنے کی درخواست",
                "withdrawStakeConfirmTitle": "رقم نکالنے کی تصدیق کریں",
                "topUpTitle": "رقم ڈالیں",
                "topUpConfirmTitle": "رقم ڈالنے کی تصدیق کریں",
                "notEnoughStaked": "آپ کے اسٹیک شدہ کوائنز ناکافی ہیں",
                "confirmWithdraw": "رقم نکالنے کی درخواست دیں",
                "confirmWithdrawReady": "ابھی رقم نکالیں",
                "restrictedTitle": "اس اسٹیکنگ پول تک رسائی محدود ہے",
                "restrictedMessage": "اگر آپ کے والیٹ کا پتہ منظور شدہ فہرست میں نہیں ہے تو آپ کی رقم اسٹیکنگ میں شامل نہیں ہو گی بلکہ نکالے جانے تک پول کے بیلنس میں رہے گی",
                "notEnoughCoinsFee": "آپ کے والیٹ میں فیس ادا کرنے کے لیے کافی GRAM نہیں ہیں۔ آپ کے مرکزی بیلنس میں ⁦{{amount}} GRAM⁩ سے زیادہ ہونے چاہییں، اسٹیکنگ کے بیلنس میں نہیں۔",
                "notEnoughCoins": "اسٹیکنگ بیلنس بڑھانے کے لیے والیٹ میں کافی رقم نہیں",
                "ledgerSignText": "اسٹیکنگ: {{action}}"
            },
            "nextCycle": "اگلا دور",
            "cycleNote": "تمام ٹرانزیکشنز دور ختم ہونے پر نافذ ہوتی ہیں",
            "cycleNoteWithdraw": "آپ کی درخواست پر دور ختم ہونے کے بعد عمل ہو گا۔ رقم نکالنے کی دوبارہ تصدیق کرنا ہو گی۔",
            "buttonTitle": "اسٹیک کریں",
            "balanceTitle": "اسٹیکنگ بیلنس",
            "actions": {
                "deposit": "جمع کریں",
                "top_up": "رقم ڈالیں",
                "withdraw": "رقم نکالیں",
                "calc": "حساب لگائیں",
                "swap": "فوراً تبدیل کریں"
            },
            "join": {
                "title": "TON ویلیڈیٹر بنیں",
                "message": "اسٹیکنگ سے پورے TON ایکو سسٹم کو فائدہ ہوتا ہے۔ آپ نیٹ ورک کو محفوظ بنانے میں مدد کر کے انعامات کما سکتے ہیں",
                "buttonTitle": "کمانا شروع کریں",
                "moreAbout": "Ton Whales اسٹیکنگ پول کے بارے میں مزید",
                "earn": "کمائیں زیادہ سے زیادہ",
                "onYourTons": "اپنے GRAM پر",
                "apy": "13.3%",
                "yearly": "APY",
                "cycle": "ہر 36 گھنٹے بعد اسٹیکنگ کے انعامات پائیں",
                "ownership": "اسٹیک کیے گئے GRAM آپ ہی کے رہتے ہیں",
                "withdraw": "کسی بھی وقت رقم نکالیں یا ڈالیں",
                "successTitle": "⁦{{amount}} GRAM⁩ اسٹیک کر دیے گئے",
                "successEtimation": "آپ کی تخمینی سالانہ آمدنی ⁦{{amount}} GRAM (${{price}})⁩ ہے۔",
                "successNote": "آپ کے اسٹیک شدہ GRAM اگلا دور شروع ہوتے ہی فعال ہو جائیں گے۔"
            },
            "pool": {
                "balance": "کل اسٹیک شدہ رقم",
                "members": "نامزد کنندگان",
                "profitability": "شرح منافع"
            },
            "empty": {
                "message": "ابھی کوئی ٹرانزیکشن نہیں ہوئی"
            },
            "pending": "زیر التوا",
            "withdrawStatus": {
                "pending": "رقم نکالنے کی درخواست زیر التوا ہے",
                "ready": "رقم نکالنے کے لیے تیار ہے",
                "withdrawNow": "ابھی رقم نکالنے کے لیے دبائیں"
            },
            "depositStatus": {
                "pending": "ڈپازٹ زیر التوا ہے"
            },
            "withdraw": "رقم نکالیں",
            "sync": "اسٹیکنگ ڈیٹا ڈاؤن لوڈ ہو رہا ہے",
            "unstake": {
                "title": "کیا آپ واقعی رقم نکلوانے کی درخواست دینا چاہتے ہیں؟",
                "message": "یاد رکھیں، رقم نکالنے کی درخواست پر تمام زیر التوا ڈپازٹس بھی واپس ہو جائیں گے۔"
            },
            "unstakeLiquid": {
                "title": "wsTON نکالیں",
                "message": "دور ختم ہونے پر براہ راست رقم نکالیں یا فوری طور پر wsTON کو GRAM میں تبدیل کریں یہاں: "
            },
            "unstakeLiquidUsde": {
                "title": "tsUSDe نکالیں",
                "message": "آپ لاک کی مدت ختم ہوتے ہی (اسٹیکنگ ختم کرنے کی پہلی درخواست کے 7 دن بعد) رقم نکال سکتے ہیں یا فوراً tsUSDe کو USDe میں بدل سکتے ہیں۔ تبادلے کے لیے استعمال کریں: "
            },
            "learnMore": "معلومات",
            "moreInfo": "مزید معلومات",
            "calc": {
                "yearly": "سالانہ انعامات",
                "monthly": "ماہانہ انعامات",
                "daily": "روزانہ انعامات",
                "note": "تمام فیسیں حساب میں شامل ہیں",
                "text": "آمدنی کا کیلکولیٹر",
                "yearlyTopUp": "رقم ڈالنے کے بعد منافع",
                "yearlyTotal": "ایک سال کے کل انعامات",
                "yearlyCurrent": "موجودہ منافع (سالانہ)",
                "topUpTitle": "آپ کے سالانہ انعامات",
                "goToTopUp": "رقم ڈالنے کے لیے آگے بڑھیں"
            },
            "info": {
                "rate": "⁦13.3%⁩ تک",
                "rateTitle": "APY",
                "frequency": "ہر 36 گھنٹے بعد",
                "frequencyTitle": "انعام ملنے کا وقفہ",
                "minDeposit": "کم از کم ڈپازٹ",
                "poolFee": "3.3%",
                "poolFeeTitle": "پول فیس",
                "depositFee": "ڈپازٹ فیس",
                "withdrawFee": "رقم نکالنے کی فیس",
                "withdrawRequestFee": "رقم نکالنے کی درخواست کی فیس",
                "withdrawCompleteFee": "رقم نکلوانے کا عمل مکمل کرنے کی درخواست کی فیس",
                "depositFeeDescription": "GRAM جمع کرانے کی فیس۔ غیر استعمال شدہ رقم آپ کے والیٹ میں واپس آ جائے گی۔",
                "withdrawFeeDescription": "رقم نکالنے کی فیس کے لیے درکار GRAM کی مقدار۔ غیر استعمال شدہ رقم والیٹ کے بیلنس میں واپس آ جائے گی",
                "withdrawCompleteDescription": "رقم نکلوانے کا عمل مکمل کرنے کی فیس کے لیے درکار GRAM کی مقدار۔ غیر استعمال شدہ رقم والیٹ کے بیلنس میں واپس آ جائے گی",
                "blockchainFee": "بلاک چین فیس",
                "cooldownTitle": "آسان مرحلہ",
                "cooldownActive": "فعال",
                "cooldownInactive": "غیر فعال",
                "cooldownDescription": "اس مرحلے میں تمام ٹرانزیکشنز فوراً نافذ ہوتی ہیں",
                "cooldownAlert": "ہر اسٹیکنگ دور کے آغاز میں آسان مرحلہ فعال ہوتا ہے۔ اس دوران رقم فوراً نکال یا ڈال سکتے ہیں، دور ختم ہونے کا انتظار نہیں کرنا پڑتا۔ رقم نکالنے کے لیے دوسری ٹرانزیکشن کی ضرورت نہیں ہوتی، اس لیے فیس آدھی ہو جاتی ہے۔ دونوں پولز میں آسان مرحلہ فعال ہو تو دور کا منافع کھوئے بغیر ایک سے دوسرے میں رقم منتقل کر سکتے ہیں۔",
                "lockedAlert": "اسٹیکنگ دور کے دوران رقم نکالنے اور جمع کرنے کی درخواستیں زیر التوا رہتی ہیں۔ تمام ٹرانزیکشنز دور ختم ہونے پر نافذ ہوتی ہیں"
            },
            "minAmountWarning": "کم از کم رقم ⁦{{minAmount}} GRAM⁩ ہے",
            "tryAgainLater": "بعد میں دوبارہ کوشش کریں",
            "banner": {
                "estimatedEarnings": "آپ کی تخمینی سالانہ آمدنی میں ⁦{{amount}} GRAM ({{price}})⁩ کی کمی ہو گی",
                "estimatedEarningsDev": "آپ کی تخمینی سالانہ آمدنی کم ہو جائے گی",
                "message": "کیا آپ واقعی اسٹیکنگ ختم کرنا چاہتے ہیں؟"
            },
            "activePools": "فعال پولز",
            "analytics": {
                "operations": "کارروائیاں",
                "operationsDescription": "رقم ڈالیں اور نکالیں",
                "analyticsTitle": "تجزیہ",
                "analyticsSubtitle": "کل منافع",
                "labels": {
                    "week": "1 ہفتہ",
                    "month": "1 ماہ",
                    "year": "1 سال",
                    "allTime": "سب"
                }
            }
        },
        "holders": {
            "title": "بینک اکاؤنٹ",
            "loadingLongerTitle": "کنکشن کے مسائل",
            "loadingLonger": "انٹرنیٹ کنکشن چیک کر کے صفحہ دوبارہ لوڈ کریں۔ مسئلہ برقرار رہے تو سپورٹ سے رابطہ کریں",
            "accounts": {
                "title": "اخراجات",
                "prepaidTitle": "پری پیڈ کارڈز",
                "account": "اکاؤنٹ",
                "basicAccount": "ادائیگی کا اکاؤنٹ",
                "proAccount": "Pro اکاؤنٹ",
                "noCards": "کوئی کارڈ نہیں",
                "prepaidCard": "Tonhub پری پیڈ ⁦*{{lastFourDigits}}⁩",
                "prepaidCardDescription": "روزمرہ استعمال کے لیے ری لوڈ ہونے والا کارڈ",
                "hiddenCards": "پوشیدہ کارڈز",
                "hiddenAccounts": "پوشیدہ اکاؤنٹس",
                "primaryName": "مرکزی اکاؤنٹ",
                "paymentName": "ادائیگی کا اکاؤنٹ {{accountIndex}}",
                "vestingName": "ٹرسٹ اکاؤنٹ {{accountIndex}}",
                "vestingPrimaryName": "ٹرسٹ اکاؤنٹ",
                "topUp": "اکاؤنٹ میں رقم ڈالیں",
                "addNew": "نیا اکاؤنٹ شامل کریں",
                "network": "{{networkName}} نیٹ ورک"
            },
            "physicalCard": {
                "supportMessage": "السلام علیکم، میرے فزیکل Holders کارڈ کی ڈیلیوری کے بارے میں ایک سوال ہے۔"
            },
            "pageTitles": {
                "general": "Tonhub کارڈز",
                "card": "Tonhub کارڈ",
                "cardDetails": "کارڈ کی تفصیلات",
                "cardCredentials": "کارڈ کی تفصیلات",
                "cardLimits": "کارڈ ⁦{{cardNumber}}⁩ کی حدود",
                "cardLimitsDefault": "کارڈ کی حدود",
                "cardDeposit": "GRAM ڈالیں",
                "transfer": "ٹرانسفر",
                "cardSmartContract": "کارڈ کا اسمارٹ کنٹریکٹ",
                "setUpCard": "کارڈ سیٹ اپ کریں",
                "pin": "کارڈ کا PIN بدلیں"
            },
            "card": {
                "card": "کارڈ",
                "cards": "Holders کارڈز",
                "title": "Tonhub کارڈ ⁦{{cardNumber}}⁩",
                "defaultSubtitle": "ہر جگہ کارڈ کے ذریعے USDT یا GRAM میں ادائیگی کریں",
                "defaultTitle": "Tonhub کارڈ",
                "eurSubtitle": "Tonhub EUR",
                "type": {
                    "physical": "فزیکل کارڈ",
                    "virtual": "ورچوئل"
                },
                "notifications": {
                    "type": {
                        "card_ready": "کارڈ فعال ہو گیا",
                        "deposit": "کارڈ میں رقم ڈالنا",
                        "charge": "ادائیگی",
                        "charge_failed": "ادائیگی",
                        "limits_change": {
                            "pending": "حدود تبدیل ہو رہی ہیں",
                            "completed": "حدود بدل گئیں"
                        },
                        "card_withdraw": "والیٹ میں منتقل کریں",
                        "contract_closed": "کنٹریکٹ بند ہو گیا",
                        "card_block": "کارڈ بلاک ہو گیا",
                        "card_freeze": "کارڈ منجمد ہو گیا",
                        "card_unfreeze": "کارڈ بحال ہو گیا",
                        "card_paid": "بینک کارڈ کا اجرا"
                    },
                    "category": {
                        "deposit": "ٹاپ اپ",
                        "card_withdraw": "ٹرانسفر",
                        "charge": "خریداریاں",
                        "charge_failed": "خریداریاں",
                        "other": "دیگر"
                    },
                    "status": {
                        "charge_failed": {
                            "limit": {
                                "onetime": "ناکام (فی ٹرانزیکشن حد سے زیادہ)",
                                "daily": "ناکام (روزانہ حد سے زیادہ)",
                                "monthly": "ناکام (ماہانہ حد سے زیادہ)"
                            },
                            "failed": "ناکام"
                        },
                        "completed": "مکمل ہو گیا"
                    }
                }
            },
            "confirm": {
                "title": "کیا آپ واقعی یہ اسکرین بند کرنا چاہتے ہیں؟",
                "message": "اس سے آپ کی تمام تبدیلیاں ضائع ہو جائیں گی"
            },
            "enroll": {
                "poweredBy": "TON پر مبنی، Holders کے تعاون سے",
                "description_1": "اسمارٹ کنٹریکٹ صرف آپ کے اختیار میں ہے",
                "description_2": "صرف آپ کو اپنی رقم تک رسائی حاصل ہے",
                "description_3": "آپ کا پیسہ واقعی آپ کا ہے",
                "moreInfo": "Holders کے بارے میں مزید جانیں",
                "buttonSub": "KYC اور کارڈ کے اجرا میں تقریباً 5 منٹ لگتے ہیں",
                "failed": {
                    "title": "اجازت نہیں مل سکی",
                    "noAppData": "ایپ کا ڈیٹا نہیں ہے",
                    "noDomainKey": "ڈومین کلید موجود نہیں",
                    "createDomainKey": "ڈومین کلید بناتے وقت",
                    "fetchToken": "ٹوکن حاصل کرتے وقت",
                    "createSignature": "دستخط بناتے وقت"
                },
                "ledger": {
                    "confirmTitle": "Ledger کے ساتھ جاری رکھیں",
                    "confirmMessage": "اجازت نامے پر دستخط اور والیٹ کے پتے کی تصدیق کریں"
                }
            },
            "otpBanner": {
                "title": "ادائیگی کی نئی درخواست",
                "accept": "قبول کریں",
                "decline": "مسترد کریں",
                "expired": "میعاد ختم ہو گئی"
            },
            "banner": {
                "fewMore": "بس چند قدم باقی ہیں",
                "ready": "تصدیق مکمل ہو گئی! آپ کا کارڈ تیار ہے!",
                "readyAction": "ابھی حاصل کریں",
                "emailAction": "اپنے ای میل کی تصدیق کریں",
                "kycAction": "اپنی شناخت کی تصدیق کریں",
                "failedAction": "تصدیق ناکام رہی",
                "dogsTitle": "اب DOGS بھی دستیاب ہے",
                "dogsSubtitle": "DOGS سے کارڈ میں آسانی سے رقم ڈالیں"
            },
            "dogsbanner": {
                "subtitle": "DOGS سے اپنا کارڈ حسب پسند بنائیں اور اضافی سہولتوں کے ساتھ دنیا بھر میں ادائیگی کریں۔",
                "action": "کارڈ حسب پسند بنائیں"
            },
            "transaction": {
                "type": {
                    "cardReady": "کارڈ فعال ہو گیا",
                    "accountReady": "اکاؤنٹ فعال ہو گیا",
                    "deposit": "اکاؤنٹ میں رقم ڈالنا",
                    "prepaidTopUp": "پری پیڈ کارڈ میں رقم ڈالنا",
                    "payment": "ادائیگی",
                    "decline": "ادائیگی مسترد",
                    "refund": "رقم کی واپسی",
                    "limitsChanging": "حدود تبدیل ہو رہی ہیں",
                    "limitsChanged": "حدود بدل گئیں",
                    "cardWithdraw": "والیٹ میں منتقل کریں",
                    "contractClosed": "کنٹریکٹ بند ہو گیا",
                    "cardBlock": "کارڈ بلاک ہو گیا",
                    "cardFreeze": "کارڈ منجمد ہو گیا",
                    "cardUnfreeze": "کارڈ بحال ہو گیا",
                    "cardPaid": "بینک کارڈ کا اجرا",
                    "unknown": "نامعلوم"
                },
                "rejectReason": {
                    "approve": "دستیاب نہیں",
                    "generic": "لگتا ہے کوئی مسئلہ ہے۔ دوبارہ کوشش کریں۔ اگر خرابی برقرار رہے تو کسٹمر سپورٹ سے رابطہ کریں",
                    "fraud_or_ban": "لگتا ہے کوئی مسئلہ ہے۔ دوبارہ کوشش کریں۔ اگر خرابی برقرار رہے تو کسٹمر سپورٹ سے رابطہ کریں",
                    "not_able_to_trace_back_to_original_transaction": "لگتا ہے کوئی مسئلہ ہے۔ دوبارہ کوشش کریں۔ اگر خرابی برقرار رہے تو کسٹمر سپورٹ سے رابطہ کریں",
                    "do_not_honour": "اس مرچنٹ کے لیے یہ کارروائی نہیں کر سکتے",
                    "card_not_effective": "کارڈ بلاک ہونے کی وجہ سے ٹرانزیکشن مسترد ہو گئی۔ آگے بڑھنے کے لیے موبائل ایپ میں کارڈ ان بلاک کریں یا کسٹمر سپورٹ سے رابطہ کریں",
                    "expired_card": "کارڈ کی میعاد ختم ہو گئی ہے۔ موبائل ایپ سے نیا کارڈ منگوائیں",
                    "incorrect_pin": "لگتا ہے کارڈ کے PIN میں مسئلہ ہے۔ تفصیلات چیک کر کے دوبارہ کوشش کریں۔ مسئلہ برقرار رہے تو کسٹمر سپورٹ سے رابطہ کریں",
                    "cvc2_or_cvv2_incorrect": "CVV درست نہیں۔ کارڈ کی پشت پر تین ہندسوں کا کوڈ چیک کر کے دوبارہ کوشش کریں",
                    "incorrect_expiry_date": "درج کردہ تاریخ تنسیخ درست نہیں۔ کارڈ یا موبائل ایپ میں تاریخ چیک کر کے دوبارہ کوشش کریں",
                    "invalid_card_number": "درج کردہ کارڈ نمبر درست نہیں۔ کارڈ یا موبائل ایپ میں نمبر چیک کر کے دوبارہ کوشش کریں",
                    "blocked_merchant_country_code": "اس ملک میں اس کارڈ سے ٹرانزیکشن نہیں کر سکتے",
                    "insufficient_funds": "ٹرانزیکشن مکمل کرنے کے لیے اکاؤنٹ میں رقم ناکافی ہے۔ رقم ڈال کر دوبارہ کوشش کریں",
                    "exceeds_contactless_payments_daily_limit": "اخراجات کی روزانہ حد سے تجاوز پر ٹرانزیکشن مسترد ہو گئی۔ کسٹمر سپورٹ سے رابطہ کریں یا کل دوبارہ کوشش کریں",
                    "exceeds_contactless_payments_monthly_limit": "اخراجات کی ماہانہ حد سے تجاوز پر ٹرانزیکشن مسترد ہو گئی۔ کسٹمر سپورٹ سے رابطہ کریں یا بعد میں دوبارہ کوشش کریں",
                    "exceeds_contactless_payments_transaction_limit": "ٹرانزیکشن کی زیادہ سے زیادہ رقم سے تجاوز پر ٹرانزیکشن مسترد ہو گئی۔ کسٹمر سپورٹ سے رابطہ کریں",
                    "exceeds_contactless_payments_weekly_limit": "اخراجات کی ہفتہ وار حد سے تجاوز پر ٹرانزیکشن مسترد ہو گئی۔ کسٹمر سپورٹ سے رابطہ کریں یا بعد میں دوبارہ کوشش کریں",
                    "exceeds_daily_overall_limit": "کارڈ کے اخراجات کی روزانہ حد سے تجاوز پر ٹرانزیکشن مسترد ہو گئی۔ کسٹمر سپورٹ سے رابطہ کریں یا کل دوبارہ کوشش کریں",
                    "exceeds_internet_purchase_payments_daily_limit": "آن لائن ٹرانزیکشنز کی روزانہ حد سے تجاوز پر ٹرانزیکشن مسترد ہو گئی۔ کسٹمر سپورٹ سے رابطہ کریں یا کل دوبارہ کوشش کریں",
                    "exceeds_internet_purchase_payments_monthly_limit": "آن لائن ٹرانزیکشنز کی ماہانہ حد سے تجاوز پر ٹرانزیکشن مسترد ہو گئی۔ کسٹمر سپورٹ سے رابطہ کریں یا بعد میں دوبارہ کوشش کریں",
                    "exceeds_internet_purchase_payments_transaction_limit": "ٹرانزیکشن کی زیادہ سے زیادہ رقم سے تجاوز پر ٹرانزیکشن مسترد ہو گئی۔ کسٹمر سپورٹ سے رابطہ کریں",
                    "exceeds_internet_purchase_payments_weekly_limit": "آن لائن ٹرانزیکشنز کی ہفتہ وار حد سے تجاوز پر ٹرانزیکشن مسترد ہو گئی۔ کسٹمر سپورٹ سے رابطہ کریں یا بعد میں دوبارہ کوشش کریں",
                    "exceeds_monthly_overall_limit": "کارڈ کے اخراجات کی ماہانہ حد سے تجاوز پر ٹرانزیکشن مسترد ہو گئی۔ کسٹمر سپورٹ سے رابطہ کریں یا بعد میں دوبارہ کوشش کریں",
                    "exceeds_purchases_daily_limit": "کارڈ کے اخراجات کی روزانہ حد سے تجاوز پر ٹرانزیکشن مسترد ہو گئی۔ کسٹمر سپورٹ سے رابطہ کریں یا کل دوبارہ کوشش کریں",
                    "exceeds_purchases_monthly_limit": "کارڈ کے اخراجات کی ماہانہ حد سے تجاوز پر ٹرانزیکشن مسترد ہو گئی۔ کسٹمر سپورٹ سے رابطہ کریں یا بعد میں دوبارہ کوشش کریں",
                    "exceeds_purchases_transaction_limit": "ٹرانزیکشن کی زیادہ سے زیادہ رقم سے تجاوز پر ٹرانزیکشن مسترد ہو گئی۔ کسٹمر سپورٹ سے رابطہ کریں",
                    "exceeds_purchases_weekly_limit": "کارڈ کے اخراجات کی ہفتہ وار حد سے تجاوز پر ٹرانزیکشن مسترد ہو گئی۔ کسٹمر سپورٹ سے رابطہ کریں یا بعد میں دوبارہ کوشش کریں",
                    "exceeds_settlement_risk_limit": "رقم فی ٹرانزیکشن مقررہ حد سے زیادہ ہونے کی وجہ سے ٹرانزیکشن مسترد ہو گئی۔ مدد کے لیے سپورٹ سے رابطہ کریں۔",
                    "exceeds_weekly_overall_limit": "کارڈ کے اخراجات کی ہفتہ وار حد سے تجاوز پر ٹرانزیکشن مسترد ہو گئی۔ کسٹمر سپورٹ سے رابطہ کریں یا بعد میں دوبارہ کوشش کریں",
                    "exceeds_withdrawal_amount_limit": "کارڈ سے نقد رقم نکالنے کی حد سے تجاوز پر ٹرانزیکشن مسترد ہو گئی۔ کسٹمر سپورٹ سے رابطہ کریں",
                    "exceeds_withdrawal_maximum_limit": "کارڈ سے نقد رقم نکالنے کی حد سے تجاوز پر ٹرانزیکشن مسترد ہو گئی۔ کسٹمر سپورٹ سے رابطہ کریں",
                    "exceeds_withdrawal_minimum_limit": "ٹرانزیکشن کی رقم غلط ہے",
                    "exceeds_withdrawals_daily_limit": "کارڈ سے نقد رقم نکالنے کی روزانہ حد سے تجاوز پر ٹرانزیکشن مسترد ہو گئی۔ کسٹمر سپورٹ سے رابطہ کریں یا کل دوبارہ کوشش کریں",
                    "exceeds_withdrawals_monthly_limit": "کارڈ سے نقد رقم نکالنے کی ماہانہ حد سے تجاوز پر ٹرانزیکشن مسترد ہو گئی۔ کسٹمر سپورٹ سے رابطہ کریں یا بعد میں دوبارہ کوشش کریں",
                    "exceeds_withdrawals_transaction_limit": "کارڈ سے نقد رقم نکالنے کی حد سے تجاوز پر ٹرانزیکشن مسترد ہو گئی۔ سپورٹ سے رابطہ کریں یا کل دوبارہ کوشش کریں۔",
                    "exceeds_withdrawals_weekly_limit": "کارڈ سے نقد رقم نکالنے کی ہفتہ وار حد سے تجاوز پر ٹرانزیکشن مسترد ہو گئی۔ کسٹمر سپورٹ سے رابطہ کریں یا بعد میں دوبارہ کوشش کریں",
                    "transaction_not_permitted_to_card_holder": "اس قسم کی ٹرانزیکشن کی سہولت نہیں۔ مرچنٹ سے رابطہ کریں",
                    "blocked_merchant_category_code": "اس مرچنٹ کے لیے یہ کارروائی نہیں کر سکتے",
                    "blocked_merchant_id": "اس مرچنٹ کے لیے یہ کارروائی نہیں کر سکتے",
                    "blocked_merchant_name": "اس مرچنٹ کے لیے یہ کارروائی نہیں کر سکتے",
                    "blocked_terminal_id": "لگتا ہے کوئی مسئلہ ہے۔ دوبارہ کوشش کریں۔ اگر خرابی برقرار رہے تو کسٹمر سپورٹ سے رابطہ کریں",
                    "no_card_record": "لگتا ہے کوئی مسئلہ ہے۔ دوبارہ کوشش کریں۔ اگر خرابی برقرار رہے تو کسٹمر سپورٹ سے رابطہ کریں",
                    "suspected_fraud": "لگتا ہے کوئی مسئلہ ہے۔ دوبارہ کوشش کریں۔ اگر خرابی برقرار رہے تو کسٹمر سپورٹ سے رابطہ کریں",
                    "token_not_effective": "لگتا ہے کوئی مسئلہ ہے۔ دوبارہ کوشش کریں۔ اگر خرابی برقرار رہے تو کسٹمر سپورٹ سے رابطہ کریں",
                    "client_system_malfunction": "لگتا ہے کوئی مسئلہ ہے۔ دوبارہ کوشش کریں۔ اگر خرابی برقرار رہے تو کسٹمر سپورٹ سے رابطہ کریں",
                    "system_malfunction": "لگتا ہے کوئی مسئلہ ہے۔ دوبارہ کوشش کریں۔ اگر خرابی برقرار رہے تو کسٹمر سپورٹ سے رابطہ کریں",
                    "contactless_payments_switched_off": "کارڈ پر بغیر رابطے کی ادائیگیوں کی سہولت بند ہونے کی وجہ سے ٹرانزیکشن مسترد ہو گئی۔ کسٹمر سپورٹ سے رابطہ کریں",
                    "internet_purchase_payments_switched_off": "کارڈ پر آن لائن خریداری کی سہولت بند ہونے کی وجہ سے ٹرانزیکشن مسترد ہو گئی۔ کسٹمر سپورٹ سے رابطہ کریں",
                    "withdrawals_switched_off": "کارڈ پر نقد رقم نکالنے کی سہولت بند ہونے کی وجہ سے ٹرانزیکشن مسترد ہو گئی۔ کسٹمر سپورٹ سے رابطہ کریں",
                    "purchases_switched_off": "کارڈ پر خریداری کی سہولت بند ہونے کی وجہ سے ٹرانزیکشن مسترد ہو گئی۔ کسٹمر سپورٹ سے رابطہ کریں",
                    "advice_acknowledged_no_financial_liability_accepted": "اس مرچنٹ کے لیے یہ کارروائی نہیں کر سکتے",
                    "merchant_without_3ds": "اس مرچنٹ کے لیے یہ کارروائی نہیں کر سکتے"
                },
                "to": {
                    "single": "کو",
                    "prepaidCard": "پری پیڈ کارڈ میں",
                    "wallet": "والیٹ میں",
                    "account": "اکاؤنٹ میں"
                },
                "from": {
                    "single": "سے",
                    "prepaidCard": "پری پیڈ کارڈ سے",
                    "wallet": "والیٹ سے",
                    "account": "اکاؤنٹ سے"
                },
                "category": {
                    "transfers": "نکالی گئی رقوم",
                    "purchase": "خریداری",
                    "cash": "نقد رقم نکالنا",
                    "other": "دیگر",
                    "deposit": "جمع کی گئی رقوم"
                },
                "status": {
                    "failed": "ناکام",
                    "overOnetimeFailed": "ناکام (فی ٹرانزیکشن حد سے زیادہ)",
                    "overDailyFailed": "ناکام (روزانہ حد سے زیادہ)",
                    "overMonthlyFailed": "ناکام (ماہانہ حد سے زیادہ)",
                    "complete": "مکمل کریں"
                },
                "statsBlock": {
                    "title": "ٹرانزیکشنز",
                    "description": "{{month}} کے اخراجات",
                    "spent": "خرچ ہوا",
                    "in": "{{month}} میں"
                },
                "list": {
                    "emptyText": "ابھی کوئی ٹرانزیکشن نہیں"
                },
                "single": {
                    "report": "مسئلہ رپورٹ کریں"
                },
                "pendingPopover": {
                    "title": "زیر التوا ٹرانزیکشن",
                    "cancelButtonText": "ٹرانزیکشن کی تفصیلات دکھائیں",
                    "text": "بلاک چین پر توثیق جاری ہے۔ اس میں چند منٹ لگ سکتے ہیں"
                }
            },
            "noDirectDeposit": {
                "warningTitle": "براہ راست ڈپازٹ کی سہولت نہیں",
                "alertTitle": "ہم نے کنٹریکٹ اپ ڈیٹ کر دیا ہے",
                "alertDescription": "نیا اکاؤنٹ بنائیں اور تمام رقم اور کارڈز اس میں منتقل کریں۔ یہ زیادہ محفوظ ہے اور براہ راست ڈپازٹ کی سہولت دیتا ہے",
                "buttonTitle": "نیا اکاؤنٹ بنائیں"
            },
            "dogsInvite": {
                "title": "اپنے DOGS کارڈ سے آغاز کریں",
                "subtitle": "یہیں DOGS کارڈ بنائیں اور براہ راست DOGS سے رقم ڈالیں۔ فوری سیٹ اپ اور آسان فنڈنگ، سب ایک جگہ۔"
            }
        }
    },
    "welcome": {
        "title": "Tonhub",
        "titleDev": "Ton Sandbox والیٹ",
        "subtitle": "سادہ اور محفوظ TON والیٹ",
        "subtitleDev": "ڈویلپرز کے لیے والیٹ",
        "createWallet": "نیا والیٹ بنائیں",
        "importWallet": "میرے پاس پہلے سے والیٹ ہے",
        "slogan": "یہ ہے نیا Tonhub",
        "sloganDev": "یہ ہے Ton Sandbox",
        "slide_1": {
            "title": "محفوظ",
            "subtitle": "قابل اعتماد اسمارٹ کنٹریکٹ، ڈیوائس کے پاس کوڈ کے ساتھ Touch ID یا Face ID اور تمام ٹرانزیکشنز غیر مرکزی بلاک چین پر"
        },
        "slide_2": {
            "title": "ایک زبردست کرپٹو کارڈ کے ساتھ",
            "subtitle": "ابھی کارڈ آرڈر کریں۔ چند منٹوں میں اندرونی منتقلی اور خریداری کریں۔\nیہ سب Tonhub کے منفرد کارڈ کے ساتھ"
        },
        "slide_3": {
            "title": "تیز رفتار",
            "subtitle": "TON کی منفرد ساخت کی بدولت ٹرانزیکشنز چند سیکنڈ میں مکمل ہوتی ہیں"
        }
    },
    "legal": {
        "title": "قانونی معلومات",
        "subtitle": "میں نے یہ پڑھ لیا ہے اور قبول کرتا ہوں:",
        "create": "بیک اپ بنائیں",
        "createSubtitle": "بازیابی کا جملہ کسی محفوظ جگہ پر رکھیں اور کسی کو نہ بتائیں۔ اگر آپ کا آلہ گم ہو جائے تو یہی آپ کے والیٹ تک رسائی کا واحد طریقہ ہے۔",
        "privacyPolicy": "رازداری کی پالیسی",
        "termsOfService": "استعمال کی شرائط"
    },
    "create": {
        "addNew": "نیا والیٹ بنائیں",
        "inProgress": "بن رہا ہے…",
        "backupTitle": "آپ کا بازیابی کا جملہ",
        "backupSubtitle": "یہ 24 الفاظ بالکل اسی ترتیب سے لکھ کر کسی خفیہ جگہ رکھیں",
        "okSaved": "ٹھیک ہے، محفوظ کر لیا",
        "copy": "کلپ بورڈ پر کاپی کریں"
    },
    "import": {
        "title": "بازیابی کا جملہ درج کریں",
        "subtitle": "والیٹ تک رسائی بحال کرنے کے لیے وہ 24 خفیہ الفاظ درج کریں جو آپ نے والیٹ بناتے وقت لکھے تھے",
        "fullSeedPlaceholder": "24 خفیہ الفاظ درج کریں",
        "fullSeedPaste": "یا بازیابی کا پورا جملہ پیسٹ کریں، ہر لفظ کے درمیان اسپیس دیں"
    },
    "secure": {
        "title": "اپنا والیٹ محفوظ بنائیں",
        "titleUnprotected": "آپ کی ڈیوائس محفوظ نہیں ہے",
        "subtitle": "بایومیٹرک تصدیق سے یہ یقینی بنانے میں مدد ملتی ہے کہ صرف آپ ہی ٹرانسفر کی منظوری دیں۔",
        "subtitleUnprotected": "اپنے اثاثوں کے تحفظ کے لیے ڈیوائس کا پاس کوڈ لازماً فعال کرنے کی سفارش کی جاتی ہے۔",
        "subtitleNoBiometrics": "اپنے اثاثوں کے تحفظ کے لیے ڈیوائس پر بایومیٹرک تصدیق فعال کرنے کی پُرزور سفارش کی جاتی ہے۔ بایومیٹرک تصدیق سے یہ یقینی بنانے میں مدد ملتی ہے کہ صرف آپ ہی ٹرانسفر کی منظوری دیں۔",
        "messageNoBiometrics": "اپنے اثاثوں کے تحفظ کے لیے ڈیوائس پر بایومیٹرک تصدیق فعال کرنے کی پُرزور سفارش کی جاتی ہے۔",
        "protectFaceID": "Face ID فعال کریں",
        "protectTouchID": "Touch ID فعال کریں",
        "protectBiometrics": "بایومیٹرک تصدیق فعال کریں",
        "protectPasscode": "ڈیوائس کا پاس کوڈ فعال کریں",
        "upgradeTitle": "اپ گریڈ درکار ہے",
        "upgradeMessage": "اپ گریڈ کے لیے ایپ کو والیٹ کی کلیدوں تک رسائی دیں۔ اپ گریڈ کے دوران کوئی رقم منتقل نہیں ہو گی۔ یقینی بنائیں کہ آپ نے کلیدوں کا بیک اپ بنا لیا ہے۔",
        "allowUpgrade": "اپ گریڈ کی اجازت دیں",
        "backup": "خفیہ الفاظ کا بیک اپ بنائیں",
        "onLaterTitle": "بعد میں سیٹ اپ کریں",
        "onLaterMessage": "آپ بعد میں ترتیبات میں تحفظ سیٹ اپ کر سکتے ہیں",
        "onLaterButton": "بعد میں سیٹ اپ کریں",
        "onBiometricsError": "بایومیٹرک تصدیق میں خرابی",
        "lockAppWithAuth": "ایپ میں لاگ ان ہوتے وقت تصدیق کریں",
        "methodPasscode": "ڈیوائس کا پاس کوڈ",
        "passcodeSetupDescription": "PIN آپ کے والیٹ کو غیر مجاز رسائی سے بچانے میں مدد دیتا ہے"
    },
    "backup": {
        "title": "آپ کا بازیابی کا جملہ",
        "subtitle": "یہ 24 الفاظ نیچے دی گئی ترتیب سے لکھ کر کسی خفیہ اور محفوظ جگہ رکھیں۔"
    },
    "backupIntro": {
        "title": "اپنے والیٹ کا بیک اپ بنائیں",
        "subtitle": "کیا آپ کو یقین ہے کہ آپ نے تمام 24 خفیہ الفاظ محفوظ کر لیے ہیں؟",
        "saved": "ہاں، محفوظ کر لیے ہیں",
        "goToBackup": "نہیں، بیک اپ پر جائیں"
    },
    "errors": {
        "incorrectWords": {
            "title": "الفاظ درست نہیں",
            "message": "درج کیے گئے خفیہ الفاظ درست نہیں۔ غور سے چیک کر کے دوبارہ کوشش کریں۔"
        },
        "secureStorageError": {
            "title": "محفوظ اسٹوریج میں خرابی",
            "message": "معذرت، ڈیٹا محفوظ نہیں ہو سکا۔"
        },
        "title": "اوہ!",
        "invalidNumber": "یہ درست نمبر نہیں ہے۔ درج کردہ نمبر چیک کریں اور دوبارہ کوشش کریں۔",
        "codeTooManyAttempts": "بہت زیادہ کوششیں ہو چکی ہیں۔ 15 منٹ بعد دوبارہ کوشش کریں۔",
        "codeInvalid": "درج کردہ کوڈ درست نہیں۔ کوڈ چیک کر کے دوبارہ کوشش کریں۔",
        "unknown": "اوہ، نامعلوم خرابی ہے۔ سمجھ نہیں آ رہا کیا ہوا۔ کیا آپ اسے بند کر کے دوبارہ چلا سکتے ہیں؟"
    },
    "confirm": {
        "logout": {
            "title": "کیا آپ واقعی اس ایپ سے اپنے والیٹ کا کنکشن ختم کر کے ایپ سے اپنا تمام ڈیٹا حذف کرنا چاہتے ہیں؟",
            "selectedWalletMessage": "اس آلے سے صرف یہ والیٹ حذف ہو گا۔ کنکشن ختم کرنے سے پہلے یقینی بنائیں کہ آپ نے اس کا بازیابی کا جملہ محفوظ کر لیا ہے۔",
            "message": "اس آلے سے تمام اکاؤنٹس حذف ہو جائیں گے۔ آگے بڑھنے سے پہلے یقینی بنائیں کہ آپ نے اپنے 24 خفیہ الفاظ کا بیک اپ بنا لیا ہے۔"
        },
        "changeCurrency": "بنیادی کرنسی {{currency}} کر دیں"
    },
    "neocrypto": {
        "buttonTitle": "خریدیں",
        "alert": {
            "title": "ادائیگی کیسے ہوتی ہے",
            "message": "لازمی خانے پُر کریں ⁦->⁩ کرپٹو کرنسی منتخب کریں، والیٹ کا پتہ اور خریداری کی رقم درج کریں ⁦->⁩ ادائیگی کی طرف بڑھیں ⁦->⁩ بلنگ کی تفصیلات درست درج کریں۔ ہمارے شراکت دار آپ کے کریڈٹ کارڈ کی ادائیگی محفوظ طریقے سے پراسیس کرتے ہیں ⁦->⁩ خریداری مکمل کریں۔ اکاؤنٹ ضروری نہیں!"
        },
        "title": "کریڈٹ کارڈ سے USD، EUR یا RUB میں GRAM خریدیں",
        "description": "آپ کو Neocrypto پر لے جایا جائے گا۔ ادائیگی کی خدمات Neocrypto فراہم کرتا ہے، جو کسی تیسرے فریق کی ملکیت میں ایک الگ پلیٹ فارم ہے۔\n\nخدمات استعمال کرنے سے پہلے Neocrypto کی شرائط استعمال پڑھ کر قبول کریں",
        "doNotShow": "Neocrypto کے لیے دوبارہ نہ دکھائیں",
        "termsAndPrivacy": "میں نے یہ پڑھ لیا ہے اور قبول کرتا ہوں: ",
        "confirm": {
            "title": "کیا آپ واقعی یہ فارم بند کرنا چاہتے ہیں؟",
            "message": "اس سے آپ کی تمام تبدیلیاں ضائع ہو جائیں گی"
        }
    },
    "known": {
        "deposit": "ڈپازٹ",
        "depositOk": "ڈپازٹ قبول ہو گیا",
        "withdraw": "⁦{{coins}} GRAM⁩ نکالنے کی درخواست",
        "withdrawAll": "تمام کوائنز نکالنے کی درخواست دیں",
        "withdrawLiquid": "رقم نکالنا",
        "withdrawCompleted": "رقم نکال لی گئی",
        "withdrawRequested": "رقم نکالنے کی درخواست دی گئی",
        "upgrade": "کوڈ کو ⁦{{hash}}⁩ پر اپ گریڈ کریں",
        "upgradeOk": "اپ گریڈ مکمل ہو گیا",
        "cashback": "Tokenback",
        "tokenSent": "ٹوکن بھیج دیا گیا",
        "tokenReceived": "ٹوکن موصول ہوا",
        "holders": {
            "topUpTitle": "ڈالی جانے والی رقم",
            "accountTopUp": "⁦{{amount}} GRAM⁩ جمع کیے گئے",
            "accountJettonTopUp": "اکاؤنٹ میں رقم ڈالنا",
            "limitsChange": "حدود میں تبدیلی",
            "limitsTitle": "حدود",
            "limitsOneTime": "فی ٹرانزیکشن",
            "limitsDaily": "روزانہ",
            "limitsMonthly": "ماہانہ",
            "accountLimitsChange": "حدود میں تبدیلی"
        }
    },
    "jetton": {
        "token": "ٹوکن",
        "productButtonTitle": "ٹوکنز",
        "productButtonSubtitle": "{{jettonName}} اور مزید {{count}}",
        "hidden": "پوشیدہ ٹوکنز",
        "liquidPoolDescriptionDedust": "DeDust DEX پر ⁦{{name0}}/{{name1}}⁩ کی لیکویڈیٹی",
        "liquidPoolDescriptionStonFi": "STON.fi DEX پر ⁦{{name0}}/{{name1}}⁩ کی لیکویڈیٹی",
        "emptyBalance": "بیلنس صفر ہے",
        "jettonsNotFound": "کوئی ٹوکن نہیں ملا"
    },
    "connections": {
        "extensions": "ایکسٹینشنز",
        "connections": "کنکشنز"
    },
    "accounts": {
        "active": "فعال",
        "noActive": "کوئی فعال اکاؤنٹ نہیں",
        "disabled": "پوشیدہ",
        "alertActive": "{{symbol}} کو فعال قرار دیں",
        "alertDisabled": "{{symbol}} چھپائیں",
        "description": "اکاؤنٹ کی حالت بدلنے کے لیے ہوم اسکرین پر اکاؤنٹ کا بٹن دبا کر رکھیں یا اس مینو میں اسے دبائیں۔ اکاؤنٹ ہوم اسکرین پر شامل ہو جائے گا یا چھپ جائے گا۔",
        "noAccounts": "ابھی آپ کا کوئی اکاؤنٹ نہیں"
    },
    "spamFilter": {
        "minAmount": "GRAM کی کم از کم مقدار",
        "dontShowComments": "اسپام ٹرانزیکشنز کے تبصرے نہ دکھائیں",
        "minAmountDescription": "⁦{{amount}} GRAM⁩ سے کم کی ٹرانزیکشنز خود بخود اسپام قرار دی جائیں گی",
        "applyConfig": "اسپام فلٹر کی منتخب ترتیبات لاگو کریں",
        "denyList": "دستی اسپام فلٹر",
        "denyListEmpty": "کوئی پتہ بلاک نہیں",
        "unblockConfirm": "پتہ ان بلاک کریں",
        "blockConfirm": "پتے کو اسپام قرار دیں",
        "description": "پتہ خود بلاک کرنے کے لیے ٹرانزیکشن یا پتے کا مینو کھول کر «پتے کو اسپام قرار دیں» منتخب کریں۔"
    },
    "security": {
        "title": "سیکیورٹی",
        "passcodeSettings": {
            "setupTitle": "PIN سیٹ کریں",
            "confirmTitle": "PIN کی تصدیق کریں",
            "changeTitle": "PIN بدلیں",
            "resetTitle": "PIN ری سیٹ کریں",
            "resetDescription": "اگر آپ PIN بھول گئے ہیں تو والیٹ بناتے وقت لکھے گئے 24 خفیہ الفاظ درج کر کے اسے ری سیٹ کر سکتے ہیں۔",
            "resetAction": "ری سیٹ کریں",
            "error": "PIN درست نہیں",
            "tryAgain": "دوبارہ کوشش کریں",
            "success": "PIN سیٹ ہو گیا",
            "enterNew": "PIN بنائیں",
            "confirmNew": "نئے PIN کی تصدیق کریں",
            "enterCurrent": "اپنا PIN درج کریں",
            "enterPrevious": "موجودہ PIN درج کریں",
            "enterNewDescription": "PIN سیٹ کرنے سے ایپ استعمال کرتے وقت اضافی تحفظ ملتا ہے",
            "changeLength": "{{length}} ہندسوں کا PIN استعمال کریں",
            "forgotPasscode": "PIN بھول گئے؟",
            "logoutAndReset": "لاگ آؤٹ کریں اور والیٹ کا تمام مقامی ڈیٹا صاف کریں"
        },
        "auth": {
            "biometricsPermissionCheck": {
                "title": "اجازت درکار ہے",
                "message": "تصدیق کے لیے ایپ کو بایومیٹرکس استعمال کرنے کی اجازت دیں",
                "openSettings": "ترتیبات کھولیں",
                "authenticate": "ڈیوائس کے پاس کوڈ سے تصدیق کریں"
            },
            "biometricsSetupAgain": {
                "title": "نیا بایومیٹرک ڈیٹا ملا",
                "message": "سیکیورٹی کی ترتیبات میں بایومیٹرک تصدیق دوبارہ سیٹ اپ کریں",
                "setup": "سیٹ اپ کریں",
                "authenticate": "ڈیوائس کے پاس کوڈ سے جاری رکھیں"
            },
            "biometricsReenable": {
                "title": "بایومیٹرک تصدیق دوبارہ فعال کریں؟",
                "message": "ڈیوائس کا بایومیٹرک ڈیٹا بدلنے کی وجہ سے بایومیٹرک تصدیق بند کر دی گئی ہے۔ اب آپ اسے دوبارہ فعال کر سکتے ہیں۔",
                "enable": "فعال کریں",
                "notNow": "ابھی نہیں"
            },
            "biometricsCooldown": {
                "title": "بایومیٹرک تصدیق میں عارضی وقفہ",
                "message": "بعد میں دوبارہ کوشش کریں یا بایومیٹرک تصدیق فعال کرنے کے لیے ڈیوائس لاک کر کے اس کے پاس کوڈ سے دوبارہ کھولیں"
            },
            "biometricsCorrupted": {
                "title": "بایومیٹرک تصدیق دستیاب نہیں اور PIN سیٹ نہیں ہے",
                "message": "«بحال کریں» پر ٹیپ کرنے سے پہلے یقینی بنائیں کہ آپ کے پاس تمام 24 خفیہ الفاظ موجود ہیں۔ «بحال کریں» پر ٹیپ کرنے سے آپ لاگ آؤٹ ہو جائیں گے اور اس آلے سے والیٹ کا ڈیٹا مٹ جائے گا۔ انہی الفاظ سے اپنا والیٹ بحال کریں۔",
                "messageLogout": "«لاگ آؤٹ کریں» پر ٹیپ کرنے سے اس آلے سے تمام والیٹ حذف ہو جائیں گے۔ پہلے یقینی بنائیں کہ آپ ان سب کو بحال کر سکتے ہیں۔",
                "logout": "لاگ آؤٹ کریں",
                "restore": "بحال کریں"
            },
            "canceled": {
                "title": "منسوخ ہو گیا",
                "message": "تصدیق منسوخ ہو گئی۔ دوبارہ کوشش کریں"
            }
        }
    },
    "report": {
        "title": "رپورٹ کریں",
        "scam": "دھوکا دہی",
        "bug": "تکنیکی خرابی",
        "spam": "اسپام",
        "offense": "توہین آمیز مواد",
        "posted": "آپ کی رپورٹ بھیج دی گئی",
        "error": "رپورٹ بھیجنے میں خرابی",
        "message": "پیغام (لازمی)",
        "reason": "رپورٹ کی وجہ"
    },
    "review": {
        "title": "ایکسٹینشن پر رائے دیں",
        "rating": "درجہ بندی",
        "review": "رائے (اختیاری)",
        "heading": "عنوان",
        "error": "رائے شائع کرنے میں خرابی",
        "posted": "آپ کی رائے کا شکریہ!",
        "postedDescription": "آپ کی رائے جائزے کے بعد شائع ہو گی"
    },
    "deleteAccount": {
        "title": "کیا آپ واقعی اپنا اکاؤنٹ حذف کرنا چاہتے ہیں؟",
        "action": "اکاؤنٹ اور تمام ڈیٹا حذف کریں",
        "logOutAndDelete": "لاگ آؤٹ کریں اور تمام ڈیٹا حذف کریں",
        "description": "اس آلے سے تمام ڈیٹا اور منتخب والیٹ حذف ہو جائیں گے۔ آپ کا بلاک چین اکاؤنٹ بھی حذف ہو جائے گا۔\nآپ کو اپنے تمام GRAM سکے دوسرے والیٹ میں منتقل کرنے ہوں گے۔ آگے بڑھنے سے پہلے یقینی بنائیں کہ ٹرانزیکشن مکمل کرنے کے لیے اکاؤنٹ میں ⁦{{amount}} GRAM⁩ سے زیادہ موجود ہیں۔",
        "complete": "اکاؤنٹ حذف ہو گیا",
        "error": {
            "hasNfts": "آپ کے والیٹ میں NFT موجود ہیں۔ اکاؤنٹ حذف کرنے کے لیے انہیں دوسرے والیٹ میں بھیجیں۔",
            "fetchingNfts": "معلوم نہیں ہو سکا کہ والیٹ میں NFT ہیں یا نہیں۔ اکاؤنٹ حذف کرنے کے لیے یقینی بنائیں کہ اس میں کوئی NFT نہیں۔",
            "hasUSDTBalanceTitle": "آپ کے والیٹ میں USDT موجود ہیں",
            "hasUSDTBalanceMessage": "اکاؤنٹ حذف کرنے کے لیے اپنے USDT دوسرے والیٹ میں بھیجیں۔"
        },
        "confirm": {
            "selectedWalletTitle": "کیا آپ منتخب والیٹ حذف کرنا چاہتے ہیں؟",
            "selectedWalletMessage": "ایپ سے صرف یہ والیٹ حذف ہو گا۔ اس والیٹ کے تمام GRAM آپ کے بتائے ہوئے پتے پر منتقل ہو جائیں گے۔\nآگے بڑھنے سے پہلے وصول کنندہ کا پتہ اچھی طرح چیک کریں۔ اس ٹرانزیکشن پر بلاک چین کی معمول کی فیس لی جائے گی۔",
            "title": "کیا آپ واقعی اس ایپ سے اپنا اکاؤنٹ اور تمام ڈیٹا حذف کرنا چاہتے ہیں؟",
            "message": "اس ایپ سے آپ کا اکاؤنٹ اور تمام ڈیٹا حذف ہو جائے گا اور آپ کے تمام GRAM سکے آپ کے بتائے ہوئے والیٹ کے پتے پر منتقل ہو جائیں گے۔\nآگے بڑھنے سے پہلے وصول کنندہ کا پتہ اچھی طرح چیک کریں۔ اس ٹرانزیکشن پر بلاک چین کی معمول کی فیس لی جائے گی۔"
        },
        "checkRecipient": "وصول کنندہ چیک کریں",
        "checkRecipientDescription": "اکاؤنٹ غیر فعال کرنے کے لیے تمام رقم دوسرے والیٹ (وصول کنندہ کے پتے) میں منتقل کرنا ہو گی۔ آگے بڑھنے سے پہلے پتہ غور سے چیک کریں"
    },
    "logout": {
        "title": "کیا آپ واقعی {{name}} سے لاگ آؤٹ کرنا چاہتے ہیں؟",
        "logoutDescription": "والیٹ تک رسائی بند ہو جائے گی۔ کیا آپ نے بازیابی کا جملہ محفوظ کر لیا ہے؟"
    },
    "contacts": {
        "title": "رابطے",
        "contact": "رابطہ",
        "unknown": "نامعلوم",
        "contacts": "میرے رابطے",
        "name": "نام",
        "lastName": "خاندانی نام",
        "company": "کمپنی",
        "add": "رابطہ شامل کریں",
        "edit": "ترمیم کریں",
        "save": "محفوظ کریں",
        "notes": "نوٹس",
        "alert": {
            "name": "نام درست نہیں",
            "nameDescription": "رابطے کا نام خالی یا 126 حروف سے زیادہ نہیں ہو سکتا",
            "notes": "خانے میں غلط اندراج",
            "notesDescription": "رابطے کے ہر خانے میں زیادہ سے زیادہ 280 حروف درج کر سکتے ہیں"
        },
        "delete": "رابطہ حذف کریں",
        "empty": "ابھی کوئی رابطہ نہیں",
        "description": "رابطوں میں پتہ شامل کرنے کے لیے ٹرانزیکشن یا پتہ دبا کر رکھیں، «رابطہ شامل کریں» کا بٹن دستیاب ہو تو دبائیں یا نیچے حالیہ ٹرانزیکشنز سے پتہ منتخب کریں۔",
        "contactAddress": "رابطے کا پتہ",
        "search": "نام یا والیٹ کا پتہ",
        "new": "نیا رابطہ"
    },
    "currency": {
        "USD": "امریکی ڈالر",
        "EUR": "یورو",
        "RUB": "روسی روبل",
        "GBP": "برطانوی پاؤنڈ",
        "CHF": "سوئس فرانک",
        "CNY": "چینی یوآن",
        "KRW": "جنوبی کوریائی وون",
        "IDR": "انڈونیشی روپیہ",
        "INR": "بھارتی روپیہ",
        "JPY": "جاپانی ین"
    },
    "txActions": {
        "addressShare": "پتہ شیئر کریں",
        "addressContact": "رابطوں میں پتہ شامل کریں",
        "addressContactEdit": "رابطے میں ترمیم کریں",
        "addressMarkSpam": "پتے کو اسپام قرار دیں",
        "viewInExplorer": "بلاک چین ایکسپلورر میں دیکھیں",
        "txShare": "ٹرانزیکشن شیئر کریں",
        "txRepeat": "ٹرانزیکشن دہرائیں",
        "view": "Tonviewer میں دیکھیں",
        "share": {
            "address": "TON پتہ",
            "transaction": "TON ٹرانزیکشن"
        }
    },
    "hardwareWallet": {
        "ledger": "Ledger",
        "title": "Ledger منسلک کریں",
        "description": "آپ کا Ledger ہارڈویئر والیٹ",
        "installationIOS": "Ledger ان لاک کریں، اسے Bluetooth سے اپنے اسمارٹ فون سے منسلک کریں اور Tonhub کو رسائی دیں۔",
        "installationAndroid": "Ledger ان لاک کریں، اسے Bluetooth یا USB کیبل سے اپنے اسمارٹ فون سے منسلک کریں اور Tonhub کو رسائی دیں۔",
        "installationGuide": "Ledger کو TON سے منسلک کرنے کی رہنمائی",
        "connectionDescriptionAndroid": "Ledger کو USB یا Bluetooth سے منسلک کریں",
        "connectionDescriptionIOS": "Ledger کو Bluetooth سے منسلک کریں",
        "connectionHIDDescription_1": "1. Ledger آن کر کے ان لاک کریں",
        "connectionHIDDescription_2": "2. «جاری رکھیں» دبائیں",
        "openTheAppDescription": "Ledger پر TON ایپ کھولیں",
        "unlockLedgerDescription": "Ledger ان لاک کریں",
        "chooseAccountDescription": "جو اکاؤنٹ استعمال کرنا ہے وہ منتخب کریں",
        "bluetoothScanDescription_1": "1. Ledger آن کر کے ان لاک کریں",
        "bluetoothScanDescription_2": "2. یقینی بنائیں کہ Bluetooth آن ہے",
        "bluetoothScanDescription_3": "3. دستیاب ڈیوائسز تلاش کرنے کے لیے «اسکین کریں» دبائیں اور مطلوبہ Ledger Nano X منتخب کریں",
        "bluetoothScanDescription_3_and": "3. دستیاب ڈیوائسز تلاش کرنے کے لیے «اسکین کریں» دبائیں (ہمیں ڈیوائس کے مقام کے ڈیٹا تک رسائی اور قریبی ڈیوائسز تلاش کرنے کی اجازت درکار ہو گی)",
        "bluetoothScanDescription_4_and": "4. پھر مطلوبہ Ledger Nano X منتخب کریں",
        "openAppVerifyAddress": "منتخب اکاؤنٹ کا پتہ چیک کریں اور ہدایت ملنے پر Ledger کی TON ایپ میں پتے کی تصدیق کریں",
        "devices": "آپ کی ڈیوائسز",
        "connection": "کنکشن",
        "actions": {
            "connect": "Ledger منسلک کریں",
            "selectAccount": "اکاؤنٹ منتخب کریں",
            "account": "اکاؤنٹ نمبر {{account}}",
            "loadAddress": "پتے کی تصدیق کریں",
            "connectHid": "Ledger کو USB سے منسلک کریں",
            "connectBluetooth": "Ledger کو Bluetooth سے منسلک کریں",
            "scanBluetooth": "دوبارہ اسکین کریں",
            "confirmOnLedger": "Ledger پر تصدیق کریں",
            "sending": "ٹرانزیکشن کا انتظار ہے",
            "sent": "ٹرانزیکشن بھیج دی گئی",
            "mainAddress": "مرکزی پتہ",
            "givePermissions": "اجازتیں دیں"
        },
        "confirm": {
            "add": "کیا آپ واقعی یہ ایپ شامل کرنا چاہتے ہیں؟",
            "remove": "کیا آپ واقعی یہ ایپ ہٹانا چاہتے ہیں؟"
        },
        "errors": {
            "bleTitle": "Bluetooth میں خرابی",
            "noDevice": "کوئی ڈیوائس نہیں ملی",
            "appNotOpen": "Ledger پر TON ایپ کھلی نہیں ہے",
            "openApp": "Ledger پر TON ایپ کھولیں",
            "turnOnBluetooth": "Bluetooth آن کر کے دوبارہ کوشش کریں",
            "lostConnection": "Ledger سے کنکشن منقطع ہو گیا",
            "transactionNotFound": "ٹرانزیکشن نہیں ملی",
            "transactionRejected": "ٹرانزیکشن مسترد ہو گئی",
            "transferFailed": "ٹرانسفر ناکام رہا",
            "permissions": "Bluetooth اور مقام تک رسائی دیں",
            "unknown": "نامعلوم خرابی",
            "reboot": "ڈیوائس ری اسٹارٹ کر کے دوبارہ کوشش کریں",
            "turnOnLocation": "لوکیشن سروسز آن کر کے دوبارہ کوشش کریں۔ قریبی ڈیوائسز تلاش کرنے کے لیے یہ ضروری ہیں",
            "locationServicesUnauthorized": "لوکیشن سروسز کی اجازت نہیں ہے",
            "bluetoothScanFailed": "Bluetooth اسکین ناکام رہا",
            "unsafeTransfer": "TON Ledger ایپ میں بلائنڈ سائننگ کی اجازت دیں",
            "userCanceled": "Ledger پر مسترد ہو گیا",
            "updateApp": "Ledger Live میں TON ایپ کو تازہ ترین ورژن پر اپ ڈیٹ کریں",
            "permissionsIos": "Bluetooth تک رسائی دیں"
        },
        "moreAbout": "Ledger کے بارے میں مزید",
        "verifyAddress": {
            "title": "Ledger پر پتے کی تصدیق کریں",
            "message": "اپنی Ledger ڈیوائس پر اس پتے کی تصدیق کریں: ⁦{{address}}⁩",
            "action": "تصدیق کریں",
            "invalidAddressTitle": "پتہ درست نہیں",
            "invalidAddressMessage": "یہ پتہ درست نہیں۔ پتہ چیک کر کے دوبارہ کوشش کریں",
            "failed": "پتے کی تصدیق نہیں ہو سکی",
            "failedMessage": "Ledger دوبارہ منسلک کر کے پھر کوشش کریں",
            "verifying": "Ledger پر منظوری دیں",
            "validAddressTitle": "یہ پتہ درست ہے"
        }
    },
    "devTools": {
        "webView": {
            "domainKey": "ڈومین کلید",
            "createDomainKey": "ڈومین کلید بنائیں",
            "exists": "موجود ہے",
            "missing": "ڈومین کلید موجود نہیں",
            "mainButtonApi": "مرکزی بٹن کا API",
            "statusBarApi": "اسٹیٹس بار کا API",
            "toasterApi": "عارضی اطلاع کا API",
            "queryApi": "کوئری API"
        },
        "logs": {
            "empty": "بھیجنے کے لیے کوئی خرابی نہیں",
            "result": "بھیجی گئیں: {{sent}}، ناکام: {{failed}}",
            "confirmClear": "کیا آپ واقعی محفوظ کی گئی تمام خرابیوں کے ریکارڈ حذف کرنا چاہتے ہیں؟",
            "clear": "تمام خرابیاں صاف کریں",
            "cleared": "تمام خرابیاں صاف ہو گئیں",
            "title": "خرابیوں کے لاگز",
            "stored": "محفوظ شدہ خرابیاں",
            "sending": "بھیجا جا رہا ہے… (⁦{{sent}}/{{total}}⁩)",
            "sendAll": "تمام خرابیاں بھیجیں",
            "refresh": "ریفریش کریں",
            "recent": "حالیہ خرابیاں"
        },
        "storage": {
            "kind": "اسٹوریج کی قسم",
            "ref": "اسٹوریج ریفرنس",
            "key": "اسٹوریج کلید",
            "biometrics": "بایومیٹرک تصدیق کی حالت",
            "unset": "سیٹ نہیں ہے",
            "passcode": "ڈیوائس کے پاس کوڈ کی حالت",
            "check": "کلیدوں کی اسٹوریج کی حالت دوبارہ چیک کریں",
            "local": "WebView کی مقامی اسٹوریج",
            "openHolders": "حالت چیک کرنے کے لیے پہلے Holders اکاؤنٹ کھولیں",
            "object": "LocalStorage آبجیکٹ",
            "readWrite": "LocalStorage میں پڑھنا/لکھنا",
            "size": "LocalStorage کا سائز",
            "count": "کلیدوں کی تعداد",
            "noKeys": "کوئی کلید نہیں"
        },
        "unavailable": "دستیاب نہیں",
        "available": "دستیاب ہے",
        "copyPrivateKeyTitle": "نجی کلید کلپ بورڈ پر کاپی کریں",
        "copyPrivateKeyWarning": "انتباہ! نجی کلید کو کلپ بورڈ پر کاپی کرنا محفوظ نہیں ہے۔ اگر آپ آگے بڑھتے ہیں تو خطرے کے ذمہ دار آپ خود ہوں گے۔ یہ سہولت صرف Phantom والیٹ میں ایکسپورٹ کرنے کے لیے استعمال کریں۔",
        "copySolanaKey": "Solana کی نجی کلید کاپی کریں",
        "clearCache": "کیش صاف کر کے ری سیٹ کریں",
        "storageStatus": "اسٹوریج کی حالت",
        "screenProtector": "اسکرین کا تحفظ",
        "enabled": "فعال",
        "disabled": "غیر فعال",
        "refetchCards": "کارڈز دوبارہ حاصل کریں",
        "refetchStatus": "حالت دوبارہ حاصل کریں",
        "devWebView": "ڈویلپر WebView",
        "exportWallets": "🔐 PGP سے والیٹس ایکسپورٹ کریں",
        "importWallets": "📥 PGP سے والیٹس امپورٹ کریں",
        "openLedgerSignData": "LedgerSignData کھولیں",
        "storeCode": "اسٹور کوڈ",
        "countryCode": "ملکی کوڈ",
        "holdersChat": "Holders کی AI چیٹ",
        "greeting": "السلام علیکم، آپ کیسے ہیں؟",
        "flags": {
            "endpoint": "Whales Connect کا اینڈ پوائنٹ",
            "resetTo": "{{endpoint}} پر ری سیٹ کریں؟",
            "flag": "فلیگ: {{key}}",
            "restart": "تبدیلی لاگو کرنے کے لیے ایپ دوبارہ چلائیں۔",
            "reset": "ری سیٹ کریں",
            "defaultValue": "{{value}} (ڈیفالٹ)",
            "prompt": "ڈیفالٹ: {{endpoint}}۔ ڈیفالٹ بحال کرنے کے لیے خالی چھوڑیں۔"
        },
        "ledger": {
            "notConnected": "منسلک نہیں",
            "title": "Ledger سے ایپ کے ڈیٹا پر دستخط کریں",
            "dataCell": "ڈیٹا سیل (Base64)",
            "extCell": "ایکسٹینشن سیل (Base64)",
            "request": "درخواست",
            "signature": "دستخط",
            "cell": "سیل",
            "timestamp": "ٹائم اسٹیمپ"
        },
        "pgp": {
            "noWallet": "کوئی والیٹ منتخب نہیں",
            "enterKey": "وصول کنندہ کی عوامی PGP کلید درج کریں",
            "invalidKey": "عوامی PGP کلید کا فارمیٹ درست نہیں",
            "encrypted": "انکرپشن کامیاب رہی!",
            "encryptFailed": "والیٹ انکرپٹ نہیں ہو سکا",
            "exportTitle": "PGP ایکسپورٹ",
            "exportHint": "موجودہ والیٹ کا بازیابی کا جملہ PGP سے انکرپٹ کریں۔ انکرپٹ شدہ بیک اپ بنانے کے لیے وصول کنندہ کی عوامی کلید درج کریں۔",
            "wallet": "ایکسپورٹ کے لیے والیٹ",
            "recipientKey": "وصول کنندہ کی عوامی PGP کلید",
            "encrypting": "انکرپٹ ہو رہا ہے…",
            "encrypt": "🔐 انکرپٹ کریں",
            "message": "انکرپٹ شدہ پیغام",
            "sendHint": "کاپی کرنے کے لیے ٹیپ کریں۔ یہ انکرپٹ شدہ پیغام وصول کنندہ کو بھیجیں۔",
            "loadFailed": "PGP کلیدوں کا جوڑا لوڈ نہیں ہو سکا",
            "created": "PGP کلیدوں کا جوڑا بن گیا!",
            "createFailed": "PGP کلیدوں کا جوڑا نہیں بن سکا",
            "paste": "انکرپٹ شدہ پیغام پیسٹ کریں",
            "missingKeys": "کلیدوں کا جوڑا دستیاب نہیں۔ ایک جوڑا لوڈ کریں یا بنائیں۔",
            "invalidMessage": "PGP سے انکرپٹ شدہ پیغام کا فارمیٹ درست نہیں",
            "walletMissing": "ڈی کرپٹ شدہ ڈیٹا میں کوئی والیٹ نہیں ملا",
            "invalidPhrase": "انکرپٹ شدہ ڈیٹا میں بازیابی کا جملہ درست نہیں",
            "alreadyExists": "والیٹ کے دونوں ورژن پہلے سے موجود ہیں",
            "imported": "والیٹ «{{name}}» امپورٹ ہو گیا",
            "decryptFailed": "پیغام ڈی کرپٹ نہیں ہو سکا۔ یقینی بنائیں کہ پیغام آپ کی عوامی کلید سے انکرپٹ کیا گیا تھا۔",
            "importTitle": "PGP امپورٹ",
            "importHint": "PGP سے انکرپٹ شدہ بیک اپ سے والیٹ امپورٹ کریں۔ بھیجنے والے کو اپنی عوامی کلید دیں، پھر نیچے انکرپٹ شدہ پیغام پیسٹ کریں۔",
            "publicKey": "آپ کی عوامی کلید",
            "noKeypair": "آپ کے پاس ابھی PGP کلیدوں کا جوڑا نہیں۔ والیٹ کے انکرپٹ شدہ بیک اپ وصول کرنے کے لیے ایک جوڑا بنائیں۔",
            "creating": "بن رہا ہے…",
            "create": "🔐 PGP کلیدوں کا جوڑا بنائیں",
            "unlockHint": "آپ کی PGP کلیدوں کا جوڑا محفوظ طریقے سے رکھا گیا ہے۔ عوامی کلید دیکھنے کے لیے ان لاک کریں۔",
            "unlock": "🔓 PGP کلیدوں کا جوڑا ان لاک کریں",
            "share": "یہ کلید بھیجنے والے کو دیں تاکہ وہ آپ کے لیے بیک اپ انکرپٹ کر سکے۔",
            "copyPublic": "📋 عوامی کلید کاپی کریں",
            "pasteHint": "موصول ہونے والا انکرپٹ شدہ پیغام پیسٹ کریں۔",
            "importing": "امپورٹ ہو رہا ہے…",
            "importWallet": "📥 والیٹ امپورٹ کریں",
            "complete": "✅ امپورٹ مکمل ہو گیا"
        },
        "switchNetwork": "نیٹ ورک",
        "switchNetworkAlertTitle": "{{network}} نیٹ ورک پر منتقل ہو رہے ہیں",
        "switchNetworkAlertMessage": "کیا آپ واقعی نیٹ ورک تبدیل کرنا چاہتے ہیں؟",
        "switchNetworkAlertAction": "تبدیل کریں",
        "copySeed": "بازیابی کا جملہ کاپی کریں",
        "copySeedAlertTitle": "کیا 24 الفاظ پر مشتمل بازیابی کا جملہ کلپ بورڈ پر کاپی کریں؟",
        "copySeedAlertMessage": "انتباہ! 24 الفاظ پر مشتمل بازیابی کا جملہ کلپ بورڈ پر کاپی کرنا محفوظ نہیں ہے۔ اگر آپ آگے بڑھتے ہیں تو خطرے کے ذمہ دار آپ خود ہوں گے۔",
        "copySeedAlertAction": "کاپی کریں",
        "holdersOfflineApp": "Holders آف لائن ایپ"
    },
    "wallets": {
        "choose_versions": "شامل کرنے کے لیے والیٹس منتخب کریں",
        "noVersionTitle": "ورژن منتخب کریں",
        "noVersionDescription": "والیٹ کا ورژن منتخب نہیں",
        "switchToAlertTitle": "{{wallet}} پر منتقل ہو رہے ہیں",
        "switchToAlertMessage": "کیا آپ واقعی والیٹ تبدیل کرنا چاہتے ہیں؟",
        "switchToAlertAction": "تبدیل کریں",
        "addNewTitle": "والیٹ شامل کریں",
        "addNewAlertTitle": "نیا والیٹ شامل ہو رہا ہے",
        "addNewAlertMessage": "کیا آپ واقعی نیا والیٹ شامل کرنا چاہتے ہیں؟",
        "addNewAlertAction": "شامل کریں",
        "alreadyExistsAlertTitle": "والیٹ پہلے سے موجود ہے",
        "alreadyExistsAlertMessage": "اس پتے والا والیٹ پہلے سے موجود ہے",
        "settings": {
            "changeAvatar": "اوتار بدلیں",
            "selectAvatarTitle": "تصویر",
            "selectColorTitle": "پس منظر کا رنگ"
        }
    },
    "webView": {
        "errorWithCode": "خرابی {{code}}: {{error}}",
        "checkInternetAndReload": "انٹرنیٹ کنکشن چیک کر کے صفحہ دوبارہ لوڈ کریں",
        "contactSupportOrTryToReload": "سپورٹ سے رابطہ کریں یا صفحہ دوبارہ لوڈ کریں",
        "contactSupport": "سپورٹ سے رابطہ کریں"
    },
    "appAuth": {
        "description": "ایپ میں لاگ ان جاری رکھنے کے لیے"
    },
    "screenCapture": {
        "title": "واہ، اچھا اسکرین شاٹ ہے، مگر یہ محفوظ نہیں",
        "description": "ہم سختی سے مشورہ دیتے ہیں کہ بازیابی کے جملے کی ڈیجیٹل نقل بغیر انکرپشن کے نہ رکھیں۔ اس میں کمپیوٹر یا آن لائن اکاؤنٹ میں محفوظ کرنا اور اسکرین شاٹ لینا بھی شامل ہے۔",
        "action": "ٹھیک ہے، مجھے خطرہ قبول ہے"
    },
    "onboarding": {
        "avatar": "یہاں آپ والیٹ کا اوتار اور نام بدل سکتے ہیں",
        "wallet": "یہاں نیا والیٹ شامل کر سکتے ہیں یا اپنے والیٹس کے درمیان سوئچ کر سکتے ہیں",
        "price": "یہاں بنیادی کرنسی بدل سکتے ہیں"
    },
    "newAddressFormat": {
        "title": "پتے کا فارمیٹ",
        "fragmentTitle": "پتے کی نئی قسم",
        "learnMore": "نئے پتوں کے بارے میں مزید",
        "shortDescription": "پتوں کی اپ ڈیٹ سے TON بلاک چین مزید محفوظ اور مستحکم ہو گی۔ پرانے پتے پر بھیجے گئے تمام اثاثے آپ کے والیٹ میں آتے رہیں گے۔",
        "description_0_0": "حال ہی میں TON نے ",
        "description_0_link": "اس اپ ڈیٹ کا اعلان کیا",
        "description_0_1": " جو پتوں سے متعلق ہے اور تمام والیٹس سے اس کی معاونت کی درخواست کی۔",
        "title_1": "کیوں؟",
        "description_1": "اس اپ ڈیٹ سے ڈویلپرز والیٹ اور کنٹریکٹ کے پتوں میں فرق کر سکتے ہیں اور ٹرانزیکشن بھیجتے وقت غلطیوں سے بچ سکتے ہیں۔",
        "title_2": "آپ کو کیا کرنا ہے؟",
        "description_2": "پچھلی اسکرین پر بٹن دبائیں اور ہمیں ایپ میں تمام پتے نئے فارمیٹ میں دکھانے کی اجازت دیں۔ ترتیبات میں پرانے فارمیٹ پر واپس جا سکتے ہیں۔",
        "title_3": "پرانے پتے کا کیا ہو گا؟",
        "description_3": "پرانے پتے پر بھیجے گئے تمام GRAM، ٹوکنز، NFT اور دیگر اثاثے آپ کے والیٹ میں آتے رہیں گے۔",
        "description_4": "اپ گریڈ کی تکنیکی تفصیلات یہاں دیکھیں:",
        "action": "{{format}} استعمال کریں",
        "oldAddress": "پرانا پتہ",
        "newAddress": "نیا پتہ",
        "bannerTitle": "اپنا پتہ اپ ڈیٹ کریں",
        "bannerDescription": "EQ سے UQ تک"
    },
    "changelly": {
        "title": "Changelly کرپٹو کرنسی کے فوری تبادلے کی سروس ہے جو آپ کے فنڈز اپنی تحویل میں نہیں رکھتی",
        "description": "آپ Changelly کی سروس استعمال کرنے والے ہیں، جسے ایک آزاد فریق چلاتا ہے جس کا Tonhub سے کوئی تعلق نہیں۔\nجاری رکھنے کے لیے استعمال کی شرائط اور رازداری کی پالیسی سے اتفاق ضروری ہے",
        "dontShowTitle": "Changelly کے لیے دوبارہ نہ دکھائیں",
        "bannerTitle": "USDC ڈپازٹس",
        "bannerDescription": "Tron، Solana، Ethereum اور Polygon دستیاب ہیں!",
        "tonhubBannerTitle": "Tonhub میں Changelly!",
        "tonhubBannerDescription": "دیگر بلاک چینز سے جمع کریں",
        "minimumAmount": "کم از کم رقم: ⁦{{amount}}⁩",
        "maximumAmount": "زیادہ سے زیادہ رقم: ⁦{{amount}}⁩"
    },
    "order": {
        "enterAmount": "ٹرانسفر کی رقم درج کریں",
        "give": "دیں",
        "get": "لیں",
        "exchangeRate": "شرح تبادلہ",
        "networkServiceFee": "نیٹ ورک اور سروس فیس",
        "serviceFee": "سروس فیس",
        "poweredBy": "فراہم کنندہ:",
        "continue": "جاری رکھیں",
        "sendToDeposit": "ڈپازٹ کے پتے پر {{currency}} بھیجیں",
        "waitingTransfer": "ٹرانسفر کا انتظار ہے…",
        "amount": "رقم",
        "address": "پتہ",
        "network": "نیٹ ورک",
        "youSend": "آپ بھیجیں گے",
        "wallet": "والیٹ",
        "youGet": "آپ کو ملے گا",
        "closeOrder": "آرڈر بند کریں",
        "deposit": "جمع کریں",
        "underReview": "جائزہ جاری ہے",
        "reviewDescription": "Changelly آپ کے ٹرانسفر کا جائزہ لے رہا ہے۔ براہِ کرم انتظار کریں اور دوبارہ رقم نہ بھیجیں۔",
        "waitingForTransfer": "ٹرانسفر کا انتظار ہے",
        "chooseCrypto": "کرپٹو منتخب کریں",
        "chooseAsset": "جو اثاثہ وصول کرنا چاہتے ہیں وہ منتخب کریں:",
        "orderCloseTitle": "کیا آپ واقعی یہ آرڈر بند کرنا چاہتے ہیں؟",
        "orderCloseDescription": "آرڈر بند ہونے پر دیے گئے پتے پر پہلے سے بھیجی گئی تمام رقم ہمیشہ کے لیے ضائع ہو جائے گی اور واپس نہیں مل سکے گی۔\n\nکوئی مسئلہ یا سوال ہو تو ہماری سپورٹ ٹیم سے رابطہ کریں۔",
        "orderCloseConfirm": "ہاں، مجھے آرڈر بند کرنا منظور ہے",
        "contactSupport": "سپورٹ سے رابطہ کریں",
        "info": {
            "title": {
                "pending": "جمع کرائی گئی رقم راستے میں ہے",
                "success": "رقم کامیابی سے جمع ہو گئی",
                "failure": "رقم جمع نہیں ہو سکی"
            },
            "description": {
                "pending": "ادائیگی موصول ہو گئی۔ بیلنس میں رقم شامل ہونے میں 5 منٹ سے 10 گھنٹے لگیں گے۔",
                "success": "کرپٹو آپ کے اکاؤنٹ میں ہے",
                "failure": "ادائیگی ناکام ہو گئی۔ سپورٹ سے رابطہ کریں۔"
            },
            "notifications": {
                "amountCopiedSuccess": "رقم کاپی ہو گئی",
                "payAddressCopiedSuccess": "پتہ کاپی ہو گیا",
                "orderClosedSuccess": "آرڈر بند ہو گیا"
            },
            "status": {
                "pending": "راستے میں ہے",
                "success": "ادائیگی کامیاب رہی",
                "failure": "ادائیگی ناکام ہو گئی"
            }
        }
    },
    "w5": {
        "banner": {
            "title": "W5 والیٹ شامل کریں",
            "description": "GRAM میں گیس فیس ادا کیے بغیر USDT بھیجیں"
        },
        "update": {
            "title": "والیٹ کو W5 پر اپ ڈیٹ کریں",
            "subtitle_1": "GRAM میں گیس فیس ادا کیے بغیر USDT بھیجیں",
            "description_1": "اب USDT بھیجنے کے لیے GRAM کی ضرورت نہیں ہے۔ لین دین کی فیس آپ کے ٹوکن بیلنس سے ادا کی جا سکتی ہے۔",
            "subtitle_2": "فیس بچائیں",
            "description_2": "W5 سے ایک ہی ٹرانزیکشن میں کارروائیوں کی تعداد 60 گنا بڑھائی جا سکتی ہے اور فیس میں نمایاں بچت ہوتی ہے۔",
            "subtitle_3": "آپ کا بازیابی کا جملہ تبدیل نہیں ہوا",
            "description_3": "V4 اور W5 والیٹس کا بازیابی کا جملہ ایک ہی ہے۔ ہوم اسکرین کے اوپر مطلوبہ پتہ منتخب کر کے کسی بھی وقت ورژن بدل سکتے ہیں۔",
            "switch_button": "W5 پر سوئچ کریں"
        },
        "gaslessInfo": "یہ ٹوکن بھیجتے وقت گیس فیس ادا کرنے کے لیے GRAM کی ضرورت نہیں ہے۔ فیس براہ راست آپ کے ٹوکن بیلنس سے کاٹی جائے گی۔"
    },
    "browser": {
        "suggestions": {
            "tonviewer": "Tonviewer کا TON ایکسپلورر: بلاک چین کا تجزیہ",
            "stonFi": "STON.fi — TON بلاک چین کے لیے AMM پر مبنی ڈی سینٹرلائزڈ ایکسچینج",
            "domains": "⁦.ton⁩ ڈومین خریدیں",
            "cryptoBlog": "Crypto Penetration بلاگ 🔩",
            "getgems": "Getgems — TON پر NFT مارکیٹ"
        },
        "listings": {
            "categories": {
                "other": "دیگر",
                "exchange": "ایکسچینجز",
                "defi": "DeFi",
                "nft": "NFT",
                "games": "گیمز",
                "social": "سوشل",
                "utils": "ٹولز",
                "services": "خدمات"
            },
            "title": "آپ کے لیے"
        },
        "refresh": "دوبارہ لوڈ کریں",
        "back": "واپس",
        "forward": "آگے",
        "share": "شیئر کریں",
        "search": {
            "placeholder": "تلاش کریں",
            "invalidUrl": "URL درست نہیں",
            "urlNotReachable": "URL تک رسائی نہیں",
            "suggestions": {
                "web": "{{engine}} میں تلاش کریں",
                "ddg": "DuckDuckGo",
                "google": "Google"
            }
        },
        "alertModal": {
            "message": "آپ کسی تیسرے فریق کی ویب ایپ کھولنے والے ہیں۔ ہم ایسی ایپس کے مواد یا سیکیورٹی کے ذمہ دار نہیں ہیں۔",
            "action": "کھولیں"
        }
    },
    "swap": {
        "title": "DeDust.io — The Open Network پر AMM پر مبنی ڈی سینٹرلائزڈ ایکسچینج",
        "description": "آپ DeDust.io کی سروس استعمال کرنے والے ہیں، جسے ایک آزاد فریق چلاتا ہے جس کا Tonhub سے کوئی تعلق نہیں۔\nجاری رکھنے کے لیے استعمال کی شرائط اور رازداری کی پالیسی سے اتفاق ضروری ہے",
        "termsAndPrivacy": "میں نے یہ پڑھ لیا ہے اور قبول کرتا ہوں: ",
        "dontShowTitle": "DeDust.io کے لیے دوبارہ نہ دکھائیں"
    },
    "mandatoryAuth": {
        "title": "اپنا بیک اپ چیک کریں",
        "description": "والیٹ کھولتے وقت تصدیق فعال کریں۔ اس سے بینک کارڈ کی تفصیلات محفوظ رکھنے میں مدد ملے گی۔",
        "alert": "والیٹ کی ترتیبات میں «سیکیورٹی» کے حصے سے 24 خفیہ الفاظ لکھ لیں۔ فون گم ہونے یا PIN بھول جانے پر ان سے رسائی بحال کرنے میں مدد ملے گی۔",
        "confirmDescription": "میں نے والیٹ کے 24 خفیہ الفاظ لکھ کر محفوظ جگہ رکھ لیے ہیں",
        "action": "فعال کریں",
        "settingsDescription": "ایپ میں بینکاری کی مصنوعات دکھائی جاتی ہیں، اس لیے تصدیق کی درخواست ضروری ہے۔ تصدیق فعال ہونے تک حساس ڈیٹا پوشیدہ رہے گا"
    },
    "update": {
        "callToAction": "Tonhub اپ ڈیٹ کریں",
        "forceTitle": "اپ ڈیٹ درکار ہے",
        "forceDescription": "Tonhub کے اس ورژن کی سپورٹ ختم ہو گئی ہے۔ جاری رکھنے کے لیے ایپ اپ ڈیٹ کریں۔",
        "forceSupport": "سپورٹ سے رابطہ کریں"
    },
    "savings": {
        "ton": "GRAM بچت اکاؤنٹ",
        "usdt": "USDT بچت اکاؤنٹ",
        "general": "{{symbol}} بچت اکاؤنٹ"
    },
    "spending": {
        "ton": "GRAM ادائیگی اکاؤنٹ",
        "usdt": "USDT ادائیگی اکاؤنٹ",
        "general": "{{symbol}} ادائیگی اکاؤنٹ"
    },
    "solana": {
        "instructions": {
            "createAssociatedTokenAccount": "ATA بنائیں",
            "unknown": "نامعلوم ہدایت",
            "systemTransfer": "SOL ٹرانسفر",
            "createAccount": "اکاؤنٹ بنائیں",
            "tokenTransfer": "ٹوکن ٹرانسفر",
            "depositCard": "اکاؤنٹ میں ڈپازٹ",
            "closeCard": "کارڈ بند کریں",
            "updateCardLimits": "کارڈ کی حدود اپ ڈیٹ کریں",
            "executeWithdrawal": "رقم نکالنے کی کارروائی کریں",
            "cancelWithdrawal": "رقم نکالنا منسوخ کریں",
            "allocateWithdrawals": "رقم نکالنے کی درخواستیں مختص کریں",
            "deleteCard": "کارڈ حذف کریں",
            "updateCardStateV2": "کارڈ کی حالت اپ ڈیٹ کریں",
            "createRoot": "روٹ بنائیں",
            "issueCard": "کارڈ جاری کریں",
            "refund": "رقم کی واپسی",
            "syncCardBalance": "کارڈ کا بیلنس سنک کریں",
            "updateCardState": "کارڈ کی حالت اپ ڈیٹ کریں",
            "withdrawFromTreasure": "خزانے سے رقم نکالیں",
            "addToWhitelist": "منظور شدہ فہرست میں شامل کریں",
            "removeFromWhitelist": "منظور شدہ فہرست سے ہٹائیں",
            "resetWhitelist": "منظور شدہ فہرست ری سیٹ کریں",
            "changeController": "کنٹرولر بدلیں",
            "changeGracefulPeriod": "رعایتی مدت تبدیل کریں",
            "assignNewTreasureAuthority": "خزانے کا نیا نگران مقرر کریں",
            "setSupportAuthority": "سپورٹ کا مجاز نمائندہ مقرر کریں",
            "setWithdrawalConfig": "رقم نکالنے کی ترتیبات طے کریں",
            "fixIncorrectDeposit": "غلط ڈپازٹ درست کریں",
            "instruction-12": "ٹرانسفر"
        },
        "banner": {
            "title": "اب Solana دستیاب ہے",
            "description": "SOL اور USDC وصول کریں، رکھیں اور بھیجیں"
        }
    },
    "iban": {
        "banner": {
            "title": "IBAN کے ذریعے ڈپازٹس",
            "description": "قبل از وقت رسائی حاصل کریں"
        }
    },
    "walletRequests": {
        "title": "کوئی آپ کو رقم بھیجنا چاہتا ہے۔ تصدیق کریں کہ یہ آپ کا پتہ ہے",
        "description": "اگر اس پتے کا مالک Tonhub استعمال کرتا ہے تو آپ اس سے تصدیق کی درخواست کر سکتے ہیں کہ پتہ درست ہے اور اسی کا ہے",
        "request": "تصدیق کی درخواست دیں",
        "confirmed": "پتے کی تصدیق ہو گئی!",
        "declined": "درخواست مسترد ہو گئی",
        "expired": "درخواست کی میعاد ختم ہو گئی",
        "pending": "تصدیق کا انتظار ہے…"
    },
    "aiChat": {
        "title": "AI معاون",
        "sessionId": "سیشن",
        "connecting": "کنکشن بن رہا ہے…",
        "noConnection": "کنکشن نہیں ہے",
        "welcomeTitle": "AI چیٹ میں خوش آمدید!",
        "welcomeSubtitle": "اپنے اخراجات کے بارے میں پوچھیں یا مشورہ لیں",
        "placeholder": "پیغام لکھیں…",
        "characterCount": "⁦{{count}}/1000⁩",
        "recoveringRequest": "درخواست بحال ہو رہی ہے…",
        "clearHistory": "ہسٹری صاف کریں",
        "reconnect": "دوبارہ منسلک کریں",
        "messageTooLong": "پیغام بہت طویل ہے۔ زیادہ سے زیادہ 1000 حروف کی اجازت ہے۔",
        "notConnected": "چیٹ سرور سے کنکشن نہیں ہے",
        "loadingProfile": "پروفائل لوڈ ہو رہی ہے…",
        "profileNotAvailable": "پروفائل دستیاب نہیں۔ اپنا Holders اکاؤنٹ چیک کریں۔",
        "errors": {
            "certificateError": "سرٹیفکیٹ کی توثیق ناکام رہی۔ سرور کی SSL ترتیبات چیک کریں۔",
            "connectionError": "WebSocket کنکشن میں خرابی",
            "sessionNotFound": "سیشن نہیں ملا",
            "invalidUserId": "صارف کی ID کا فارمیٹ درست نہیں"
        },
        "initMessage": {
            "holdersTx": "اس ٹرانزیکشن کے بارے میں مزید بتائیں: {{tx}}"
        },
        "banner": {
            "title": "ذہین مالیاتی انتظام",
            "description": "اپنے اخراجات سمجھنے کے بہتر طریقے"
        },
        "tx": {
            "transaction": "{{type}} ٹرانزیکشن",
            "categories": {
                "any": "کوئی بھی",
                "culture": "ثقافت",
                "entertainment": "تفریح",
                "finance": "مالیات",
                "groceries": "راشن",
                "health_and_beauty": "صحت اور خوبصورتی",
                "home_and_utilities": "گھر اور یوٹیلیٹی بل",
                "professional_services": "پیشہ ورانہ خدمات",
                "public_administrations": "سرکاری ادارے",
                "restaurants": "ریستوران",
                "shopping": "خریداری",
                "software": "سافٹ ویئر",
                "transport": "آمدورفت",
                "travel": "سفر",
                "withdrawal": "رقم نکالنا",
                "purchase": "خریداری",
                "general": "عمومی",
                "purchase_reversal": "واپس کی گئی رقوم",
                "deposit": "ڈپازٹ",
                "other": "سسٹم"
            }
        }
    }
};

export default schema;
