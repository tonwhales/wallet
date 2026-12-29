import type { DraftSchema } from "./drafts";

const schema: DraftSchema = {
    "lang": "ar",
    "common": {
        "testnetOnly": "خدمة {{service}} متاحة على شبكة الاختبار فقط",
        "mainnetOnly": "خدمة {{service}} متاحة على الشبكة الرئيسية فقط",
        "and": "و",
        "accept": "قبول",
        "start": "بدء",
        "continue": "متابعة",
        "continueAnyway": "المتابعة على أي حال",
        "back": "رجوع",
        "logout": "تسجيل الخروج",
        "logoutFrom": "تسجيل الخروج من {{name}}",
        "cancel": "إلغاء",
        "balance": "الرصيد",
        "totalBalance": "إجمالي الرصيد",
        "walletAddress": "عنوان المحفظة",
        "recipientAddress": "عنوان المستلم",
        "recipient": "المستلم",
        "copy": "نسخ",
        "copiedAlert": "تم النسخ إلى الحافظة",
        "copied": "تم النسخ",
        "share": "مشاركة",
        "send": "إرسال",
        "yes": "نعم",
        "no": "لا",
        "amount": "المبلغ",
        "today": "اليوم",
        "yesterday": "أمس",
        "comment": "تعليق",
        "products": "المنتجات",
        "confirm": "تأكيد",
        "soon": "قريبًا",
        "in": "بعد",
        "max": "الحد الأقصى",
        "close": "إغلاق",
        "delete": "حذف",
        "apply": "تطبيق",
        "domainOrAddress": "عنوان المحفظة أو اسم النطاق",
        "domainOrAddressOrContact": "العنوان أو النطاق أو الاسم",
        "domain": "النطاق",
        "search": "بحث",
        "termsOfService": "شروط الخدمة",
        "privacyPolicy": "سياسة الخصوصية",
        "apy": "APY",
        "tx": "المعاملة",
        "add": "إضافة",
        "connect": "اتصال",
        "gotIt": "فهمت",
        "error": "خطأ",
        "wallet": "المحفظة",
        "wallets": "المحافظ",
        "cards": "البطاقات",
        "later": "لاحقًا",
        "select": "اختيار",
        "show": "إظهار",
        "hide": "إخفاء",
        "showAll": "إظهار الكل",
        "hideAll": "إخفاء الكل",
        "done": "تم",
        "mainWallet": "المحفظة الرئيسية",
        "walletName": "اسم المحفظة",
        "from": "من",
        "to": "إلى",
        "transaction": "المعاملة",
        "somethingWentWrong": "حدث خطأ ما",
        "checkInternetConnection": "تحقق من اتصالك بالإنترنت",
        "reload": "إعادة التحميل",
        "errorOccurred": "حدث خطأ: {{error}}",
        "recent": "الأخيرة",
        "ok": "حسنًا",
        "attention": "تنبيه",
        "save": "حفظ",
        "assets": "الأصول",
        "message": "الرسالة",
        "messages": "الرسائل",
        "airdrop": "توزيع مجاني",
        "myWallets": "محافظي",
        "showMore": "عرض المزيد",
        "balances": "الأرصدة",
        "loading": "جارٍ التحميل…",
        "notFound": "لم يتم العثور على نتائج",
        "unverified": "غير موثّق",
        "addressBook": "دفتر العناوين",
        "gasless": "دفع الرسوم بالرمز",
        "address": "العنوان",
        "poolAddress": "عنوان المجمّع",
        "currencyChanged": "تم تغيير العملة",
        "required": "مطلوب",
        "operation": "العملية",
        "description": "الوصف",
        "openSettings": "فتح الإعدادات",
        "exchanges": "منصات التداول",
        "directDepositAddress": "عنوان الإيداع المباشر",
        "goBackTo": "العودة إلى {{name}}",
        "viewIn": "عرض في {{name}}",
        "moreAbout": "المزيد عن {{name}}"
    },
    "syncStatus": {
        "connecting": "جارٍ الاتصال",
        "updating": "جارٍ التحديث",
        "online": "متصل"
    },
    "home": {
        "home": "الرئيسية",
        "history": "السجل",
        "browser": "المتصفح",
        "settings": "الإعدادات"
    },
    "settings": {
        "version": "الإصدار {{version}}",
        "title": "المزيد",
        "backupKeys": "نسخ المحفظة احتياطيًا",
        "holdersAccounts": "حسابات الإنفاق",
        "migrateOldWallets": "نقل المحافظ القديمة",
        "termsOfService": "شروط الخدمة",
        "privacyPolicy": "سياسة الخصوصية",
        "developerTools": "أدوات المطوّرين",
        "spamFilter": "فلتر المعاملات المزعجة",
        "primaryCurrency": "العملة الرئيسية",
        "experimental": "ميزات تجريبية",
        "support": {
            "title": "الدعم",
            "telegram": "Telegram",
            "form": "نموذج الدعم",
            "holders": "البطاقة والحسابات المصرفية",
            "tonhub": "Tonhub"
        },
        "telegram": "اشترك في قناتنا على Telegram",
        "rateApp": "تقييم التطبيق",
        "deleteAccount": "حذف الحساب",
        "theme": "المظهر",
        "searchEngine": "محرك البحث",
        "deleteWallet": "حذف المحفظة",
        "deleteWalletWithName": "حذف المحفظة «{{name}}»",
        "disconnectWallet": "فصل المحفظة",
        "disconnectWalletWithName": "فصل المحفظة «{{name}}»",
        "language": "اللغة"
    },
    "walletImportSelector": {
        "description": "أدخل عبارة الاسترداد أو وصّل جهاز Ledger بأمان",
        "title": "استيراد محفظة",
        "seed": "أدخل كلمات الاسترداد"
    },
    "ledgerOnboarding": {
        "title": "إعدادات الأمان",
        "description": "قبل توصيل جهاز Ledger، سننشئ محفظة إضافية لإكمال إعدادات الأمان.",
        "button": "إنشاء محفظة"
    },
    "theme": {
        "title": "المظهر",
        "light": "فاتح",
        "dark": "داكن",
        "system": "حسب النظام"
    },
    "wallet": {
        "sync": "جارٍ تنزيل بيانات المحفظة",
        "balanceTitle": "رصيد Gram",
        "owner": "المالك",
        "mainAccount": "الحساب الرئيسي",
        "actions": {
            "receive": "استلام",
            "send": "إرسال",
            "buy": "شراء",
            "swap": "مبادلة",
            "deposit": "إيداع",
            "payments": "المدفوعات",
            "scan": "مسح ضوئي"
        },
        "empty": {
            "message": "ليس لديك أي معاملات",
            "receive": "استلام GRAM",
            "description": "أجرِ معاملتك الأولى"
        },
        "pendingTransactions": "المعاملات المعلّقة"
    },
    "transactions": {
        "title": "المعاملات",
        "history": "السجل",
        "filter": {
            "holders": "البطاقات",
            "ton": "معاملات المحفظة",
            "any": "الكل",
            "type": "النوع",
            "accounts": "الإنفاق"
        }
    },
    "tx": {
        "sending": "جارٍ الإرسال",
        "sent": "تم الإرسال",
        "received": "تم الاستلام",
        "bounced": "أُعيدت إلى المرسل",
        "tokenTransfer": "تحويل رموز",
        "airdrop": "توزيع مجاني",
        "tokenMint": "سكّ رموز",
        "failed": "فشلت",
        "timeout": "انتهت المهلة",
        "batch": "مجموعة معاملات"
    },
    "txPreview": {
        "sendAgain": "إعادة الإرسال",
        "blockchainFee": "رسوم الشبكة",
        "blockchainFeeDescription": "تُعرف هذه الرسوم أيضًا برسوم الغاز، وهي ضرورية لمعالجة المعاملة على سلسلة الكتل. يتوقف مقدارها على حجم العمل الذي يحتاج إليه المدقّقون لإدراج المعاملة في الكتلة."
    },
    "receive": {
        "title": "استلام",
        "subtitleTon": "لا ترسل إلى هذا العنوان إلا عملة Gram والرموز على شبكة TON، وإلا فقد تفقد أموالك.",
        "subtitleSolana": "لا ترسل إلى هذا العنوان إلا عملة SOL ورموز SPL على شبكة Solana، وإلا فقد تفقد أموالك.",
        "share": {
            "title": "عنواني في Tonhub",
            "button": "مشاركة التفاصيل",
            "error": "تعذّرت مشاركة العنوان. حاول مجددًا أو تواصل مع الدعم."
        },
        "holdersJettonWarning": "أرسل {{symbol}} فقط إلى هذا العنوان. إذا أرسلت أي رمز آخر، فستفقده.",
        "assets": "الرموز والحسابات",
        "fromExchange": "الإيداع من منصة تداول",
        "fromAnotherWallet": "إيداع من محفظة أخرى",
        "otherCoins": "رموز أخرى",
        "deposit": "الإيداع في"
    },
    "transfer": {
        "title": "إرسال",
        "titleAction": "الإجراء",
        "confirm": "هل أنت متأكد من رغبتك في المتابعة؟",
        "error": {
            "invalidAddress": "العنوان غير صالح",
            "invalidAddressMessage": "تحقق من عنوان المستلم",
            "invalidAmount": "المبلغ غير صالح",
            "invalidDomain": "اسم النطاق غير صالح",
            "invalidDomainString": "يجب أن يتراوح طول اسم النطاق بين 4 و126 حرفًا. يُسمح بالأحرف اللاتينية (a-z) والأرقام (0-9) والشرطة (-). لا يجوز أن يبدأ الاسم بشرطة أو ينتهي بها.",
            "sendingToYourself": "لا يمكنك إرسال العملات إلى نفسك",
            "zeroCoins": "لا يمكنك إرسال مبلغ يساوي صفرًا",
            "zeroCoinsAlert": "تحاول إرسال مبلغ يساوي صفرًا",
            "notEnoughCoins": "رصيدك غير كافٍ",
            "addressIsForTestnet": "هذا العنوان مخصّص لشبكة الاختبار",
            "addressCantReceive": "لا يمكن لهذا العنوان استلام العملات",
            "addressIsNotActive": "لا يوجد سجل معاملات لهذه المحفظة",
            "addressIsNotActiveDescription": "هذا يعني أنه لم تُجرَ أي معاملات من عنوان هذه المحفظة",
            "invalidTransaction": "المعاملة غير صالحة",
            "invalidTransactionMessage": "تحقق من تفاصيل المعاملة",
            "memoRequired": "أضف ملاحظة أو وسمًا (Memo/Tag) حتى لا تفقد أموالك",
            "holdersMemoRequired": "تعليق/MEMO",
            "memoChange": "تغيير الملاحظة أو الوسم إلى «{{memo}}»",
            "statusUnknown": "حالة المعاملة غير معروفة. تحقّق من سجل محفظتك قبل إعادة المحاولة لتجنّب الدفع مرتين.",
            "gaslessFailed": "تعذّر إرسال المعاملة",
            "gaslessFailedMessage": "حاول مجددًا أو تواصل مع الدعم",
            "gaslessFailedEstimate": "تعذّر تقدير الرسوم. حاول لاحقًا أو تواصل مع الدعم.",
            "gaslessCooldown": "يمكنك دفع رسوم الغاز بالرمز مرة واحدة فقط كل بضع دقائق. انتظر أو ادفع رسوم المعاملة بعملة GRAM.",
            "gaslessCooldownTitle": "انتظر بضع دقائق قبل إجراء المعاملة التالية",
            "gaslessCooldownWait": "سأنتظر",
            "gaslessCooldownPayTon": "دفع رسوم الغاز بعملة GRAM",
            "gaslessNotEnoughFunds": "الرصيد غير كافٍ",
            "gaslessNotEnoughFundsMessage": "عند دفع الرسوم بالرمز، يتجاوز مبلغ التحويل مع الرسوم رصيدك. حاول إرسال مبلغ أقل أو تواصل مع الدعم.",
            "gaslessTryLater": "حاول لاحقًا",
            "gaslessTryLaterMessage": "يمكنك المحاولة لاحقًا أو التواصل مع الدعم",
            "gaslessNotEnoughCoins": "يتطلب الإرسال رسومًا قدرها ⁦{{fee}}⁩. ينقصك ⁦{{missing}}⁩.",
            "notEnoughJettons": "رصيد {{symbol}} غير كافٍ",
            "jettonChange": "لا يقبل المستلم إلا تحويلات {{symbol}}. غيّر المستلم أو عملة التحويل.",
            "ledgerErrorConnectionTitle": "جهاز Ledger غير متصل",
            "ledgerErrorConnectionMessage": "وصّل جهاز Ledger ثم حاول مجددًا",
            "notEnoughGasTitle": "رصيد GRAM لا يكفي لدفع رسوم الغاز",
            "notEnoughGasMessage": "أضف عملة GRAM إلى محفظتك ثم حاول مجددًا. تحتاج إلى ⁦{{diff}} GRAM⁩ إضافية على الأقل."
        },
        "changeJetton": "التبديل إلى {{symbol}}",
        "sendAll": "الحد الأقصى",
        "scanQR": "مسح رمز QR",
        "sendTo": "إرسال إلى",
        "fee": "رسوم سلسلة الكتل: ⁦{{fee}}⁩",
        "feeEmpty": "ستُحسب الرسوم لاحقًا",
        "feeTitle": "رسوم سلسلة الكتل",
        "feeTotalTitle": "إجمالي رسوم سلسلة الكتل",
        "purpose": "الغرض من المعاملة",
        "comment": "رسالة (اختيارية)",
        "commentDescription": "ستكون هذه الرسالة مرئية للجميع على سلسلة الكتل",
        "commentRequired": "تحقق من الملاحظة أو الوسم قبل الإرسال",
        "commentLabel": "الرسالة",
        "checkComment": "تحقق قبل الإرسال",
        "confirmTitle": "تأكيد المعاملة",
        "confirmManyTitle": "تأكيد المعاملات وعددها {{count}}",
        "unknown": "عملية غير معروفة",
        "moreDetails": "مزيد من التفاصيل",
        "gasFee": "رسوم الغاز",
        "contact": "ضمن جهات اتصالك",
        "firstTime": "ترسل إلى هذا العنوان لأول مرة",
        "requestsToSign": "يطلب {{app}} توقيعك",
        "smartContract": "عملية عقد ذكي",
        "txsSummary": "الإجمالي",
        "txsTotal": "المبلغ الإجمالي",
        "gasDetails": "تفاصيل رسوم الغاز",
        "jettonGas": "رسوم الغاز لإرسال الرموز",
        "unusualJettonsGas": "رسوم الغاز أعلى من المعتاد",
        "unusualJettonsGasTitle": "رسوم إرسال الرموز هي ⁦{{amount}} GRAM⁩",
        "unusualJettonsGasMessage": "رسوم معاملة الرموز (الغاز) أعلى من المعتاد",
        "addressNotActive": "لم تسبق لهذه المحفظة أي معاملات صادرة",
        "wrongJettonTitle": "الرمز غير صحيح",
        "wrongJettonMessage": "تحاول إرسال رمز لا تملكه",
        "notEnoughJettonsTitle": "ليس لديك ما يكفي من الرموز",
        "notEnoughJettonsMessage": "تحاول إرسال رموز أكثر مما تملك",
        "aboutFees": "حول الرسوم",
        "aboutFeesDescription": "تعتمد رسوم المعاملات على سلسلة الكتل على عدة عوامل، منها ازدحام الشبكة وحجم المعاملة وسعر الغاز وإعدادات سلسلة الكتل. وتزداد الرسوم كلما زاد الطلب على معالجة المعاملات أو زاد حجم المعاملة (الرسالة أو التعليق).",
        "gaslessTransferSwitch": "دفع رسوم الغاز باستخدام {{symbol}}",
        "solana": {
            "error": {
                "title": "خطأ في معاملة Solana",
                "networkRequestFailed": "خطأ في الشبكة. حاول لاحقًا أو تواصل مع الدعم.",
                "connectionTimeout": "انتهت مهلة الاتصال. حاول لاحقًا أو تواصل مع الدعم.",
                "connectionRefused": "رُفض الاتصال. حاول لاحقًا أو تواصل مع الدعم.",
                "connectionReset": "أُعيد ضبط الاتصال. حاول لاحقًا أو تواصل مع الدعم.",
                "insufficientLamports": "رصيد SOL غير كافٍ",
                "insufficientLamportsWithAmount": "رصيد SOL غير كافٍ. ينقصك ⁦{{amount}}⁩.",
                "insufficientTokenFunds": "رصيد الرموز غير كافٍ",
                "rateLimited": "الطلب مرتفع حاليًا. حاول لاحقًا أو تواصل مع الدعم.",
                "signingFailed": "تعذّر توقيع المعاملة",
                "insufficientFundsForRentTitle": "الرصيد أقل من الحد الأدنى",
                "insufficientFundsForRent": "رصيد SOL لا يكفي للإرسال إلى ⁦{{address}}⁩. الحد الأدنى المقدّر للرصيد: ⁦{{amount}}⁩",
                "blockhashExpired": "انتهت صلاحية المعاملة. حاول مجددًا.",
                "accountNotFound": "لم يتم العثور على حساب المستلم",
                "accountNotInitialized": "لم تتم تهيئة حساب المستلم على سلسلة الكتل بعد",
                "insufficientFundsForFee": "رصيد SOL لا يكفي لدفع رسوم المعاملة",
                "customProgramError": "خطأ في البرنامج (الرمز: {{code}})",
                "transactionTooLarge": "حجم المعاملة كبير جدًا",
                "duplicateTransaction": "تمت معالجة هذه المعاملة من قبل",
                "simulationFailed": "فشلت محاكاة المعاملة",
                "unknownError": "حدث خطأ غير معروف"
            }
        }
    },
    "auth": {
        "phoneVerify": "التحقق من رقم الهاتف",
        "phoneNumber": "رقم الهاتف",
        "phoneTitle": "رقمك",
        "phoneSubtitle": "سنرسل رمز تحقق\nللتأكد من رقم هاتفك.",
        "codeTitle": "أدخل الرمز",
        "codeSubtitle": "أرسلنا رمز تحقق إلى ",
        "codeHint": "الرمز",
        "title": "تسجيل الدخول إلى {{name}}",
        "message": "يطلب الاتصال بحساب محفظتك {{wallet}}",
        "hint": "لن تُحوَّل أي أموال إلى التطبيق ولن يُمنح حق الوصول إلى عملاتك.",
        "action": "سماح",
        "expired": "انتهت صلاحية طلب المصادقة هذا",
        "failed": "فشلت المصادقة",
        "completed": "اكتمل طلب المصادقة هذا من قبل",
        "authorized": "تمت الموافقة على طلب التفويض",
        "authorizedDescription": "يمكنك الآن العودة إلى التطبيق.",
        "noExtensions": "لا توجد إضافات بعد",
        "noApps": "لا توجد تطبيقات متصلة بعد",
        "name": "التطبيقات المتصلة",
        "yourWallet": "محفظتك",
        "revoke": {
            "title": "هل أنت متأكد من رغبتك في إلغاء الوصول؟",
            "message": "سيُفصل التطبيق عن محفظتك. يمكنك محاولة إعادة الاتصال في أي وقت.",
            "action": "إلغاء الوصول"
        },
        "apps": {
            "title": "التطبيقات الموثوقة",
            "delete": {
                "title": "هل تريد حذف هذه الإضافة؟",
                "message": "ستُفصل الإضافة عن محفظتك. يمكنك محاولة إعادة الاتصال في أي وقت."
            },
            "description": "ستظهر هنا التطبيقات والإضافات التي منحتها الإذن. يمكنك إلغاء وصول أي منها في أي وقت.",
            "installExtension": "ثبّت إضافة هذا التطبيق وافتحها",
            "moreWallets": "محافظ أخرى ({{count}})",
            "connectionSecureDescription": "لن تُحوَّل أي أموال إلى التطبيق ولن يُمنح حق الوصول إلى عملاتك",
            "invalidManifest": "خطأ في ملف تعريف التطبيق",
            "invalidManifestDescription": "تعذّر على هذا التطبيق الاتصال بمحفظتك. تواصل مع فريق الدعم الخاص به.",
            "authorized": "تم توصيل {{name}} بمحفظتك بنجاح"
        },
        "consent": "بالضغط على «متابعة»، فإنك توافق على ما يلي:"
    },
    "install": {
        "title": "طلب اتصال",
        "message": "يريد <strong>{{name}}</strong> الاتصال بحسابك",
        "action": "تثبيت"
    },
    "sign": {
        "title": "طلب توقيع",
        "message": "طُلب منك توقيع رسالة",
        "hint": "لن تُحوّل أي أموال إلى التطبيق ولن يُمنح حق الوصول إلى عملاتك.",
        "action": "توقيع",
        "binary": "رسالة بحمولة ثنائية",
        "binaryData": "بيانات ثنائية",
        "cellSchema": "مخطط الخلية",
        "cellData": "بيانات الخلية"
    },
    "migrate": {
        "title": "نقل المحافظ القديمة",
        "subtitle": "إذا كنت تستخدم محافظ لم تعد مدعومة، يمكنك نقل جميع أموالك تلقائيًا من عناوينك القديمة.",
        "inProgress": "جارٍ نقل المحافظ القديمة…",
        "transfer": "جارٍ تحويل العملات من ⁦{{address}}⁩",
        "check": "جارٍ التحقق من العنوان ⁦{{address}}⁩",
        "keyStoreTitle": "الانتقال إلى طريقة حماية جديدة",
        "keyStoreSubtitle": "حدّثنا طريقة حماية مفاتيحك للحفاظ على أمانها. نحتاج إلى إذنك لنقل مفاتيحك إلى مساحة تخزين آمنة جديدة.",
        "failed": "فشل النقل"
    },
    "qr": {
        "title": "وجّه الكاميرا نحو رمز QR",
        "requestingPermission": "جارٍ طلب إذن استخدام الكاميرا…",
        "noPermission": "اسمح باستخدام الكاميرا لمسح رموز QR",
        "requestPermission": "فتح الإعدادات",
        "failedToReadFromImage": "تعذّرت قراءة رمز QR من الصورة",
        "galleryPermissionTitle": "يلزم منح الإذن",
        "galleryPermissionMessage": "يحتاج التطبيق إلى الوصول إلى صورك لمسح رموز QR فيها"
    },
    "products": {
        "addNew": "إضافة منتج جديد",
        "tonConnect": {
            "errors": {
                "connection": "خطأ في الاتصال",
                "invalidKey": "مفتاح التطبيق اللامركزي غير صالح",
                "invalidSession": "الجلسة غير صالحة",
                "invalidTestnetFlag": "الشبكة غير صالحة",
                "alreadyCompleted": "اكتمل هذا الطلب من قبل",
                "unknown": "خطأ غير معروف. حاول مجددًا أو تواصل مع الدعم."
            },
            "successAuth": "متصل"
        },
        "savings": "المدخرات",
        "accounts": "الرموز",
        "services": "الإضافات",
        "oldWallets": {
            "title": "المحافظ القديمة",
            "subtitle": "اضغط لنقل المحافظ القديمة"
        },
        "transactionRequest": {
            "title": "ورد طلب معاملة",
            "subtitle": "اضغط لعرض الطلب",
            "groupTitle": "طلبات المعاملات",
            "wrongNetwork": "الشبكة غير صحيحة",
            "wrongFrom": "المرسل غير صحيح",
            "invalidFrom": "عنوان المرسل غير صالح",
            "noConnection": "التطبيق غير متصل",
            "expired": "انتهت صلاحية الطلب",
            "invalidRequest": "الطلب غير صالح",
            "failedToReport": "أُرسلت المعاملة، لكن تعذّر على Tonhub إبلاغ التطبيق بذلك.",
            "failedToReportCanceled": "تعذّر على Tonhub إبلاغ التطبيق بالنتيجة."
        },
        "signatureRequest": {
            "title": "طُلب توقيعك",
            "subtitle": "اضغط لعرض الطلب"
        },
        "staking": {
            "stakedUsde": "رصيد USDe المُشارك في التحصيص",
            "earnings": "الأرباح",
            "title": "تحصيص Gram (سابقًا TON)",
            "usdeTitle": "تحصيص USDe",
            "balance": "رصيد التحصيص",
            "subtitle": {
                "join": "اربح ما يصل إلى ⁦{{apy}}%⁩ مع {{tokenName}}",
                "joined": "اربح ما يصل إلى ⁦{{apy}}%⁩",
                "rewards": "الفائدة المقدّرة",
                "apy": "العائد السنوي للإيداع (APY): ⁦~13.3⁩",
                "devPromo": "ضاعف عملاتك التجريبية"
            },
            "pools": {
                "title": "مجمّعات التحصيص",
                "active": "نشط",
                "best": "الأفضل",
                "alternatives": "بديل",
                "private": "مجمّعات خاصة",
                "restrictedTitle": "الوصول إلى المجمّع مقيّد",
                "restrictedMessage": "مجمّع التحصيص هذا متاح لأعضاء Whales Club فقط",
                "viewClub": "عرض Whales Club",
                "nominators": "المرشِّحون",
                "nominatorsDescription": "للجميع",
                "club": "النادي",
                "clubDescription": "لأعضاء Whales Club",
                "team": "الفريق",
                "teamDescription": "لفريق Ton Whales وأفضل 15 عضوًا في Whales Club",
                "joinClub": "انضمام",
                "joinTeam": "انضمام",
                "clubBanner": "انضم إلى نادينا",
                "clubBannerLearnMore": "تعرّف على نادينا",
                "clubBannerDescription": "لأعضاء نادينا Whales Club",
                "teamBanner": "انضم إلى فريقنا",
                "teamBannerLearnMore": "تعرّف على فريقنا",
                "teamBannerDescription": "لفريقنا وأفضل 15 عضوًا في Whales Club",
                "epnPartners": "ePN Partners",
                "epnPartnersDescription": "انضم إلى أكثر من 200,000 مشرف موقع",
                "moreAboutEPN": "معلومات",
                "lockups": "مجمّع الأصول المقفلة",
                "lockupsDescription": "يتيح لمن لديهم مبالغ كبيرة مقفلة من TON تحقيق دخل إضافي",
                "tonkeeper": "Tonkeeper",
                "tonkeeperDescription": "محفظة سهلة الاستخدام على الهاتف لشبكة TON",
                "liquid": "التحصيص السائل",
                "liquidDescription": "شارك بعملة GRAM في التحصيص واحصل على رموز wsTON مقابلها",
                "rateTitle": "سعر الصرف",
                "liquidUsde": "التحصيص السائل لعملة USDe",
                "liquidUsdeDescription": "شارك بعملة USDe في التحصيص واحصل على رموز tsUSDe مقابلها",
                "ethenaPoints": "احصل على مكافآت أكثر",
                "ethenaPointsDescription": "أكمل التحقق لزيادة مكافآت التحصيص"
            },
            "transfer": {
                "stakingWarning": "يمكنك بدء تحصيص جديد أو زيادة المبلغ المحصّص بأي مبلغ في أي وقت. تذكّر أن الحد الأدنى هو ⁦{{minAmount}}⁩",
                "depositStakeTitle": "التحصيص",
                "depositStakeConfirmTitle": "تأكيد التحصيص",
                "withdrawStakeTitle": "طلب سحب",
                "withdrawStakeConfirmTitle": "تأكيد السحب",
                "topUpTitle": "إضافة رصيد",
                "topUpConfirmTitle": "تأكيد إضافة الرصيد",
                "notEnoughStaked": "عدد العملات التي شاركت بها في التحصيص غير كافٍ",
                "confirmWithdraw": "طلب سحب",
                "confirmWithdrawReady": "السحب الآن",
                "restrictedTitle": "الوصول إلى مجمّع التحصيص هذا مقيّد",
                "restrictedMessage": "إذا لم يكن عنوان محفظتك ضمن قائمة السماح، فلن تشارك أموالك في التحصيص. ستبقى في رصيد المجمّع إلى أن تسحبها.",
                "notEnoughCoinsFee": "لا يكفي رصيد GRAM في محفظتك لدفع الرسوم. يجب أن يكون لديك أكثر من ⁦{{amount}} GRAM⁩ في رصيدك الرئيسي، وليس في رصيد التحصيص.",
                "notEnoughCoins": "رصيد محفظتك لا يكفي لزيادة رصيد التحصيص",
                "ledgerSignText": "التحصيص: {{action}}"
            },
            "nextCycle": "الدورة التالية",
            "cycleNote": "تسري جميع المعاملات بعد انتهاء الدورة",
            "cycleNoteWithdraw": "سيُنفّذ طلبك بعد انتهاء الدورة. ستحتاج إلى تأكيد السحب مرة أخرى.",
            "buttonTitle": "تحصيص",
            "balanceTitle": "رصيد التحصيص",
            "actions": {
                "deposit": "إيداع",
                "top_up": "إضافة رصيد",
                "withdraw": "سحب",
                "calc": "حساب",
                "swap": "مبادلة فورية"
            },
            "join": {
                "title": "كن مدقّقًا في شبكة TON",
                "message": "يعود التحصيص بالنفع على منظومة TON بأكملها. يمكنك المساهمة في حماية الشبكة وكسب مكافآت في المقابل.",
                "buttonTitle": "ابدأ الكسب",
                "moreAbout": "المزيد عن مجمّع التحصيص من Ton Whales",
                "earn": "اربح ما يصل إلى",
                "onYourTons": "على رصيدك من GRAM",
                "apy": "13.3%",
                "yearly": "APY",
                "cycle": "احصل على مكافآت التحصيص كل 36 ساعة",
                "ownership": "تظل عملات GRAM التي تشارك بها في التحصيص ملكًا لك",
                "withdraw": "اسحب أو أضف رصيدًا في أي وقت",
                "successTitle": "تم تحصيص ⁦{{amount}} GRAM⁩",
                "successEtimation": "تُقدّر أرباحك السنوية بمبلغ ⁦{{amount}} GRAM (${{price}})⁩.",
                "successNote": "ستبدأ مشاركة رصيدك من GRAM في التحصيص عند بدء الدورة التالية."
            },
            "pool": {
                "balance": "إجمالي المبلغ المُحصَّص",
                "members": "المرشِّحون",
                "profitability": "الربحية"
            },
            "empty": {
                "message": "ليس لديك أي معاملات"
            },
            "pending": "قيد الانتظار",
            "withdrawStatus": {
                "pending": "السحب قيد الانتظار",
                "ready": "جاهز للسحب",
                "withdrawNow": "اضغط للسحب الآن"
            },
            "depositStatus": {
                "pending": "الإيداع قيد الانتظار"
            },
            "withdraw": "سحب",
            "sync": "جارٍ تنزيل بيانات التحصيص",
            "unstake": {
                "title": "هل أنت متأكد من رغبتك في طلب السحب؟",
                "message": "إذا طلبت السحب، فستُعاد إليك أيضًا جميع الإيداعات المعلّقة."
            },
            "unstakeLiquid": {
                "title": "سحب رصيدك من wsTON",
                "message": "يمكنك سحب أموالك مباشرةً بعد انتهاء الدورة أو مبادلة wsTON بعملة GRAM فورًا على "
            },
            "unstakeLiquidUsde": {
                "title": "سحب رصيدك من tsUSDe",
                "message": "يمكنك سحب الأموال فور انتهاء فترة القفل (بعد 7 أيام من أول طلب لإلغاء التحصيص) أو مبادلة tsUSDe مقابل USDe فورًا على "
            },
            "learnMore": "معلومات",
            "moreInfo": "مزيد من المعلومات",
            "calc": {
                "yearly": "المكافآت السنوية",
                "monthly": "المكافآت الشهرية",
                "daily": "المكافآت اليومية",
                "note": "يشمل الحساب جميع الرسوم",
                "text": "حاسبة الأرباح",
                "yearlyTopUp": "الربح بعد إضافة الرصيد",
                "yearlyTotal": "إجمالي المكافآت خلال سنة",
                "yearlyCurrent": "الربح السنوي الحالي",
                "topUpTitle": "مكافآتك السنوية",
                "goToTopUp": "الانتقال إلى إضافة الرصيد"
            },
            "info": {
                "rate": "حتى ⁦13.3%⁩",
                "rateTitle": "APY",
                "frequency": "كل 36 ساعة",
                "frequencyTitle": "وتيرة المكافآت",
                "minDeposit": "الحد الأدنى للإيداع",
                "poolFee": "3.3%",
                "poolFeeTitle": "رسوم المجمّع",
                "depositFee": "رسوم الإيداع",
                "withdrawFee": "رسوم السحب",
                "withdrawRequestFee": "رسوم طلب السحب",
                "withdrawCompleteFee": "رسوم طلب إتمام السحب",
                "depositFeeDescription": "رسوم إيداع GRAM. سيُعاد المبلغ غير المستخدم إلى محفظتك.",
                "withdrawFeeDescription": "مبلغ GRAM المطلوب تحويله لتغطية رسوم إجراءات السحب. سيُعاد المبلغ غير المستخدم إلى رصيد محفظتك.",
                "withdrawCompleteDescription": "مبلغ GRAM المطلوب تحويله لتغطية رسوم إتمام السحب. سيُعاد المبلغ غير المستخدم إلى رصيد محفظتك.",
                "blockchainFee": "رسوم سلسلة الكتل",
                "cooldownTitle": "فترة الإجراءات المبسّطة",
                "cooldownActive": "نشطة",
                "cooldownInactive": "غير نشطة",
                "cooldownDescription": "تسري جميع المعاملات فورًا خلال هذه الفترة",
                "cooldownAlert": "تبدأ كل دورة تحصيص بفترة إجراءات مبسّطة. خلالها يمكنك السحب أو إضافة الرصيد فورًا دون انتظار انتهاء الدورة. ولا تحتاج إلى إرسال معاملة ثانية للسحب، ما يخفض رسوم السحب إلى النصف. إذا كانت هذه الفترة سارية في كلا المجمّعين، فيمكنك نقل أموالك من أحدهما إلى الآخر دون خسارة أرباح الدورة.",
                "lockedAlert": "تظل السحوبات والإيداعات معلّقة خلال دورة التحصيص. وتسري جميع المعاملات بعد انتهائها."
            },
            "minAmountWarning": "الحد الأدنى للمبلغ هو ⁦{{minAmount}} GRAM⁩",
            "tryAgainLater": "حاول مجددًا لاحقًا",
            "banner": {
                "estimatedEarnings": "ستنخفض أرباحك السنوية المقدّرة بمقدار ⁦{{amount}} GRAM ({{price}})⁩",
                "estimatedEarningsDev": "ستنخفض أرباحك السنوية المقدّرة",
                "message": "هل أنت متأكد من رغبتك في إلغاء التحصيص؟"
            },
            "activePools": "المجمّعات النشطة",
            "analytics": {
                "operations": "العمليات",
                "operationsDescription": "إضافة الرصيد والسحب",
                "analyticsTitle": "التحليلات",
                "analyticsSubtitle": "إجمالي الربح",
                "labels": {
                    "week": "1 أسبوع",
                    "month": "1 شهر",
                    "year": "1 سنة",
                    "allTime": "الكل"
                }
            }
        },
        "holders": {
            "title": "حساب مصرفي",
            "loadingLongerTitle": "مشكلات في الاتصال",
            "loadingLonger": "تحقق من اتصالك بالإنترنت وأعد تحميل الصفحة. إذا استمرت المشكلة، فتواصل مع الدعم.",
            "accounts": {
                "title": "المصروفات",
                "prepaidTitle": "البطاقات مسبقة الدفع",
                "account": "الحساب",
                "basicAccount": "حساب الإنفاق",
                "proAccount": "حساب Pro",
                "noCards": "لا توجد بطاقات",
                "prepaidCard": "بطاقة Tonhub مسبقة الدفع ⁦*{{lastFourDigits}}⁩",
                "prepaidCardDescription": "بطاقة قابلة لإعادة الشحن للاستخدام اليومي",
                "hiddenCards": "البطاقات المخفية",
                "hiddenAccounts": "الحسابات المخفية",
                "primaryName": "الحساب الرئيسي",
                "paymentName": "حساب الإنفاق {{accountIndex}}",
                "vestingName": "حساب الأمانة {{accountIndex}}",
                "vestingPrimaryName": "حساب الأمانة",
                "topUp": "إضافة رصيد إلى الحساب",
                "addNew": "إضافة حساب جديد",
                "network": "شبكة {{networkName}}"
            },
            "physicalCard": {
                "supportMessage": "مرحبًا، لدي استفسار بشأن توصيل بطاقة Holders الفعلية الخاصة بي."
            },
            "pageTitles": {
                "general": "بطاقات Tonhub",
                "card": "بطاقة Tonhub",
                "cardDetails": "تفاصيل البطاقة",
                "cardCredentials": "تفاصيل البطاقة",
                "cardLimits": "حدود البطاقة ⁦{{cardNumber}}⁩",
                "cardLimitsDefault": "حدود البطاقة",
                "cardDeposit": "إضافة رصيد GRAM",
                "transfer": "تحويل",
                "cardSmartContract": "العقد الذكي للبطاقة",
                "setUpCard": "إعداد البطاقة",
                "pin": "تغيير رقم التعريف الشخصي"
            },
            "card": {
                "card": "البطاقة",
                "cards": "بطاقات Holders",
                "title": "بطاقة Tonhub رقم ⁦{{cardNumber}}⁩",
                "defaultSubtitle": "ادفع ببطاقتك بعملة USDT أو GRAM في أي مكان",
                "defaultTitle": "بطاقة Tonhub",
                "eurSubtitle": "Tonhub EUR",
                "type": {
                    "physical": "بطاقة فعلية",
                    "virtual": "افتراضية"
                },
                "notifications": {
                    "type": {
                        "card_ready": "تم تفعيل البطاقة",
                        "deposit": "شحن البطاقة",
                        "charge": "دفعة",
                        "charge_failed": "دفعة",
                        "limits_change": {
                            "pending": "جارٍ تغيير الحدود",
                            "completed": "تم تغيير الحدود"
                        },
                        "card_withdraw": "تحويل إلى المحفظة",
                        "contract_closed": "تم إغلاق العقد",
                        "card_block": "تم حظر البطاقة",
                        "card_freeze": "تم تجميد البطاقة",
                        "card_unfreeze": "أُلغي تجميد البطاقة",
                        "card_paid": "إصدار بطاقة مصرفية"
                    },
                    "category": {
                        "deposit": "إضافة رصيد",
                        "card_withdraw": "تحويل",
                        "charge": "المشتريات",
                        "charge_failed": "المشتريات",
                        "other": "أخرى"
                    },
                    "status": {
                        "charge_failed": {
                            "limit": {
                                "onetime": "فشلت (تجاوز حد المعاملة الواحدة)",
                                "daily": "فشلت (تجاوز الحد اليومي)",
                                "monthly": "فشلت (تجاوز الحد الشهري)"
                            },
                            "failed": "فشلت"
                        },
                        "completed": "اكتملت"
                    }
                }
            },
            "confirm": {
                "title": "هل أنت متأكد من رغبتك في إغلاق هذه الشاشة؟",
                "message": "ستفقد جميع التغييرات التي أجريتها"
            },
            "enroll": {
                "poweredBy": "مبني على TON وبدعم من Holders",
                "description_1": "أنت وحدك من يدير العقد الذكي",
                "description_2": "لا أحد غيرك يستطيع الوصول إلى أموالك",
                "description_3": "أموالك ملك لك حقًا",
                "moreInfo": "المزيد عن Holders",
                "buttonSub": "يستغرق التحقق من الهوية (KYC) وإصدار البطاقة نحو 5 دقائق",
                "failed": {
                    "title": "فشل التفويض",
                    "noAppData": "لا توجد بيانات للتطبيق",
                    "noDomainKey": "لا يوجد مفتاح للنطاق",
                    "createDomainKey": "أثناء إنشاء مفتاح النطاق",
                    "fetchToken": "أثناء جلب الرمز",
                    "createSignature": "أثناء إنشاء التوقيع"
                },
                "ledger": {
                    "confirmTitle": "المتابعة باستخدام Ledger",
                    "confirmMessage": "وقّع التفويض وأكّد عنوان المحفظة"
                }
            },
            "otpBanner": {
                "title": "طلب دفع جديد",
                "accept": "قبول",
                "decline": "رفض",
                "expired": "انتهت الصلاحية"
            },
            "banner": {
                "fewMore": "لم يتبقَّ سوى بضع خطوات",
                "ready": "اكتمل التحقق! بطاقتك جاهزة!",
                "readyAction": "احصل عليها الآن",
                "emailAction": "تحقق من بريدك الإلكتروني",
                "kycAction": "تحقق من هويتك",
                "failedAction": "فشل التحقق",
                "dogsTitle": "ندعم الآن DOGS",
                "dogsSubtitle": "اشحن بطاقتك بسهولة باستخدام DOGS"
            },
            "dogsbanner": {
                "subtitle": "خصّص بطاقتك باستخدام DOGS وادفع حول العالم مع مزايا إضافية.",
                "action": "تخصيص البطاقة"
            },
            "transaction": {
                "type": {
                    "cardReady": "تم تفعيل البطاقة",
                    "accountReady": "تم تفعيل الحساب",
                    "deposit": "إضافة رصيد إلى الحساب",
                    "prepaidTopUp": "شحن بطاقة مسبقة الدفع",
                    "payment": "دفعة",
                    "decline": "رفض",
                    "refund": "استرداد المبلغ",
                    "limitsChanging": "جارٍ تغيير الحدود",
                    "limitsChanged": "تم تغيير الحدود",
                    "cardWithdraw": "تحويل إلى المحفظة",
                    "contractClosed": "تم إغلاق العقد",
                    "cardBlock": "تم حظر البطاقة",
                    "cardFreeze": "تم تجميد البطاقة",
                    "cardUnfreeze": "أُلغي تجميد البطاقة",
                    "cardPaid": "إصدار بطاقة مصرفية",
                    "unknown": "غير معروف"
                },
                "rejectReason": {
                    "approve": "لا ينطبق",
                    "generic": "يبدو أن هناك مشكلة. حاول مجددًا. إذا استمر الخطأ، فتواصل مع الدعم.",
                    "fraud_or_ban": "يبدو أن هناك مشكلة. حاول مجددًا. إذا استمر الخطأ، فتواصل مع الدعم.",
                    "not_able_to_trace_back_to_original_transaction": "يبدو أن هناك مشكلة. حاول مجددًا. إذا استمر الخطأ، فتواصل مع الدعم.",
                    "do_not_honour": "لا يمكننا تنفيذ العملية لدى هذا التاجر.",
                    "card_not_effective": "رُفضت المعاملة لأن بطاقتك محظورة حاليًا. للمتابعة، ارفع الحظر عبر تطبيق الهاتف أو تواصل مع الدعم.",
                    "expired_card": "انتهت صلاحية بطاقتك. اطلب بطاقة جديدة عبر تطبيق الهاتف.",
                    "incorrect_pin": "يبدو أن هناك مشكلة في رقم التعريف الشخصي للبطاقة. تحقق من البيانات وحاول مجددًا. إذا استمرت المشكلة، فتواصل مع الدعم.",
                    "cvc2_or_cvv2_incorrect": "رمز CVV غير صحيح. تحقق من الرمز المكوّن من ثلاثة أرقام على ظهر بطاقتك وحاول مجددًا.",
                    "incorrect_expiry_date": "تاريخ انتهاء الصلاحية الذي أدخلته غير صحيح. تحقق من التاريخ على البطاقة أو في تطبيق الهاتف وحاول مجددًا.",
                    "invalid_card_number": "رقم البطاقة الذي أدخلته غير صحيح. تحقق من الرقم على البطاقة أو في تطبيق الهاتف وحاول مجددًا.",
                    "blocked_merchant_country_code": "لا يمكن استخدام بطاقتك لإجراء معاملات في هذا البلد.",
                    "insufficient_funds": "رصيد حسابك لا يكفي لإتمام هذه المعاملة. أضف رصيدًا إلى حسابك وحاول مجددًا.",
                    "exceeds_contactless_payments_daily_limit": "رُفضت المعاملة لأنها تتجاوز حد الإنفاق اليومي. تواصل مع الدعم أو حاول مجددًا غدًا.",
                    "exceeds_contactless_payments_monthly_limit": "رُفضت المعاملة لأنها تتجاوز حد الإنفاق الشهري. تواصل مع الدعم أو حاول مجددًا لاحقًا.",
                    "exceeds_contactless_payments_transaction_limit": "رُفضت المعاملة لأنها تتجاوز الحد الأقصى لمبلغ المعاملة الواحدة. تواصل مع الدعم.",
                    "exceeds_contactless_payments_weekly_limit": "رُفضت المعاملة لأنها تتجاوز حد الإنفاق الأسبوعي. تواصل مع الدعم أو حاول مجددًا لاحقًا.",
                    "exceeds_daily_overall_limit": "رُفضت المعاملة لأنها تتجاوز حد الإنفاق اليومي للبطاقة. تواصل مع الدعم أو حاول مجددًا غدًا.",
                    "exceeds_internet_purchase_payments_daily_limit": "رُفضت المعاملة لأنها تتجاوز الحد اليومي للمعاملات عبر الإنترنت. تواصل مع الدعم أو حاول مجددًا غدًا.",
                    "exceeds_internet_purchase_payments_monthly_limit": "رُفضت المعاملة لأنها تتجاوز الحد الشهري للمعاملات عبر الإنترنت. تواصل مع الدعم أو حاول مجددًا لاحقًا.",
                    "exceeds_internet_purchase_payments_transaction_limit": "رُفضت المعاملة لأنها تتجاوز الحد الأقصى لمبلغ المعاملة الواحدة. تواصل مع الدعم.",
                    "exceeds_internet_purchase_payments_weekly_limit": "رُفضت المعاملة لأنها تتجاوز الحد الأسبوعي للمعاملات عبر الإنترنت. تواصل مع الدعم أو حاول مجددًا لاحقًا.",
                    "exceeds_monthly_overall_limit": "رُفضت المعاملة لأنها تتجاوز حد الإنفاق الشهري للبطاقة. تواصل مع الدعم أو حاول مجددًا لاحقًا.",
                    "exceeds_purchases_daily_limit": "رُفضت المعاملة لأنها تتجاوز حد الإنفاق اليومي للبطاقة. تواصل مع الدعم أو حاول مجددًا غدًا.",
                    "exceeds_purchases_monthly_limit": "رُفضت المعاملة لأنها تتجاوز حد الإنفاق الشهري للبطاقة. تواصل مع الدعم أو حاول مجددًا لاحقًا.",
                    "exceeds_purchases_transaction_limit": "رُفضت المعاملة لأنها تتجاوز الحد الأقصى لمبلغ المعاملة الواحدة. تواصل مع الدعم.",
                    "exceeds_purchases_weekly_limit": "رُفضت المعاملة لأنها تتجاوز حد الإنفاق الأسبوعي للبطاقة. تواصل مع الدعم أو حاول مجددًا لاحقًا.",
                    "exceeds_settlement_risk_limit": "رُفضت المعاملة لتجاوزها الحد الأقصى لمبلغ المعاملة الواحدة. تواصل مع دعم العملاء للمساعدة.",
                    "exceeds_weekly_overall_limit": "رُفضت المعاملة لأنها تتجاوز حد الإنفاق الأسبوعي للبطاقة. تواصل مع الدعم أو حاول مجددًا لاحقًا.",
                    "exceeds_withdrawal_amount_limit": "رُفضت المعاملة لأنها تتجاوز حد السحب النقدي للبطاقة. تواصل مع الدعم.",
                    "exceeds_withdrawal_maximum_limit": "رُفضت المعاملة لأنها تتجاوز حد السحب النقدي للبطاقة. تواصل مع الدعم.",
                    "exceeds_withdrawal_minimum_limit": "مبلغ المعاملة غير صحيح",
                    "exceeds_withdrawals_daily_limit": "رُفضت المعاملة لأنها تتجاوز حد السحب النقدي اليومي للبطاقة. تواصل مع الدعم أو حاول مجددًا غدًا.",
                    "exceeds_withdrawals_monthly_limit": "رُفضت المعاملة لأنها تتجاوز حد السحب النقدي الشهري للبطاقة. تواصل مع الدعم أو حاول مجددًا لاحقًا.",
                    "exceeds_withdrawals_transaction_limit": "رُفضت المعاملة لتجاوزها حد السحب النقدي بالبطاقة. تواصل مع دعم العملاء أو حاول مجددًا غدًا.",
                    "exceeds_withdrawals_weekly_limit": "رُفضت المعاملة لأنها تتجاوز حد السحب النقدي الأسبوعي للبطاقة. تواصل مع الدعم أو حاول مجددًا لاحقًا.",
                    "transaction_not_permitted_to_card_holder": "نوع المعاملة غير مدعوم. تواصل مع التاجر.",
                    "blocked_merchant_category_code": "لا يمكننا تنفيذ العملية لدى هذا التاجر.",
                    "blocked_merchant_id": "لا يمكننا تنفيذ العملية لدى هذا التاجر.",
                    "blocked_merchant_name": "لا يمكننا تنفيذ العملية لدى هذا التاجر.",
                    "blocked_terminal_id": "يبدو أن هناك مشكلة. حاول مجددًا. إذا استمر الخطأ، فتواصل مع الدعم.",
                    "no_card_record": "يبدو أن هناك مشكلة. حاول مجددًا. إذا استمر الخطأ، فتواصل مع الدعم.",
                    "suspected_fraud": "يبدو أن هناك مشكلة. حاول مجددًا. إذا استمر الخطأ، فتواصل مع الدعم.",
                    "token_not_effective": "يبدو أن هناك مشكلة. حاول مجددًا. إذا استمر الخطأ، فتواصل مع الدعم.",
                    "client_system_malfunction": "يبدو أن هناك مشكلة. حاول مجددًا. إذا استمر الخطأ، فتواصل مع الدعم.",
                    "system_malfunction": "يبدو أن هناك مشكلة. حاول مجددًا. إذا استمر الخطأ، فتواصل مع الدعم.",
                    "contactless_payments_switched_off": "رُفضت المعاملة لأن الدفع دون تلامس معطّل حاليًا على بطاقتك. تواصل مع الدعم.",
                    "internet_purchase_payments_switched_off": "رُفضت المعاملة لأن الشراء عبر الإنترنت معطّل حاليًا على بطاقتك. تواصل مع الدعم.",
                    "withdrawals_switched_off": "رُفضت المعاملة لأن السحب النقدي معطّل حاليًا على بطاقتك. تواصل مع الدعم.",
                    "purchases_switched_off": "رُفضت المعاملة لأن الشراء معطّل حاليًا على بطاقتك. تواصل مع الدعم.",
                    "advice_acknowledged_no_financial_liability_accepted": "لا يمكننا تنفيذ العملية لدى هذا التاجر.",
                    "merchant_without_3ds": "لا يمكننا تنفيذ العملية لدى هذا التاجر."
                },
                "to": {
                    "single": "إلى",
                    "prepaidCard": "إلى البطاقة مسبقة الدفع",
                    "wallet": "إلى المحفظة",
                    "account": "إلى الحساب"
                },
                "from": {
                    "single": "من",
                    "prepaidCard": "من البطاقة مسبقة الدفع",
                    "wallet": "من المحفظة",
                    "account": "من الحساب"
                },
                "category": {
                    "transfers": "السحوبات",
                    "purchase": "شراء",
                    "cash": "السحوبات النقدية",
                    "other": "أخرى",
                    "deposit": "عمليات إضافة الرصيد"
                },
                "status": {
                    "failed": "فشلت",
                    "overOnetimeFailed": "فشلت (تجاوز حد المعاملة الواحدة)",
                    "overDailyFailed": "فشلت (تجاوز الحد اليومي)",
                    "overMonthlyFailed": "فشلت (تجاوز الحد الشهري)",
                    "complete": "اكتملت"
                },
                "statsBlock": {
                    "title": "المعاملات",
                    "description": "الإنفاق في {{month}}",
                    "spent": "المبلغ المُنفق",
                    "in": "في {{month}}"
                },
                "list": {
                    "emptyText": "لا توجد معاملات بعد"
                },
                "single": {
                    "report": "الإبلاغ عن مشكلة"
                },
                "pendingPopover": {
                    "title": "معاملة معلّقة",
                    "cancelButtonText": "عرض تفاصيل المعاملة",
                    "text": "يجري الآن التحقق من المعاملة على سلسلة الكتل. قد يستغرق ذلك بضع دقائق."
                }
            },
            "noDirectDeposit": {
                "warningTitle": "الإيداع المباشر غير مدعوم",
                "alertTitle": "حدّثنا العقد",
                "alertDescription": "يرجى فتح حساب جديد ونقل جميع أموالك وبطاقاتك إليه. الحساب الجديد أكثر أمانًا ويدعم الإيداع المباشر.",
                "buttonTitle": "فتح حساب جديد"
            },
            "dogsInvite": {
                "title": "ابدأ ببطاقة DOGS",
                "subtitle": "يمكنك إصدار بطاقة DOGS من هنا وشحنها مباشرةً بعملة DOGS. إعداد سريع وشحن سهل، كل ذلك في مكان واحد."
            }
        }
    },
    "welcome": {
        "title": "Tonhub",
        "titleDev": "محفظة Ton Sandbox",
        "subtitle": "محفظة TON بسيطة وآمنة",
        "subtitleDev": "محفظة للمطوّرين",
        "createWallet": "إنشاء محفظة جديدة",
        "importWallet": "لديّ محفظة بالفعل",
        "slogan": "إليك Tonhub الجديد",
        "sloganDev": "هذا هو Ton Sandbox",
        "slide_1": {
            "title": "حماية",
            "subtitle": "عقد ذكي موثوق، وميزة Touch ID أو Face ID مع رمز دخول، وجميع المعاملات على سلسلة كتل لامركزية"
        },
        "slide_2": {
            "title": "مع بطاقة مميزة للعملات المشفّرة",
            "subtitle": "اطلب بطاقتك الآن. حوّل الأموال داخليًا وتسوق في دقائق.\nكل هذا مع بطاقة Tonhub الفريدة"
        },
        "slide_3": {
            "title": "سرعة",
            "subtitle": "بفضل البنية الفريدة لشبكة TON، تتم المعاملات في ثوانٍ"
        }
    },
    "legal": {
        "title": "المعلومات القانونية",
        "subtitle": "قرأت ما يلي وأوافق عليه:",
        "create": "إنشاء نسخة احتياطية",
        "createSubtitle": "احتفظ بعبارة الاسترداد في مكان آمن ولا تشاركها مع أي شخص. إنها الوسيلة الوحيدة للوصول إلى محفظتك إذا فقدت جهازك.",
        "privacyPolicy": "سياسة الخصوصية",
        "termsOfService": "شروط الخدمة"
    },
    "create": {
        "addNew": "إنشاء محفظة جديدة",
        "inProgress": "جارٍ الإنشاء…",
        "backupTitle": "عبارة الاسترداد الخاصة بك",
        "backupSubtitle": "دوّن هذه الكلمات الـ24 بالترتيب نفسه تمامًا واحتفظ بها في مكان سرّي.",
        "okSaved": "حسنًا، حفظتها",
        "copy": "نسخ إلى الحافظة"
    },
    "import": {
        "title": "أدخل عبارة الاسترداد",
        "subtitle": "لاستعادة الوصول إلى محفظتك، أدخل الكلمات السرّية الـ24 التي دوّنتها عند إنشاء المحفظة.",
        "fullSeedPlaceholder": "أدخل الكلمات السرّية الـ24",
        "fullSeedPaste": "أو الصق عبارة الاسترداد كاملة مع وضع مسافة بين كل كلمتين"
    },
    "secure": {
        "title": "احمِ محفظتك",
        "titleUnprotected": "جهازك غير محمي",
        "subtitle": "يمكن أن تساعد المصادقة البيومترية في التأكد من أنك وحدك من يجيز التحويلات.",
        "subtitleUnprotected": "نوصي بشدة بتفعيل رمز دخول على جهازك لحماية أصولك.",
        "subtitleNoBiometrics": "نوصي بشدة بتفعيل المصادقة البيومترية على جهازك لحماية أصولك. فهي تساعد في التأكد من أنك وحدك من يجيز التحويلات.",
        "messageNoBiometrics": "نوصي بشدة بتفعيل المصادقة البيومترية على جهازك لحماية أصولك.",
        "protectFaceID": "تفعيل Face ID",
        "protectTouchID": "تفعيل Touch ID",
        "protectBiometrics": "تفعيل المصادقة البيومترية",
        "protectPasscode": "تفعيل رمز دخول الجهاز",
        "upgradeTitle": "يلزم إجراء ترقية",
        "upgradeMessage": "اسمح للتطبيق بالوصول إلى مفاتيح المحفظة لإجراء الترقية. لن تُحوَّل أي أموال خلالها. تأكد من أنك نسخت مفاتيحك احتياطيًا.",
        "allowUpgrade": "السماح بالترقية",
        "backup": "نسخ الكلمات السرّية احتياطيًا",
        "onLaterTitle": "الإعداد لاحقًا",
        "onLaterMessage": "يمكنك إعداد الحماية لاحقًا من الإعدادات",
        "onLaterButton": "الإعداد لاحقًا",
        "onBiometricsError": "خطأ في المصادقة البيومترية",
        "lockAppWithAuth": "التحقق من الهوية عند تسجيل الدخول إلى التطبيق",
        "methodPasscode": "رمز الدخول",
        "passcodeSetupDescription": "يساعد رقم التعريف الشخصي (PIN) في حماية محفظتك من الوصول غير المصرّح به"
    },
    "backup": {
        "title": "عبارة الاسترداد الخاصة بك",
        "subtitle": "دوّن هذه الكلمات الـ24 بالترتيب المبيّن أدناه واحتفظ بها في مكان سرّي وآمن."
    },
    "backupIntro": {
        "title": "انسخ محفظتك احتياطيًا",
        "subtitle": "هل أنت متأكد من أنك حفظت الكلمات السرّية الـ24؟",
        "saved": "نعم، حفظتها",
        "goToBackup": "لا، الانتقال إلى النسخ الاحتياطي"
    },
    "errors": {
        "incorrectWords": {
            "title": "كلمات غير صحيحة",
            "message": "الكلمات السرّية التي أدخلتها غير صحيحة. راجع ما أدخلته وحاول مجددًا."
        },
        "secureStorageError": {
            "title": "خطأ في التخزين الآمن",
            "message": "تعذّر حفظ البيانات."
        },
        "title": "عذرًا!",
        "invalidNumber": "هذا الرقم غير صالح. تحقّق مما أدخلته وحاول مجددًا.",
        "codeTooManyAttempts": "تجاوزت عدد المحاولات المسموح به. حاول مجددًا بعد 15 دقيقة.",
        "codeInvalid": "الرمز الذي أدخلته غير صالح. تحقق منه وحاول مجددًا.",
        "unknown": "يا للمفاجأة! حدث خطأ لا نعرف سببه. هل يمكنك محاولة إيقاف التشغيل ثم إعادة التشغيل؟"
    },
    "confirm": {
        "logout": {
            "title": "هل أنت متأكد من رغبتك في فصل محفظتك عن هذا التطبيق وحذف جميع بياناتك منه؟",
            "selectedWalletMessage": "ستُحذف هذه المحفظة فقط من هذا الجهاز. قبل فصلها، تأكد من حفظ عبارة الاسترداد الخاصة بها.",
            "message": "ستُحذف جميع الحسابات من هذا الجهاز. قبل المتابعة، تأكد من حفظ نسخة احتياطية من كلماتك السرّية الـ24."
        },
        "changeCurrency": "تغيير العملة الرئيسية إلى {{currency}}"
    },
    "neocrypto": {
        "buttonTitle": "شراء",
        "alert": {
            "title": "كيف تتم عملية الدفع؟",
            "message": "املأ الحقول المطلوبة ⁦->⁩ اختر العملة المشفّرة وحدد عنوان المحفظة ومبلغ الشراء ⁦->⁩ انتقل إلى الدفع ⁦->⁩ أدخل بيانات الفوترة بدقة. يعالج شركاؤنا مدفوعات بطاقتك الائتمانية بأمان ⁦->⁩ أكمل عملية الشراء. لا حاجة إلى حساب!"
        },
        "title": "اشترِ GRAM ببطاقة ائتمان بعملة USD أو EUR أو RUB",
        "description": "سنحوّلك إلى Neocrypto. تتولى Neocrypto تقديم خدمات الدفع، وهي منصة مستقلة مملوكة لطرف ثالث.\n\nيرجى قراءة شروط خدمة Neocrypto والموافقة عليها قبل استخدام الخدمة.",
        "doNotShow": "عدم إظهار هذا مجددًا عند استخدام Neocrypto",
        "termsAndPrivacy": "قرأت وأوافق على ",
        "confirm": {
            "title": "هل أنت متأكد من رغبتك في إغلاق هذا النموذج؟",
            "message": "ستفقد جميع التغييرات التي أجريتها"
        }
    },
    "known": {
        "deposit": "إيداع",
        "depositOk": "قُبل الإيداع",
        "withdraw": "طلب سحب ⁦{{coins}} GRAM⁩",
        "withdrawAll": "طلب سحب جميع العملات",
        "withdrawLiquid": "سحب",
        "withdrawCompleted": "اكتمل السحب",
        "withdrawRequested": "تم طلب السحب",
        "upgrade": "ترقية الكود إلى ⁦{{hash}}⁩",
        "upgradeOk": "اكتملت الترقية",
        "cashback": "Tokenback",
        "tokenSent": "تم إرسال الرمز",
        "tokenReceived": "تم استلام الرمز",
        "holders": {
            "topUpTitle": "مبلغ الشحن",
            "accountTopUp": "إضافة ⁦{{amount}} GRAM⁩ إلى الرصيد",
            "accountJettonTopUp": "إضافة رصيد إلى الحساب",
            "limitsChange": "تغيير الحدود",
            "limitsTitle": "الحدود",
            "limitsOneTime": "لكل معاملة",
            "limitsDaily": "يوميًا",
            "limitsMonthly": "شهريًا",
            "accountLimitsChange": "تغيير الحدود"
        }
    },
    "jetton": {
        "token": "رمز",
        "productButtonTitle": "الرموز",
        "productButtonSubtitle": "{{jettonName}} و{{count}} من الرموز الأخرى",
        "hidden": "الرموز المخفية",
        "liquidPoolDescriptionDedust": "سيولة ⁦{{name0}}/{{name1}}⁩ على منصة DeDust اللامركزية",
        "liquidPoolDescriptionStonFi": "سيولة ⁦{{name0}}/{{name1}}⁩ على منصة STON.fi اللامركزية",
        "emptyBalance": "الرصيد صفر",
        "jettonsNotFound": "لم يتم العثور على رموز"
    },
    "connections": {
        "extensions": "الإضافات",
        "connections": "الاتصالات"
    },
    "accounts": {
        "active": "نشط",
        "noActive": "لا توجد حسابات نشطة",
        "disabled": "مخفي",
        "alertActive": "تعيين {{symbol}} كحساب نشط",
        "alertDisabled": "إخفاء {{symbol}}",
        "description": "لإظهار الحساب على الشاشة الرئيسية أو إخفائه، اضغط مطوّلًا على زر الحساب في الشاشة الرئيسية أو اضغط على الحساب في هذه القائمة.",
        "noAccounts": "ليس لديك أي حسابات بعد"
    },
    "spamFilter": {
        "minAmount": "الحد الأدنى لمبلغ GRAM",
        "dontShowComments": "إخفاء التعليقات على المعاملات المزعجة",
        "minAmountDescription": "ستُصنّف المعاملات التي تقل قيمتها عن ⁦{{amount}} GRAM⁩ تلقائيًا كمعاملات مزعجة",
        "applyConfig": "تطبيق إعدادات فلتر المعاملات المزعجة المحددة",
        "denyList": "فلتر يدوي للمعاملات المزعجة",
        "denyListEmpty": "لا توجد عناوين محظورة",
        "unblockConfirm": "رفع الحظر عن العنوان",
        "blockConfirm": "تصنيف العنوان كمزعج",
        "description": "لحظر عنوان يدويًا، افتح قائمة المعاملة أو العنوان واختر «تصنيف العنوان كمزعج»."
    },
    "security": {
        "title": "الأمان",
        "passcodeSettings": {
            "setupTitle": "إعداد رقم PIN",
            "confirmTitle": "تأكيد رقم PIN",
            "changeTitle": "تغيير رقم PIN",
            "resetTitle": "إعادة تعيين رقم PIN",
            "resetDescription": "إذا نسيت رقم PIN، فيمكنك إعادة تعيينه بإدخال الكلمات السرّية الـ24 التي دوّنتها عند إنشاء المحفظة.",
            "resetAction": "إعادة تعيين",
            "error": "رقم PIN غير صحيح",
            "tryAgain": "إعادة المحاولة",
            "success": "تم تعيين رقم PIN بنجاح",
            "enterNew": "إنشاء رقم PIN",
            "confirmNew": "تأكيد رقم PIN الجديد",
            "enterCurrent": "أدخل رقم PIN",
            "enterPrevious": "أدخل رقم PIN الحالي",
            "enterNewDescription": "يمنحك إعداد رقم PIN حماية إضافية عند استخدام التطبيق",
            "changeLength": "استخدام رقم PIN من {{length}} خانات",
            "forgotPasscode": "هل نسيت رقم PIN؟",
            "logoutAndReset": "تسجيل الخروج ومسح جميع بيانات المحفظة من هذا الجهاز"
        },
        "auth": {
            "biometricsPermissionCheck": {
                "title": "يلزم منح الإذن",
                "message": "اسمح للتطبيق باستخدام المصادقة البيومترية للتحقق من هويتك",
                "openSettings": "فتح الإعدادات",
                "authenticate": "المصادقة برمز دخول الجهاز"
            },
            "biometricsSetupAgain": {
                "title": "رُصدت بيانات بيومترية جديدة",
                "message": "أعد إعداد المصادقة البيومترية من إعدادات الأمان",
                "setup": "إعداد",
                "authenticate": "المتابعة برمز دخول الجهاز"
            },
            "biometricsReenable": {
                "title": "هل تريد إعادة تفعيل المصادقة البيومترية؟",
                "message": "تغيّرت البيانات البيومترية على جهازك، لذا أُوقفت المصادقة البيومترية. يمكنك إعادة تفعيلها الآن.",
                "enable": "تفعيل",
                "notNow": "ليس الآن"
            },
            "biometricsCooldown": {
                "title": "المصادقة البيومترية متوقفة مؤقتًا",
                "message": "حاول لاحقًا، أو اقفل جهازك ثم افتحه برمز دخول الجهاز لتفعيل المصادقة البيومترية."
            },
            "biometricsCorrupted": {
                "title": "المصادقة البيومترية غير متاحة ولم يُعيَّن رقم PIN",
                "message": "قبل الضغط على «استعادة»، تأكد من أن الكلمات السرّية الـ24 بحوزتك. سيؤدي الضغط على «استعادة» إلى تسجيل خروجك ومسح بيانات المحفظة من هذا الجهاز. استخدم تلك الكلمات لاستعادة محفظتك.",
                "messageLogout": "سيؤدي الضغط على «تسجيل الخروج» إلى حذف جميع المحافظ من هذا الجهاز. تأكد أولًا من قدرتك على استعادتها كلها.",
                "logout": "تسجيل الخروج",
                "restore": "استعادة"
            },
            "canceled": {
                "title": "أُلغي",
                "message": "أُلغيت المصادقة. حاول مجددًا."
            }
        }
    },
    "report": {
        "title": "إبلاغ",
        "scam": "احتيال",
        "bug": "خلل تقني",
        "spam": "محتوى مزعج",
        "offense": "محتوى مسيء",
        "posted": "أُرسل بلاغك",
        "error": "تعذّر إرسال البلاغ",
        "message": "رسالة (مطلوبة)",
        "reason": "سبب البلاغ"
    },
    "review": {
        "title": "تقييم الإضافة",
        "rating": "التقييم",
        "review": "مراجعة (اختيارية)",
        "heading": "العنوان",
        "error": "تعذّر نشر المراجعة",
        "posted": "شكرًا لملاحظاتك!",
        "postedDescription": "ستُنشر مراجعتك بعد التحقق منها"
    },
    "deleteAccount": {
        "title": "هل أنت متأكد من رغبتك في حذف حسابك؟",
        "action": "حذف الحساب وجميع البيانات",
        "logOutAndDelete": "تسجيل الخروج وحذف جميع البيانات",
        "description": "ستُحذف جميع البيانات والمحفظة المحددة من هذا الجهاز، وسيُحذف حسابك على سلسلة الكتل.\nعليك تحويل جميع عملات GRAM إلى محفظة أخرى. قبل المتابعة، تأكد من أن رصيد حسابك يزيد على ⁦{{amount}} GRAM⁩ لإتمام المعاملة.",
        "complete": "تم حذف الحساب",
        "error": {
            "hasNfts": "تحتوي محفظتك على رموز NFT. لحذف الحساب، أرسلها إلى محفظة أخرى.",
            "fetchingNfts": "تعذّر التحقق مما إذا كانت المحفظة تحتوي على رموز NFT. لحذف الحساب، تأكد من خلوّها من هذه الرموز.",
            "hasUSDTBalanceTitle": "لديك رصيد USDT في محفظتك",
            "hasUSDTBalanceMessage": "لحذف الحساب، أرسل رصيد USDT إلى محفظة أخرى."
        },
        "confirm": {
            "selectedWalletTitle": "هل تريد حذف المحفظة المحددة؟",
            "selectedWalletMessage": "ستُحذف هذه المحفظة فقط من التطبيق. وستُحوّل جميع عملات GRAM الموجودة فيها إلى العنوان الذي حددته.\nتحقّق جيدًا من عنوان المستلم قبل المتابعة. تُفرض رسوم سلسلة الكتل المعتادة على هذه المعاملة.",
            "title": "هل أنت متأكد من رغبتك في حذف حسابك وجميع البيانات من هذا التطبيق؟",
            "message": "سيُحذف حسابك وجميع البيانات من هذا التطبيق وستُحوّل جميع عملات GRAM إلى عنوان المحفظة الذي حددته.\nتحقّق جيدًا من عنوان المستلم قبل المتابعة. تُفرض رسوم سلسلة الكتل المعتادة على هذه المعاملة."
        },
        "checkRecipient": "تحقق من المستلم",
        "checkRecipientDescription": "لإلغاء تنشيط حسابك، عليك تحويل جميع الأموال إلى محفظة أخرى (عنوان المستلم). راجع العنوان بعناية قبل المتابعة."
    },
    "logout": {
        "title": "هل أنت متأكد من رغبتك في تسجيل الخروج من {{name}}؟",
        "logoutDescription": "سيتعطل الوصول إلى المحفظة. هل حفظت عبارة الاسترداد؟"
    },
    "contacts": {
        "title": "جهات الاتصال",
        "contact": "جهة اتصال",
        "unknown": "غير معروف",
        "contacts": "جهات اتصالي",
        "name": "الاسم الأول",
        "lastName": "اسم العائلة",
        "company": "الشركة",
        "add": "إضافة جهة اتصال",
        "edit": "تعديل",
        "save": "حفظ",
        "notes": "ملاحظات",
        "alert": {
            "name": "الاسم غير صحيح",
            "nameDescription": "لا يمكن ترك اسم جهة الاتصال فارغًا أو إدخال أكثر من 126 حرفًا",
            "notes": "حقل غير صحيح",
            "notesDescription": "لا يمكن أن يتجاوز طول أي حقل في جهة الاتصال 280 حرفًا"
        },
        "delete": "حذف جهة الاتصال",
        "empty": "لا توجد جهات اتصال بعد",
        "description": "لإضافة عنوان إلى جهات اتصالك، اضغط مطوّلًا على معاملة أو عنوان، أو استخدم زر «إضافة جهة اتصال» إن كان متاحًا، أو اختر عنوانًا من المعاملات الأخيرة أدناه.",
        "contactAddress": "عنوان جهة الاتصال",
        "search": "الاسم أو عنوان المحفظة",
        "new": "جهة اتصال جديدة"
    },
    "currency": {
        "USD": "دولار أمريكي",
        "EUR": "يورو",
        "RUB": "روبل روسي",
        "GBP": "جنيه إسترليني",
        "CHF": "فرنك سويسري",
        "CNY": "يوان صيني",
        "KRW": "وون كوري جنوبي",
        "IDR": "روبية إندونيسية",
        "INR": "روبية هندية",
        "JPY": "ين ياباني"
    },
    "txActions": {
        "addressShare": "مشاركة العنوان",
        "addressContact": "إضافة العنوان إلى جهات الاتصال",
        "addressContactEdit": "تعديل جهة الاتصال",
        "addressMarkSpam": "تصنيف العنوان كمزعج",
        "viewInExplorer": "عرض في المستكشف",
        "txShare": "مشاركة المعاملة",
        "txRepeat": "تكرار المعاملة",
        "view": "عرض في Tonviewer",
        "share": {
            "address": "عنوان TON",
            "transaction": "معاملة TON"
        }
    },
    "hardwareWallet": {
        "ledger": "Ledger",
        "title": "توصيل Ledger",
        "description": "محفظة Ledger المادية",
        "installationIOS": "افتح قفل Ledger، ووصّله بهاتفك عبر Bluetooth، ثم اسمح لتطبيق Tonhub بالوصول إليه.",
        "installationAndroid": "افتح قفل Ledger، ووصّله بهاتفك عبر Bluetooth أو كابل USB، ثم اسمح لتطبيق Tonhub بالوصول إليه.",
        "installationGuide": "دليل توصيل Ledger بشبكة TON",
        "connectionDescriptionAndroid": "وصّل Ledger عبر USB أو Bluetooth",
        "connectionDescriptionIOS": "وصّل Ledger عبر Bluetooth",
        "connectionHIDDescription_1": "1. شغّل جهاز Ledger وافتح قفله",
        "connectionHIDDescription_2": "2. اضغط على «متابعة»",
        "openTheAppDescription": "افتح تطبيق TON على جهاز Ledger",
        "unlockLedgerDescription": "افتح قفل جهاز Ledger",
        "chooseAccountDescription": "اختر الحساب الذي تريد استخدامه",
        "bluetoothScanDescription_1": "1. شغّل جهاز Ledger وافتح قفله",
        "bluetoothScanDescription_2": "2. تأكد من تفعيل Bluetooth",
        "bluetoothScanDescription_3": "3. اضغط على «مسح ضوئي» للبحث عن الأجهزة المتاحة، ثم اختر جهاز Ledger Nano X المناسب",
        "bluetoothScanDescription_3_and": "3. اضغط على «مسح ضوئي» للبحث عن الأجهزة المتاحة. سنحتاج إلى الوصول إلى بيانات موقع الجهاز وإلى إذن البحث عن أجهزة قريبة.",
        "bluetoothScanDescription_4_and": "4. ثم اختر جهاز Ledger Nano X المناسب",
        "openAppVerifyAddress": "راجع عنوان الحساب الذي اخترته، ثم تحقّق من العنوان باستخدام تطبيق TON على جهاز Ledger عندما يُطلب منك ذلك.",
        "devices": "أجهزتك",
        "connection": "الاتصال",
        "actions": {
            "connect": "توصيل Ledger",
            "selectAccount": "اختيار حساب",
            "account": "الحساب رقم {{account}}",
            "loadAddress": "التحقق من العنوان",
            "connectHid": "توصيل Ledger عبر USB",
            "connectBluetooth": "توصيل Ledger عبر Bluetooth",
            "scanBluetooth": "المسح مجددًا",
            "confirmOnLedger": "التحقق على Ledger",
            "sending": "في انتظار المعاملة",
            "sent": "أُرسلت المعاملة",
            "mainAddress": "العنوان الرئيسي",
            "givePermissions": "منح الأذونات"
        },
        "confirm": {
            "add": "هل أنت متأكد من رغبتك في إضافة هذا التطبيق؟",
            "remove": "هل أنت متأكد من رغبتك في إزالة هذا التطبيق؟"
        },
        "errors": {
            "bleTitle": "خطأ في Bluetooth",
            "noDevice": "لم يتم العثور على أي جهاز",
            "appNotOpen": "تطبيق TON غير مفتوح على جهاز Ledger",
            "openApp": "افتح تطبيق TON على جهاز Ledger",
            "turnOnBluetooth": "فعّل Bluetooth وحاول مجددًا",
            "lostConnection": "انقطع الاتصال بجهاز Ledger",
            "transactionNotFound": "لم يتم العثور على المعاملة",
            "transactionRejected": "رُفضت المعاملة",
            "transferFailed": "فشل التحويل",
            "permissions": "اسمح بالوصول إلى Bluetooth وموقع الجهاز",
            "unknown": "خطأ غير معروف",
            "reboot": "أعد تشغيل جهازك وحاول مجددًا",
            "turnOnLocation": "فعّل خدمات الموقع وحاول مجددًا. هذه الخدمات ضرورية للبحث عن الأجهزة القريبة.",
            "locationServicesUnauthorized": "لم يُمنح إذن استخدام خدمات الموقع",
            "bluetoothScanFailed": "فشل البحث عبر Bluetooth",
            "unsafeTransfer": "اسمح بالتوقيع الأعمى في تطبيق TON Ledger",
            "userCanceled": "رُفض على جهاز Ledger",
            "updateApp": "حدّث تطبيق TON إلى أحدث إصدار في Ledger Live",
            "permissionsIos": "اسمح بالوصول إلى Bluetooth"
        },
        "moreAbout": "المزيد عن Ledger",
        "verifyAddress": {
            "title": "تأكيد العنوان على Ledger",
            "message": "تحقق من هذا العنوان على جهاز Ledger: ⁦{{address}}⁩",
            "action": "تحقق",
            "invalidAddressTitle": "العنوان غير صالح",
            "invalidAddressMessage": "هذا العنوان غير صالح. راجعه وحاول مجددًا.",
            "failed": "تعذّر التحقق من العنوان",
            "failedMessage": "أعد توصيل جهاز Ledger وحاول مجددًا",
            "verifying": "تأكيد على Ledger",
            "validAddressTitle": "هذا العنوان صالح"
        }
    },
    "devTools": {
        "webView": {
            "domainKey": "مفتاح النطاق",
            "createDomainKey": "إنشاء مفتاح للنطاق",
            "exists": "موجود",
            "missing": "لا يوجد مفتاح للنطاق",
            "mainButtonApi": "واجهة API للزر الرئيسي",
            "statusBarApi": "واجهة API لشريط الحالة",
            "toasterApi": "واجهة API للإشعارات المنبثقة",
            "queryApi": "واجهة API للاستعلامات"
        },
        "logs": {
            "empty": "لا توجد أخطاء لإرسالها",
            "result": "تم الإرسال: {{sent}}، فشل الإرسال: {{failed}}",
            "confirmClear": "هل أنت متأكد من رغبتك في حذف جميع الأخطاء المخزّنة؟",
            "clear": "مسح جميع الأخطاء",
            "cleared": "تم مسح جميع الأخطاء",
            "title": "سجلات الأخطاء",
            "stored": "الأخطاء المخزّنة",
            "sending": "جارٍ الإرسال… (⁦{{sent}}/{{total}}⁩)",
            "sendAll": "إرسال جميع الأخطاء",
            "refresh": "تحديث",
            "recent": "الأخطاء الأخيرة"
        },
        "storage": {
            "kind": "نوع التخزين",
            "ref": "مرجع التخزين",
            "key": "مفتاح التخزين",
            "biometrics": "حالة المصادقة البيومترية",
            "unset": "غير محدد",
            "passcode": "حالة رمز الدخول",
            "check": "إعادة التحقق من حالة تخزين المفاتيح",
            "local": "التخزين المحلي في WebView",
            "openHolders": "افتح حساب Holders أولًا للتحقق من الحالة",
            "object": "كائن LocalStorage",
            "readWrite": "القراءة والكتابة في LocalStorage",
            "size": "حجم LocalStorage",
            "count": "عدد المفاتيح",
            "noKeys": "لا توجد مفاتيح"
        },
        "unavailable": "غير متاح",
        "available": "متاح",
        "copyPrivateKeyTitle": "نسخ المفتاح الخاص إلى الحافظة",
        "copyPrivateKeyWarning": "تحذير! نسخ مفتاحك الخاص إلى الحافظة غير آمن. إذا تابعت، فعلى مسؤوليتك الخاصة. استخدم هذا الخيار للتصدير إلى محفظة Phantom فقط.",
        "copySolanaKey": "نسخ مفتاح Solana الخاص",
        "clearCache": "مسح ذاكرة التخزين المؤقت وإعادة الضبط",
        "storageStatus": "حالة التخزين",
        "screenProtector": "حماية الشاشة",
        "enabled": "مفعّلة",
        "disabled": "معطّلة",
        "refetchCards": "جلب البطاقات مجددًا",
        "refetchStatus": "جلب الحالة مجددًا",
        "devWebView": "WebView للمطوّرين",
        "exportWallets": "🔐 تصدير المحافظ باستخدام PGP",
        "importWallets": "📥 استيراد المحافظ باستخدام PGP",
        "openLedgerSignData": "فتح LedgerSignData",
        "storeCode": "رمز المتجر",
        "countryCode": "رمز البلد",
        "holdersChat": "دردشة Holders بالذكاء الاصطناعي",
        "greeting": "مرحبًا، كيف حالك؟",
        "flags": {
            "endpoint": "نقطة نهاية Whales Connect",
            "resetTo": "هل تريد إعادة الضبط إلى {{endpoint}}؟",
            "flag": "علامة: {{key}}",
            "restart": "أعد تشغيل التطبيق لتطبيق التغيير.",
            "reset": "إعادة ضبط",
            "defaultValue": "{{value}} (افتراضي)",
            "prompt": "القيمة الافتراضية: {{endpoint}}. اترك الحقل فارغًا لاستعادتها."
        },
        "ledger": {
            "notConnected": "غير متصل",
            "title": "توقيع بيانات التطبيق باستخدام Ledger",
            "dataCell": "خلية البيانات (Base64)",
            "extCell": "خلية الإضافة (Base64)",
            "request": "الطلب",
            "signature": "التوقيع",
            "cell": "الخلية",
            "timestamp": "الطابع الزمني"
        },
        "pgp": {
            "noWallet": "لم تختر محفظة",
            "enterKey": "أدخل مفتاح PGP العام للمستلم",
            "invalidKey": "تنسيق مفتاح PGP العام غير صالح",
            "encrypted": "تم التشفير بنجاح!",
            "encryptFailed": "تعذّر تشفير المحفظة",
            "exportTitle": "تصدير باستخدام PGP",
            "exportHint": "شفّر عبارة استرداد محفظتك الحالية باستخدام PGP. أدخل المفتاح العام للمستلم لإنشاء نسخة احتياطية مشفّرة.",
            "wallet": "المحفظة المراد تصديرها",
            "recipientKey": "مفتاح PGP العام للمستلم",
            "encrypting": "جارٍ التشفير…",
            "encrypt": "🔐 تشفير",
            "message": "الرسالة المشفّرة",
            "sendHint": "اضغط للنسخ. أرسل هذه الرسالة المشفّرة إلى المستلم.",
            "loadFailed": "تعذّر تحميل زوج مفاتيح PGP",
            "created": "تم إنشاء زوج مفاتيح PGP!",
            "createFailed": "تعذّر إنشاء زوج مفاتيح PGP",
            "paste": "الصق الرسالة المشفّرة",
            "missingKeys": "لا يوجد زوج مفاتيح متاح. حمّل زوجًا أو أنشئ واحدًا.",
            "invalidMessage": "تنسيق الرسالة المشفّرة باستخدام PGP غير صالح",
            "walletMissing": "لم يتم العثور على محفظة في البيانات بعد فك تشفيرها",
            "invalidPhrase": "عبارة الاسترداد في البيانات المشفّرة غير صالحة",
            "alreadyExists": "كلا إصداري المحفظة موجودان بالفعل",
            "imported": "تم استيراد المحفظة «{{name}}» بنجاح",
            "decryptFailed": "تعذّر فك تشفير الرسالة. تأكد من أن المرسل استخدم مفتاحك العام لتشفيرها.",
            "importTitle": "استيراد باستخدام PGP",
            "importHint": "استورد محفظة من نسخة احتياطية مشفّرة باستخدام PGP. شارك مفتاحك العام مع المرسل، ثم الصق الرسالة المشفّرة أدناه.",
            "publicKey": "مفتاحك العام",
            "noKeypair": "ليس لديك زوج مفاتيح PGP بعد. أنشئ زوجًا لاستلام نسخ احتياطية مشفّرة للمحفظة.",
            "creating": "جارٍ الإنشاء…",
            "create": "🔐 إنشاء زوج مفاتيح PGP",
            "unlockHint": "زوج مفاتيح PGP محفوظ بأمان. افتح القفل لعرض مفتاحك العام.",
            "unlock": "🔓 فتح قفل زوج مفاتيح PGP",
            "share": "شارك هذا المفتاح مع المرسل ليتمكّن من تشفير النسخة الاحتياطية لك.",
            "copyPublic": "📋 نسخ المفتاح العام",
            "pasteHint": "الصق الرسالة المشفّرة التي تلقيتها.",
            "importing": "جارٍ الاستيراد…",
            "importWallet": "📥 استيراد المحفظة",
            "complete": "✅ اكتمل الاستيراد"
        },
        "switchNetwork": "الشبكة",
        "switchNetworkAlertTitle": "جارٍ التبديل إلى شبكة {{network}}",
        "switchNetworkAlertMessage": "هل أنت متأكد من رغبتك في تبديل الشبكة؟",
        "switchNetworkAlertAction": "تبديل",
        "copySeed": "نسخ عبارة الاسترداد",
        "copySeedAlertTitle": "نسخ عبارة الاسترداد المكوّنة من 24 كلمة إلى الحافظة",
        "copySeedAlertMessage": "تحذير! نسخ عبارة الاسترداد المكوّنة من 24 كلمة إلى الحافظة غير آمن. إذا تابعت، فعلى مسؤوليتك الخاصة.",
        "copySeedAlertAction": "نسخ",
        "holdersOfflineApp": "تطبيق Holders دون اتصال"
    },
    "wallets": {
        "choose_versions": "اختر المحافظ التي تريد إضافتها",
        "noVersionTitle": "اختر إصدارًا",
        "noVersionDescription": "لم تختر إصدار المحفظة",
        "switchToAlertTitle": "جارٍ التبديل إلى {{wallet}}",
        "switchToAlertMessage": "هل أنت متأكد من رغبتك في تبديل المحفظة؟",
        "switchToAlertAction": "تبديل",
        "addNewTitle": "إضافة محفظة",
        "addNewAlertTitle": "جارٍ إضافة محفظة جديدة",
        "addNewAlertMessage": "هل أنت متأكد من رغبتك في إضافة محفظة جديدة؟",
        "addNewAlertAction": "إضافة",
        "alreadyExistsAlertTitle": "المحفظة موجودة بالفعل",
        "alreadyExistsAlertMessage": "توجد محفظة بهذا العنوان بالفعل",
        "settings": {
            "changeAvatar": "تغيير الصورة الرمزية",
            "selectAvatarTitle": "الصورة",
            "selectColorTitle": "لون الخلفية"
        }
    },
    "webView": {
        "errorWithCode": "خطأ {{code}}: {{error}}",
        "checkInternetAndReload": "تحقق من اتصالك بالإنترنت وحاول إعادة تحميل الصفحة",
        "contactSupportOrTryToReload": "تواصل مع الدعم أو حاول إعادة تحميل الصفحة",
        "contactSupport": "التواصل مع الدعم"
    },
    "appAuth": {
        "description": "لمتابعة تسجيل الدخول إلى التطبيق"
    },
    "screenCapture": {
        "title": "لقطة شاشة رائعة، لكن التقاطها ليس آمنًا",
        "description": "ننصحك بشدة بألّا تحتفظ بنسخ رقمية غير مشفّرة من عبارة الاسترداد. يشمل ذلك حفظها على جهاز كمبيوتر أو في حساب على الإنترنت أو التقاط صور للشاشة.",
        "action": "حسنًا، أتحمّل المخاطر"
    },
    "onboarding": {
        "avatar": "يمكنك هنا تغيير صورة محفظتك واسمها",
        "wallet": "يمكنك هنا إضافة محفظة جديدة أو التبديل بين محافظك",
        "price": "يمكنك هنا تغيير عملتك الرئيسية"
    },
    "newAddressFormat": {
        "title": "تنسيق العنوان",
        "fragmentTitle": "نوع العنوان الجديد",
        "learnMore": "المزيد عن العناوين الجديدة",
        "shortDescription": "سيجعل تحديث العناوين سلسلة كتل TON أكثر أمانًا واستقرارًا. ستستمر جميع الأصول المرسلة إلى عنوانك القديم في الوصول إلى محفظتك.",
        "description_0_0": "أعلنت شبكة TON مؤخرًا ",
        "description_0_link": "عن هذا التحديث",
        "description_0_1": " للعناوين وطلبت من جميع المحافظ دعمه.",
        "title_1": "لماذا؟",
        "description_1": "يتيح التحديث للمطوّرين التمييز بين عناوين المحافظ وعناوين العقود وتجنّب الأخطاء عند إرسال المعاملات.",
        "title_2": "ماذا عليك أن تفعل؟",
        "description_2": "اضغط على الزر في الشاشة السابقة واسمح لنا بعرض جميع العناوين في التطبيق بالتنسيق الجديد. يمكنك العودة إلى التنسيق القديم من الإعدادات.",
        "title_3": "ماذا سيحدث للعنوان القديم؟",
        "description_3": "ستستمر جميع عملات GRAM والرموز ورموز NFT والأصول الأخرى المرسلة إلى عنوانك القديم في الوصول إلى محفظتك.",
        "description_4": "يمكنك الاطّلاع على التفاصيل التقنية للترقية في",
        "action": "استخدام {{format}}",
        "oldAddress": "العنوان القديم",
        "newAddress": "العنوان الجديد",
        "bannerTitle": "تحديث عنوانك",
        "bannerDescription": "من EQ إلى UQ"
    },
    "changelly": {
        "title": "Changelly منصة فورية لتبادل العملات المشفّرة لا تحتفظ بأموالك",
        "description": "أنت على وشك استخدام خدمة Changelly التي تديرها جهة مستقلة لا تربطها أي علاقة بتطبيق Tonhub.\nللمتابعة، يجب الموافقة على شروط الاستخدام وسياسة الخصوصية.",
        "dontShowTitle": "عدم إظهار هذا مجددًا عند استخدام Changelly",
        "bannerTitle": "إيداعات USDC",
        "bannerDescription": "تتوفر الآن شبكات Tron وSolana وEthereum وPolygon!",
        "tonhubBannerTitle": "أصبحت خدمة Changelly متاحة في Tonhub!",
        "tonhubBannerDescription": "الإيداع من سلاسل كتل أخرى",
        "minimumAmount": "الحد الأدنى للمبلغ: ⁦{{amount}}⁩",
        "maximumAmount": "الحد الأقصى للمبلغ: ⁦{{amount}}⁩"
    },
    "order": {
        "enterAmount": "أدخل مبلغ التحويل",
        "give": "تدفع",
        "get": "تستلم",
        "exchangeRate": "سعر الصرف",
        "networkServiceFee": "رسوم الشبكة والخدمة",
        "serviceFee": "رسوم الخدمة",
        "poweredBy": "مقدّم الخدمة:",
        "continue": "متابعة",
        "sendToDeposit": "أرسل {{currency}} إلى عنوان الإيداع",
        "waitingTransfer": "في انتظار التحويل…",
        "amount": "المبلغ",
        "address": "العنوان",
        "network": "الشبكة",
        "youSend": "ترسل",
        "wallet": "المحفظة",
        "youGet": "تستلم",
        "closeOrder": "إغلاق الطلب",
        "deposit": "إيداع",
        "underReview": "قيد المراجعة",
        "reviewDescription": "تراجع Changelly تحويلك. يُرجى الانتظار وعدم إرسال الأموال مرة أخرى.",
        "waitingForTransfer": "في انتظار التحويل",
        "chooseCrypto": "اختر عملة مشفّرة",
        "chooseAsset": "اختر الأصل الذي تريد استلامه:",
        "orderCloseTitle": "هل أنت متأكد من رغبتك في إغلاق هذا الطلب؟",
        "orderCloseDescription": "بمجرد إغلاق الطلب، ستفقد نهائيًا أي أموال سبق إرسالها إلى العنوان المحدد ولن تتمكن من استردادها.\n\nإذا واجهت مشكلة أو كان لديك سؤال، فتواصل مع فريق الدعم لدينا.",
        "orderCloseConfirm": "نعم، أوافق على إغلاق الطلب",
        "contactSupport": "التواصل مع الدعم",
        "info": {
            "title": {
                "pending": "الإيداع في الطريق",
                "success": "تم الإيداع بنجاح",
                "failure": "فشل الإيداع"
            },
            "description": {
                "pending": "تم استلام الدفعة. تستغرق إضافة الرصيد من 5 دقائق إلى 10 ساعات.",
                "success": "وصلت العملة المشفّرة إلى حسابك",
                "failure": "فشل الدفع. يُرجى التواصل مع الدعم."
            },
            "notifications": {
                "amountCopiedSuccess": "نُسخ المبلغ بنجاح",
                "payAddressCopiedSuccess": "نُسخ العنوان بنجاح",
                "orderClosedSuccess": "أُغلق الطلب بنجاح"
            },
            "status": {
                "pending": "في الطريق",
                "success": "تم الدفع بنجاح",
                "failure": "فشل الدفع"
            }
        }
    },
    "w5": {
        "banner": {
            "title": "إضافة محفظة W5",
            "description": "تحويل USDT دون دفع رسوم الغاز بعملة GRAM"
        },
        "update": {
            "title": "ترقية المحفظة إلى W5",
            "subtitle_1": "تحويل USDT دون دفع رسوم الغاز بعملة GRAM",
            "description_1": "لم تعد بحاجة إلى GRAM لإرسال USDT. يمكنك دفع رسوم المعاملة من رصيد الرموز لديك.",
            "subtitle_2": "وفّر في الرسوم",
            "description_2": "مع W5 يمكنك زيادة عدد العمليات في المعاملة الواحدة إلى 60 ضعفًا وتوفير الكثير من الرسوم.",
            "subtitle_3": "لن تتغيّر عبارة الاسترداد",
            "description_3": "تستخدم محفظتا V4 وW5 عبارة الاسترداد نفسها. يمكنك التبديل بين الإصدارين في أي وقت باختيار العنوان المطلوب أعلى الشاشة الرئيسية.",
            "switch_button": "التبديل إلى W5"
        },
        "gaslessInfo": "لا تحتاج إلى GRAM لدفع رسوم الغاز عند إرسال هذا الرمز. ستُخصم الرسوم مباشرةً من رصيدك من الرمز."
    },
    "browser": {
        "suggestions": {
            "tonviewer": "مستكشف شبكة TON من Tonviewer لتحليل سلسلة الكتل",
            "stonFi": "STON.fi — منصة تداول لامركزية تعتمد على صانع سوق آلي على شبكة TON",
            "domains": "شراء أسماء نطاقات ⁦.ton⁩",
            "cryptoBlog": "مدوّنة Crypto Penetration 🔩",
            "getgems": "Getgems — سوق رموز NFT على شبكة TON"
        },
        "listings": {
            "categories": {
                "other": "أخرى",
                "exchange": "منصات التداول",
                "defi": "DeFi",
                "nft": "NFT",
                "games": "الألعاب",
                "social": "التواصل الاجتماعي",
                "utils": "الأدوات",
                "services": "الخدمات"
            },
            "title": "مختارات لك"
        },
        "refresh": "إعادة التحميل",
        "back": "رجوع",
        "forward": "إلى الأمام",
        "share": "مشاركة",
        "search": {
            "placeholder": "بحث",
            "invalidUrl": "عنوان URL غير صالح",
            "urlNotReachable": "يتعذّر الوصول إلى عنوان URL هذا",
            "suggestions": {
                "web": "البحث باستخدام {{engine}}",
                "ddg": "DuckDuckGo",
                "google": "Google"
            }
        },
        "alertModal": {
            "message": "أنت على وشك فتح تطبيق ويب تابع لطرف ثالث. لسنا مسؤولين عن محتوى تطبيقات الأطراف الثالثة أو أمانها.",
            "action": "فتح"
        }
    },
    "swap": {
        "title": "DeDust.io — منصة تداول لامركزية تعتمد على صانع سوق آلي على شبكة The Open Network",
        "description": "أنت على وشك استخدام خدمة DeDust.io التي تديرها جهة مستقلة لا تربطها أي علاقة بتطبيق Tonhub.\nللمتابعة، يجب الموافقة على شروط الاستخدام وسياسة الخصوصية.",
        "termsAndPrivacy": "قرأت وأوافق على ",
        "dontShowTitle": "عدم إظهار هذا مجددًا عند استخدام DeDust.io"
    },
    "mandatoryAuth": {
        "title": "تحقق من نسختك الاحتياطية",
        "description": "فعّل التحقق عند فتح المحفظة. يساعد ذلك في حماية بيانات بطاقتك المصرفية.",
        "alert": "دوّن الكلمات السرّية الـ24 الواردة في قسم «الأمان» في إعدادات المحفظة. سيساعدك ذلك على استعادة الوصول إذا فقدت هاتفك أو نسيت رقم PIN.",
        "confirmDescription": "دوّنت الكلمات السرّية الـ24 لمحفظتي وحفظتها في مكان آمن",
        "action": "تفعيل",
        "settingsDescription": "يلزم التحقق من الهوية لأن التطبيق يعرض منتجات مصرفية. ستظل البيانات الحساسة مخفية إلى أن تفعّل المصادقة."
    },
    "update": {
        "callToAction": "تحديث Tonhub",
        "forceTitle": "يلزم التحديث",
        "forceDescription": "لم يعد هذا الإصدار من Tonhub مدعومًا. حدّث التطبيق للمتابعة.",
        "forceSupport": "التواصل مع الدعم"
    },
    "savings": {
        "ton": "حساب توفير GRAM",
        "usdt": "حساب توفير USDT",
        "general": "حساب توفير {{symbol}}"
    },
    "spending": {
        "ton": "حساب إنفاق GRAM",
        "usdt": "حساب إنفاق USDT",
        "general": "حساب إنفاق {{symbol}}"
    },
    "solana": {
        "instructions": {
            "createAssociatedTokenAccount": "إنشاء حساب ATA",
            "unknown": "تعليمة غير معروفة",
            "systemTransfer": "تحويل SOL",
            "createAccount": "إنشاء حساب",
            "tokenTransfer": "تحويل رموز",
            "depositCard": "إيداع في الحساب",
            "closeCard": "إغلاق البطاقة",
            "updateCardLimits": "تحديث حدود البطاقة",
            "executeWithdrawal": "تنفيذ السحب",
            "cancelWithdrawal": "إلغاء السحب",
            "allocateWithdrawals": "تخصيص عمليات السحب",
            "deleteCard": "حذف البطاقة",
            "updateCardStateV2": "تحديث حالة البطاقة",
            "createRoot": "إنشاء الجذر",
            "issueCard": "إصدار بطاقة",
            "refund": "استرداد المبلغ",
            "syncCardBalance": "مزامنة رصيد البطاقة",
            "updateCardState": "تحديث حالة البطاقة",
            "withdrawFromTreasure": "السحب من الخزينة",
            "addToWhitelist": "إضافة إلى قائمة السماح",
            "removeFromWhitelist": "إزالة من قائمة السماح",
            "resetWhitelist": "إعادة تعيين قائمة السماح",
            "changeController": "تغيير جهة التحكّم",
            "changeGracefulPeriod": "تغيير فترة السماح",
            "assignNewTreasureAuthority": "تعيين مسؤول جديد للخزينة",
            "setSupportAuthority": "تحديد مسؤول الدعم",
            "setWithdrawalConfig": "ضبط إعدادات السحب",
            "fixIncorrectDeposit": "تصحيح إيداع خاطئ",
            "instruction-12": "تحويل"
        },
        "banner": {
            "title": "شبكة Solana متاحة الآن",
            "description": "استلم عملات SOL وUSDC واحتفظ بها وأرسلها"
        }
    },
    "iban": {
        "banner": {
            "title": "الإيداع عبر IBAN",
            "description": "احصل على وصول مبكر"
        }
    },
    "walletRequests": {
        "title": "يريد شخص ما إرسال أموال إليك. أكّد أن هذا عنوانك.",
        "description": "إذا كان صاحب هذا العنوان يستخدم Tonhub، فيمكنك أن تطلب منه التحقق من صحة العنوان وملكيته له.",
        "request": "طلب تأكيد",
        "confirmed": "تم تأكيد العنوان!",
        "declined": "رُفض الطلب",
        "expired": "انتهت صلاحية الطلب",
        "pending": "في انتظار التأكيد…"
    },
    "aiChat": {
        "title": "مساعد الذكاء الاصطناعي",
        "sessionId": "الجلسة",
        "connecting": "جارٍ الاتصال…",
        "noConnection": "لا يوجد اتصال",
        "welcomeTitle": "مرحبًا بك في دردشة الذكاء الاصطناعي!",
        "welcomeSubtitle": "اسأل عن نفقاتك أو اطلب نصيحة",
        "placeholder": "اكتب رسالة…",
        "characterCount": "⁦{{count}}/1000⁩",
        "recoveringRequest": "جارٍ استعادة الطلب…",
        "clearHistory": "مسح السجل",
        "reconnect": "إعادة الاتصال",
        "messageTooLong": "الرسالة طويلة جدًا. الحد الأقصى 1000 حرف.",
        "notConnected": "لا يوجد اتصال بخادم الدردشة",
        "loadingProfile": "جارٍ تحميل الملف الشخصي…",
        "profileNotAvailable": "الملف الشخصي غير متاح. تحقق من حسابك في Holders.",
        "errors": {
            "certificateError": "تعذّر التحقق من الشهادة. راجع إعدادات SSL على الخادم.",
            "connectionError": "خطأ في اتصال WebSocket",
            "sessionNotFound": "لم يتم العثور على الجلسة",
            "invalidUserId": "تنسيق معرّف المستخدم غير صالح"
        },
        "initMessage": {
            "holdersTx": "أخبرني بالمزيد عن هذه المعاملة: {{tx}}"
        },
        "banner": {
            "title": "إدارة مالية ذكية",
            "description": "افهم نفقاتك بصورة أفضل"
        },
        "tx": {
            "transaction": "معاملة: {{type}}",
            "categories": {
                "any": "الكل",
                "culture": "الثقافة",
                "entertainment": "الترفيه",
                "finance": "الخدمات المالية",
                "groceries": "البقالة",
                "health_and_beauty": "الصحة والجمال",
                "home_and_utilities": "المنزل والمرافق",
                "professional_services": "الخدمات المهنية",
                "public_administrations": "الجهات الحكومية",
                "restaurants": "المطاعم",
                "shopping": "التسوّق",
                "software": "البرمجيات",
                "transport": "النقل",
                "travel": "السفر",
                "withdrawal": "السحب",
                "purchase": "المشتريات",
                "general": "عام",
                "purchase_reversal": "المبالغ المستردّة",
                "deposit": "الإيداعات",
                "other": "النظام"
            }
        }
    }
};

export default schema;
