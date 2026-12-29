import type { DraftSchema } from "./drafts";

const schema: DraftSchema = {
    "lang": "fa",
    "common": {
        "testnetOnly": "{{service}} فقط در شبکه آزمایشی در دسترس است",
        "mainnetOnly": "{{service}} فقط در شبکه اصلی در دسترس است",
        "and": "و",
        "accept": "پذیرش",
        "start": "شروع",
        "continue": "ادامه",
        "continueAnyway": "با این حال ادامه دهید",
        "back": "بازگشت",
        "logout": "خروج",
        "logoutFrom": "خروج از {{name}}",
        "cancel": "لغو",
        "balance": "موجودی",
        "totalBalance": "موجودی کل",
        "walletAddress": "آدرس کیف پول",
        "recipientAddress": "آدرس گیرنده",
        "recipient": "گیرنده",
        "copy": "کپی",
        "copiedAlert": "در کلیپ‌بورد کپی شد",
        "copied": "کپی شد",
        "share": "اشتراک‌گذاری",
        "send": "ارسال",
        "yes": "بله",
        "no": "خیر",
        "amount": "مبلغ",
        "today": "امروز",
        "yesterday": "دیروز",
        "comment": "توضیح",
        "products": "محصولات",
        "confirm": "تأیید",
        "soon": "به‌زودی",
        "in": "تا",
        "max": "حداکثر",
        "close": "بستن",
        "delete": "حذف",
        "apply": "اعمال",
        "domainOrAddress": "آدرس کیف پول یا دامنه",
        "domainOrAddressOrContact": "آدرس، دامنه یا نام",
        "domain": "دامنه",
        "search": "جستجو",
        "termsOfService": "شرایط استفاده",
        "privacyPolicy": "سیاست حفظ حریم خصوصی",
        "apy": "APY",
        "tx": "تراکنش",
        "add": "افزودن",
        "connect": "اتصال",
        "gotIt": "متوجه شدم",
        "error": "خطا",
        "wallet": "کیف پول",
        "wallets": "کیف پول‌ها",
        "cards": "کارت‌ها",
        "later": "بعداً",
        "select": "انتخاب",
        "show": "نمایش",
        "hide": "پنهان کردن",
        "showAll": "نمایش همه",
        "hideAll": "پنهان کردن همه",
        "done": "انجام شد",
        "mainWallet": "کیف پول اصلی",
        "walletName": "نام کیف پول",
        "from": "از",
        "to": "به",
        "transaction": "تراکنش",
        "somethingWentWrong": "مشکلی پیش آمد",
        "checkInternetConnection": "اتصال اینترنت را بررسی کنید",
        "reload": "بارگیری مجدد",
        "errorOccurred": "خطایی رخ داد: {{error}}",
        "recent": "اخیر",
        "ok": "باشه",
        "attention": "توجه",
        "save": "ذخیره",
        "assets": "دارایی‌ها",
        "message": "پیام",
        "messages": "پیام‌ها",
        "airdrop": "ایردراپ",
        "myWallets": "کیف پول‌های من",
        "showMore": "نمایش بیشتر",
        "balances": "موجودی‌ها",
        "loading": "در حال بارگیری…",
        "notFound": "پیدا نشد",
        "unverified": "تأییدنشده",
        "addressBook": "دفترچه آدرس",
        "gasless": "پرداخت کارمزد با توکن",
        "address": "آدرس",
        "poolAddress": "آدرس استخر",
        "currencyChanged": "ارز تغییر کرد",
        "required": "الزامی",
        "operation": "عملیات",
        "description": "شرح",
        "openSettings": "باز کردن تنظیمات",
        "exchanges": "صرافی‌ها",
        "directDepositAddress": "آدرس واریز مستقیم",
        "goBackTo": "بازگشت به {{name}}",
        "viewIn": "مشاهده در {{name}}",
        "moreAbout": "بیشتر درباره {{name}}"
    },
    "syncStatus": {
        "connecting": "در حال اتصال",
        "updating": "در حال به‌روزرسانی",
        "online": "متصل"
    },
    "home": {
        "home": "خانه",
        "history": "تاریخچه",
        "browser": "مرورگر",
        "settings": "تنظیمات"
    },
    "settings": {
        "version": "نسخه {{version}}",
        "title": "بیشتر",
        "backupKeys": "پشتیبان‌گیری از کیف پول",
        "holdersAccounts": "حساب‌های پرداخت",
        "migrateOldWallets": "انتقال کیف پول‌های قدیمی",
        "termsOfService": "شرایط استفاده",
        "privacyPolicy": "سیاست حفظ حریم خصوصی",
        "developerTools": "ابزارهای توسعه‌دهنده",
        "spamFilter": "فیلتر هرزنامه",
        "primaryCurrency": "ارز اصلی",
        "experimental": "آزمایشی",
        "support": {
            "title": "پشتیبانی",
            "telegram": "Telegram",
            "form": "فرم پشتیبانی",
            "holders": "کارت بانکی و حساب‌ها",
            "tonhub": "Tonhub"
        },
        "telegram": "عضویت در کانال Telegram ما",
        "rateApp": "امتیاز به برنامه",
        "deleteAccount": "حذف حساب",
        "theme": "پوسته",
        "searchEngine": "موتور جستجو",
        "deleteWallet": "حذف کیف پول",
        "deleteWalletWithName": "حذف کیف پول «{{name}}»",
        "disconnectWallet": "قطع اتصال کیف پول",
        "disconnectWalletWithName": "قطع اتصال کیف پول «{{name}}»",
        "language": "زبان"
    },
    "walletImportSelector": {
        "description": "عبارت بازیابی را وارد کنید یا Ledger را به‌صورت امن متصل کنید",
        "title": "وارد کردن کیف پول",
        "seed": "کلمات عبارت بازیابی را وارد کنید"
    },
    "ledgerOnboarding": {
        "title": "تنظیم امنیت",
        "description": "پیش از اتصال Ledger، برای تکمیل تنظیمات امنیتی یک کیف پول دیگر می‌سازیم",
        "button": "ساخت کیف پول"
    },
    "theme": {
        "title": "پوسته",
        "light": "روشن",
        "dark": "تیره",
        "system": "مطابق سیستم"
    },
    "wallet": {
        "sync": "در حال دانلود اطلاعات کیف پول",
        "balanceTitle": "موجودی Gram",
        "owner": "مالک",
        "mainAccount": "حساب اصلی",
        "actions": {
            "receive": "دریافت",
            "send": "ارسال",
            "buy": "خرید",
            "swap": "تبدیل",
            "deposit": "واریز",
            "payments": "پرداخت‌ها",
            "scan": "اسکن"
        },
        "empty": {
            "message": "هنوز تراکنشی ندارید",
            "receive": "دریافت GRAM",
            "description": "اولین تراکنش خود را انجام دهید"
        },
        "pendingTransactions": "تراکنش‌های در انتظار"
    },
    "transactions": {
        "title": "تراکنش‌ها",
        "history": "تاریخچه",
        "filter": {
            "holders": "کارت‌ها",
            "ton": "تراکنش‌های کیف پول",
            "any": "همه",
            "type": "نوع",
            "accounts": "هزینه‌ها"
        }
    },
    "tx": {
        "sending": "در حال ارسال",
        "sent": "ارسال شد",
        "received": "دریافت شد",
        "bounced": "برگشت خورد",
        "tokenTransfer": "انتقال توکن",
        "airdrop": "ایردراپ",
        "tokenMint": "صدور توکن",
        "failed": "ناموفق",
        "timeout": "مهلت تمام شد",
        "batch": "دسته‌ای"
    },
    "txPreview": {
        "sendAgain": "ارسال دوباره",
        "blockchainFee": "کارمزد شبکه",
        "blockchainFeeDescription": "این کارمزد که GAS هم نام دارد، برای پردازش موفق تراکنش در بلاکچین ضروری است. مقدار GAS به میزان کاری بستگی دارد که اعتبارسنج‌ها برای گنجاندن تراکنش در بلاک انجام می‌دهند."
    },
    "receive": {
        "title": "دریافت",
        "subtitleTon": "فقط Gram و توکن‌های شبکهٔ TON را به این آدرس بفرستید. در غیر این صورت ممکن است دارایی خود را از دست بدهید.",
        "subtitleSolana": "فقط SOL و توکن‌های SPL را از طریق شبکهٔ Solana به این آدرس بفرستید. در غیر این صورت ممکن است دارایی خود را از دست بدهید.",
        "share": {
            "title": "آدرس من در Tonhub",
            "button": "اشتراک‌گذاری جزئیات",
            "error": "آدرس به اشتراک گذاشته نشد. دوباره تلاش کنید یا با پشتیبانی تماس بگیرید"
        },
        "holdersJettonWarning": "فقط {{symbol}} را به این آدرس منتقل کنید. اگر توکن دیگری بفرستید، آن را از دست خواهید داد.",
        "assets": "توکن‌ها و حساب‌ها",
        "fromExchange": "واریز از صرافی",
        "fromAnotherWallet": "واریز از کیف پول دیگر",
        "otherCoins": "سایر توکن‌ها",
        "deposit": "واریز به"
    },
    "transfer": {
        "title": "ارسال",
        "titleAction": "اقدام",
        "confirm": "آیا مطمئنید که می‌خواهید ادامه دهید؟",
        "error": {
            "invalidAddress": "آدرس نامعتبر است",
            "invalidAddressMessage": "آدرس گیرنده را بررسی کنید",
            "invalidAmount": "مبلغ نامعتبر است",
            "invalidDomain": "دامنه نامعتبر است",
            "invalidDomainString": "بین 4 تا 126 نویسه. فقط حروف لاتین (a-z)، ارقام (0-9) و خط تیره (-) مجازند. خط تیره نباید در ابتدا یا انتها باشد.",
            "sendingToYourself": "نمی‌توانید برای خودتان کوین بفرستید",
            "zeroCoins": "مبلغ ارسالی نمی‌تواند صفر باشد",
            "zeroCoinsAlert": "تعداد کوین‌های ارسالی صفر است",
            "notEnoughCoins": "موجودی شما کافی نیست",
            "addressIsForTestnet": "این آدرس مربوط به شبکه آزمایشی است",
            "addressCantReceive": "این آدرس نمی‌تواند کوین دریافت کند",
            "addressIsNotActive": "این کیف پول سابقه‌ای ندارد",
            "addressIsNotActiveDescription": "یعنی تاکنون از این آدرس کیف پول تراکنشی انجام نشده است",
            "invalidTransaction": "تراکنش نامعتبر است",
            "invalidTransactionMessage": "جزئیات تراکنش را بررسی کنید",
            "memoRequired": "برای جلوگیری از از دست رفتن وجه، ممو یا تگ را اضافه کنید",
            "holdersMemoRequired": "توضیح/MEMO",
            "memoChange": "تغییر ممو یا تگ به «{{memo}}»",
            "statusUnknown": "وضعیت تراکنش نامشخص است. برای جلوگیری از پرداخت دوباره، پیش از تلاش مجدد سابقهٔ کیف پول خود را بررسی کنید.",
            "gaslessFailed": "ارسال تراکنش ناموفق بود",
            "gaslessFailedMessage": "دوباره تلاش کنید یا با پشتیبانی تماس بگیرید",
            "gaslessFailedEstimate": "برآورد کارمزد ممکن نشد. بعداً دوباره تلاش کنید یا با پشتیبانی تماس بگیرید",
            "gaslessCooldown": "پرداخت کارمزد گس با توکن فقط هر چند دقیقه یک بار ممکن است. صبر کنید یا کارمزد تراکنش را با GRAM بپردازید.",
            "gaslessCooldownTitle": "پیش از تراکنش بعدی چند دقیقه صبر کنید",
            "gaslessCooldownWait": "صبر می‌کنم",
            "gaslessCooldownPayTon": "پرداخت گس با GRAM",
            "gaslessNotEnoughFunds": "موجودی ناکافی",
            "gaslessNotEnoughFundsMessage": "مبلغ انتقال بدون پرداخت جداگانه گس با احتساب کارمزد از موجودی شما بیشتر است. مبلغ کمتری بفرستید یا با پشتیبانی تماس بگیرید",
            "gaslessTryLater": "بعداً دوباره تلاش کنید",
            "gaslessTryLaterMessage": "بعداً دوباره تلاش کنید یا با پشتیبانی تماس بگیرید",
            "gaslessNotEnoughCoins": "کارمزد لازم برای ارسال: ⁦{{fee}}⁩، کسری: ⁦{{missing}}⁩",
            "notEnoughJettons": "موجودی {{symbol}} کافی نیست",
            "jettonChange": "گیرنده فقط {{symbol}} می‌پذیرد. گیرنده یا ارز انتقال را تغییر دهید",
            "ledgerErrorConnectionTitle": "Ledger متصل نیست",
            "ledgerErrorConnectionMessage": "Ledger را متصل کنید و دوباره تلاش کنید",
            "notEnoughGasTitle": "موجودی GRAM برای کارمزد گس کافی نیست",
            "notEnoughGasMessage": "کیف پولتان را با GRAM شارژ کنید (حداقل ⁦{{diff}} GRAM⁩ دیگر لازم است) و دوباره تلاش کنید"
        },
        "changeJetton": "تغییر به {{symbol}}",
        "sendAll": "حداکثر",
        "scanQR": "اسکن کد QR",
        "sendTo": "ارسال به",
        "fee": "کارمزد بلاکچین: ⁦{{fee}}⁩",
        "feeEmpty": "کارمزدها بعداً محاسبه می‌شوند",
        "feeTitle": "کارمزدهای بلاکچین",
        "feeTotalTitle": "مجموع کارمزدهای بلاکچین",
        "purpose": "هدف تراکنش",
        "comment": "پیام (اختیاری)",
        "commentDescription": "این پیام در بلاکچین برای همه قابل مشاهده خواهد بود",
        "commentRequired": "پیش از ارسال ممو یا تگ را بررسی کنید",
        "commentLabel": "پیام",
        "checkComment": "پیش از ارسال بررسی کنید",
        "confirmTitle": "تأیید تراکنش",
        "confirmManyTitle": "تأیید {{count}} تراکنش",
        "unknown": "عملیات ناشناخته",
        "moreDetails": "جزئیات بیشتر",
        "gasFee": "کارمزد گس",
        "contact": "مخاطب شما",
        "firstTime": "اولین ارسال",
        "requestsToSign": "{{app}} امضای شما را درخواست کرده است",
        "smartContract": "عملیات قرارداد هوشمند",
        "txsSummary": "جمع کل",
        "txsTotal": "مبلغ کل",
        "gasDetails": "جزئیات گس",
        "jettonGas": "گس ارسال توکن",
        "unusualJettonsGas": "گس بیشتر از معمول است",
        "unusualJettonsGasTitle": "کارمزد ارسال توکن ⁦{{amount}} GRAM⁩ است",
        "unusualJettonsGasMessage": "کارمزد تراکنش توکن (گس) بیشتر از معمول است",
        "addressNotActive": "از این کیف پول هنوز تراکنشی ارسال نشده است",
        "wrongJettonTitle": "توکن اشتباه",
        "wrongJettonMessage": "می‌خواهید توکنی بفرستید که ندارید",
        "notEnoughJettonsTitle": "توکن کافی نیست",
        "notEnoughJettonsMessage": "تعداد توکن‌های ارسالی از موجودی شما بیشتر است",
        "aboutFees": "درباره کارمزدها",
        "aboutFeesDescription": "کارمزد تراکنش در بلاکچین به عواملی مانند شلوغی شبکه، حجم تراکنش، قیمت گس و تنظیمات بلاکچین بستگی دارد. هرچه تقاضا برای پردازش تراکنش‌ها بیشتر یا حجم تراکنش (پیام یا توضیح) بزرگ‌تر باشد، کارمزد بالاتر می‌رود.",
        "gaslessTransferSwitch": "پرداخت کارمزد گس با {{symbol}}",
        "solana": {
            "error": {
                "title": "خطای تراکنش Solana",
                "networkRequestFailed": "خطای شبکه. بعداً دوباره تلاش کنید یا با پشتیبانی تماس بگیرید",
                "connectionTimeout": "مهلت اتصال تمام شد. بعداً دوباره تلاش کنید یا با پشتیبانی تماس بگیرید",
                "connectionRefused": "اتصال رد شد. بعداً دوباره تلاش کنید یا با پشتیبانی تماس بگیرید",
                "connectionReset": "اتصال قطع شد. بعداً دوباره تلاش کنید یا با پشتیبانی تماس بگیرید",
                "insufficientLamports": "موجودی SOL کافی نیست",
                "insufficientLamportsWithAmount": "موجودی SOL کافی نیست، ⁦{{amount}}⁩ دیگر لازم است",
                "insufficientTokenFunds": "توکن کافی نیست",
                "rateLimited": "تقاضا زیاد است. بعداً دوباره تلاش کنید یا با پشتیبانی تماس بگیرید",
                "signingFailed": "امضای تراکنش ناموفق بود",
                "insufficientFundsForRentTitle": "موجودی کمتر از حداقل است",
                "insufficientFundsForRent": "موجودی SOL برای ارسال به ⁦{{address}}⁩ کافی نیست. حداقل موجودی تخمینی: ⁦{{amount}}⁩",
                "blockhashExpired": "مهلت تراکنش تمام شد. دوباره تلاش کنید",
                "accountNotFound": "حساب گیرنده پیدا نشد",
                "accountNotInitialized": "حساب گیرنده هنوز در بلاکچین راه‌اندازی نشده است",
                "insufficientFundsForFee": "موجودی SOL برای کارمزد تراکنش کافی نیست",
                "customProgramError": "خطای برنامه (کد: {{code}})",
                "transactionTooLarge": "حجم تراکنش بیش از حد است",
                "duplicateTransaction": "این تراکنش قبلاً پردازش شده است",
                "simulationFailed": "شبیه‌سازی تراکنش ناموفق بود",
                "unknownError": "خطای ناشناخته‌ای رخ داد"
            }
        }
    },
    "auth": {
        "phoneVerify": "تأیید شماره تلفن",
        "phoneNumber": "شماره تلفن",
        "phoneTitle": "شماره شما",
        "phoneSubtitle": "برای تأیید شماره‌تان\nکد تأیید می‌فرستیم.",
        "codeTitle": "کد را وارد کنید",
        "codeSubtitle": "کد تأیید ارسال شد به ",
        "codeHint": "کد",
        "title": "ورود به {{name}}",
        "message": "درخواست اتصال به حساب {{wallet}} کیف پول شما را دارد",
        "hint": "هیچ وجهی به برنامه منتقل نمی‌شود و برنامه به کوین‌های شما دسترسی نخواهد داشت.",
        "action": "اجازه دادن",
        "expired": "مهلت این درخواست احراز هویت تمام شده است",
        "failed": "احراز هویت ناموفق بود",
        "completed": "این درخواست احراز هویت قبلاً انجام شده است",
        "authorized": "درخواست مجوز تأیید شد",
        "authorizedDescription": "اکنون می‌توانید به برنامه برگردید.",
        "noExtensions": "هنوز افزونه‌ای ندارید",
        "noApps": "هنوز برنامه‌ای متصل نیست",
        "name": "برنامه‌های متصل",
        "yourWallet": "کیف پول شما",
        "revoke": {
            "title": "آیا مطمئنید که می‌خواهید مجوز دسترسی را لغو کنید؟",
            "message": "ارتباط کیف پول با برنامه قطع می‌شود، اما همیشه می‌توانید برای اتصال مجدد تلاش کنید.",
            "action": "لغو دسترسی"
        },
        "apps": {
            "title": "برنامه‌های مورد اعتماد",
            "delete": {
                "title": "این افزونه حذف شود؟",
                "message": "ارتباط کیف پول با افزونه قطع می‌شود، اما همیشه می‌توانید برای اتصال مجدد تلاش کنید."
            },
            "description": "برنامه‌ها و افزونه‌هایی که به آن‌ها مجوز داده‌اید اینجا نمایش داده می‌شوند. هر زمان می‌توانید دسترسی هرکدام را لغو کنید.",
            "installExtension": "افزونه این برنامه را نصب و باز کنید",
            "moreWallets": "کیف پول‌های دیگر ({{count}})",
            "connectionSecureDescription": "هیچ وجهی به برنامه منتقل نمی‌شود و برنامه به کوین‌های شما دسترسی نخواهد داشت.",
            "invalidManifest": "خطای مانیفست برنامه",
            "invalidManifestDescription": "برنامه به کیف پول شما متصل نشد. با پشتیبانی آن تماس بگیرید.",
            "authorized": "{{name}} به کیف پول شما متصل شد"
        },
        "consent": "با زدن «ادامه» موارد زیر را می‌پذیرید:"
    },
    "install": {
        "title": "درخواست اتصال",
        "message": "<strong>{{name}}</strong> می‌خواهد به حساب شما متصل شود",
        "action": "نصب"
    },
    "sign": {
        "title": "درخواست امضا",
        "message": "درخواست امضای پیام",
        "hint": "هیچ مبلغی به برنامه منتقل نمی‌شود و برنامه به سکه‌های شما دسترسی نخواهد داشت.",
        "action": "امضا",
        "binary": "پیام با محتوای دودویی",
        "binaryData": "داده‌های دودویی",
        "cellSchema": "ساختار سلول",
        "cellData": "داده‌های سلول"
    },
    "migrate": {
        "title": "انتقال کیف پول‌های قدیمی",
        "subtitle": "اگر از کیف پول‌های منسوخ استفاده می‌کردید، می‌توانید همه وجوه را به‌طور خودکار از آدرس‌های قدیمی منتقل کنید.",
        "inProgress": "در حال انتقال کیف پول‌های قدیمی…",
        "transfer": "در حال انتقال کوین از ⁦{{address}}⁩",
        "check": "در حال بررسی آدرس ⁦{{address}}⁩",
        "keyStoreTitle": "تغییر روش محافظت",
        "keyStoreSubtitle": "برای اینکه کلیدهایتان همیشه امن بمانند، روش محافظت از آن‌ها را به‌روز کرده‌ایم. برای انتقال کلیدها به فضای ذخیره‌سازی امن جدید به اجازه شما نیاز داریم.",
        "failed": "انتقال ناموفق بود"
    },
    "qr": {
        "title": "دوربین را به سمت کد QR بگیرید",
        "requestingPermission": "در حال درخواست دسترسی به دوربین…",
        "noPermission": "برای اسکن کدهای QR اجازه دسترسی به دوربین بدهید",
        "requestPermission": "باز کردن تنظیمات",
        "failedToReadFromImage": "کد QR از تصویر خوانده نشد",
        "galleryPermissionTitle": "مجوز لازم است",
        "galleryPermissionMessage": "برای اسکن کدهای QR از عکس‌ها، برنامه باید به گالری دسترسی داشته باشد"
    },
    "products": {
        "addNew": "افزودن محصول جدید",
        "tonConnect": {
            "errors": {
                "connection": "خطای اتصال",
                "invalidKey": "کلید dApp نامعتبر است",
                "invalidSession": "نشست نامعتبر است",
                "invalidTestnetFlag": "شبکه نامعتبر است",
                "alreadyCompleted": "درخواست قبلاً انجام شده است",
                "unknown": "خطای ناشناخته‌ای رخ داد. دوباره تلاش کنید یا با پشتیبانی تماس بگیرید"
            },
            "successAuth": "متصل"
        },
        "savings": "پس‌انداز",
        "accounts": "توکن‌ها",
        "services": "افزونه‌ها",
        "oldWallets": {
            "title": "کیف پول‌های قدیمی",
            "subtitle": "برای انتقال کیف پول‌های قدیمی بزنید"
        },
        "transactionRequest": {
            "title": "درخواست تراکنش دریافت شد",
            "subtitle": "برای دیدن درخواست بزنید",
            "groupTitle": "درخواست‌های تراکنش",
            "wrongNetwork": "شبکه اشتباه",
            "wrongFrom": "فرستنده اشتباه",
            "invalidFrom": "آدرس فرستنده نامعتبر است",
            "noConnection": "برنامه متصل نیست",
            "expired": "مهلت درخواست تمام شد",
            "invalidRequest": "درخواست نامعتبر است",
            "failedToReport": "تراکنش ارسال شد، اما Tonhub نتوانست به برنامه اطلاع دهد.",
            "failedToReportCanceled": "Tonhub نتوانست نتیجه را به برنامه اطلاع دهد."
        },
        "signatureRequest": {
            "title": "درخواست امضا دریافت شد",
            "subtitle": "برای دیدن درخواست بزنید"
        },
        "staking": {
            "stakedUsde": "USDe استیک‌شده",
            "earnings": "درآمد",
            "title": "استیکینگ Gram (نام قبلی: TON)",
            "usdeTitle": "استیکینگ USDe",
            "balance": "موجودی استیکینگ",
            "subtitle": {
                "join": "با {{tokenName}} تا ⁦{{apy}}%⁩ درآمد کسب کنید",
                "joined": "تا ⁦{{apy}}%⁩ درآمد کسب کنید",
                "rewards": "سود تخمینی",
                "apy": "بازده سالانهٔ سپرده (APY): ⁦~13.3⁩",
                "devPromo": "کوین‌های آزمایشی خود را چند برابر کنید"
            },
            "pools": {
                "title": "استخرهای استیکینگ",
                "active": "فعال",
                "best": "بهترین",
                "alternatives": "جایگزین",
                "private": "استخرهای خصوصی",
                "restrictedTitle": "دسترسی به استخر محدود است",
                "restrictedMessage": "این استخر استیکینگ فقط برای اعضای Whales Club است",
                "viewClub": "مشاهده Whales Club",
                "nominators": "نامزدکنندگان",
                "nominatorsDescription": "برای همه",
                "club": "باشگاه",
                "clubDescription": "برای اعضای Whales Club",
                "team": "تیم",
                "teamDescription": "برای اعضای تیم Ton Whales و 15 عضو برتر Whales Club",
                "joinClub": "پیوستن",
                "joinTeam": "پیوستن",
                "clubBanner": "به باشگاه ما بپیوندید",
                "clubBannerLearnMore": "آشنایی با باشگاه ما",
                "clubBannerDescription": "برای اعضای Whales Club",
                "teamBanner": "به تیم ما بپیوندید",
                "teamBannerLearnMore": "آشنایی با تیم ما",
                "teamBannerDescription": "برای تیم ما و 15 عضو برتر Whales Club",
                "epnPartners": "شرکای ePN",
                "epnPartnersDescription": "به بیش از 200,000 مدیر وب‌سایت بپیوندید",
                "moreAboutEPN": "اطلاعات",
                "lockups": "استخر دارایی‌های قفل‌شده",
                "lockupsDescription": "دارندگان مبالغ بالای قفل‌شده در TON می‌توانند درآمد بیشتری کسب کنند",
                "tonkeeper": "Tonkeeper",
                "tonkeeperDescription": "کیف پول موبایلی ساده برای TON",
                "liquid": "استیکینگ نقدشونده",
                "liquidDescription": "GRAM استیک کنید و در عوض توکن wsTON بگیرید",
                "rateTitle": "نرخ تبدیل",
                "liquidUsde": "استیکینگ نقدشونده USDe",
                "liquidUsdeDescription": "USDe استیک کنید و در عوض توکن tsUSDe بگیرید",
                "ethenaPoints": "پاداش بیشتری بگیرید",
                "ethenaPointsDescription": "برای افزایش پاداش استیکینگ، تأیید هویت را تکمیل کنید"
            },
            "transfer": {
                "stakingWarning": "هر زمان می‌توانید با مبلغ دلخواه استیکینگ را شروع کنید یا مبلغ قبلی را افزایش دهید. حداقل مبلغ را در نظر داشته باشید: ⁦{{minAmount}}⁩",
                "depositStakeTitle": "استیکینگ",
                "depositStakeConfirmTitle": "تأیید استیکینگ",
                "withdrawStakeTitle": "درخواست برداشت",
                "withdrawStakeConfirmTitle": "تأیید برداشت",
                "topUpTitle": "افزایش موجودی",
                "topUpConfirmTitle": "تأیید افزایش موجودی",
                "notEnoughStaked": "موجودی استیک‌شده شما کافی نیست",
                "confirmWithdraw": "ثبت درخواست برداشت",
                "confirmWithdrawReady": "برداشت فوری",
                "restrictedTitle": "دسترسی به این استخر استیکینگ محدود است",
                "restrictedMessage": "اگر آدرس کیف پولتان در فهرست مجاز نباشد، وجه شما در استیکینگ شرکت نمی‌کند و تا زمان برداشت در موجودی استخر می‌ماند",
                "notEnoughCoinsFee": "موجودی GRAM کیف پولتان برای پرداخت کارمزد کافی نیست. باید بیش از ⁦{{amount}} GRAM⁩ در موجودی اصلی کیف پول داشته باشید، نه در موجودی استیکینگ.",
                "notEnoughCoins": "موجودی کیف پول برای افزایش موجودی استیکینگ کافی نیست",
                "ledgerSignText": "استیکینگ: {{action}}"
            },
            "nextCycle": "چرخه بعدی",
            "cycleNote": "همه تراکنش‌ها با پایان چرخه اعمال می‌شوند",
            "cycleNoteWithdraw": "درخواست شما پس از پایان چرخه اجرا می‌شود. برداشت را باید دوباره تأیید کنید.",
            "buttonTitle": "استیک کردن",
            "balanceTitle": "موجودی استیکینگ",
            "actions": {
                "deposit": "واریز",
                "top_up": "افزایش موجودی",
                "withdraw": "برداشت",
                "calc": "محاسبه",
                "swap": "تبدیل فوری"
            },
            "join": {
                "title": "اعتبارسنج TON شوید",
                "message": "استیکینگ به کل اکوسیستم TON سود می‌رساند. با کمک به امنیت شبکه می‌توانید پاداش بگیرید",
                "buttonTitle": "شروع کسب درآمد",
                "moreAbout": "درباره استخر استیکینگ Ton Whales",
                "earn": "کسب درآمد تا",
                "onYourTons": "از GRAM خود",
                "apy": "13.3%",
                "yearly": "APY",
                "cycle": "هر 36 ساعت پاداش استیکینگ بگیرید",
                "ownership": "GRAM استیک‌شده همچنان متعلق به شماست",
                "withdraw": "هر زمان برداشت یا واریز کنید",
                "successTitle": "⁦{{amount}} GRAM⁩ استیک شد",
                "successEtimation": "درآمد سالانه تخمینی شما ⁦{{amount}} GRAM (${{price}})⁩ است.",
                "successNote": "GRAM استیک‌شده شما با شروع چرخه بعدی فعال می‌شود."
            },
            "pool": {
                "balance": "کل مبلغ استیک‌شده",
                "members": "نامزدکنندگان",
                "profitability": "بازدهی"
            },
            "empty": {
                "message": "هنوز تراکنشی ندارید"
            },
            "pending": "در انتظار",
            "withdrawStatus": {
                "pending": "برداشت در انتظار است",
                "ready": "آماده برداشت",
                "withdrawNow": "برای برداشت فوری بزنید"
            },
            "depositStatus": {
                "pending": "واریز در انتظار است"
            },
            "withdraw": "برداشت",
            "sync": "در حال دانلود اطلاعات استیکینگ",
            "unstake": {
                "title": "آیا مطمئنید که می‌خواهید درخواست برداشت بدهید؟",
                "message": "توجه کنید که با درخواست برداشت، همه واریزهای در انتظار هم برگشت می‌خورند."
            },
            "unstakeLiquid": {
                "title": "برداشت wsTON",
                "message": "پس از پایان چرخه می‌توانید مستقیماً برداشت کنید یا برای تبدیل فوری wsTON به GRAM از این سرویس استفاده کنید: "
            },
            "unstakeLiquidUsde": {
                "title": "برداشت tsUSDe",
                "message": "بلافاصله پس از پایان دورهٔ قفل (7 روز پس از اولین درخواست لغو استیکینگ) می‌توانید وجهتان را برداشت کنید. برای تبدیل فوری tsUSDe به USDe به این پلتفرم بروید: "
            },
            "learnMore": "اطلاعات",
            "moreInfo": "اطلاعات بیشتر",
            "calc": {
                "yearly": "پاداش سالانه",
                "monthly": "پاداش ماهانه",
                "daily": "پاداش روزانه",
                "note": "با احتساب همه کارمزدها",
                "text": "ماشین حساب درآمد",
                "yearlyTopUp": "سود پس از افزایش موجودی",
                "yearlyTotal": "مجموع پاداش یک سال",
                "yearlyCurrent": "سود فعلی (در یک سال)",
                "topUpTitle": "پاداش سالانه شما",
                "goToTopUp": "رفتن به بخش افزایش موجودی"
            },
            "info": {
                "rate": "تا ⁦13.3%⁩",
                "rateTitle": "APY",
                "frequency": "هر 36 ساعت",
                "frequencyTitle": "تناوب پرداخت پاداش",
                "minDeposit": "حداقل واریز",
                "poolFee": "3.3%",
                "poolFeeTitle": "کارمزد استخر",
                "depositFee": "کارمزد واریز",
                "withdrawFee": "کارمزد برداشت",
                "withdrawRequestFee": "کارمزد درخواست برداشت",
                "withdrawCompleteFee": "کارمزد درخواست تکمیل برداشت",
                "depositFeeDescription": "کارمزد واریز GRAM. مبلغ استفاده‌نشده به کیف پولتان برمی‌گردد.",
                "withdrawFeeDescription": "مقدار GRAM لازم برای انتقال جهت پوشش کارمزدهای برداشت. مبلغ مصرف‌نشده به کیف پولتان برمی‌گردد",
                "withdrawCompleteDescription": "مقدار GRAM لازم برای انتقال جهت پوشش کارمزدهای تکمیل برداشت. مبلغ مصرف‌نشده به کیف پولتان برمی‌گردد",
                "blockchainFee": "کارمزد بلاکچین",
                "cooldownTitle": "دوره ساده‌شده",
                "cooldownActive": "فعال",
                "cooldownInactive": "غیرفعال",
                "cooldownDescription": "در این دوره همه تراکنش‌ها بلافاصله اعمال می‌شوند",
                "cooldownAlert": "در آغاز هر چرخه استیکینگ، دوره ساده‌شده فعال است. در این دوره برداشت و افزایش موجودی فوری است و لازم نیست تا پایان چرخه صبر کنید. برای برداشت به تراکنش دوم نیاز ندارید، بنابراین کارمزد برداشت نصف می‌شود. اگر این دوره در هر دو استخر فعال باشد، می‌توانید بدون از دست دادن سود چرخه، وجه را بین آن‌ها منتقل کنید.",
                "lockedAlert": "در طول چرخه استیکینگ برداشت‌ها و واریزها در انتظار می‌مانند. همه تراکنش‌ها با پایان چرخه اعمال می‌شوند"
            },
            "minAmountWarning": "حداقل مبلغ ⁦{{minAmount}} GRAM⁩ است",
            "tryAgainLater": "بعداً دوباره تلاش کنید",
            "banner": {
                "estimatedEarnings": "درآمد سالانهٔ تخمینی شما به میزان ⁦{{amount}} GRAM ({{price}})⁩ کاهش می‌یابد",
                "estimatedEarningsDev": "درآمد سالانه تخمینی شما کاهش می‌یابد",
                "message": "آیا مطمئنید که می‌خواهید به استیکینگ پایان دهید؟"
            },
            "activePools": "استخرهای فعال",
            "analytics": {
                "operations": "عملیات",
                "operationsDescription": "افزایش موجودی و برداشت",
                "analyticsTitle": "تحلیل‌ها",
                "analyticsSubtitle": "سود کل",
                "labels": {
                    "week": "1 هفته",
                    "month": "1 ماه",
                    "year": "1 سال",
                    "allTime": "همه"
                }
            }
        },
        "holders": {
            "title": "حساب بانکی",
            "loadingLongerTitle": "مشکل اتصال",
            "loadingLonger": "اتصال اینترنت را بررسی و صفحه را دوباره بارگیری کنید. اگر مشکل ادامه داشت، با پشتیبانی تماس بگیرید",
            "accounts": {
                "title": "هزینه‌ها",
                "prepaidTitle": "کارت‌های پیش‌پرداخت",
                "account": "حساب",
                "basicAccount": "حساب پرداخت",
                "proAccount": "حساب Pro",
                "noCards": "کارتی ندارید",
                "prepaidCard": "کارت پیش‌پرداخت Tonhub ⁦*{{lastFourDigits}}⁩",
                "prepaidCardDescription": "کارت قابل شارژ برای استفاده روزمره",
                "hiddenCards": "کارت‌های پنهان",
                "hiddenAccounts": "حساب‌های پنهان",
                "primaryName": "حساب اصلی",
                "paymentName": "حساب پرداخت {{accountIndex}}",
                "vestingName": "حساب امانی {{accountIndex}}",
                "vestingPrimaryName": "حساب امانی",
                "topUp": "شارژ حساب",
                "addNew": "افزودن حساب جدید",
                "network": "شبکه {{networkName}}"
            },
            "physicalCard": {
                "supportMessage": "سلام، درباره تحویل کارت فیزیکی Holders خود سؤالی دارم."
            },
            "pageTitles": {
                "general": "کارت‌های Tonhub",
                "card": "کارت Tonhub",
                "cardDetails": "مشخصات کارت",
                "cardCredentials": "مشخصات کارت",
                "cardLimits": "سقف‌های کارت ⁦{{cardNumber}}⁩",
                "cardLimitsDefault": "سقف‌های کارت",
                "cardDeposit": "افزایش موجودی GRAM",
                "transfer": "انتقال",
                "cardSmartContract": "قرارداد هوشمند کارت",
                "setUpCard": "تنظیم کارت",
                "pin": "تغییر PIN کارت"
            },
            "card": {
                "card": "کارت",
                "cards": "کارت‌های Holders",
                "title": "کارت Tonhub ⁦{{cardNumber}}⁩",
                "defaultSubtitle": "همه‌جا با کارت خود به USDT یا GRAM پرداخت کنید",
                "defaultTitle": "کارت Tonhub",
                "eurSubtitle": "Tonhub EUR",
                "type": {
                    "physical": "کارت فیزیکی",
                    "virtual": "مجازی"
                },
                "notifications": {
                    "type": {
                        "card_ready": "کارت فعال شد",
                        "deposit": "شارژ کارت",
                        "charge": "پرداخت",
                        "charge_failed": "پرداخت",
                        "limits_change": {
                            "pending": "در حال تغییر سقف‌ها",
                            "completed": "سقف‌ها تغییر کرد"
                        },
                        "card_withdraw": "انتقال به کیف پول",
                        "contract_closed": "قرارداد بسته شد",
                        "card_block": "کارت مسدود شد",
                        "card_freeze": "کارت موقتاً غیرفعال شد",
                        "card_unfreeze": "کارت از حالت تعلیق خارج شد",
                        "card_paid": "صدور کارت بانکی"
                    },
                    "category": {
                        "deposit": "شارژ",
                        "card_withdraw": "انتقال",
                        "charge": "خریدها",
                        "charge_failed": "خریدها",
                        "other": "سایر"
                    },
                    "status": {
                        "charge_failed": {
                            "limit": {
                                "onetime": "ناموفق (بیش از سقف هر تراکنش)",
                                "daily": "ناموفق (بیش از سقف روزانه)",
                                "monthly": "ناموفق (بیش از سقف ماهانه)"
                            },
                            "failed": "ناموفق"
                        },
                        "completed": "تکمیل شد"
                    }
                }
            },
            "confirm": {
                "title": "آیا مطمئنید که می‌خواهید این صفحه را ببندید؟",
                "message": "با این کار همه تغییراتتان از بین می‌رود"
            },
            "enroll": {
                "poweredBy": "بر پایهٔ TON، با فناوری Holders",
                "description_1": "فقط شما قرارداد هوشمند را مدیریت می‌کنید",
                "description_2": "فقط شما به وجوه خود دسترسی دارید",
                "description_3": "پولتان واقعاً مال خودتان است",
                "moreInfo": "دربارهٔ Holders بیشتر بدانید",
                "buttonSub": "احراز هویت (KYC) و صدور کارت حدود 5 دقیقه طول می‌کشد",
                "failed": {
                    "title": "دریافت مجوز ناموفق بود",
                    "noAppData": "داده‌ای از برنامه در دسترس نیست",
                    "noDomainKey": "کلید دامنه موجود نیست",
                    "createDomainKey": "هنگام ایجاد کلید دامنه",
                    "fetchToken": "هنگام دریافت توکن",
                    "createSignature": "هنگام ایجاد امضا"
                },
                "ledger": {
                    "confirmTitle": "ادامه با Ledger",
                    "confirmMessage": "مجوز را امضا و آدرس کیف پول را تأیید کنید"
                }
            },
            "otpBanner": {
                "title": "درخواست پرداخت جدید",
                "accept": "پذیرش",
                "decline": "رد کردن",
                "expired": "منقضی شد"
            },
            "banner": {
                "fewMore": "فقط چند گام دیگر مانده است",
                "ready": "تأیید هویت کامل شد! کارتتان آماده است!",
                "readyAction": "همین حالا دریافت کنید",
                "emailAction": "ایمیلتان را تأیید کنید",
                "kycAction": "هویتتان را تأیید کنید",
                "failedAction": "تأیید ناموفق بود",
                "dogsTitle": "اکنون از DOGS پشتیبانی می‌شود",
                "dogsSubtitle": "کارتتان را به‌راحتی با DOGS شارژ کنید"
            },
            "dogsbanner": {
                "subtitle": "کارتتان را با DOGS شخصی‌سازی کنید و با امکانات بیشتر در سراسر جهان پرداخت کنید.",
                "action": "شخصی‌سازی کارت"
            },
            "transaction": {
                "type": {
                    "cardReady": "کارت فعال شد",
                    "accountReady": "حساب فعال شد",
                    "deposit": "شارژ حساب",
                    "prepaidTopUp": "شارژ کارت پیش‌پرداخت",
                    "payment": "پرداخت",
                    "decline": "رد پرداخت",
                    "refund": "بازپرداخت",
                    "limitsChanging": "در حال تغییر سقف‌ها",
                    "limitsChanged": "سقف‌ها تغییر کرد",
                    "cardWithdraw": "انتقال به کیف پول",
                    "contractClosed": "قرارداد بسته شد",
                    "cardBlock": "کارت مسدود شد",
                    "cardFreeze": "کارت موقتاً غیرفعال شد",
                    "cardUnfreeze": "کارت از حالت تعلیق خارج شد",
                    "cardPaid": "صدور کارت بانکی",
                    "unknown": "نامشخص"
                },
                "rejectReason": {
                    "approve": "موجود نیست",
                    "generic": "به نظر می‌رسد مشکلی پیش آمده است. دوباره تلاش کنید. اگر خطا برطرف نشد، با پشتیبانی تماس بگیرید",
                    "fraud_or_ban": "به نظر می‌رسد مشکلی پیش آمده است. دوباره تلاش کنید. اگر خطا برطرف نشد، با پشتیبانی تماس بگیرید",
                    "not_able_to_trace_back_to_original_transaction": "به نظر می‌رسد مشکلی پیش آمده است. دوباره تلاش کنید. اگر خطا برطرف نشد، با پشتیبانی تماس بگیرید",
                    "do_not_honour": "انجام این عملیات برای این پذیرنده ممکن نیست",
                    "card_not_effective": "تراکنش به دلیل مسدود بودن کارت رد شد. برای ادامه، کارت را در برنامه موبایل رفع مسدودی کنید یا با پشتیبانی تماس بگیرید",
                    "expired_card": "کارتتان منقضی شده است. در برنامه موبایل کارت جدید سفارش دهید",
                    "incorrect_pin": "به نظر می‌رسد PIN کارت مشکل دارد. اطلاعات را بررسی و دوباره تلاش کنید. اگر مشکل ادامه داشت، با پشتیبانی تماس بگیرید",
                    "cvc2_or_cvv2_incorrect": "CVV نادرست است. کد سه‌رقمی پشت کارت را بررسی و دوباره تلاش کنید",
                    "incorrect_expiry_date": "تاریخ انقضای واردشده نادرست است. تاریخ را روی کارت یا در برنامه موبایل بررسی و دوباره تلاش کنید",
                    "invalid_card_number": "شماره کارت واردشده نادرست است. شماره را روی کارت یا در برنامه موبایل بررسی و دوباره تلاش کنید",
                    "blocked_merchant_country_code": "با این کارت نمی‌توانید در این کشور تراکنش انجام دهید",
                    "insufficient_funds": "موجودی حساب برای تکمیل تراکنش کافی نیست. حساب را شارژ و دوباره تلاش کنید",
                    "exceeds_contactless_payments_daily_limit": "تراکنش به دلیل عبور از سقف روزانه هزینه رد شد. با پشتیبانی تماس بگیرید یا فردا دوباره تلاش کنید",
                    "exceeds_contactless_payments_monthly_limit": "تراکنش به دلیل عبور از سقف ماهانه هزینه رد شد. با پشتیبانی تماس بگیرید یا بعداً دوباره تلاش کنید",
                    "exceeds_contactless_payments_transaction_limit": "تراکنش به دلیل عبور از سقف مبلغ هر تراکنش رد شد. با پشتیبانی تماس بگیرید",
                    "exceeds_contactless_payments_weekly_limit": "تراکنش به دلیل عبور از سقف هفتگی هزینه رد شد. با پشتیبانی تماس بگیرید یا بعداً دوباره تلاش کنید",
                    "exceeds_daily_overall_limit": "تراکنش به دلیل عبور از سقف روزانه هزینه کارت رد شد. با پشتیبانی تماس بگیرید یا فردا دوباره تلاش کنید",
                    "exceeds_internet_purchase_payments_daily_limit": "تراکنش به دلیل عبور از سقف روزانه تراکنش اینترنتی رد شد. با پشتیبانی تماس بگیرید یا فردا دوباره تلاش کنید",
                    "exceeds_internet_purchase_payments_monthly_limit": "تراکنش به دلیل عبور از سقف ماهانه تراکنش اینترنتی رد شد. با پشتیبانی تماس بگیرید یا بعداً دوباره تلاش کنید",
                    "exceeds_internet_purchase_payments_transaction_limit": "تراکنش به دلیل عبور از سقف مبلغ هر تراکنش رد شد. با پشتیبانی تماس بگیرید",
                    "exceeds_internet_purchase_payments_weekly_limit": "تراکنش به دلیل عبور از سقف هفتگی تراکنش اینترنتی رد شد. با پشتیبانی تماس بگیرید یا بعداً دوباره تلاش کنید",
                    "exceeds_monthly_overall_limit": "تراکنش به دلیل عبور از سقف ماهانه هزینه کارت رد شد. با پشتیبانی تماس بگیرید یا بعداً دوباره تلاش کنید",
                    "exceeds_purchases_daily_limit": "تراکنش به دلیل عبور از سقف روزانه هزینه کارت رد شد. با پشتیبانی تماس بگیرید یا فردا دوباره تلاش کنید",
                    "exceeds_purchases_monthly_limit": "تراکنش به دلیل عبور از سقف ماهانه هزینه کارت رد شد. با پشتیبانی تماس بگیرید یا بعداً دوباره تلاش کنید",
                    "exceeds_purchases_transaction_limit": "تراکنش به دلیل عبور از سقف مبلغ هر تراکنش رد شد. با پشتیبانی تماس بگیرید",
                    "exceeds_purchases_weekly_limit": "تراکنش به دلیل عبور از سقف هفتگی هزینه کارت رد شد. با پشتیبانی تماس بگیرید یا بعداً دوباره تلاش کنید",
                    "exceeds_settlement_risk_limit": "تراکنش به‌دلیل عبور از سقف مبلغ هر تراکنش رد شد. برای راهنمایی با پشتیبانی تماس بگیرید.",
                    "exceeds_weekly_overall_limit": "تراکنش به دلیل عبور از سقف هفتگی هزینه کارت رد شد. با پشتیبانی تماس بگیرید یا بعداً دوباره تلاش کنید",
                    "exceeds_withdrawal_amount_limit": "تراکنش به دلیل عبور از سقف برداشت نقدی از کارت رد شد. با پشتیبانی تماس بگیرید",
                    "exceeds_withdrawal_maximum_limit": "تراکنش به دلیل عبور از سقف برداشت نقدی از کارت رد شد. با پشتیبانی تماس بگیرید",
                    "exceeds_withdrawal_minimum_limit": "مبلغ تراکنش نادرست است",
                    "exceeds_withdrawals_daily_limit": "تراکنش به دلیل عبور از سقف روزانه برداشت نقدی از کارت رد شد. با پشتیبانی تماس بگیرید یا فردا دوباره تلاش کنید",
                    "exceeds_withdrawals_monthly_limit": "تراکنش به دلیل عبور از سقف ماهانه برداشت نقدی از کارت رد شد. با پشتیبانی تماس بگیرید یا بعداً دوباره تلاش کنید",
                    "exceeds_withdrawals_transaction_limit": "تراکنش به‌دلیل عبور از سقف برداشت نقدی کارت رد شد. با پشتیبانی تماس بگیرید یا فردا دوباره تلاش کنید.",
                    "exceeds_withdrawals_weekly_limit": "تراکنش به دلیل عبور از سقف هفتگی برداشت نقدی از کارت رد شد. با پشتیبانی تماس بگیرید یا بعداً دوباره تلاش کنید",
                    "transaction_not_permitted_to_card_holder": "این نوع تراکنش پشتیبانی نمی‌شود. با پذیرنده تماس بگیرید",
                    "blocked_merchant_category_code": "انجام این عملیات برای این پذیرنده ممکن نیست",
                    "blocked_merchant_id": "انجام این عملیات برای این پذیرنده ممکن نیست",
                    "blocked_merchant_name": "انجام این عملیات برای این پذیرنده ممکن نیست",
                    "blocked_terminal_id": "به نظر می‌رسد مشکلی پیش آمده است. دوباره تلاش کنید. اگر خطا برطرف نشد، با پشتیبانی تماس بگیرید",
                    "no_card_record": "به نظر می‌رسد مشکلی پیش آمده است. دوباره تلاش کنید. اگر خطا برطرف نشد، با پشتیبانی تماس بگیرید",
                    "suspected_fraud": "به نظر می‌رسد مشکلی پیش آمده است. دوباره تلاش کنید. اگر خطا برطرف نشد، با پشتیبانی تماس بگیرید",
                    "token_not_effective": "به نظر می‌رسد مشکلی پیش آمده است. دوباره تلاش کنید. اگر خطا برطرف نشد، با پشتیبانی تماس بگیرید",
                    "client_system_malfunction": "به نظر می‌رسد مشکلی پیش آمده است. دوباره تلاش کنید. اگر خطا برطرف نشد، با پشتیبانی تماس بگیرید",
                    "system_malfunction": "به نظر می‌رسد مشکلی پیش آمده است. دوباره تلاش کنید. اگر خطا برطرف نشد، با پشتیبانی تماس بگیرید",
                    "contactless_payments_switched_off": "تراکنش رد شد چون پرداخت بدون تماس برای کارتتان غیرفعال است. با پشتیبانی تماس بگیرید",
                    "internet_purchase_payments_switched_off": "تراکنش رد شد چون خرید اینترنتی برای کارتتان غیرفعال است. با پشتیبانی تماس بگیرید",
                    "withdrawals_switched_off": "تراکنش رد شد چون برداشت نقدی برای کارتتان غیرفعال است. با پشتیبانی تماس بگیرید",
                    "purchases_switched_off": "تراکنش رد شد چون خرید برای کارتتان غیرفعال است. با پشتیبانی تماس بگیرید",
                    "advice_acknowledged_no_financial_liability_accepted": "انجام این عملیات برای این پذیرنده ممکن نیست",
                    "merchant_without_3ds": "انجام این عملیات برای این پذیرنده ممکن نیست"
                },
                "to": {
                    "single": "به",
                    "prepaidCard": "به کارت پیش‌پرداخت",
                    "wallet": "به کیف پول",
                    "account": "به حساب"
                },
                "from": {
                    "single": "از",
                    "prepaidCard": "از کارت پیش‌پرداخت",
                    "wallet": "از کیف پول",
                    "account": "از حساب"
                },
                "category": {
                    "transfers": "برداشت‌ها",
                    "purchase": "خرید",
                    "cash": "برداشت نقدی",
                    "other": "سایر",
                    "deposit": "افزایش موجودی"
                },
                "status": {
                    "failed": "ناموفق",
                    "overOnetimeFailed": "ناموفق (بیش از سقف هر تراکنش)",
                    "overDailyFailed": "ناموفق (بیش از سقف روزانه)",
                    "overMonthlyFailed": "ناموفق (بیش از سقف ماهانه)",
                    "complete": "تکمیل"
                },
                "statsBlock": {
                    "title": "تراکنش‌ها",
                    "description": "هزینه‌های {{month}}",
                    "spent": "هزینه‌شده",
                    "in": "در {{month}}"
                },
                "list": {
                    "emptyText": "هنوز تراکنشی نیست"
                },
                "single": {
                    "report": "گزارش مشکل"
                },
                "pendingPopover": {
                    "title": "تراکنش در انتظار",
                    "cancelButtonText": "نمایش جزئیات تراکنش",
                    "text": "اعتبارسنجی در بلاکچین در جریان است. ممکن است چند دقیقه طول بکشد"
                }
            },
            "noDirectDeposit": {
                "warningTitle": "واریز مستقیم پشتیبانی نمی‌شود",
                "alertTitle": "قرارداد را به‌روز کردیم",
                "alertDescription": "حساب جدیدی بسازید و همه وجوه و کارت‌هایتان را به آن منتقل کنید. این حساب امن‌تر است و از واریز مستقیم پشتیبانی می‌کند",
                "buttonTitle": "ایجاد حساب جدید"
            },
            "dogsInvite": {
                "title": "با کارت DOGS شروع کنید",
                "subtitle": "اینجا می‌توانید کارت DOGS بگیرید و آن را مستقیماً با DOGS شارژ کنید. راه‌اندازی سریع و شارژ آسان، همه در یک جا."
            }
        }
    },
    "welcome": {
        "title": "Tonhub",
        "titleDev": "کیف پول Ton Sandbox",
        "subtitle": "کیف پول ساده و امن TON",
        "subtitleDev": "کیف پول ویژه توسعه‌دهندگان",
        "createWallet": "ساخت کیف پول جدید",
        "importWallet": "کیف پول دارم",
        "slogan": "این هم Tonhub جدید",
        "sloganDev": "این Ton Sandbox است",
        "slide_1": {
            "title": "محافظت‌شده",
            "subtitle": "قرارداد هوشمند قابل اعتماد، Touch ID یا Face ID همراه با رمز دستگاه و ثبت همه تراکنش‌ها در بلاکچین غیرمتمرکز"
        },
        "slide_2": {
            "title": "همراه با یک کارت رمزارزی جذاب",
            "subtitle": "همین حالا کارت سفارش دهید. در چند دقیقه انتقال داخلی انجام دهید و خرید کنید.\nهمهٔ این‌ها با کارت منحصربه‌فرد Tonhub"
        },
        "slide_3": {
            "title": "سریع",
            "subtitle": "به لطف معماری منحصربه‌فرد TON تراکنش‌ها در چند ثانیه انجام می‌شوند"
        }
    },
    "legal": {
        "title": "اطلاعات حقوقی",
        "subtitle": "موارد زیر را خوانده‌ام و می‌پذیرم:",
        "create": "تهیه نسخه پشتیبان",
        "createSubtitle": "عبارت بازیابی خود را در جای امنی نگه دارید و آن را در اختیار هیچ‌کس نگذارید. اگر دستگاهتان را گم کنید، این عبارت تنها راه دسترسی به کیف پول شماست.",
        "privacyPolicy": "سیاست حفظ حریم خصوصی",
        "termsOfService": "شرایط استفاده"
    },
    "create": {
        "addNew": "ساخت کیف پول جدید",
        "inProgress": "در حال ایجاد…",
        "backupTitle": "عبارت بازیابی شما",
        "backupSubtitle": "این 24 کلمه را دقیقاً به همین ترتیب یادداشت و در مکانی محرمانه نگهداری کنید",
        "okSaved": "باشه، یادداشت کردم",
        "copy": "کپی در کلیپ‌بورد"
    },
    "import": {
        "title": "عبارت بازیابی را وارد کنید",
        "subtitle": "برای بازیابی دسترسی به کیف پول، 24 کلمه محرمانه‌ای را که هنگام ساخت کیف پول یادداشت کردید وارد کنید",
        "fullSeedPlaceholder": "24 کلمه محرمانه را وارد کنید",
        "fullSeedPaste": "یا کل عبارت بازیابی را با فاصله بین کلمات جای‌گذاری کنید"
    },
    "secure": {
        "title": "از کیف پولتان محافظت کنید",
        "titleUnprotected": "دستگاه شما محافظت نمی‌شود",
        "subtitle": "استفاده از احراز هویت زیستی کمک می‌کند تا فقط خودتان انتقال‌ها را تأیید کنید.",
        "subtitleUnprotected": "برای محافظت از دارایی‌هایتان اکیداً توصیه می‌کنیم رمز دستگاه را فعال کنید.",
        "subtitleNoBiometrics": "برای محافظت از دارایی‌هایتان اکیداً توصیه می‌کنیم احراز هویت زیستی دستگاه را فعال کنید. استفاده از احراز هویت زیستی کمک می‌کند تا فقط خودتان انتقال‌ها را تأیید کنید.",
        "messageNoBiometrics": "برای محافظت از دارایی‌هایتان اکیداً توصیه می‌کنیم احراز هویت زیستی دستگاه را فعال کنید.",
        "protectFaceID": "فعال‌سازی Face ID",
        "protectTouchID": "فعال‌سازی Touch ID",
        "protectBiometrics": "فعال‌سازی احراز هویت زیستی",
        "protectPasscode": "فعال‌سازی رمز دستگاه",
        "upgradeTitle": "ارتقا لازم است",
        "upgradeMessage": "برای ارتقا اجازه دسترسی به کلیدهای کیف پول را به برنامه بدهید. در طول ارتقا هیچ وجهی منتقل نمی‌شود. مطمئن شوید که از کلیدهایتان نسخه پشتیبان گرفته‌اید.",
        "allowUpgrade": "اجازه ارتقا",
        "backup": "تهیه نسخه پشتیبان از کلمات محرمانه",
        "onLaterTitle": "تنظیم در فرصتی دیگر",
        "onLaterMessage": "بعداً می‌توانید در تنظیمات محافظت را فعال کنید",
        "onLaterButton": "تنظیم در فرصتی دیگر",
        "onBiometricsError": "خطا در احراز هویت زیستی",
        "lockAppWithAuth": "احراز هویت هنگام ورود به برنامه",
        "methodPasscode": "رمز دستگاه",
        "passcodeSetupDescription": "PIN به محافظت از کیف پولتان در برابر دسترسی غیرمجاز کمک می‌کند"
    },
    "backup": {
        "title": "عبارت بازیابی شما",
        "subtitle": "این 24 کلمه را به ترتیب زیر یادداشت کنید و در جایی امن و محرمانه نگهدارید."
    },
    "backupIntro": {
        "title": "تهیه نسخه پشتیبان از کیف پول",
        "subtitle": "آیا مطمئنید که هر 24 کلمهٔ محرمانه را ذخیره کرده‌اید؟",
        "saved": "بله، یادداشت کردم",
        "goToBackup": "نه، رفتن به پشتیبان‌گیری"
    },
    "errors": {
        "incorrectWords": {
            "title": "کلمات نادرست‌اند",
            "message": "کلمات محرمانه را اشتباه وارد کرده‌اید. آن‌ها را با دقت بررسی و دوباره تلاش کنید."
        },
        "secureStorageError": {
            "title": "خطای فضای ذخیره‌سازی امن",
            "message": "متأسفانه ذخیره داده‌ها ممکن نیست."
        },
        "title": "اوه!",
        "invalidNumber": "این عدد معتبر نیست. مقدار واردشده را بررسی و دوباره تلاش کنید.",
        "codeTooManyAttempts": "تعداد تلاش‌ها بیش از حد مجاز است. 15 دقیقه دیگر دوباره تلاش کنید.",
        "codeInvalid": "کد واردشده درست نیست. کد را بررسی و دوباره تلاش کنید.",
        "unknown": "اوه، خطای ناشناخته‌ای رخ داد. معلوم نیست چه شده. می‌توانید یک بار خاموش و روشنش کنید؟"
    },
    "confirm": {
        "logout": {
            "title": "آیا مطمئنید که می‌خواهید اتصال کیف پولتان به این برنامه را قطع و همهٔ داده‌هایتان را از برنامه حذف کنید؟",
            "selectedWalletMessage": "فقط این کیف پول از این دستگاه حذف می‌شود. پیش از قطع اتصال، مطمئن شوید که عبارت بازیابی آن را ذخیره کرده‌اید.",
            "message": "همهٔ حساب‌ها از این دستگاه حذف می‌شوند. پیش از ادامه، مطمئن شوید که از 24 کلمهٔ محرمانه نسخهٔ پشتیبان گرفته‌اید."
        },
        "changeCurrency": "تغییر ارز اصلی به {{currency}}"
    },
    "neocrypto": {
        "buttonTitle": "خرید",
        "alert": {
            "title": "روند پرداخت",
            "message": "فیلدهای الزامی را پر کنید ⁦->⁩ رمزارز را انتخاب و آدرس کیف پول و مبلغ خرید را مشخص کنید ⁦->⁩ به مرحلهٔ پرداخت بروید ⁦->⁩ اطلاعات صورتحساب را درست وارد کنید. شرکای ما پرداخت با کارت اعتباری را به‌صورت امن پردازش می‌کنند ⁦->⁩ خرید را تکمیل کنید. به حساب نیازی نیست!"
        },
        "title": "خرید GRAM با کارت اعتباری به USD، EUR یا RUB",
        "description": "به Neocrypto هدایت می‌شوید. خدمات پرداخت را Neocrypto ارائه می‌کند که پلتفرمی جداگانه و متعلق به شخص ثالث است.\n\nپیش از استفاده از خدمات Neocrypto، شرایط استفاده آن را بخوانید و بپذیرید",
        "doNotShow": "برای Neocrypto دوباره نمایش نده",
        "termsAndPrivacy": "موارد زیر را خوانده‌ام و می‌پذیرم: ",
        "confirm": {
            "title": "آیا مطمئنید که می‌خواهید این فرم را ببندید؟",
            "message": "با این کار همه تغییراتتان از بین می‌رود"
        }
    },
    "known": {
        "deposit": "واریز",
        "depositOk": "واریز پذیرفته شد",
        "withdraw": "درخواست برداشت ⁦{{coins}} GRAM⁩",
        "withdrawAll": "درخواست برداشت همه کوین‌ها",
        "withdrawLiquid": "برداشت",
        "withdrawCompleted": "برداشت تکمیل شد",
        "withdrawRequested": "درخواست برداشت ثبت شد",
        "upgrade": "ارتقای کد به ⁦{{hash}}⁩",
        "upgradeOk": "ارتقا تکمیل شد",
        "cashback": "Tokenback",
        "tokenSent": "توکن ارسال شد",
        "tokenReceived": "توکن دریافت شد",
        "holders": {
            "topUpTitle": "مبلغ شارژ",
            "accountTopUp": "شارژ به مبلغ ⁦{{amount}} GRAM⁩",
            "accountJettonTopUp": "شارژ حساب",
            "limitsChange": "تغییر سقف‌ها",
            "limitsTitle": "سقف‌ها",
            "limitsOneTime": "هر تراکنش",
            "limitsDaily": "روزانه",
            "limitsMonthly": "ماهانه",
            "accountLimitsChange": "تغییر سقف‌ها"
        }
    },
    "jetton": {
        "token": "توکن",
        "productButtonTitle": "توکن‌ها",
        "productButtonSubtitle": "{{jettonName}} و {{count}} مورد دیگر",
        "hidden": "توکن‌های پنهان",
        "liquidPoolDescriptionDedust": "نقدینگی ⁦{{name0}}/{{name1}}⁩ در صرافی غیرمتمرکز DeDust",
        "liquidPoolDescriptionStonFi": "نقدینگی ⁦{{name0}}/{{name1}}⁩ در صرافی غیرمتمرکز STON.fi",
        "emptyBalance": "موجودی صفر",
        "jettonsNotFound": "توکنی پیدا نشد"
    },
    "connections": {
        "extensions": "افزونه‌ها",
        "connections": "اتصال‌ها"
    },
    "accounts": {
        "active": "فعال",
        "noActive": "حساب فعالی ندارید",
        "disabled": "پنهان",
        "alertActive": "فعال‌سازی {{symbol}}",
        "alertDisabled": "پنهان کردن {{symbol}}",
        "description": "برای تغییر وضعیت حساب، دکمه حساب را در صفحه اصلی نگه دارید یا در این منو روی آن بزنید. حساب به صفحه اصلی اضافه یا از آن پنهان می‌شود.",
        "noAccounts": "هنوز حسابی ندارید"
    },
    "spamFilter": {
        "minAmount": "حداقل مقدار GRAM",
        "dontShowComments": "توضیحات تراکنش‌های هرزنامه را نشان نده",
        "minAmountDescription": "تراکنش‌های کمتر از ⁦{{amount}} GRAM⁩ خودکار به‌عنوان هرزنامه علامت‌گذاری می‌شوند",
        "applyConfig": "اعمال تنظیمات انتخابی فیلتر هرزنامه",
        "denyList": "فیلتر دستی هرزنامه",
        "denyListEmpty": "آدرس مسدودی ندارید",
        "unblockConfirm": "رفع مسدودی آدرس",
        "blockConfirm": "علامت‌گذاری آدرس به‌عنوان هرزنامه",
        "description": "برای مسدود کردن دستی آدرس، منوی تراکنش یا آدرس را باز کنید و «علامت‌گذاری آدرس به‌عنوان هرزنامه» را انتخاب کنید."
    },
    "security": {
        "title": "امنیت",
        "passcodeSettings": {
            "setupTitle": "تنظیم PIN",
            "confirmTitle": "تأیید PIN",
            "changeTitle": "تغییر PIN",
            "resetTitle": "بازنشانی PIN",
            "resetDescription": "اگر PIN را فراموش کرده‌اید، با وارد کردن 24 کلمه محرمانه‌ای که هنگام ساخت کیف پول یادداشت کردید می‌توانید آن را بازنشانی کنید.",
            "resetAction": "بازنشانی",
            "error": "PIN نادرست است",
            "tryAgain": "تلاش دوباره",
            "success": "PIN تنظیم شد",
            "enterNew": "ایجاد PIN",
            "confirmNew": "تأیید PIN جدید",
            "enterCurrent": "PIN خود را وارد کنید",
            "enterPrevious": "PIN فعلی را وارد کنید",
            "enterNewDescription": "تنظیم PIN هنگام استفاده از برنامه یک لایه امنیتی دیگر فراهم می‌کند",
            "changeLength": "استفاده از PIN با {{length}} رقم",
            "forgotPasscode": "PIN را فراموش کرده‌اید؟",
            "logoutAndReset": "خروج و پاک کردن همه داده‌های محلی کیف پول"
        },
        "auth": {
            "biometricsPermissionCheck": {
                "title": "مجوز لازم است",
                "message": "برای احراز هویت، به برنامه اجازه استفاده از قابلیت زیست‌سنجی بدهید",
                "openSettings": "باز کردن تنظیمات",
                "authenticate": "احراز هویت با رمز دستگاه"
            },
            "biometricsSetupAgain": {
                "title": "داده‌های زیستی جدید شناسایی شد",
                "message": "احراز هویت زیستی را دوباره در تنظیمات امنیتی راه‌اندازی کنید",
                "setup": "راه‌اندازی",
                "authenticate": "ادامه با رمز دستگاه"
            },
            "biometricsReenable": {
                "title": "احراز هویت زیستی دوباره فعال شود؟",
                "message": "به دلیل تغییر داده‌های زیستی دستگاه، احراز هویت زیستی غیرفعال شد. اکنون می‌توانید دوباره آن را فعال کنید.",
                "enable": "فعال کردن",
                "notNow": "فعلاً نه"
            },
            "biometricsCooldown": {
                "title": "وقفه در احراز هویت زیستی",
                "message": "بعداً دوباره تلاش کنید یا برای فعال کردن احراز هویت زیستی، دستگاه را قفل کنید و با رمز دستگاه باز کنید"
            },
            "biometricsCorrupted": {
                "title": "احراز هویت زیستی در دسترس نیست و PIN تنظیم نشده است",
                "message": "پیش از زدن «بازیابی»، مطمئن شوید که هر 24 کلمهٔ محرمانه را در اختیار دارید. با زدن «بازیابی» از حساب خارج می‌شوید و داده‌های کیف پول از این دستگاه پاک می‌شود. از همان کلمات برای بازیابی کیف پول استفاده کنید.",
                "messageLogout": "با زدن «خروج» همهٔ کیف پول‌ها از این دستگاه حذف می‌شوند. ابتدا مطمئن شوید که می‌توانید همه را بازیابی کنید.",
                "logout": "خروج",
                "restore": "بازیابی"
            },
            "canceled": {
                "title": "لغو شد",
                "message": "احراز هویت لغو شد. دوباره تلاش کنید"
            }
        }
    },
    "report": {
        "title": "گزارش",
        "scam": "کلاهبرداری",
        "bug": "اشکال فنی",
        "spam": "هرزنامه",
        "offense": "محتوای توهین‌آمیز",
        "posted": "گزارشتان ارسال شد",
        "error": "خطا در ارسال گزارش",
        "message": "پیام (الزامی)",
        "reason": "دلیل گزارش"
    },
    "review": {
        "title": "ثبت نظر درباره افزونه",
        "rating": "امتیاز",
        "review": "نظر (اختیاری)",
        "heading": "عنوان",
        "error": "خطا در انتشار نظر",
        "posted": "از بازخوردتان سپاسگزاریم!",
        "postedDescription": "نظر شما پس از بررسی منتشر می‌شود"
    },
    "deleteAccount": {
        "title": "آیا مطمئنید که می‌خواهید حساب خود را حذف کنید؟",
        "action": "حذف حساب و همهٔ داده‌ها",
        "logOutAndDelete": "خروج و حذف همهٔ داده‌ها",
        "description": "همهٔ داده‌ها و کیف پول انتخاب‌شده از این دستگاه حذف می‌شوند. حساب شما در بلاکچین نیز حذف می‌شود.\nباید همهٔ سکه‌های GRAM خود را به کیف پول دیگری منتقل کنید. پیش از ادامه، مطمئن شوید که برای تکمیل تراکنش بیش از ⁦{{amount}} GRAM⁩ در حساب دارید.",
        "complete": "حساب حذف شد",
        "error": {
            "hasNfts": "در کیف پولتان NFT دارید. برای حذف حساب، آن‌ها را به کیف پول دیگری بفرستید.",
            "fetchingNfts": "بررسی وجود NFT در کیف پول ممکن نشد. برای حذف حساب مطمئن شوید که در آن NFT ندارید.",
            "hasUSDTBalanceTitle": "در کیف پولتان USDT دارید",
            "hasUSDTBalanceMessage": "برای حذف حساب، USDT خود را به کیف پول دیگری بفرستید."
        },
        "confirm": {
            "selectedWalletTitle": "کیف پول انتخاب‌شده حذف شود؟",
            "selectedWalletMessage": "فقط این کیف پول از برنامه حذف می‌شود. تمام سکه‌های GRAM این کیف پول به آدرسی که مشخص کرده‌اید منتقل می‌شوند.\nپیش از ادامه، آدرس گیرنده را با دقت بررسی کنید. کارمزد معمول بلاکچین برای این تراکنش دریافت می‌شود.",
            "title": "آیا مطمئنید که می‌خواهید حساب خود و همهٔ داده‌ها را از این برنامه حذف کنید؟",
            "message": "حساب شما و همهٔ داده‌ها از این برنامه حذف و تمام سکه‌های GRAM شما به آدرس کیف پولی که مشخص کردید منتقل می‌شوند.\nپیش از ادامه، آدرس گیرنده را با دقت بررسی کنید. کارمزد معمول بلاکچین برای این تراکنش دریافت می‌شود."
        },
        "checkRecipient": "بررسی گیرنده",
        "checkRecipientDescription": "برای غیرفعال کردن حساب باید همه وجوه را به کیف پول دیگری (آدرس گیرنده) منتقل کنید. پیش از ادامه آدرس را با دقت بررسی کنید"
    },
    "logout": {
        "title": "آیا مطمئنید که می‌خواهید از {{name}} خارج شوید؟",
        "logoutDescription": "دسترسی به کیف پول غیرفعال می‌شود. عبارت بازیابی‌تان را ذخیره کرده‌اید؟"
    },
    "contacts": {
        "title": "مخاطبان",
        "contact": "مخاطب",
        "unknown": "نامشخص",
        "contacts": "مخاطبان من",
        "name": "نام",
        "lastName": "نام خانوادگی",
        "company": "شرکت",
        "add": "افزودن مخاطب",
        "edit": "ویرایش",
        "save": "ذخیره",
        "notes": "یادداشت‌ها",
        "alert": {
            "name": "نام نادرست است",
            "nameDescription": "نام مخاطب نباید خالی یا بیش از 126 نویسه باشد",
            "notes": "مقدار فیلد نادرست است",
            "notesDescription": "هر فیلد مخاطب حداکثر 280 نویسه می‌پذیرد"
        },
        "delete": "حذف مخاطب",
        "empty": "هنوز مخاطبی ندارید",
        "description": "برای افزودن آدرس به مخاطبان، تراکنش یا آدرس را لمس کنید و نگه دارید، اگر دکمه «افزودن مخاطب» را می‌بینید روی آن بزنید یا آدرسی از تراکنش‌های اخیر زیر انتخاب کنید.",
        "contactAddress": "آدرس مخاطب",
        "search": "نام یا آدرس کیف پول",
        "new": "مخاطب جدید"
    },
    "currency": {
        "USD": "دلار آمریکا",
        "EUR": "یورو",
        "RUB": "روبل روسیه",
        "GBP": "پوند بریتانیا",
        "CHF": "فرانک سوئیس",
        "CNY": "یوان چین",
        "KRW": "وون کره جنوبی",
        "IDR": "روپیه اندونزی",
        "INR": "روپیه هند",
        "JPY": "ین ژاپن"
    },
    "txActions": {
        "addressShare": "اشتراک‌گذاری آدرس",
        "addressContact": "افزودن آدرس به مخاطبان",
        "addressContactEdit": "ویرایش مخاطب",
        "addressMarkSpam": "علامت‌گذاری آدرس به‌عنوان هرزنامه",
        "viewInExplorer": "مشاهده در مرورگر بلاکچین",
        "txShare": "اشتراک‌گذاری تراکنش",
        "txRepeat": "تکرار تراکنش",
        "view": "مشاهده در Tonviewer",
        "share": {
            "address": "آدرس TON",
            "transaction": "تراکنش TON"
        }
    },
    "hardwareWallet": {
        "ledger": "Ledger",
        "title": "اتصال Ledger",
        "description": "کیف پول سخت‌افزاری Ledger شما",
        "installationIOS": "قفل Ledger را باز کنید، آن را با Bluetooth به گوشی متصل کنید و به Tonhub اجازه دسترسی بدهید.",
        "installationAndroid": "قفل Ledger را باز کنید، آن را با Bluetooth یا کابل USB به گوشی متصل کنید و به Tonhub اجازه دسترسی بدهید.",
        "installationGuide": "راهنمای اتصال Ledger به TON",
        "connectionDescriptionAndroid": "Ledger را با USB یا Bluetooth متصل کنید",
        "connectionDescriptionIOS": "Ledger را با Bluetooth متصل کنید",
        "connectionHIDDescription_1": "1. Ledger را روشن و قفل آن را باز کنید",
        "connectionHIDDescription_2": "2. روی «ادامه» بزنید",
        "openTheAppDescription": "برنامه TON را در Ledger باز کنید",
        "unlockLedgerDescription": "قفل Ledger را باز کنید",
        "chooseAccountDescription": "حساب موردنظرتان را انتخاب کنید",
        "bluetoothScanDescription_1": "1. Ledger را روشن و قفل آن را باز کنید",
        "bluetoothScanDescription_2": "2. مطمئن شوید Bluetooth روشن است",
        "bluetoothScanDescription_3": "3. برای جستجوی دستگاه‌های موجود روی «اسکن» بزنید و Ledger Nano X موردنظر را انتخاب کنید",
        "bluetoothScanDescription_3_and": "3. برای جستجوی دستگاه‌های موجود روی «اسکن» بزنید (به دسترسی به موقعیت مکانی دستگاه و مجوز جستجوی دستگاه‌های نزدیک نیاز داریم)",
        "bluetoothScanDescription_4_and": "4. سپس Ledger Nano X موردنظر را انتخاب کنید",
        "openAppVerifyAddress": "آدرس حساب انتخابی را بررسی کنید و وقتی از شما خواسته شد، آدرس را در برنامه TON روی Ledger تأیید کنید",
        "devices": "دستگاه‌های شما",
        "connection": "اتصال",
        "actions": {
            "connect": "اتصال Ledger",
            "selectAccount": "انتخاب حساب",
            "account": "حساب شماره {{account}}",
            "loadAddress": "تأیید آدرس",
            "connectHid": "اتصال Ledger با USB",
            "connectBluetooth": "اتصال Ledger با Bluetooth",
            "scanBluetooth": "اسکن دوباره",
            "confirmOnLedger": "بررسی در Ledger",
            "sending": "در انتظار تراکنش",
            "sent": "تراکنش ارسال شد",
            "mainAddress": "آدرس اصلی",
            "givePermissions": "اعطای مجوزها"
        },
        "confirm": {
            "add": "آیا مطمئنید که می‌خواهید این برنامه را اضافه کنید؟",
            "remove": "آیا مطمئنید که می‌خواهید این برنامه را حذف کنید؟"
        },
        "errors": {
            "bleTitle": "خطای Bluetooth",
            "noDevice": "دستگاهی پیدا نشد",
            "appNotOpen": "برنامه TON در Ledger باز نیست",
            "openApp": "برنامه TON را در Ledger باز کنید",
            "turnOnBluetooth": "Bluetooth را روشن و دوباره تلاش کنید",
            "lostConnection": "اتصال به Ledger قطع شد",
            "transactionNotFound": "تراکنش پیدا نشد",
            "transactionRejected": "تراکنش رد شد",
            "transferFailed": "انتقال ناموفق بود",
            "permissions": "اجازه دسترسی به Bluetooth و موقعیت مکانی را بدهید",
            "unknown": "خطای ناشناخته",
            "reboot": "دستگاه را مجدداً راه‌اندازی و دوباره تلاش کنید",
            "turnOnLocation": "خدمات مکان‌یابی را فعال و دوباره تلاش کنید. برای یافتن دستگاه‌های نزدیک به آن نیاز است",
            "locationServicesUnauthorized": "مجوز استفاده از خدمات مکان‌یابی داده نشده است",
            "bluetoothScanFailed": "اسکن Bluetooth ناموفق بود",
            "unsafeTransfer": "امضای کور را در برنامهٔ TON Ledger مجاز کنید",
            "userCanceled": "در Ledger رد شد",
            "updateApp": "برنامه TON را در Ledger Live به آخرین نسخه به‌روز کنید",
            "permissionsIos": "اجازه دسترسی به Bluetooth را بدهید"
        },
        "moreAbout": "بیشتر درباره Ledger",
        "verifyAddress": {
            "title": "تأیید آدرس در Ledger",
            "message": "این آدرس را در دستگاه Ledger بررسی کنید: ⁦{{address}}⁩",
            "action": "بررسی",
            "invalidAddressTitle": "آدرس نامعتبر است",
            "invalidAddressMessage": "آدرس معتبر نیست. آدرس را بررسی و دوباره تلاش کنید",
            "failed": "تأیید آدرس ناموفق بود",
            "failedMessage": "Ledger را دوباره متصل و مجدداً تلاش کنید",
            "verifying": "تأیید در Ledger",
            "validAddressTitle": "این آدرس معتبر است"
        }
    },
    "devTools": {
        "webView": {
            "domainKey": "کلید دامنه",
            "createDomainKey": "ایجاد کلید دامنه",
            "exists": "موجود است",
            "missing": "کلید دامنه موجود نیست",
            "mainButtonApi": "API دکمه اصلی",
            "statusBarApi": "API نوار وضعیت",
            "toasterApi": "API اعلان موقت",
            "queryApi": "API پرس‌وجو"
        },
        "logs": {
            "empty": "خطایی برای ارسال نیست",
            "result": "ارسال‌شده: {{sent}}، ناموفق: {{failed}}",
            "confirmClear": "آیا مطمئنید که می‌خواهید همهٔ خطاهای ذخیره‌شده را پاک کنید؟",
            "clear": "پاک کردن همه خطاها",
            "cleared": "همه خطاها پاک شدند",
            "title": "گزارش‌های خطا",
            "stored": "خطاهای ذخیره‌شده",
            "sending": "در حال ارسال… (⁦{{sent}}/{{total}}⁩)",
            "sendAll": "ارسال همه خطاها",
            "refresh": "تازه‌سازی",
            "recent": "خطاهای اخیر"
        },
        "storage": {
            "kind": "نوع فضای ذخیره‌سازی",
            "ref": "ارجاع به فضای ذخیره‌سازی",
            "key": "کلید ذخیره‌سازی",
            "biometrics": "وضعیت احراز هویت زیستی",
            "unset": "تنظیم نشده",
            "passcode": "وضعیت رمز دستگاه",
            "check": "بررسی دوباره وضعیت ذخیره‌سازی کلیدها",
            "local": "فضای ذخیره‌سازی محلی WebView",
            "openHolders": "برای بررسی وضعیت، ابتدا حساب Holders را باز کنید",
            "object": "شیء LocalStorage",
            "readWrite": "خواندن/نوشتن در LocalStorage",
            "size": "اندازه LocalStorage",
            "count": "تعداد کلیدها",
            "noKeys": "کلیدی نیست"
        },
        "unavailable": "در دسترس نیست",
        "available": "در دسترس",
        "copyPrivateKeyTitle": "کپی کلید خصوصی در کلیپ‌بورد",
        "copyPrivateKeyWarning": "هشدار! کپی کردن کلید خصوصی در کلیپ‌بورد امن نیست. مسئولیت خطرات ادامهٔ کار با خودتان است. از این گزینه فقط برای انتقال به کیف پول Phantom استفاده کنید.",
        "copySolanaKey": "کپی کلید خصوصی Solana",
        "clearCache": "پاک کردن حافظه پنهان و بازنشانی",
        "storageStatus": "وضعیت فضای ذخیره‌سازی",
        "screenProtector": "محافظ صفحه",
        "enabled": "فعال",
        "disabled": "غیرفعال",
        "refetchCards": "دریافت دوباره کارت‌ها",
        "refetchStatus": "دریافت دوباره وضعیت",
        "devWebView": "WebView توسعه‌دهنده",
        "exportWallets": "🔐 خروجی کیف پول‌ها با PGP",
        "importWallets": "📥 ورود کیف پول‌ها با PGP",
        "openLedgerSignData": "باز کردن LedgerSignData",
        "storeCode": "کد فروشگاه",
        "countryCode": "کد کشور",
        "holdersChat": "گفتگو با هوش مصنوعی Holders",
        "greeting": "سلام، حالتان چطور است؟",
        "flags": {
            "endpoint": "نقطه پایانی Whales Connect",
            "resetTo": "به {{endpoint}} بازنشانی شود؟",
            "flag": "پرچم: {{key}}",
            "restart": "برای اعمال تغییر، برنامه را دوباره راه‌اندازی کنید.",
            "reset": "بازنشانی",
            "defaultValue": "{{value}} (پیش‌فرض)",
            "prompt": "پیش‌فرض: {{endpoint}}. برای بازگشت به مقدار پیش‌فرض خالی بگذارید."
        },
        "ledger": {
            "notConnected": "متصل نیست",
            "title": "امضای داده‌های برنامه با Ledger",
            "dataCell": "سلول داده (Base64)",
            "extCell": "سلول افزونه (Base64)",
            "request": "درخواست",
            "signature": "امضا",
            "cell": "سلول",
            "timestamp": "مهر زمانی"
        },
        "pgp": {
            "noWallet": "کیف پولی انتخاب نشده است",
            "enterKey": "کلید عمومی PGP گیرنده را وارد کنید",
            "invalidKey": "قالب کلید عمومی PGP نامعتبر است",
            "encrypted": "رمزگذاری انجام شد!",
            "encryptFailed": "رمزگذاری کیف پول ناموفق بود",
            "exportTitle": "خروجی با PGP",
            "exportHint": "عبارت بازیابی کیف پول فعلی را با PGP رمزگذاری کنید. برای تهیه نسخه پشتیبان رمزگذاری‌شده، کلید عمومی گیرنده را وارد کنید.",
            "wallet": "کیف پول برای خروجی گرفتن",
            "recipientKey": "کلید عمومی PGP گیرنده",
            "encrypting": "در حال رمزگذاری…",
            "encrypt": "🔐 رمزگذاری",
            "message": "پیام رمزگذاری‌شده",
            "sendHint": "برای کپی بزنید. این پیام رمزگذاری‌شده را برای گیرنده بفرستید.",
            "loadFailed": "بارگیری جفت کلید PGP ناموفق بود",
            "created": "جفت کلید PGP ایجاد شد!",
            "createFailed": "ایجاد جفت کلید PGP ناموفق بود",
            "paste": "پیام رمزگذاری‌شده را جای‌گذاری کنید",
            "missingKeys": "جفت کلیدی در دسترس نیست. یک جفت بارگیری یا ایجاد کنید.",
            "invalidMessage": "قالب پیام رمزگذاری‌شده با PGP نامعتبر است",
            "walletMissing": "در داده‌های رمزگشایی‌شده کیف پولی پیدا نشد",
            "invalidPhrase": "عبارت بازیابی در داده‌های رمزگذاری‌شده نامعتبر است",
            "alreadyExists": "هر دو نسخه کیف پول از قبل موجودند",
            "imported": "کیف پول «{{name}}» وارد شد",
            "decryptFailed": "رمزگشایی پیام ناموفق بود. مطمئن شوید پیام با کلید عمومی شما رمزگذاری شده است.",
            "importTitle": "ورود با PGP",
            "importHint": "کیف پول را از نسخه پشتیبان رمزگذاری‌شده با PGP وارد کنید. کلید عمومی‌تان را به فرستنده بدهید و سپس پیام رمزگذاری‌شده را اینجا جای‌گذاری کنید.",
            "publicKey": "کلید عمومی شما",
            "noKeypair": "هنوز جفت کلید PGP ندارید. برای دریافت نسخه‌های پشتیبان رمزگذاری‌شده کیف پول، یک جفت ایجاد کنید.",
            "creating": "در حال ایجاد…",
            "create": "🔐 ایجاد جفت کلید PGP",
            "unlockHint": "جفت کلید PGP شما در فضای امن ذخیره شده است. برای دیدن کلید عمومی قفل را باز کنید.",
            "unlock": "🔓 باز کردن قفل جفت کلید PGP",
            "share": "این کلید را به فرستنده بدهید تا نسخه پشتیبان را برایتان رمزگذاری کند.",
            "copyPublic": "📋 کپی کلید عمومی",
            "pasteHint": "پیام رمزگذاری‌شده دریافتی را جای‌گذاری کنید.",
            "importing": "در حال وارد کردن…",
            "importWallet": "📥 وارد کردن کیف پول",
            "complete": "✅ ورود کیف پول تکمیل شد"
        },
        "switchNetwork": "شبکه",
        "switchNetworkAlertTitle": "در حال تغییر به شبکه {{network}}",
        "switchNetworkAlertMessage": "آیا مطمئنید که می‌خواهید شبکه را تغییر دهید؟",
        "switchNetworkAlertAction": "تغییر",
        "copySeed": "کپی عبارت بازیابی",
        "copySeedAlertTitle": "عبارت بازیابی 24 کلمه‌ای در کلیپ‌بورد کپی شود؟",
        "copySeedAlertMessage": "هشدار! کپی کردن عبارت بازیابی 24 کلمه‌ای در کلیپ‌بورد امن نیست. مسئولیت خطرات ادامهٔ کار با خودتان است.",
        "copySeedAlertAction": "کپی",
        "holdersOfflineApp": "برنامه آفلاین Holders"
    },
    "wallets": {
        "choose_versions": "کیف پول‌ها را برای افزودن انتخاب کنید",
        "noVersionTitle": "انتخاب نسخه",
        "noVersionDescription": "نسخه کیف پول انتخاب نشده است",
        "switchToAlertTitle": "در حال تغییر به {{wallet}}",
        "switchToAlertMessage": "آیا مطمئنید که می‌خواهید کیف پول را عوض کنید؟",
        "switchToAlertAction": "تغییر",
        "addNewTitle": "افزودن کیف پول",
        "addNewAlertTitle": "در حال افزودن کیف پول جدید",
        "addNewAlertMessage": "آیا مطمئنید که می‌خواهید کیف پول جدیدی اضافه کنید؟",
        "addNewAlertAction": "افزودن",
        "alreadyExistsAlertTitle": "کیف پول از قبل موجود است",
        "alreadyExistsAlertMessage": "کیف پولی با این آدرس از قبل موجود است",
        "settings": {
            "changeAvatar": "تغییر تصویر نمایه",
            "selectAvatarTitle": "تصویر",
            "selectColorTitle": "رنگ پس‌زمینه"
        }
    },
    "webView": {
        "errorWithCode": "خطای {{code}}: {{error}}",
        "checkInternetAndReload": "اتصال اینترنت را بررسی و صفحه را دوباره بارگیری کنید",
        "contactSupportOrTryToReload": "با پشتیبانی تماس بگیرید یا صفحه را دوباره بارگیری کنید",
        "contactSupport": "تماس با پشتیبانی"
    },
    "appAuth": {
        "description": "برای ادامه ورود به برنامه"
    },
    "screenCapture": {
        "title": "عجب اسکرین‌شاتی! اما این کار امن نیست",
        "description": "به‌هیچ‌وجه توصیه نمی‌کنیم نسخهٔ دیجیتالی رمزگذاری‌نشده‌ای از عبارت بازیابی خود نگه دارید. این شامل ذخیره در رایانه یا حساب آنلاین و گرفتن تصویر از صفحه هم می‌شود.",
        "action": "باشه، خطرش را می‌پذیرم"
    },
    "onboarding": {
        "avatar": "اینجا می‌توانید تصویر نمایه و نام کیف پولتان را تغییر دهید",
        "wallet": "اینجا می‌توانید کیف پول جدید اضافه کنید یا بین کیف پول‌ها جابه‌جا شوید",
        "price": "اینجا می‌توانید ارز اصلی را تغییر دهید"
    },
    "newAddressFormat": {
        "title": "قالب آدرس",
        "fragmentTitle": "نوع جدید آدرس",
        "learnMore": "درباره آدرس‌های جدید",
        "shortDescription": "به‌روزرسانی آدرس‌ها بلاکچین TON را امن‌تر و پایدارتر می‌کند. همه دارایی‌های ارسال‌شده به آدرس قدیمی همچنان به کیف پولتان می‌رسند.",
        "description_0_0": "اخیراً TON ",
        "description_0_link": "این به‌روزرسانی را اعلام کرد",
        "description_0_1": " که مربوط به آدرس‌هاست و از همه کیف پول‌ها خواست از آن پشتیبانی کنند.",
        "title_1": "چرا؟",
        "description_1": "این به‌روزرسانی به توسعه‌دهندگان امکان می‌دهد آدرس کیف پول و قرارداد را از هم تشخیص دهند و هنگام ارسال تراکنش از خطا جلوگیری کنند.",
        "title_2": "چه کاری باید انجام دهید؟",
        "description_2": "در صفحه قبل روی دکمه بزنید و اجازه دهید همه آدرس‌های برنامه را در قالب جدید نمایش دهیم. می‌توانید در تنظیمات به قالب قدیمی برگردید.",
        "title_3": "تکلیف آدرس قدیمی چه می‌شود؟",
        "description_3": "همه GRAM، توکن‌ها، NFTها و سایر دارایی‌های ارسال‌شده به آدرس قدیمی همچنان به کیف پولتان می‌رسند.",
        "description_4": "جزئیات فنی ارتقا را اینجا ببینید:",
        "action": "استفاده از {{format}}",
        "oldAddress": "آدرس قدیمی",
        "newAddress": "آدرس جدید",
        "bannerTitle": "به‌روزرسانی آدرس",
        "bannerDescription": "از EQ به UQ"
    },
    "changelly": {
        "title": "Changelly صرافی آنی و غیرامانی رمزارز است",
        "description": "در آستانه استفاده از خدمات Changelly هستید که طرفی مستقل و بدون وابستگی به Tonhub آن را ارائه می‌کند.\nبرای ادامه باید شرایط استفاده و سیاست حفظ حریم خصوصی را بپذیرید",
        "dontShowTitle": "برای Changelly دوباره نمایش نده",
        "bannerTitle": "واریز USDC",
        "bannerDescription": "Tron، Solana، Ethereum و Polygon در دسترس‌اند!",
        "tonhubBannerTitle": "Changelly در Tonhub!",
        "tonhubBannerDescription": "واریز از بلاکچین‌های دیگر",
        "minimumAmount": "حداقل مبلغ: ⁦{{amount}}⁩",
        "maximumAmount": "حداکثر مبلغ: ⁦{{amount}}⁩"
    },
    "order": {
        "enterAmount": "مبلغ انتقال را وارد کنید",
        "give": "پرداخت",
        "get": "دریافت",
        "exchangeRate": "نرخ تبدیل",
        "networkServiceFee": "کارمزد شبکه و خدمات",
        "serviceFee": "کارمزد خدمات",
        "poweredBy": "با فناوری",
        "continue": "ادامه",
        "sendToDeposit": "{{currency}} را به آدرس واریز بفرستید",
        "waitingTransfer": "در انتظار انتقال…",
        "amount": "مبلغ",
        "address": "آدرس",
        "network": "شبکه",
        "youSend": "ارسال می‌کنید",
        "wallet": "کیف پول",
        "youGet": "دریافت می‌کنید",
        "closeOrder": "بستن سفارش",
        "deposit": "واریز",
        "underReview": "در حال بررسی",
        "reviewDescription": "Changelly در حال بررسی انتقال شماست. لطفاً صبر کنید و دوباره وجه ارسال نکنید.",
        "waitingForTransfer": "در انتظار انتقال",
        "chooseCrypto": "انتخاب رمزارز",
        "chooseAsset": "دارایی موردنظر برای دریافت را انتخاب کنید:",
        "orderCloseTitle": "آیا مطمئنید که می‌خواهید این سفارش را ببندید؟",
        "orderCloseDescription": "با بسته شدن سفارش، هر مبلغی که قبلاً به آدرس اعلام‌شده فرستاده‌اید برای همیشه از دست می‌رود و قابل بازیابی نیست.\n\nاگر مشکل یا پرسشی دارید، با تیم پشتیبانی ما تماس بگیرید.",
        "orderCloseConfirm": "بله، با بستن سفارش موافقم",
        "contactSupport": "تماس با پشتیبانی",
        "info": {
            "title": {
                "pending": "واریز در راه است",
                "success": "واریز موفق بود",
                "failure": "واریز ناموفق بود"
            },
            "description": {
                "pending": "پرداخت دریافت شد. افزایش موجودی 5 دقیقه تا 10 ساعت طول می‌کشد.",
                "success": "رمزارز در حساب شماست",
                "failure": "پرداخت ناموفق بود. با پشتیبانی تماس بگیرید."
            },
            "notifications": {
                "amountCopiedSuccess": "مبلغ کپی شد",
                "payAddressCopiedSuccess": "آدرس کپی شد",
                "orderClosedSuccess": "سفارش بسته شد"
            },
            "status": {
                "pending": "در راه",
                "success": "پرداخت موفق بود",
                "failure": "پرداخت ناموفق بود"
            }
        }
    },
    "w5": {
        "banner": {
            "title": "افزودن کیف پول W5",
            "description": "انتقال USDT بدون پرداخت کارمزد گس با GRAM"
        },
        "update": {
            "title": "ارتقای کیف پول به W5",
            "subtitle_1": "انتقال USDT بدون پرداخت کارمزد گس با GRAM",
            "description_1": "دیگر برای ارسال USDT به GRAM نیاز ندارید. می‌توانید کارمزد تراکنش را از موجودی توکن خود بپردازید.",
            "subtitle_2": "صرفه‌جویی در کارمزدها",
            "description_2": "با W5 می‌توانید تعداد عملیات در هر تراکنش را 60 برابر کنید و در کارمزدها به‌میزان چشمگیری صرفه‌جویی کنید.",
            "subtitle_3": "عبارت بازیابی شما تغییر نکرده است",
            "description_3": "عبارت بازیابی کیف پول‌های V4 و W5 یکسان است. هر زمان با انتخاب آدرس دلخواه در بالای صفحه اصلی می‌توانید نسخه را عوض کنید.",
            "switch_button": "تغییر به W5"
        },
        "gaslessInfo": "هنگام ارسال این توکن برای پرداخت کارمزد گس به GRAM نیاز ندارید. کارمزد مستقیماً از موجودی توکن شما کسر می‌شود."
    },
    "browser": {
        "suggestions": {
            "tonviewer": "مرورگر TON از Tonviewer: تحلیل بلاکچین",
            "stonFi": "STON.fi — صرافی غیرمتمرکز با بازارساز خودکار در بلاکچین TON",
            "domains": "خرید دامنه‌های ⁦.ton⁩",
            "cryptoBlog": "وبلاگ Crypto Penetration 🔩",
            "getgems": "Getgems — بازار NFT در TON"
        },
        "listings": {
            "categories": {
                "other": "سایر",
                "exchange": "صرافی‌ها",
                "defi": "DeFi",
                "nft": "NFT",
                "games": "بازی‌ها",
                "social": "اجتماعی",
                "utils": "ابزارها",
                "services": "خدمات"
            },
            "title": "برای شما"
        },
        "refresh": "بارگیری مجدد",
        "back": "بازگشت",
        "forward": "جلو",
        "share": "اشتراک‌گذاری",
        "search": {
            "placeholder": "جستجو",
            "invalidUrl": "نشانی اینترنتی نامعتبر است",
            "urlNotReachable": "نشانی اینترنتی در دسترس نیست",
            "suggestions": {
                "web": "جستجو در {{engine}}",
                "ddg": "DuckDuckGo",
                "google": "Google"
            }
        },
        "alertModal": {
            "message": "در آستانه باز کردن برنامه وب شخص ثالث هستید. مسئولیت محتوا یا امنیت برنامه‌های شخص ثالث بر عهده ما نیست.",
            "action": "باز کردن"
        }
    },
    "swap": {
        "title": "DeDust.io — صرافی غیرمتمرکز با بازارساز خودکار در The Open Network",
        "description": "در آستانه استفاده از خدمات DeDust.io هستید که طرفی مستقل و بدون وابستگی به Tonhub آن را ارائه می‌کند.\nبرای ادامه باید شرایط استفاده و سیاست حفظ حریم خصوصی را بپذیرید",
        "termsAndPrivacy": "موارد زیر را خوانده‌ام و می‌پذیرم: ",
        "dontShowTitle": "برای DeDust.io دوباره نمایش نده"
    },
    "mandatoryAuth": {
        "title": "نسخه پشتیبان را بررسی کنید",
        "description": "هنگام باز کردن کیف پول، احراز هویت را فعال کنید. این کار به حفاظت از مشخصات کارت بانکی‌تان کمک می‌کند.",
        "alert": "24 کلمه محرمانه را از بخش «امنیت» تنظیمات کیف پول یادداشت کنید. اگر گوشی‌تان را گم کنید یا PIN را فراموش کنید، این کار به بازیابی دسترسی کمک می‌کند.",
        "confirmDescription": "24 کلمه محرمانه کیف پولم را یادداشت کردم و در جای امنی گذاشتم",
        "action": "فعال کردن",
        "settingsDescription": "چون برنامه محصولات بانکی را نمایش می‌دهد، درخواست احراز هویت الزامی است. تا زمانی که احراز هویت را فعال نکنید، اطلاعات حساس پنهان می‌ماند"
    },
    "update": {
        "callToAction": "به‌روزرسانی Tonhub",
        "forceTitle": "به‌روزرسانی لازم است",
        "forceDescription": "این نسخه Tonhub دیگر پشتیبانی نمی‌شود. برای ادامه برنامه را به‌روز کنید.",
        "forceSupport": "تماس با پشتیبانی"
    },
    "savings": {
        "ton": "حساب پس‌انداز GRAM",
        "usdt": "حساب پس‌انداز USDT",
        "general": "حساب پس‌انداز {{symbol}}"
    },
    "spending": {
        "ton": "حساب پرداخت GRAM",
        "usdt": "حساب پرداخت USDT",
        "general": "حساب پرداخت {{symbol}}"
    },
    "solana": {
        "instructions": {
            "createAssociatedTokenAccount": "ایجاد ATA",
            "unknown": "دستور ناشناخته",
            "systemTransfer": "انتقال SOL",
            "createAccount": "ایجاد حساب",
            "tokenTransfer": "انتقال توکن",
            "depositCard": "واریز به حساب",
            "closeCard": "بستن کارت",
            "updateCardLimits": "به‌روزرسانی سقف‌های کارت",
            "executeWithdrawal": "انجام برداشت",
            "cancelWithdrawal": "لغو برداشت",
            "allocateWithdrawals": "تخصیص برداشت‌ها",
            "deleteCard": "حذف کارت",
            "updateCardStateV2": "به‌روزرسانی وضعیت کارت",
            "createRoot": "ایجاد ریشه",
            "issueCard": "صدور کارت",
            "refund": "بازپرداخت",
            "syncCardBalance": "همگام‌سازی موجودی کارت",
            "updateCardState": "به‌روزرسانی وضعیت کارت",
            "withdrawFromTreasure": "برداشت از خزانه",
            "addToWhitelist": "افزودن به فهرست مجاز",
            "removeFromWhitelist": "حذف از فهرست مجاز",
            "resetWhitelist": "بازنشانی فهرست مجاز",
            "changeController": "تغییر کنترل‌کننده",
            "changeGracefulPeriod": "تغییر دورهٔ تنفس",
            "assignNewTreasureAuthority": "تعیین مسئول جدید خزانه",
            "setSupportAuthority": "تعیین مسئول پشتیبانی",
            "setWithdrawalConfig": "تنظیم شرایط برداشت",
            "fixIncorrectDeposit": "اصلاح واریز اشتباه",
            "instruction-12": "انتقال"
        },
        "banner": {
            "title": "Solana اکنون در دسترس است",
            "description": "دریافت، نگهداری و ارسال SOL و USDC"
        }
    },
    "iban": {
        "banner": {
            "title": "واریز با IBAN",
            "description": "دریافت دسترسی زودهنگام"
        }
    },
    "walletRequests": {
        "title": "کسی می‌خواهد برایتان وجه بفرستد. تأیید کنید که این آدرس متعلق به شماست",
        "description": "اگر صاحب آدرس از Tonhub استفاده می‌کند، می‌توانید از او بخواهید تأیید کند که آدرس درست و متعلق به اوست",
        "request": "درخواست تأیید",
        "confirmed": "آدرس تأیید شد!",
        "declined": "درخواست رد شد",
        "expired": "مهلت درخواست تمام شد",
        "pending": "در انتظار تأیید…"
    },
    "aiChat": {
        "title": "دستیار هوش مصنوعی",
        "sessionId": "نشست",
        "connecting": "در حال اتصال…",
        "noConnection": "اتصال برقرار نیست",
        "welcomeTitle": "به گفتگوی هوش مصنوعی خوش آمدید!",
        "welcomeSubtitle": "درباره هزینه‌هایتان بپرسید یا مشورت بگیرید",
        "placeholder": "پیامی بنویسید…",
        "characterCount": "⁦{{count}}/1000⁩",
        "recoveringRequest": "در حال بازیابی درخواست…",
        "clearHistory": "پاک کردن تاریخچه",
        "reconnect": "اتصال دوباره",
        "messageTooLong": "پیام خیلی طولانی است. حداکثر 1000 نویسه مجاز است.",
        "notConnected": "به سرور گفتگو متصل نیستید",
        "loadingProfile": "در حال بارگیری نمایه…",
        "profileNotAvailable": "نمایه در دسترس نیست. حساب Holders خود را بررسی کنید.",
        "errors": {
            "certificateError": "اعتبارسنجی گواهی ناموفق بود. تنظیمات SSL سرور را بررسی کنید.",
            "connectionError": "خطای اتصال WebSocket",
            "sessionNotFound": "نشست پیدا نشد",
            "invalidUserId": "قالب شناسه کاربر نامعتبر است"
        },
        "initMessage": {
            "holdersTx": "درباره این تراکنش بیشتر بگو: {{tx}}"
        },
        "banner": {
            "title": "مدیریت مالی هوشمند",
            "description": "راه‌های هوشمندتر برای شناخت هزینه‌هایتان"
        },
        "tx": {
            "transaction": "تراکنش {{type}}",
            "categories": {
                "any": "همه",
                "culture": "فرهنگ",
                "entertainment": "سرگرمی",
                "finance": "امور مالی",
                "groceries": "مواد غذایی",
                "health_and_beauty": "سلامت و زیبایی",
                "home_and_utilities": "خانه و قبوض",
                "professional_services": "خدمات تخصصی",
                "public_administrations": "ادارات دولتی",
                "restaurants": "رستوران‌ها",
                "shopping": "خرید",
                "software": "نرم‌افزار",
                "transport": "حمل‌ونقل",
                "travel": "سفر",
                "withdrawal": "برداشت",
                "purchase": "خرید",
                "general": "عمومی",
                "purchase_reversal": "بازپرداخت‌ها",
                "deposit": "واریز",
                "other": "سیستم"
            }
        }
    }
};

export default schema;
