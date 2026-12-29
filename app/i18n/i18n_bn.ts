import type { DraftSchema } from "./drafts";

const schema: DraftSchema = {
    "lang": "bn",
    "common": {
        "testnetOnly": "{{service}} শুধু টেস্টনেটে পাওয়া যায়",
        "mainnetOnly": "{{service}} শুধু মেইননেটে পাওয়া যায়",
        "and": "এবং",
        "accept": "মেনে নিন",
        "start": "শুরু করুন",
        "continue": "চালিয়ে যান",
        "continueAnyway": "তবুও চালিয়ে যান",
        "back": "ফিরে যান",
        "logout": "লগ আউট করুন",
        "logoutFrom": "{{name}} থেকে লগ আউট করুন",
        "cancel": "বাতিল করুন",
        "balance": "ব্যালেন্স",
        "totalBalance": "মোট ব্যালেন্স",
        "walletAddress": "ওয়ালেটের ঠিকানা",
        "recipientAddress": "প্রাপকের ঠিকানা",
        "recipient": "প্রাপক",
        "copy": "কপি করুন",
        "copiedAlert": "ক্লিপবোর্ডে কপি করা হয়েছে",
        "copied": "কপি হয়েছে",
        "share": "শেয়ার করুন",
        "send": "পাঠান",
        "yes": "হ্যাঁ",
        "no": "না",
        "amount": "পরিমাণ",
        "today": "আজ",
        "yesterday": "গতকাল",
        "comment": "মন্তব্য",
        "products": "পণ্য",
        "confirm": "নিশ্চিত করুন",
        "soon": "শিগগিরই",
        "in": "এর মধ্যে",
        "max": "সর্বোচ্চ",
        "close": "বন্ধ করুন",
        "delete": "মুছে ফেলুন",
        "apply": "প্রয়োগ করুন",
        "domainOrAddress": "ওয়ালেটের ঠিকানা বা ডোমেইন",
        "domainOrAddressOrContact": "ঠিকানা, ডোমেইন বা নাম",
        "domain": "ডোমেইন",
        "search": "খুঁজুন",
        "termsOfService": "পরিষেবার শর্তাবলি",
        "privacyPolicy": "গোপনীয়তা নীতি",
        "apy": "APY",
        "tx": "লেনদেন",
        "add": "যোগ করুন",
        "connect": "সংযুক্ত করুন",
        "gotIt": "বুঝেছি",
        "error": "ত্রুটি",
        "wallet": "ওয়ালেট",
        "wallets": "ওয়ালেটগুলো",
        "cards": "কার্ড",
        "later": "পরে",
        "select": "বেছে নিন",
        "show": "দেখান",
        "hide": "লুকান",
        "showAll": "সব দেখান",
        "hideAll": "সব লুকান",
        "done": "হয়েছে",
        "mainWallet": "প্রধান ওয়ালেট",
        "walletName": "ওয়ালেটের নাম",
        "from": "থেকে",
        "to": "প্রাপক",
        "transaction": "লেনদেন",
        "somethingWentWrong": "কিছু একটা সমস্যা হয়েছে",
        "checkInternetConnection": "ইন্টারনেট সংযোগ পরীক্ষা করুন",
        "reload": "আবার লোড করুন",
        "errorOccurred": "ত্রুটি ঘটেছে: {{error}}",
        "recent": "সাম্প্রতিক",
        "ok": "ঠিক আছে",
        "attention": "খেয়াল করুন",
        "save": "সংরক্ষণ করুন",
        "assets": "সম্পদ",
        "message": "বার্তা",
        "messages": "বার্তাগুলো",
        "airdrop": "এয়ারড্রপ",
        "myWallets": "আমার ওয়ালেটগুলো",
        "showMore": "আরও দেখান",
        "balances": "ব্যালেন্সগুলো",
        "loading": "লোড হচ্ছে...",
        "notFound": "পাওয়া যায়নি",
        "unverified": "যাচাই করা হয়নি",
        "addressBook": "ঠিকানার তালিকা",
        "gasless": "টোকেন দিয়ে ফি দিন",
        "address": "ঠিকানা",
        "poolAddress": "পুলের ঠিকানা",
        "currencyChanged": "মুদ্রা বদলানো হয়েছে",
        "required": "আবশ্যক",
        "operation": "কার্যক্রম",
        "description": "বিবরণ",
        "openSettings": "সেটিংস খুলুন",
        "exchanges": "এক্সচেঞ্জ",
        "directDepositAddress": "সরাসরি জমার ঠিকানা",
        "goBackTo": "{{name}}-এ ফিরে যান",
        "viewIn": "{{name}}-এ দেখুন",
        "moreAbout": "{{name}} সম্পর্কে আরও জানুন"
    },
    "syncStatus": {
        "connecting": "সংযোগ করা হচ্ছে",
        "updating": "আপডেট হচ্ছে",
        "online": "সংযুক্ত"
    },
    "home": {
        "home": "হোম",
        "history": "ইতিহাস",
        "browser": "ব্রাউজার",
        "settings": "সেটিংস"
    },
    "settings": {
        "version": "সংস্করণ {{version}}",
        "title": "আরও",
        "backupKeys": "ওয়ালেট ব্যাকআপ করুন",
        "holdersAccounts": "খরচের অ্যাকাউন্ট",
        "migrateOldWallets": "পুরোনো ওয়ালেট স্থানান্তর করুন",
        "termsOfService": "পরিষেবার শর্তাবলি",
        "privacyPolicy": "গোপনীয়তা নীতি",
        "developerTools": "ডেভেলপার টুল",
        "spamFilter": "স্প্যাম ফিল্টার",
        "primaryCurrency": "প্রধান মুদ্রা",
        "experimental": "পরীক্ষামূলক",
        "support": {
            "title": "সহায়তা",
            "telegram": "Telegram",
            "form": "সহায়তার ফর্ম",
            "holders": "ব্যাংক কার্ড ও অ্যাকাউন্ট",
            "tonhub": "Tonhub"
        },
        "telegram": "আমাদের Telegram চ্যানেলে সাবস্ক্রাইব করুন",
        "rateApp": "অ্যাপের রেটিং দিন",
        "deleteAccount": "অ্যাকাউন্ট মুছে ফেলুন",
        "theme": "থিম",
        "searchEngine": "সার্চ ইঞ্জিন",
        "deleteWallet": "ওয়ালেট মুছে ফেলুন",
        "deleteWalletWithName": "“{{name}}” ওয়ালেট মুছে ফেলুন",
        "disconnectWallet": "ওয়ালেটের সংযোগ বিচ্ছিন্ন করুন",
        "disconnectWalletWithName": "“{{name}}” ওয়ালেটের সংযোগ বিচ্ছিন্ন করুন",
        "language": "ভাষা"
    },
    "walletImportSelector": {
        "description": "আপনার রিকভারি ফ্রেজ লিখুন অথবা নিরাপদে Ledger সংযুক্ত করুন",
        "title": "ওয়ালেট ইমপোর্ট করুন",
        "seed": "রিকভারি ফ্রেজের শব্দগুলো লিখুন"
    },
    "ledgerOnboarding": {
        "title": "নিরাপত্তা সেটআপ",
        "description": "Ledger সংযুক্ত করার আগে নিরাপত্তা সেটআপ শেষ করতে আমরা আরেকটি ওয়ালেট তৈরি করব",
        "button": "ওয়ালেট তৈরি করুন"
    },
    "theme": {
        "title": "থিম",
        "light": "হালকা",
        "dark": "গাঢ়",
        "system": "সিস্টেম অনুযায়ী"
    },
    "wallet": {
        "sync": "ওয়ালেটের ডেটা ডাউনলোড হচ্ছে",
        "balanceTitle": "Gram ব্যালেন্স",
        "owner": "মালিক",
        "mainAccount": "প্রধান অ্যাকাউন্ট",
        "actions": {
            "receive": "গ্রহণ করুন",
            "send": "পাঠান",
            "buy": "কিনুন",
            "swap": "সোয়াপ করুন",
            "deposit": "জমা দিন",
            "payments": "পেমেন্ট",
            "scan": "স্ক্যান করুন"
        },
        "empty": {
            "message": "আপনার কোনো লেনদেন নেই",
            "receive": "GRAM গ্রহণ করুন",
            "description": "আপনার প্রথম লেনদেন করুন"
        },
        "pendingTransactions": "অপেক্ষমাণ লেনদেন"
    },
    "transactions": {
        "title": "লেনদেনগুলো",
        "history": "ইতিহাস",
        "filter": {
            "holders": "কার্ড",
            "ton": "ওয়ালেটের লেনদেন",
            "any": "সব",
            "type": "ধরন",
            "accounts": "খরচ"
        }
    },
    "tx": {
        "sending": "পাঠানো হচ্ছে",
        "sent": "পাঠানো হয়েছে",
        "received": "পেয়েছেন",
        "bounced": "ফেরত এসেছে",
        "tokenTransfer": "টোকেন স্থানান্তর",
        "airdrop": "এয়ারড্রপ",
        "tokenMint": "টোকেন মিন্ট",
        "failed": "ব্যর্থ",
        "timeout": "সময় শেষ",
        "batch": "ব্যাচ"
    },
    "txPreview": {
        "sendAgain": "আবার পাঠান",
        "blockchainFee": "নেটওয়ার্ক ফি",
        "blockchainFeeDescription": "এই ফি GAS নামেও পরিচিত। ব্লকচেইনে লেনদেন সফলভাবে প্রক্রিয়া করতে এটি প্রয়োজন। একটি ব্লকে লেনদেন অন্তর্ভুক্ত করতে ভ্যালিডেটরদের কতটা কাজ করতে হয়, তার ওপর GAS-এর পরিমাণ নির্ভর করে।"
    },
    "receive": {
        "title": "গ্রহণ করুন",
        "subtitleTon": "এই ঠিকানায় শুধু TON নেটওয়ার্কের Gram ও টোকেন পাঠান। অন্যথায় আপনি অর্থ হারাতে পারেন।",
        "subtitleSolana": "এই ঠিকানায় শুধু Solana নেটওয়ার্কের SOL ও SPL টোকেন পাঠান। অন্যথায় আপনি অর্থ হারাতে পারেন।",
        "share": {
            "title": "আমার Tonhub ঠিকানা",
            "button": "বিবরণ শেয়ার করুন",
            "error": "ঠিকানা শেয়ার করা যায়নি। আবার চেষ্টা করুন বা সহায়তা দলের সঙ্গে যোগাযোগ করুন"
        },
        "holdersJettonWarning": "এই ঠিকানায় শুধু {{symbol}} পাঠান। অন্য কোনো টোকেন পাঠালে তা হারাবেন।",
        "assets": "টোকেন ও অ্যাকাউন্ট",
        "fromExchange": "এক্সচেঞ্জ থেকে জমা দিন",
        "fromAnotherWallet": "অন্য ওয়ালেট থেকে জমা দিন",
        "otherCoins": "অন্যান্য টোকেন",
        "deposit": "জমার গন্তব্য"
    },
    "transfer": {
        "title": "পাঠান",
        "titleAction": "পদক্ষেপ",
        "confirm": "আপনি কি সত্যিই এগিয়ে যেতে চান?",
        "error": {
            "invalidAddress": "ঠিকানা সঠিক নয়",
            "invalidAddressMessage": "প্রাপকের ঠিকানা পরীক্ষা করুন",
            "invalidAmount": "পরিমাণ সঠিক নয়",
            "invalidDomain": "ডোমেইন সঠিক নয়",
            "invalidDomainString": "কমপক্ষে 4 ও সর্বোচ্চ 126টি অক্ষর ব্যবহার করুন। লাতিন বর্ণ (a-z), সংখ্যা (0-9) ও হাইফেন (-) ব্যবহার করা যাবে। শুরুতে বা শেষে হাইফেন দেওয়া যাবে না।",
            "sendingToYourself": "নিজেকে কয়েন পাঠাতে পারবেন না",
            "zeroCoins": "দুঃখিত, শূন্য কয়েন পাঠানো যায় না",
            "zeroCoinsAlert": "আপনি শূন্য কয়েন পাঠানোর চেষ্টা করছেন",
            "notEnoughCoins": "আপনার ব্যালেন্স যথেষ্ট নয়",
            "addressIsForTestnet": "এই ঠিকানা টেস্টনেটের জন্য",
            "addressCantReceive": "এই ঠিকানায় কয়েন গ্রহণ করা যায় না",
            "addressIsNotActive": "এই ওয়ালেটের কোনো লেনদেনের ইতিহাস নেই",
            "addressIsNotActiveDescription": "অর্থাৎ এই ওয়ালেটের ঠিকানা থেকে কোনো লেনদেন করা হয়নি",
            "invalidTransaction": "লেনদেন সঠিক নয়",
            "invalidTransactionMessage": "লেনদেনের বিবরণ পরীক্ষা করুন",
            "memoRequired": "অর্থ হারানো এড়াতে মেমো/ট্যাগ যোগ করুন",
            "holdersMemoRequired": "মন্তব্য/MEMO",
            "memoChange": "মেমো/ট্যাগ বদলে “{{memo}}” করুন",
            "statusUnknown": "লেনদেনের অবস্থা অজানা। দুবার পেমেন্ট এড়াতে আবার চেষ্টা করার আগে আপনার ওয়ালেটের লেনদেনের ইতিহাস দেখুন।",
            "gaslessFailed": "লেনদেন পাঠানো যায়নি",
            "gaslessFailedMessage": "আবার চেষ্টা করুন বা সহায়তা দলের সঙ্গে যোগাযোগ করুন",
            "gaslessFailedEstimate": "ফি অনুমান করা যায়নি। পরে আবার চেষ্টা করুন বা সহায়তা দলের সঙ্গে যোগাযোগ করুন",
            "gaslessCooldown": "কয়েক মিনিটে মাত্র একবার টোকেন দিয়ে গ্যাস ফি দিতে পারবেন। অপেক্ষা করুন বা GRAM দিয়ে লেনদেনের ফি দিন।",
            "gaslessCooldownTitle": "পরবর্তী লেনদেনের আগে কয়েক মিনিট অপেক্ষা করুন",
            "gaslessCooldownWait": "আমি অপেক্ষা করব",
            "gaslessCooldownPayTon": "GRAM দিয়ে গ্যাস ফি দিন",
            "gaslessNotEnoughFunds": "পর্যাপ্ত অর্থ নেই",
            "gaslessNotEnoughFundsMessage": "টোকেন দিয়ে ফি দিলে পাঠানোর পরিমাণ আর ফি মিলিয়ে আপনার ব্যালেন্স ছাড়িয়ে যায়। কম পরিমাণ পাঠিয়ে দেখুন বা সহায়তা দলের সঙ্গে যোগাযোগ করুন।",
            "gaslessTryLater": "পরে আবার চেষ্টা করুন",
            "gaslessTryLaterMessage": "পরে আবার চেষ্টা করতে পারেন বা সহায়তা দলের সঙ্গে যোগাযোগ করতে পারেন",
            "gaslessNotEnoughCoins": "পাঠাতে {{fee}} ফি প্রয়োজন, আরও {{missing}} লাগবে",
            "notEnoughJettons": "পর্যাপ্ত {{symbol}} নেই",
            "jettonChange": "প্রাপক শুধু {{symbol}} ট্রান্সফার গ্রহণ করেন। প্রাপক বা পাঠানোর মুদ্রা বদলান",
            "ledgerErrorConnectionTitle": "Ledger সংযুক্ত নয়",
            "ledgerErrorConnectionMessage": "Ledger সংযুক্ত করে আবার চেষ্টা করুন",
            "notEnoughGasTitle": "গ্যাস ফি দেওয়ার মতো যথেষ্ট GRAM নেই",
            "notEnoughGasMessage": "ওয়ালেটে আরও GRAM যোগ করুন (অন্তত আরও {{diff}} GRAM প্রয়োজন) এবং আবার চেষ্টা করুন"
        },
        "changeJetton": "{{symbol}}-এ বদলান",
        "sendAll": "সর্বোচ্চ",
        "scanQR": "QR কোড স্ক্যান করুন",
        "sendTo": "যাকে পাঠাবেন",
        "fee": "ব্লকচেইন ফি: {{fee}}",
        "feeEmpty": "ফি পরে হিসাব করা হবে",
        "feeTitle": "ব্লকচেইন ফি",
        "feeTotalTitle": "মোট ব্লকচেইন ফি",
        "purpose": "লেনদেনের উদ্দেশ্য",
        "comment": "বার্তা (ঐচ্ছিক)",
        "commentDescription": "ব্লকচেইনে সবাই এই বার্তা দেখতে পাবেন",
        "commentRequired": "পাঠানোর আগে মেমো/ট্যাগ পরীক্ষা করুন",
        "commentLabel": "বার্তা",
        "checkComment": "পাঠানোর আগে পরীক্ষা করুন",
        "confirmTitle": "লেনদেন নিশ্চিত করুন",
        "confirmManyTitle": "{{count}}টি লেনদেন নিশ্চিত করুন",
        "unknown": "অজানা কার্যক্রম",
        "moreDetails": "আরও বিবরণ",
        "gasFee": "গ্যাস ফি",
        "contact": "আপনার পরিচিতি",
        "firstTime": "প্রথমবার পাঠাচ্ছেন",
        "requestsToSign": "{{app}} আপনার স্বাক্ষর চাইছে",
        "smartContract": "স্মার্ট কন্ট্র্যাক্টের কার্যক্রম",
        "txsSummary": "মোট",
        "txsTotal": "মোট পরিমাণ",
        "gasDetails": "গ্যাসের বিবরণ",
        "jettonGas": "টোকেন পাঠানোর গ্যাস ফি",
        "unusualJettonsGas": "গ্যাস ফি স্বাভাবিকের চেয়ে বেশি",
        "unusualJettonsGasTitle": "টোকেন পাঠানোর ফি {{amount}} GRAM",
        "unusualJettonsGasMessage": "টোকেন লেনদেনের ফি (গ্যাস) স্বাভাবিকের চেয়ে বেশি",
        "addressNotActive": "এই ওয়ালেট থেকে আগে কিছু পাঠানো হয়নি",
        "wrongJettonTitle": "ভুল টোকেন",
        "wrongJettonMessage": "আপনার কাছে নেই এমন টোকেন পাঠানোর চেষ্টা করছেন",
        "notEnoughJettonsTitle": "পর্যাপ্ত টোকেন নেই",
        "notEnoughJettonsMessage": "আপনার কাছে যত টোকেন আছে তার চেয়ে বেশি পাঠানোর চেষ্টা করছেন",
        "aboutFees": "ফি সম্পর্কে",
        "aboutFeesDescription": "ব্লকচেইনে লেনদেনের ফি নির্ভর করে নেটওয়ার্কের চাপ, লেনদেনের আকার, গ্যাসের দাম ও ব্লকচেইনের কনফিগারেশনসহ বিভিন্ন বিষয়ের ওপর। ব্লকচেইনে লেনদেন প্রক্রিয়াকরণের চাহিদা যত বেশি হবে বা লেনদেনের আকার (বার্তা/মন্তব্য) যত বড় হবে, ফি তত বেশি হবে।",
        "gaslessTransferSwitch": "{{symbol}} দিয়ে গ্যাস ফি দিন",
        "solana": {
            "error": {
                "title": "Solana লেনদেনে ত্রুটি",
                "networkRequestFailed": "নেটওয়ার্কে ত্রুটি। পরে আবার চেষ্টা করুন বা সহায়তা দলের সঙ্গে যোগাযোগ করুন",
                "connectionTimeout": "সংযোগের সময় শেষ। পরে আবার চেষ্টা করুন বা সহায়তা দলের সঙ্গে যোগাযোগ করুন",
                "connectionRefused": "সংযোগ প্রত্যাখ্যাত হয়েছে। পরে আবার চেষ্টা করুন বা সহায়তা দলের সঙ্গে যোগাযোগ করুন",
                "connectionReset": "সংযোগ রিসেট হয়েছে। পরে আবার চেষ্টা করুন বা সহায়তা দলের সঙ্গে যোগাযোগ করুন",
                "insufficientLamports": "পর্যাপ্ত SOL নেই",
                "insufficientLamportsWithAmount": "পর্যাপ্ত SOL নেই, আরও {{amount}} প্রয়োজন",
                "insufficientTokenFunds": "টোকেন ব্যালেন্স যথেষ্ট নয়",
                "rateLimited": "এখন চাহিদা অনেক বেশি। পরে আবার চেষ্টা করুন বা সহায়তা দলের সঙ্গে যোগাযোগ করুন",
                "signingFailed": "লেনদেনে স্বাক্ষর করা যায়নি",
                "insufficientFundsForRentTitle": "ব্যালেন্স ন্যূনতম সীমার নিচে",
                "insufficientFundsForRent": "{{address}}-এ পাঠানোর মতো যথেষ্ট SOL নেই। আনুমানিক ন্যূনতম ব্যালেন্স: {{amount}}",
                "blockhashExpired": "লেনদেনের মেয়াদ শেষ। আবার চেষ্টা করুন",
                "accountNotFound": "প্রাপকের অ্যাকাউন্ট পাওয়া যায়নি",
                "accountNotInitialized": "ব্লকচেইনে প্রাপকের অ্যাকাউন্ট এখনো চালু হয়নি",
                "insufficientFundsForFee": "লেনদেনের ফি দেওয়ার মতো যথেষ্ট SOL নেই",
                "customProgramError": "প্রোগ্রামে ত্রুটি (কোড: {{code}})",
                "transactionTooLarge": "লেনদেনের আকার খুব বড়",
                "duplicateTransaction": "এই লেনদেন আগেই প্রক্রিয়া করা হয়েছে",
                "simulationFailed": "লেনদেনের সিমুলেশন ব্যর্থ হয়েছে",
                "unknownError": "একটি অজানা ত্রুটি ঘটেছে"
            }
        }
    },
    "auth": {
        "phoneVerify": "ফোন নম্বর যাচাই করুন",
        "phoneNumber": "ফোন নম্বর",
        "phoneTitle": "আপনার নম্বর",
        "phoneSubtitle": "আপনার নম্বর যাচাই করতে আমরা\nএকটি যাচাইকরণ কোড পাঠাব।",
        "codeTitle": "কোড লিখুন",
        "codeSubtitle": "আমরা এই নম্বরে যাচাইকরণ কোড পাঠিয়েছি: ",
        "codeHint": "কোড",
        "title": "{{name}}-এ লগ ইন করুন",
        "message": "আপনার {{wallet}} ওয়ালেট অ্যাকাউন্টে সংযোগের অনুমতি চাইছে",
        "hint": "অ্যাপে কোনো অর্থ পাঠানো হবে না এবং অ্যাপকে আপনার কয়েন ব্যবহারের অনুমতিও দেওয়া হবে না।",
        "action": "অনুমতি দিন",
        "expired": "এই পরিচয় যাচাইয়ের অনুরোধের মেয়াদ শেষ",
        "failed": "পরিচয় যাচাই ব্যর্থ হয়েছে",
        "completed": "এই পরিচয় যাচাইয়ের অনুরোধ আগেই সম্পন্ন হয়েছে",
        "authorized": "অনুমতির অনুরোধ অনুমোদিত হয়েছে",
        "authorizedDescription": "এখন অ্যাপে ফিরে যেতে পারেন।",
        "noExtensions": "এখনো কোনো এক্সটেনশন নেই",
        "noApps": "এখনো কোনো অ্যাপ সংযুক্ত নেই",
        "name": "সংযুক্ত অ্যাপ",
        "yourWallet": "আপনার ওয়ালেট",
        "revoke": {
            "title": "আপনি কি সত্যিই অ্যাক্সেসের অনুমতি প্রত্যাহার করতে চান?",
            "message": "এতে ওয়ালেট ও অ্যাপের সংযোগ বিচ্ছিন্ন হবে। তবে যেকোনো সময় আবার সংযোগের চেষ্টা করতে পারবেন।",
            "action": "অনুমতি প্রত্যাহার করুন"
        },
        "apps": {
            "title": "বিশ্বস্ত অ্যাপ",
            "delete": {
                "title": "এই এক্সটেনশন মুছে ফেলবেন?",
                "message": "এতে ওয়ালেট ও এক্সটেনশনের সংযোগ বিচ্ছিন্ন হবে। তবে যেকোনো সময় আবার সংযোগের চেষ্টা করতে পারবেন।"
            },
            "description": "আপনি যেসব অ্যাপ বা এক্সটেনশনকে অনুমতি দিয়েছেন সেগুলো এখানে দেখা যাবে। যেকোনো সময় যেকোনো অ্যাপ বা এক্সটেনশনের অ্যাক্সেস প্রত্যাহার করতে পারবেন।",
            "installExtension": "এই অ্যাপের এক্সটেনশন ইনস্টল করে খুলুন",
            "moreWallets": "আরও ওয়ালেট ({{count}})",
            "connectionSecureDescription": "অ্যাপে কোনো অর্থ পাঠানো হবে না এবং অ্যাপকে আপনার কয়েন ব্যবহারের অনুমতিও দেওয়া হবে না",
            "invalidManifest": "অ্যাপের ম্যানিফেস্টে ত্রুটি",
            "invalidManifestDescription": "অ্যাপটি আপনার ওয়ালেটে সংযোগ করতে পারেনি। অ্যাপটির সহায়তা দলের সঙ্গে যোগাযোগ করুন।",
            "authorized": "{{name}} আপনার ওয়ালেটে সংযুক্ত হয়েছে"
        },
        "consent": "“চালিয়ে যান” চাপলে আপনি আমাদের নিচের শর্ত ও নীতি মেনে নিচ্ছেন:"
    },
    "install": {
        "title": "সংযোগের অনুরোধ",
        "message": "<strong>{{name}}</strong> আপনার অ্যাকাউন্টে সংযোগ করতে চায়",
        "action": "ইনস্টল করুন"
    },
    "sign": {
        "title": "স্বাক্ষরের অনুরোধ",
        "message": "বার্তায় স্বাক্ষর করার অনুরোধ এসেছে",
        "hint": "অ্যাপে কোনো অর্থ পাঠানো হবে না এবং অ্যাপটি আপনার কয়েনে অ্যাক্সেস পাবে না।",
        "action": "স্বাক্ষর করুন",
        "binary": "বাইনারি পেলোডসহ বার্তা",
        "binaryData": "বাইনারি ডেটা",
        "cellSchema": "সেলের গঠন",
        "cellData": "সেলের ডেটা"
    },
    "migrate": {
        "title": "পুরোনো ওয়ালেট স্থানান্তর করুন",
        "subtitle": "আগের সংস্করণের ওয়ালেট ব্যবহার করে থাকলে পুরোনো ঠিকানা থেকে সব অর্থ স্বয়ংক্রিয়ভাবে স্থানান্তর করতে পারেন।",
        "inProgress": "পুরোনো ওয়ালেট স্থানান্তর হচ্ছে...",
        "transfer": "{{address}} থেকে কয়েন স্থানান্তর হচ্ছে",
        "check": "ঠিকানা পরীক্ষা করা হচ্ছে: {{address}}",
        "keyStoreTitle": "নতুন নিরাপত্তা পদ্ধতিতে পরিবর্তন",
        "keyStoreSubtitle": "আপনার কীগুলো সবসময় সুরক্ষিত রাখতে আমরা সেগুলোর সুরক্ষা পদ্ধতি আপডেট করেছি। নতুন নিরাপদ স্টোরেজে কীগুলো সরাতে আপনার অনুমতি প্রয়োজন।",
        "failed": "স্থানান্তর ব্যর্থ হয়েছে"
    },
    "qr": {
        "title": "ক্যামেরা QR কোডের দিকে ধরুন",
        "requestingPermission": "ক্যামেরা ব্যবহারের অনুমতি চাওয়া হচ্ছে...",
        "noPermission": "QR কোড স্ক্যান করতে ক্যামেরার অ্যাক্সেস দিন",
        "requestPermission": "সেটিংস খুলুন",
        "failedToReadFromImage": "ছবি থেকে QR কোড পড়া যায়নি",
        "galleryPermissionTitle": "অনুমতি প্রয়োজন",
        "galleryPermissionMessage": "আপনার ছবি থেকে QR কোড স্ক্যান করতে অ্যাপের গ্যালারির অ্যাক্সেস প্রয়োজন"
    },
    "products": {
        "addNew": "নতুন পণ্য যোগ করুন",
        "tonConnect": {
            "errors": {
                "connection": "সংযোগে ত্রুটি",
                "invalidKey": "dApp কী সঠিক নয়",
                "invalidSession": "সেশন সঠিক নয়",
                "invalidTestnetFlag": "নেটওয়ার্ক সঠিক নয়",
                "alreadyCompleted": "অনুরোধ আগেই সম্পন্ন হয়েছে",
                "unknown": "অজানা ত্রুটি। আবার চেষ্টা করুন বা সহায়তা দলের সঙ্গে যোগাযোগ করুন"
            },
            "successAuth": "সংযুক্ত"
        },
        "savings": "সঞ্চয়",
        "accounts": "টোকেন",
        "services": "এক্সটেনশন",
        "oldWallets": {
            "title": "পুরোনো ওয়ালেট",
            "subtitle": "পুরোনো ওয়ালেট স্থানান্তর করতে চাপুন"
        },
        "transactionRequest": {
            "title": "লেনদেনের অনুরোধ এসেছে",
            "subtitle": "অনুরোধ দেখতে চাপুন",
            "groupTitle": "লেনদেনের অনুরোধগুলো",
            "wrongNetwork": "ভুল নেটওয়ার্ক",
            "wrongFrom": "ভুল প্রেরক",
            "invalidFrom": "প্রেরকের ঠিকানা সঠিক নয়",
            "noConnection": "অ্যাপ সংযুক্ত নয়",
            "expired": "অনুরোধের মেয়াদ শেষ",
            "invalidRequest": "অনুরোধ সঠিক নয়",
            "failedToReport": "লেনদেন পাঠানো হয়েছে, কিন্তু Tonhub অ্যাপকে ফলাফল জানাতে পারেনি।",
            "failedToReportCanceled": "Tonhub অ্যাপকে ফলাফল জানাতে পারেনি।"
        },
        "signatureRequest": {
            "title": "স্বাক্ষর চাওয়া হয়েছে",
            "subtitle": "অনুরোধ দেখতে চাপুন"
        },
        "staking": {
            "stakedUsde": "স্টেক করা USDe",
            "earnings": "আয়",
            "title": "Gram (আগে TON) স্টেকিং",
            "usdeTitle": "USDe স্টেকিং",
            "balance": "স্টেকিং ব্যালেন্স",
            "subtitle": {
                "join": "{{tokenName}} দিয়ে সর্বোচ্চ {{apy}}% আয় করুন",
                "joined": "সর্বোচ্চ {{apy}}% আয় করুন",
                "rewards": "আনুমানিক সুদ",
                "apy": "জমার APY: ~13.3",
                "devPromo": "আপনার টেস্ট কয়েন বাড়ান"
            },
            "pools": {
                "title": "স্টেকিং পুল",
                "active": "সক্রিয়",
                "best": "সেরা",
                "alternatives": "বিকল্প",
                "private": "ব্যক্তিগত পুল",
                "restrictedTitle": "পুলে প্রবেশাধিকার সীমিত",
                "restrictedMessage": "এই স্টেকিং পুল শুধু Whales Club সদস্যদের জন্য",
                "viewClub": "Whales Club দেখুন",
                "nominators": "মনোনয়নকারী",
                "nominatorsDescription": "সবার জন্য",
                "club": "ক্লাব",
                "clubDescription": "Whales Club সদস্যদের জন্য",
                "team": "দল",
                "teamDescription": "Ton Whales দলের সদস্য এবং Whales Club-এর শীর্ষ 15 জন সদস্যের জন্য",
                "joinClub": "যোগ দিন",
                "joinTeam": "যোগ দিন",
                "clubBanner": "আমাদের ক্লাবে যোগ দিন",
                "clubBannerLearnMore": "আমাদের ক্লাব সম্পর্কে জানুন",
                "clubBannerDescription": "আমাদের Whales Club সদস্যদের জন্য",
                "teamBanner": "আমাদের দলে যোগ দিন",
                "teamBannerLearnMore": "আমাদের দল সম্পর্কে জানুন",
                "teamBannerDescription": "আমাদের দল এবং Whales Club-এর শীর্ষ 15 জন সদস্যের জন্য",
                "epnPartners": "ePN অংশীদার",
                "epnPartnersDescription": "200,000 জনের বেশি ওয়েবমাস্টারের সঙ্গে যোগ দিন",
                "moreAboutEPN": "তথ্য",
                "lockups": "লকআপ পুল",
                "lockupsDescription": "যাঁদের বিপুল পরিমাণ TON লক করা আছে তাঁরা বাড়তি আয় করতে পারেন",
                "tonkeeper": "Tonkeeper",
                "tonkeeperDescription": "TON-এ সহজে ব্যবহারযোগ্য মোবাইল ওয়ালেট",
                "liquid": "লিকুইড স্টেকিং",
                "liquidDescription": "GRAM স্টেক করে বিনিময়ে wsTON টোকেন পান",
                "rateTitle": "বিনিময় হার",
                "liquidUsde": "USDe লিকুইড স্টেকিং",
                "liquidUsdeDescription": "USDe স্টেক করে বিনিময়ে tsUSDe টোকেন পান",
                "ethenaPoints": "আরও পুরস্কার পান",
                "ethenaPointsDescription": "স্টেকিং পুরস্কার বাড়াতে যাচাই সম্পন্ন করুন"
            },
            "transfer": {
                "stakingWarning": "যেকোনো সময় ইচ্ছেমতো পরিমাণ দিয়ে নতুন স্টেক শুরু করতে বা বর্তমান স্টেক বাড়াতে পারেন। ন্যূনতম পরিমাণ মনে রাখুন: {{minAmount}}",
                "depositStakeTitle": "স্টেকিং",
                "depositStakeConfirmTitle": "স্টেকিং নিশ্চিত করুন",
                "withdrawStakeTitle": "উত্তোলনের অনুরোধ",
                "withdrawStakeConfirmTitle": "উত্তোলন নিশ্চিত করুন",
                "topUpTitle": "অর্থ যোগ করুন",
                "topUpConfirmTitle": "অর্থ যোগ করা নিশ্চিত করুন",
                "notEnoughStaked": "দুঃখিত, আপনি পর্যাপ্ত কয়েন স্টেক করেননি",
                "confirmWithdraw": "উত্তোলনের অনুরোধ করুন",
                "confirmWithdrawReady": "এখনই তুলুন",
                "restrictedTitle": "এই স্টেকিং পুলে প্রবেশাধিকার সীমিত",
                "restrictedMessage": "আপনার ওয়ালেটের ঠিকানা অনুমোদিত তালিকায় না থাকলে আপনার অর্থ স্টেক করা হবে না। উত্তোলন না করা পর্যন্ত তা পুলের ব্যালেন্সে থাকবে",
                "notEnoughCoinsFee": "ফি দেওয়ার জন্য আপনার ওয়ালেটে যথেষ্ট GRAM নেই। স্টেকিং ব্যালেন্সে নয়, আপনার মূল ব্যালেন্সে {{amount}} GRAM-এর বেশি থাকতে হবে।",
                "notEnoughCoins": "স্টেকিং ব্যালেন্সে যোগ করার মতো পর্যাপ্ত অর্থ ওয়ালেটে নেই",
                "ledgerSignText": "স্টেকিং: {{action}}"
            },
            "nextCycle": "পরবর্তী চক্র",
            "cycleNote": "চক্র শেষে সব লেনদেন কার্যকর হবে",
            "cycleNoteWithdraw": "চক্র শেষ হলে আপনার অনুরোধ কার্যকর হবে। উত্তোলন আবার নিশ্চিত করতে হবে।",
            "buttonTitle": "স্টেক করুন",
            "balanceTitle": "স্টেকিং ব্যালেন্স",
            "actions": {
                "deposit": "জমা দিন",
                "top_up": "অর্থ যোগ করুন",
                "withdraw": "তুলুন",
                "calc": "হিসাব করুন",
                "swap": "এখনই সোয়াপ করুন"
            },
            "join": {
                "title": "TON ভ্যালিডেটর হোন",
                "message": "স্টেকিং পুরো TON ইকোসিস্টেমের উপকার করে। নেটওয়ার্ক সুরক্ষিত রাখতে সাহায্য করে আপনি পুরস্কার পেতে পারেন",
                "buttonTitle": "আয় শুরু করুন",
                "moreAbout": "Ton Whales স্টেকিং পুল সম্পর্কে আরও জানুন",
                "earn": "সর্বোচ্চ আয়",
                "onYourTons": "আপনার GRAM থেকে",
                "apy": "13.3%",
                "yearly": "APY",
                "cycle": "প্রতি 36 ঘণ্টায় স্টেকিং পুরস্কার পান",
                "ownership": "স্টেক করা GRAM আপনারই থাকে",
                "withdraw": "যেকোনো সময় তুলুন ও অর্থ যোগ করুন",
                "successTitle": "{{amount}} GRAM স্টেক করা হয়েছে",
                "successEtimation": "আপনার আনুমানিক বার্ষিক আয় {{amount}} GRAM (${{price}})।",
                "successNote": "পরবর্তী চক্র শুরু হলেই আপনার স্টেক করা GRAM সক্রিয় হবে।"
            },
            "pool": {
                "balance": "মোট স্টেক",
                "members": "মনোনয়নকারী",
                "profitability": "লাভের হার"
            },
            "empty": {
                "message": "আপনার কোনো লেনদেন নেই"
            },
            "pending": "অপেক্ষমাণ",
            "withdrawStatus": {
                "pending": "উত্তোলন অপেক্ষমাণ",
                "ready": "উত্তোলনের জন্য প্রস্তুত",
                "withdrawNow": "এখনই তুলতে চাপুন"
            },
            "depositStatus": {
                "pending": "জমা অপেক্ষমাণ"
            },
            "withdraw": "তুলুন",
            "sync": "স্টেকিং ডেটা ডাউনলোড হচ্ছে",
            "unstake": {
                "title": "আপনি কি সত্যিই টাকা তোলার অনুরোধ করতে চান?",
                "message": "মনে রাখবেন, উত্তোলনের অনুরোধ করলে জমার অপেক্ষায় থাকা সব অর্থও ফেরত দেওয়া হবে।"
            },
            "unstakeLiquid": {
                "title": "আপনার wsTON তুলুন",
                "message": "চক্র শেষে সরাসরি অর্থ তুলতে পারেন অথবা এখনই wsTON বদলে GRAM নিতে পারেন এখানে: "
            },
            "unstakeLiquidUsde": {
                "title": "আপনার tsUSDe তুলুন",
                "message": "লক শেষ হলেই (আনস্টেক করার প্রথম অনুরোধের 7 দিন পর) সরাসরি অর্থ তুলতে পারেন। চাইলে সঙ্গে সঙ্গে tsUSDe বদলে USDe নিতে পারেন এখানে: "
            },
            "learnMore": "তথ্য",
            "moreInfo": "আরও তথ্য",
            "calc": {
                "yearly": "বার্ষিক পুরস্কার",
                "monthly": "মাসিক পুরস্কার",
                "daily": "দৈনিক পুরস্কার",
                "note": "সব ফি সহ হিসাব করা হয়েছে",
                "text": "আয়ের হিসাব",
                "yearlyTopUp": "অর্থ যোগ করার পর লাভ",
                "yearlyTotal": "এক বছরে মোট পুরস্কার",
                "yearlyCurrent": "বর্তমান লাভ (এক বছরে)",
                "topUpTitle": "আপনার বার্ষিক পুরস্কার",
                "goToTopUp": "অর্থ যোগ করার পাতায় যান"
            },
            "info": {
                "rate": "সর্বোচ্চ 13.3%",
                "rateTitle": "APY",
                "frequency": "প্রতি 36 ঘণ্টায়",
                "frequencyTitle": "কত ঘন ঘন পুরস্কার পাবেন",
                "minDeposit": "ন্যূনতম জমা",
                "poolFee": "3.3%",
                "poolFeeTitle": "পুল ফি",
                "depositFee": "জমার ফি",
                "withdrawFee": "উত্তোলন ফি",
                "withdrawRequestFee": "উত্তোলনের অনুরোধের ফি",
                "withdrawCompleteFee": "উত্তোলন সম্পন্ন করার অনুরোধের ফি",
                "depositFeeDescription": "GRAM জমা দেওয়ার ফি। অব্যবহৃত অর্থ আপনার ওয়ালেটে ফেরত যাবে।",
                "withdrawFeeDescription": "উত্তোলনের কার্যক্রমের ফি মেটাতে যে পরিমাণ GRAM পাঠাতে হবে। অব্যবহৃত অংশ আপনার ওয়ালেট ব্যালেন্সে ফেরত দেওয়া হবে",
                "withdrawCompleteDescription": "উত্তোলন সম্পন্ন করার কার্যক্রমের ফি মেটাতে যে পরিমাণ GRAM পাঠাতে হবে। অব্যবহৃত অংশ আপনার ওয়ালেট ব্যালেন্সে ফেরত দেওয়া হবে",
                "blockchainFee": "ব্লকচেইন ফি",
                "cooldownTitle": "দ্রুত লেনদেনের সময়",
                "cooldownActive": "সক্রিয়",
                "cooldownInactive": "নিষ্ক্রিয়",
                "cooldownDescription": "এই সময়ে সব লেনদেন সঙ্গে সঙ্গে কার্যকর হয়",
                "cooldownAlert": "প্রতিটি স্টেকিং চক্রের শুরুতে দ্রুত লেনদেনের সময় থাকে। এ সময় চক্র শেষ হওয়ার অপেক্ষা না করে সঙ্গে সঙ্গে অর্থ তুলতে বা যোগ করতে পারেন। উত্তোলনের জন্য দ্বিতীয়বার লেনদেন পাঠাতে হয় না, তাই উত্তোলন ফি অর্ধেক হয়। দুটি পুলেই দ্রুত লেনদেনের সময় চললে চক্রের লাভ না হারিয়ে এক পুল থেকে অন্য পুলে অর্থ স্থানান্তর করতে পারেন",
                "lockedAlert": "স্টেকিং চক্র চলাকালে উত্তোলন ও জমা অপেক্ষমাণ থাকে। চক্র শেষে সব লেনদেন কার্যকর হয়"
            },
            "minAmountWarning": "ন্যূনতম পরিমাণ {{minAmount}} GRAM",
            "tryAgainLater": "অনুগ্রহ করে পরে আবার চেষ্টা করুন",
            "banner": {
                "estimatedEarnings": "আপনার আনুমানিক বার্ষিক আয় {{amount}} GRAM ({{price}}) কমবে",
                "estimatedEarningsDev": "আপনার আনুমানিক বার্ষিক আয় কমবে",
                "message": "আপনি কি সত্যিই স্টেকিং বন্ধ করতে চান?"
            },
            "activePools": "সক্রিয় পুল",
            "analytics": {
                "operations": "কার্যক্রমগুলো",
                "operationsDescription": "অর্থ যোগ ও উত্তোলন",
                "analyticsTitle": "বিশ্লেষণ",
                "analyticsSubtitle": "মোট লাভ",
                "labels": {
                    "week": "1 সপ্তাহ",
                    "month": "1 মাস",
                    "year": "1 বছর",
                    "allTime": "সব"
                }
            }
        },
        "holders": {
            "title": "ব্যাংক অ্যাকাউন্ট",
            "loadingLongerTitle": "সংযোগে সমস্যা",
            "loadingLonger": "ইন্টারনেট সংযোগ পরীক্ষা করে পৃষ্ঠাটি আবার লোড করুন। সমস্যা থাকলে সহায়তা দলের সঙ্গে যোগাযোগ করুন",
            "accounts": {
                "title": "খরচ",
                "prepaidTitle": "প্রিপেইড কার্ড",
                "account": "অ্যাকাউন্ট",
                "basicAccount": "খরচের অ্যাকাউন্ট",
                "proAccount": "প্রো অ্যাকাউন্ট",
                "noCards": "কার্ড নেই",
                "prepaidCard": "Tonhub প্রিপেইড *{{lastFourDigits}}",
                "prepaidCardDescription": "দৈনন্দিন ব্যবহারের জন্য বারবার অর্থ যোগ করা যায় এমন কার্ড",
                "hiddenCards": "লুকানো কার্ড",
                "hiddenAccounts": "লুকানো অ্যাকাউন্ট",
                "primaryName": "প্রধান অ্যাকাউন্ট",
                "paymentName": "খরচের অ্যাকাউন্ট {{accountIndex}}",
                "vestingName": "ট্রাস্ট অ্যাকাউন্ট {{accountIndex}}",
                "vestingPrimaryName": "ট্রাস্ট অ্যাকাউন্ট",
                "topUp": "অ্যাকাউন্টে অর্থ যোগ করুন",
                "addNew": "নতুন অ্যাকাউন্ট যোগ করুন",
                "network": "{{networkName}} নেটওয়ার্ক"
            },
            "physicalCard": {
                "supportMessage": "হ্যালো, আমার ফিজিক্যাল Holders কার্ডের ডেলিভারি সম্পর্কে একটি প্রশ্ন আছে।"
            },
            "pageTitles": {
                "general": "Tonhub কার্ডগুলো",
                "card": "Tonhub কার্ড",
                "cardDetails": "কার্ডের বিবরণ",
                "cardCredentials": "কার্ডের বিবরণ",
                "cardLimits": "{{cardNumber}} কার্ডের সীমা",
                "cardLimitsDefault": "কার্ডের সীমা",
                "cardDeposit": "GRAM যোগ করুন",
                "transfer": "স্থানান্তর করুন",
                "cardSmartContract": "কার্ডের স্মার্ট কন্ট্র্যাক্ট",
                "setUpCard": "কার্ড সেট আপ করুন",
                "pin": "PIN বদলান"
            },
            "card": {
                "card": "কার্ড",
                "cards": "Holders কার্ড",
                "title": "Tonhub কার্ড {{cardNumber}}",
                "defaultSubtitle": "কার্ড দিয়ে যেকোনো জায়গায় USDT বা GRAM-এ পেমেন্ট করুন",
                "defaultTitle": "Tonhub কার্ড",
                "eurSubtitle": "Tonhub EUR",
                "type": {
                    "physical": "ফিজিক্যাল কার্ড",
                    "virtual": "ভার্চুয়াল"
                },
                "notifications": {
                    "type": {
                        "card_ready": "কার্ড সক্রিয় হয়েছে",
                        "deposit": "কার্ডে অর্থ যোগ",
                        "charge": "পেমেন্ট",
                        "charge_failed": "পেমেন্ট",
                        "limits_change": {
                            "pending": "সীমা বদলানো হচ্ছে",
                            "completed": "সীমা বদলানো হয়েছে"
                        },
                        "card_withdraw": "ওয়ালেটে স্থানান্তর করুন",
                        "contract_closed": "কন্ট্র্যাক্ট বন্ধ হয়েছে",
                        "card_block": "কার্ড ব্লক করা হয়েছে",
                        "card_freeze": "কার্ড সাময়িকভাবে স্থগিত হয়েছে",
                        "card_unfreeze": "কার্ডের স্থগিতাদেশ উঠেছে",
                        "card_paid": "ব্যাংক কার্ড ইস্যু"
                    },
                    "category": {
                        "deposit": "অর্থ যোগ",
                        "card_withdraw": "স্থানান্তর",
                        "charge": "কেনাকাটা",
                        "charge_failed": "কেনাকাটা",
                        "other": "অন্যান্য"
                    },
                    "status": {
                        "charge_failed": {
                            "limit": {
                                "onetime": "ব্যর্থ (প্রতি লেনদেনের সীমা ছাড়িয়েছে)",
                                "daily": "ব্যর্থ (দৈনিক সীমা ছাড়িয়েছে)",
                                "monthly": "ব্যর্থ (মাসিক সীমা ছাড়িয়েছে)"
                            },
                            "failed": "ব্যর্থ"
                        },
                        "completed": "সম্পন্ন"
                    }
                }
            },
            "confirm": {
                "title": "আপনি কি সত্যিই এই স্ক্রিনটি বন্ধ করতে চান?",
                "message": "এতে আপনার করা সব পরিবর্তন বাতিল হবে"
            },
            "enroll": {
                "poweredBy": "TON-ভিত্তিক, Holders দ্বারা পরিচালিত",
                "description_1": "শুধু আপনিই স্মার্ট কন্ট্র্যাক্ট পরিচালনা করেন",
                "description_2": "আপনি ছাড়া আর কারও আপনার অর্থে অ্যাক্সেস নেই",
                "description_3": "আপনার অর্থের প্রকৃত মালিক আপনি",
                "moreInfo": "Holders সম্পর্কে আরও জানুন",
                "buttonSub": "KYC ও কার্ড ইস্যু করতে প্রায় 5 মিনিট লাগে",
                "failed": {
                    "title": "অনুমোদন পাওয়া যায়নি",
                    "noAppData": "অ্যাপের ডেটা নেই",
                    "noDomainKey": "ডোমেইন কী নেই",
                    "createDomainKey": "ডোমেইন কী তৈরির সময়",
                    "fetchToken": "টোকেন সংগ্রহের সময়",
                    "createSignature": "স্বাক্ষর তৈরির সময়"
                },
                "ledger": {
                    "confirmTitle": "Ledger দিয়ে চালিয়ে যান",
                    "confirmMessage": "অনুমোদনে স্বাক্ষর করে ওয়ালেটের ঠিকানা নিশ্চিত করুন"
                }
            },
            "otpBanner": {
                "title": "নতুন পেমেন্টের অনুরোধ",
                "accept": "মেনে নিন",
                "decline": "প্রত্যাখ্যান করুন",
                "expired": "মেয়াদ শেষ"
            },
            "banner": {
                "fewMore": "আর কয়েকটি ধাপ বাকি",
                "ready": "যাচাই সম্পন্ন! আপনার কার্ড প্রস্তুত!",
                "readyAction": "এখনই নিন",
                "emailAction": "ইমেইল যাচাই করুন",
                "kycAction": "পরিচয় যাচাই করুন",
                "failedAction": "যাচাই ব্যর্থ হয়েছে",
                "dogsTitle": "এখন DOGS সমর্থিত",
                "dogsSubtitle": "DOGS দিয়ে সহজেই কার্ডে অর্থ যোগ করুন"
            },
            "dogsbanner": {
                "subtitle": "DOGS দিয়ে নিজের মতো কার্ড সাজান এবং বাড়তি সুবিধাসহ বিশ্বজুড়ে পেমেন্ট করুন।",
                "action": "নিজের মতো কার্ড সাজান"
            },
            "transaction": {
                "type": {
                    "cardReady": "কার্ড সক্রিয় হয়েছে",
                    "accountReady": "অ্যাকাউন্ট সক্রিয় হয়েছে",
                    "deposit": "অ্যাকাউন্টে অর্থ যোগ",
                    "prepaidTopUp": "প্রিপেইড কার্ডে অর্থ যোগ",
                    "payment": "পেমেন্ট",
                    "decline": "প্রত্যাখ্যান করুন",
                    "refund": "অর্থ ফেরত",
                    "limitsChanging": "সীমা বদলানো হচ্ছে",
                    "limitsChanged": "সীমা বদলানো হয়েছে",
                    "cardWithdraw": "ওয়ালেটে স্থানান্তর করুন",
                    "contractClosed": "কন্ট্র্যাক্ট বন্ধ হয়েছে",
                    "cardBlock": "কার্ড ব্লক করা হয়েছে",
                    "cardFreeze": "কার্ড সাময়িকভাবে স্থগিত হয়েছে",
                    "cardUnfreeze": "কার্ডের স্থগিতাদেশ উঠেছে",
                    "cardPaid": "ব্যাংক কার্ড ইস্যু",
                    "unknown": "অজানা"
                },
                "rejectReason": {
                    "approve": "প্রযোজ্য নয়",
                    "generic": "মনে হচ্ছে কোনো সমস্যা হয়েছে। আবার চেষ্টা করুন। ত্রুটি থেকে গেলে গ্রাহকসেবা দলের সঙ্গে যোগাযোগ করুন",
                    "fraud_or_ban": "মনে হচ্ছে কোনো সমস্যা হয়েছে। আবার চেষ্টা করুন। ত্রুটি থেকে গেলে গ্রাহকসেবা দলের সঙ্গে যোগাযোগ করুন",
                    "not_able_to_trace_back_to_original_transaction": "মনে হচ্ছে কোনো সমস্যা হয়েছে। আবার চেষ্টা করুন। ত্রুটি থেকে গেলে গ্রাহকসেবা দলের সঙ্গে যোগাযোগ করুন",
                    "do_not_honour": "এই বিক্রেতার জন্য আমরা কাজটি করতে পারছি না",
                    "card_not_effective": "কার্ড ব্লক থাকায় লেনদেন প্রত্যাখ্যাত হয়েছে। এগোতে মোবাইল অ্যাপ থেকে কার্ড আনব্লক করুন বা গ্রাহকসেবা দলের সঙ্গে যোগাযোগ করুন",
                    "expired_card": "কার্ডের মেয়াদ শেষ। মোবাইল অ্যাপ থেকে নতুন কার্ড অর্ডার করুন",
                    "incorrect_pin": "আপনার PIN-এ সমস্যা আছে বলে মনে হচ্ছে। তথ্য পরীক্ষা করে আবার চেষ্টা করুন। সমস্যা থাকলে গ্রাহকসেবা দলের সঙ্গে যোগাযোগ করুন",
                    "cvc2_or_cvv2_incorrect": "CVV ভুল। কার্ডের পেছনের তিন অঙ্কের কোড পরীক্ষা করে আবার চেষ্টা করুন",
                    "incorrect_expiry_date": "আপনার দেওয়া মেয়াদ শেষের তারিখ ভুল। কার্ডে বা মোবাইল অ্যাপে তারিখ পরীক্ষা করে আবার চেষ্টা করুন",
                    "invalid_card_number": "আপনার দেওয়া কার্ড নম্বর ভুল। কার্ডে বা মোবাইল অ্যাপে নম্বর পরীক্ষা করে আবার চেষ্টা করুন",
                    "blocked_merchant_country_code": "এই দেশে লেনদেনের জন্য আপনার কার্ড ব্যবহার করা যাবে না",
                    "insufficient_funds": "এই লেনদেন সম্পন্ন করার মতো অর্থ অ্যাকাউন্টে নেই। অ্যাকাউন্টে অর্থ যোগ করে আবার চেষ্টা করুন",
                    "exceeds_contactless_payments_daily_limit": "খরচের দৈনিক সীমা ছাড়িয়ে যাওয়ায় লেনদেন প্রত্যাখ্যাত হয়েছে। গ্রাহকসেবা দলের সঙ্গে যোগাযোগ করুন বা আগামীকাল আবার চেষ্টা করুন",
                    "exceeds_contactless_payments_monthly_limit": "খরচের মাসিক সীমা ছাড়িয়ে যাওয়ায় লেনদেন প্রত্যাখ্যাত হয়েছে। গ্রাহকসেবা দলের সঙ্গে যোগাযোগ করুন বা পরে আবার চেষ্টা করুন",
                    "exceeds_contactless_payments_transaction_limit": "প্রতি লেনদেনের সর্বোচ্চ পরিমাণ ছাড়িয়ে যাওয়ায় লেনদেন প্রত্যাখ্যাত হয়েছে। গ্রাহকসেবা দলের সঙ্গে যোগাযোগ করুন",
                    "exceeds_contactless_payments_weekly_limit": "খরচের সাপ্তাহিক সীমা ছাড়িয়ে যাওয়ায় লেনদেন প্রত্যাখ্যাত হয়েছে। গ্রাহকসেবা দলের সঙ্গে যোগাযোগ করুন বা পরে আবার চেষ্টা করুন",
                    "exceeds_daily_overall_limit": "কার্ডে খরচের দৈনিক সীমা ছাড়িয়ে যাওয়ায় লেনদেন প্রত্যাখ্যাত হয়েছে। গ্রাহকসেবা দলের সঙ্গে যোগাযোগ করুন বা আগামীকাল আবার চেষ্টা করুন",
                    "exceeds_internet_purchase_payments_daily_limit": "অনলাইন লেনদেনের দৈনিক সীমা ছাড়িয়ে যাওয়ায় লেনদেন প্রত্যাখ্যাত হয়েছে। গ্রাহকসেবা দলের সঙ্গে যোগাযোগ করুন বা আগামীকাল আবার চেষ্টা করুন",
                    "exceeds_internet_purchase_payments_monthly_limit": "অনলাইন লেনদেনের মাসিক সীমা ছাড়িয়ে যাওয়ায় লেনদেন প্রত্যাখ্যাত হয়েছে। গ্রাহকসেবা দলের সঙ্গে যোগাযোগ করুন বা পরে আবার চেষ্টা করুন",
                    "exceeds_internet_purchase_payments_transaction_limit": "প্রতি লেনদেনের সর্বোচ্চ পরিমাণ ছাড়িয়ে যাওয়ায় লেনদেন প্রত্যাখ্যাত হয়েছে। গ্রাহকসেবা দলের সঙ্গে যোগাযোগ করুন",
                    "exceeds_internet_purchase_payments_weekly_limit": "অনলাইন লেনদেনের সাপ্তাহিক সীমা ছাড়িয়ে যাওয়ায় লেনদেন প্রত্যাখ্যাত হয়েছে। গ্রাহকসেবা দলের সঙ্গে যোগাযোগ করুন বা পরে আবার চেষ্টা করুন",
                    "exceeds_monthly_overall_limit": "কার্ডে খরচের মাসিক সীমা ছাড়িয়ে যাওয়ায় লেনদেন প্রত্যাখ্যাত হয়েছে। গ্রাহকসেবা দলের সঙ্গে যোগাযোগ করুন বা পরে আবার চেষ্টা করুন",
                    "exceeds_purchases_daily_limit": "কার্ডে খরচের দৈনিক সীমা ছাড়িয়ে যাওয়ায় লেনদেন প্রত্যাখ্যাত হয়েছে। গ্রাহকসেবা দলের সঙ্গে যোগাযোগ করুন বা আগামীকাল আবার চেষ্টা করুন",
                    "exceeds_purchases_monthly_limit": "কার্ডে খরচের মাসিক সীমা ছাড়িয়ে যাওয়ায় লেনদেন প্রত্যাখ্যাত হয়েছে। গ্রাহকসেবা দলের সঙ্গে যোগাযোগ করুন বা পরে আবার চেষ্টা করুন",
                    "exceeds_purchases_transaction_limit": "প্রতি লেনদেনের সর্বোচ্চ পরিমাণ ছাড়িয়ে যাওয়ায় লেনদেন প্রত্যাখ্যাত হয়েছে। গ্রাহকসেবা দলের সঙ্গে যোগাযোগ করুন",
                    "exceeds_purchases_weekly_limit": "কার্ডে খরচের সাপ্তাহিক সীমা ছাড়িয়ে যাওয়ায় লেনদেন প্রত্যাখ্যাত হয়েছে। গ্রাহকসেবা দলের সঙ্গে যোগাযোগ করুন বা পরে আবার চেষ্টা করুন",
                    "exceeds_settlement_risk_limit": "প্রতি লেনদেনের সর্বোচ্চ পরিমাণ ছাড়িয়ে যাওয়ায় লেনদেনটি প্রত্যাখ্যাত হয়েছে। সহায়তা দলের সঙ্গে যোগাযোগ করুন।",
                    "exceeds_weekly_overall_limit": "কার্ডে খরচের সাপ্তাহিক সীমা ছাড়িয়ে যাওয়ায় লেনদেন প্রত্যাখ্যাত হয়েছে। গ্রাহকসেবা দলের সঙ্গে যোগাযোগ করুন বা পরে আবার চেষ্টা করুন",
                    "exceeds_withdrawal_amount_limit": "কার্ডে নগদ উত্তোলনের সীমা ছাড়িয়ে যাওয়ায় লেনদেন প্রত্যাখ্যাত হয়েছে। গ্রাহকসেবা দলের সঙ্গে যোগাযোগ করুন",
                    "exceeds_withdrawal_maximum_limit": "কার্ডে নগদ উত্তোলনের সীমা ছাড়িয়ে যাওয়ায় লেনদেন প্রত্যাখ্যাত হয়েছে। গ্রাহকসেবা দলের সঙ্গে যোগাযোগ করুন",
                    "exceeds_withdrawal_minimum_limit": "লেনদেনের পরিমাণ ভুল",
                    "exceeds_withdrawals_daily_limit": "কার্ডে নগদ উত্তোলনের দৈনিক সীমা ছাড়িয়ে যাওয়ায় লেনদেন প্রত্যাখ্যাত হয়েছে। গ্রাহকসেবা দলের সঙ্গে যোগাযোগ করুন বা আগামীকাল আবার চেষ্টা করুন",
                    "exceeds_withdrawals_monthly_limit": "কার্ডে নগদ উত্তোলনের মাসিক সীমা ছাড়িয়ে যাওয়ায় লেনদেন প্রত্যাখ্যাত হয়েছে। গ্রাহকসেবা দলের সঙ্গে যোগাযোগ করুন বা পরে আবার চেষ্টা করুন",
                    "exceeds_withdrawals_transaction_limit": "কার্ডের নগদ উত্তোলন সীমা ছাড়িয়ে যাওয়ায় লেনদেনটি প্রত্যাখ্যাত হয়েছে। সহায়তা দলের সঙ্গে যোগাযোগ করুন বা আগামীকাল আবার চেষ্টা করুন।",
                    "exceeds_withdrawals_weekly_limit": "কার্ডে নগদ উত্তোলনের সাপ্তাহিক সীমা ছাড়িয়ে যাওয়ায় লেনদেন প্রত্যাখ্যাত হয়েছে। গ্রাহকসেবা দলের সঙ্গে যোগাযোগ করুন বা পরে আবার চেষ্টা করুন",
                    "transaction_not_permitted_to_card_holder": "এই ধরনের লেনদেন সমর্থিত নয়। বিক্রেতার সঙ্গে যোগাযোগ করুন",
                    "blocked_merchant_category_code": "এই বিক্রেতার জন্য আমরা কাজটি করতে পারছি না",
                    "blocked_merchant_id": "এই বিক্রেতার জন্য আমরা কাজটি করতে পারছি না",
                    "blocked_merchant_name": "এই বিক্রেতার জন্য আমরা কাজটি করতে পারছি না",
                    "blocked_terminal_id": "মনে হচ্ছে কোনো সমস্যা হয়েছে। আবার চেষ্টা করুন। ত্রুটি থেকে গেলে গ্রাহকসেবা দলের সঙ্গে যোগাযোগ করুন",
                    "no_card_record": "মনে হচ্ছে কোনো সমস্যা হয়েছে। আবার চেষ্টা করুন। ত্রুটি থেকে গেলে গ্রাহকসেবা দলের সঙ্গে যোগাযোগ করুন",
                    "suspected_fraud": "মনে হচ্ছে কোনো সমস্যা হয়েছে। আবার চেষ্টা করুন। ত্রুটি থেকে গেলে গ্রাহকসেবা দলের সঙ্গে যোগাযোগ করুন",
                    "token_not_effective": "মনে হচ্ছে কোনো সমস্যা হয়েছে। আবার চেষ্টা করুন। ত্রুটি থেকে গেলে গ্রাহকসেবা দলের সঙ্গে যোগাযোগ করুন",
                    "client_system_malfunction": "মনে হচ্ছে কোনো সমস্যা হয়েছে। আবার চেষ্টা করুন। ত্রুটি থেকে গেলে গ্রাহকসেবা দলের সঙ্গে যোগাযোগ করুন",
                    "system_malfunction": "মনে হচ্ছে কোনো সমস্যা হয়েছে। আবার চেষ্টা করুন। ত্রুটি থেকে গেলে গ্রাহকসেবা দলের সঙ্গে যোগাযোগ করুন",
                    "contactless_payments_switched_off": "কার্ডে এখন কন্ট্যাক্টলেস পেমেন্ট বন্ধ থাকায় লেনদেন প্রত্যাখ্যাত হয়েছে। গ্রাহকসেবা দলের সঙ্গে যোগাযোগ করুন",
                    "internet_purchase_payments_switched_off": "কার্ডে এখন অনলাইনে কেনাকাটা বন্ধ থাকায় লেনদেন প্রত্যাখ্যাত হয়েছে। গ্রাহকসেবা দলের সঙ্গে যোগাযোগ করুন",
                    "withdrawals_switched_off": "কার্ডে এখন নগদ উত্তোলন বন্ধ থাকায় লেনদেন প্রত্যাখ্যাত হয়েছে। গ্রাহকসেবা দলের সঙ্গে যোগাযোগ করুন",
                    "purchases_switched_off": "কার্ডে এখন কেনাকাটা বন্ধ থাকায় লেনদেন প্রত্যাখ্যাত হয়েছে। গ্রাহকসেবা দলের সঙ্গে যোগাযোগ করুন",
                    "advice_acknowledged_no_financial_liability_accepted": "এই বিক্রেতার জন্য আমরা কাজটি করতে পারছি না",
                    "merchant_without_3ds": "এই বিক্রেতার জন্য আমরা কাজটি করতে পারছি না"
                },
                "to": {
                    "single": "প্রাপক",
                    "prepaidCard": "প্রিপেইড কার্ডে",
                    "wallet": "ওয়ালেটে",
                    "account": "অ্যাকাউন্টে"
                },
                "from": {
                    "single": "থেকে",
                    "prepaidCard": "প্রিপেইড কার্ড থেকে",
                    "wallet": "ওয়ালেট থেকে",
                    "account": "অ্যাকাউন্ট থেকে"
                },
                "category": {
                    "transfers": "উত্তোলনগুলো",
                    "purchase": "কেনাকাটা",
                    "cash": "নগদ উত্তোলন",
                    "other": "অন্যান্য",
                    "deposit": "যোগ করা অর্থ"
                },
                "status": {
                    "failed": "ব্যর্থ",
                    "overOnetimeFailed": "ব্যর্থ (প্রতি লেনদেনের সীমা ছাড়িয়েছে)",
                    "overDailyFailed": "ব্যর্থ (দৈনিক সীমা ছাড়িয়েছে)",
                    "overMonthlyFailed": "ব্যর্থ (মাসিক সীমা ছাড়িয়েছে)",
                    "complete": "সম্পন্ন"
                },
                "statsBlock": {
                    "title": "লেনদেনগুলো",
                    "description": "{{month}} মাসের খরচ",
                    "spent": "খরচ হয়েছে",
                    "in": "{{month}} মাসে"
                },
                "list": {
                    "emptyText": "এখনো কোনো লেনদেন হয়নি"
                },
                "single": {
                    "report": "সমস্যা জানান"
                },
                "pendingPopover": {
                    "title": "অপেক্ষমাণ লেনদেন",
                    "cancelButtonText": "লেনদেনের বিবরণ দেখান",
                    "text": "ব্লকচেইনে যাচাই চলছে। কয়েক মিনিট লাগতে পারে"
                }
            },
            "noDirectDeposit": {
                "warningTitle": "সরাসরি জমা সমর্থিত নয়",
                "alertTitle": "আমরা কন্ট্র্যাক্ট আপডেট করেছি",
                "alertDescription": "নতুন অ্যাকাউন্ট তৈরি করে সব অর্থ ও কার্ড সেখানে স্থানান্তর করুন। এটি আরও নিরাপদ এবং সরাসরি জমা নেওয়া যায়",
                "buttonTitle": "নতুন অ্যাকাউন্ট তৈরি করুন"
            },
            "dogsInvite": {
                "title": "DOGS কার্ড দিয়ে শুরু করুন",
                "subtitle": "এখানে DOGS কার্ড খুলে সরাসরি DOGS দিয়ে অর্থ যোগ করতে পারেন। দ্রুত সেটআপ আর সহজে অর্থ যোগ করার সুবিধা এক জায়গায়।"
            }
        }
    },
    "welcome": {
        "title": "Tonhub",
        "titleDev": "Ton Sandbox ওয়ালেট",
        "subtitle": "সহজ ও নিরাপদ TON ওয়ালেট",
        "subtitleDev": "ডেভেলপারদের ওয়ালেট",
        "createWallet": "নতুন ওয়ালেট নিন",
        "importWallet": "আমার আগে থেকেই আছে",
        "slogan": "এটি নতুন Tonhub",
        "sloganDev": "এটি Ton Sandbox",
        "slide_1": {
            "title": "সুরক্ষিত",
            "subtitle": "নির্ভরযোগ্য স্মার্ট কন্ট্র্যাক্ট, পাসকোডসহ Touch ID বা Face ID এবং সব লেনদেন বিকেন্দ্রীভূত ব্লকচেইনে"
        },
        "slide_2": {
            "title": "সঙ্গে দারুণ ক্রিপ্টো কার্ড",
            "subtitle": "এখনই কার্ড অর্ডার করুন। কয়েক মিনিটেই অভ্যন্তরীণ ট্রান্সফার আর কেনাকাটা করুন।\nসবই Tonhub-এর অনন্য কার্ড দিয়ে"
        },
        "slide_3": {
            "title": "দ্রুত",
            "subtitle": "TON-এর অনন্য কাঠামোর কারণে কয়েক সেকেন্ডেই লেনদেন হয়"
        }
    },
    "legal": {
        "title": "আইনি তথ্য",
        "subtitle": "আমি পড়েছি এবং মেনে নিচ্ছি:",
        "create": "ব্যাকআপ তৈরি করুন",
        "createSubtitle": "আপনার রিকভারি ফ্রেজ নিরাপদে রাখুন এবং কাউকে জানাবেন না। ডিভাইস হারিয়ে গেলে এই ফ্রেজই আপনার ওয়ালেটে ঢোকার একমাত্র উপায়।",
        "privacyPolicy": "গোপনীয়তা নীতি",
        "termsOfService": "পরিষেবার শর্তাবলি"
    },
    "create": {
        "addNew": "নতুন ওয়ালেট তৈরি করুন",
        "inProgress": "তৈরি হচ্ছে...",
        "backupTitle": "আপনার রিকভারি ফ্রেজ",
        "backupSubtitle": "এই 24টি শব্দ ঠিক একই ক্রমে লিখে গোপন জায়গায় রাখুন",
        "okSaved": "ঠিক আছে, রেখে দিয়েছি",
        "copy": "ক্লিপবোর্ডে কপি করুন"
    },
    "import": {
        "title": "রিকভারি ফ্রেজ লিখুন",
        "subtitle": "ওয়ালেটের অ্যাক্সেস ফিরে পেতে ওয়ালেট তৈরির সময় লিখে রাখা 24টি গোপন শব্দ লিখুন",
        "fullSeedPlaceholder": "24টি গোপন শব্দ লিখুন",
        "fullSeedPaste": "অথবা প্রতিটি শব্দের মাঝে স্পেস দিয়ে পুরো রিকভারি ফ্রেজ পেস্ট করুন"
    },
    "secure": {
        "title": "আপনার ওয়ালেট সুরক্ষিত করুন",
        "titleUnprotected": "আপনার ডিভাইস সুরক্ষিত নয়",
        "subtitle": "শুধু আপনিই যাতে অর্থ স্থানান্তরের অনুমোদন দেন তা নিশ্চিত করতে বায়োমেট্রিক যাচাই সাহায্য করতে পারে।",
        "subtitleUnprotected": "সম্পদ সুরক্ষিত রাখতে ডিভাইসের পাসকোড চালু করার জোরালো পরামর্শ দিচ্ছি।",
        "subtitleNoBiometrics": "সম্পদ সুরক্ষিত রাখতে ডিভাইসে বায়োমেট্রিক যাচাই চালু করার জোরালো পরামর্শ দিচ্ছি। শুধু আপনিই যাতে অর্থ স্থানান্তরের অনুমোদন দেন তা নিশ্চিত করতে এই যাচাই সাহায্য করতে পারে।",
        "messageNoBiometrics": "সম্পদ সুরক্ষিত রাখতে ডিভাইসে বায়োমেট্রিক যাচাই চালু করার জোরালো পরামর্শ দিচ্ছি।",
        "protectFaceID": "Face ID চালু করুন",
        "protectTouchID": "Touch ID চালু করুন",
        "protectBiometrics": "বায়োমেট্রিক যাচাই চালু করুন",
        "protectPasscode": "ডিভাইসের পাসকোড চালু করুন",
        "upgradeTitle": "আপগ্রেড প্রয়োজন",
        "upgradeMessage": "আপগ্রেডের জন্য অ্যাপকে ওয়ালেটের কীগুলো ব্যবহারের অনুমতি দিন। এই আপগ্রেডের সময় কোনো অর্থ স্থানান্তর করা হবে না। নিশ্চিত করুন যে আপনি কীগুলোর ব্যাকআপ রেখেছেন।",
        "allowUpgrade": "আপগ্রেডের অনুমতি দিন",
        "backup": "গোপন শব্দগুলোর ব্যাকআপ রাখুন",
        "onLaterTitle": "পরে সেট আপ করুন",
        "onLaterMessage": "পরে সেটিংস থেকে সুরক্ষা সেট আপ করতে পারবেন",
        "onLaterButton": "পরে সেট আপ করুন",
        "onBiometricsError": "বায়োমেট্রিক পরিচয় যাচাইয়ে ত্রুটি",
        "lockAppWithAuth": "অ্যাপে লগ ইন করার সময় পরিচয় যাচাই করুন",
        "methodPasscode": "পাসকোড",
        "passcodeSetupDescription": "PIN আপনার ওয়ালেটে অননুমোদিত প্রবেশ ঠেকাতে সাহায্য করে"
    },
    "backup": {
        "title": "আপনার রিকভারি ফ্রেজ",
        "subtitle": "নিচের ক্রমে এই 24টি শব্দ লিখে গোপন ও নিরাপদ জায়গায় রাখুন।"
    },
    "backupIntro": {
        "title": "ওয়ালেটের ব্যাকআপ রাখুন",
        "subtitle": "আপনি কি নিশ্চিত যে 24টি গোপন শব্দই সংরক্ষণ করেছেন?",
        "saved": "হ্যাঁ, লিখে রেখেছি",
        "goToBackup": "না, ব্যাকআপে যান"
    },
    "errors": {
        "incorrectWords": {
            "title": "শব্দগুলো ভুল",
            "message": "আপনি ভুল গোপন শব্দ লিখেছেন। ভালো করে মিলিয়ে আবার চেষ্টা করুন।"
        },
        "secureStorageError": {
            "title": "নিরাপদ স্টোরেজে ত্রুটি",
            "message": "দুঃখিত, আমরা ডেটা সংরক্ষণ করতে পারছি না।"
        },
        "title": "ওহো!",
        "invalidNumber": "এটি সঠিক সংখ্যা নয়। যা লিখেছেন তা পরীক্ষা করে আবার চেষ্টা করুন।",
        "codeTooManyAttempts": "আপনি অনেকবার চেষ্টা করেছেন। 15 মিনিট পরে আবার চেষ্টা করুন।",
        "codeInvalid": "আপনার দেওয়া কোডটি সঠিক নয়। কোড পরীক্ষা করে আবার চেষ্টা করুন।",
        "unknown": "ঘেউ! অজানা ত্রুটি। সত্যিই বুঝতে পারছি না কী হচ্ছে। একবার বন্ধ করে আবার চালু করে দেখবেন?"
    },
    "confirm": {
        "logout": {
            "title": "আপনি কি সত্যিই এই অ্যাপ থেকে ওয়ালেটের সংযোগ বিচ্ছিন্ন করে অ্যাপ থেকে আপনার সব ডেটা মুছে ফেলতে চান?",
            "selectedWalletMessage": "এই ডিভাইস থেকে শুধু এই ওয়ালেটটি মুছে যাবে। সংযোগ বিচ্ছিন্ন করার আগে নিশ্চিত করুন যে এর রিকভারি ফ্রেজ সংরক্ষণ করেছেন।",
            "message": "এই ডিভাইস থেকে সব অ্যাকাউন্ট মুছে যাবে। এগোনোর আগে নিশ্চিত করুন যে আপনার 24টি গোপন শব্দের ব্যাকআপ নিয়েছেন।"
        },
        "changeCurrency": "প্রধান মুদ্রা বদলে {{currency}} করুন"
    },
    "neocrypto": {
        "buttonTitle": "কিনুন",
        "alert": {
            "title": "পেমেন্ট কীভাবে হয়",
            "message": "প্রয়োজনীয় ঘরগুলো পূরণ করুন -> ক্রিপ্টোকারেন্সি বেছে নিয়ে ওয়ালেটের ঠিকানা ও কেনার পরিমাণ লিখুন -> পেমেন্টের ধাপে যান -> বিলের তথ্য সঠিকভাবে লিখুন। আমাদের অংশীদারেরা নিরাপদে আপনার ক্রেডিট কার্ডের পেমেন্ট প্রক্রিয়া করেন -> কেনাকাটা সম্পূর্ণ করুন। অ্যাকাউন্টের প্রয়োজন নেই!"
        },
        "title": "ক্রেডিট কার্ড দিয়ে USD, EUR বা RUB-এ GRAM কিনুন",
        "description": "আপনাকে Neocrypto-তে নিয়ে যাওয়া হবে। পেমেন্ট সংক্রান্ত পরিষেবা দেয় Neocrypto, যা তৃতীয় পক্ষের মালিকানাধীন একটি আলাদা প্ল্যাটফর্ম।\n\nপরিষেবা ব্যবহারের আগে Neocrypto-এর পরিষেবার শর্তাবলি পড়ে মেনে নিন",
        "doNotShow": "Neocrypto-এর জন্য আর দেখাবেন না",
        "termsAndPrivacy": "আমি পড়েছি এবং সম্মত হচ্ছি: ",
        "confirm": {
            "title": "আপনি কি সত্যিই এই ফর্মটি বন্ধ করতে চান?",
            "message": "এতে আপনার করা সব পরিবর্তন বাতিল হবে"
        }
    },
    "known": {
        "deposit": "জমা",
        "depositOk": "জমা গৃহীত হয়েছে",
        "withdraw": "{{coins}} GRAM উত্তোলনের অনুরোধ",
        "withdrawAll": "সব কয়েন উত্তোলনের অনুরোধ করুন",
        "withdrawLiquid": "উত্তোলন",
        "withdrawCompleted": "উত্তোলন সম্পন্ন",
        "withdrawRequested": "উত্তোলনের অনুরোধ করা হয়েছে",
        "upgrade": "কোড {{hash}}-এ আপগ্রেড করুন",
        "upgradeOk": "আপগ্রেড সম্পন্ন",
        "cashback": "টোকেন ফেরত",
        "tokenSent": "টোকেন পাঠানো হয়েছে",
        "tokenReceived": "টোকেন পেয়েছেন",
        "holders": {
            "topUpTitle": "যোগ করার পরিমাণ",
            "accountTopUp": "{{amount}} GRAM যোগ",
            "accountJettonTopUp": "অ্যাকাউন্টে অর্থ যোগ",
            "limitsChange": "সীমা পরিবর্তন",
            "limitsTitle": "সীমা",
            "limitsOneTime": "প্রতি লেনদেনে",
            "limitsDaily": "দৈনিক",
            "limitsMonthly": "মাসিক",
            "accountLimitsChange": "সীমা পরিবর্তন"
        }
    },
    "jetton": {
        "token": "টোকেন",
        "productButtonTitle": "টোকেন",
        "productButtonSubtitle": "{{jettonName}} এবং আরও {{count}}টি",
        "hidden": "লুকানো টোকেন",
        "liquidPoolDescriptionDedust": "DeDust DEX-এ {{name0}}/{{name1}} জোড়ার তারল্য",
        "liquidPoolDescriptionStonFi": "STON.fi DEX-এ {{name0}}/{{name1}} জোড়ার তারল্য",
        "emptyBalance": "ব্যালেন্স নেই",
        "jettonsNotFound": "কোনো টোকেন পাওয়া যায়নি"
    },
    "connections": {
        "extensions": "এক্সটেনশন",
        "connections": "সংযোগগুলো"
    },
    "accounts": {
        "active": "সক্রিয়",
        "noActive": "কোনো সক্রিয় অ্যাকাউন্ট নেই",
        "disabled": "লুকানো",
        "alertActive": "{{symbol}} সক্রিয় হিসেবে চিহ্নিত করুন",
        "alertDisabled": "{{symbol}} লুকান",
        "description": "অ্যাকাউন্টের অবস্থা বদলাতে হোম স্ক্রিনে অ্যাকাউন্ট বোতাম চেপে রাখুন অথবা এই মেনুতে অ্যাকাউন্টে চাপুন। অ্যাকাউন্টটি হোম স্ক্রিনে যোগ করা হবে বা লুকানো হবে।",
        "noAccounts": "আপনার এখনো কোনো অ্যাকাউন্ট নেই"
    },
    "spamFilter": {
        "minAmount": "ন্যূনতম GRAM পরিমাণ",
        "dontShowComments": "স্প্যাম লেনদেনের মন্তব্য দেখাবেন না",
        "minAmountDescription": "{{amount}} GRAM-এর কম লেনদেন স্বয়ংক্রিয়ভাবে স্প্যাম হিসেবে চিহ্নিত হবে",
        "applyConfig": "স্প্যাম ফিল্টারের নির্বাচিত সেটিংস প্রয়োগ করুন",
        "denyList": "নিজে স্প্যাম ফিল্টার করুন",
        "denyListEmpty": "কোনো ব্লক করা ঠিকানা নেই",
        "unblockConfirm": "ঠিকানা আনব্লক করুন",
        "blockConfirm": "ঠিকানাটিকে স্প্যাম হিসেবে চিহ্নিত করুন",
        "description": "নিজে কোনো ঠিকানা ব্লক করতে লেনদেন বা ঠিকানার মেনু খুলে “ঠিকানাটিকে স্প্যাম হিসেবে চিহ্নিত করুন” বেছে নিন।"
    },
    "security": {
        "title": "নিরাপত্তা",
        "passcodeSettings": {
            "setupTitle": "PIN সেট করুন",
            "confirmTitle": "PIN নিশ্চিত করুন",
            "changeTitle": "PIN বদলান",
            "resetTitle": "PIN রিসেট করুন",
            "resetDescription": "PIN ভুলে গেলে ওয়ালেট তৈরির সময় লিখে রাখা 24টি গোপন শব্দ দিয়ে রিসেট করতে পারেন।",
            "resetAction": "রিসেট করুন",
            "error": "ভুল PIN",
            "tryAgain": "আবার চেষ্টা করুন",
            "success": "PIN সেট হয়েছে",
            "enterNew": "PIN তৈরি করুন",
            "confirmNew": "নতুন PIN নিশ্চিত করুন",
            "enterCurrent": "আপনার PIN লিখুন",
            "enterPrevious": "বর্তমান PIN লিখুন",
            "enterNewDescription": "PIN সেট করলে অ্যাপ ব্যবহারের সময় বাড়তি সুরক্ষা পাওয়া যায়",
            "changeLength": "{{length}} অঙ্কের PIN ব্যবহার করুন",
            "forgotPasscode": "PIN ভুলে গেছেন?",
            "logoutAndReset": "লগ আউট করে এই ডিভাইসে থাকা ওয়ালেটের সব ডেটা মুছে ফেলুন"
        },
        "auth": {
            "biometricsPermissionCheck": {
                "title": "অনুমতি প্রয়োজন",
                "message": "পরিচয় যাচাই করতে অ্যাপকে বায়োমেট্রিক ব্যবহারের অনুমতি দিন",
                "openSettings": "সেটিংস খুলুন",
                "authenticate": "পাসকোড দিয়ে পরিচয় যাচাই করুন"
            },
            "biometricsSetupAgain": {
                "title": "নতুন বায়োমেট্রিক তথ্য পাওয়া গেছে",
                "message": "নিরাপত্তা সেটিংসে আবার বায়োমেট্রিক যাচাই সেট আপ করুন",
                "setup": "সেট আপ করুন",
                "authenticate": "পাসকোড দিয়ে চালিয়ে যান"
            },
            "biometricsReenable": {
                "title": "বায়োমেট্রিক যাচাই আবার চালু করবেন?",
                "message": "ডিভাইসের বায়োমেট্রিক তথ্য বদলেছে বলে বায়োমেট্রিক যাচাই বন্ধ করা হয়েছে। এখন আবার চালু করতে পারেন।",
                "enable": "চালু করুন",
                "notNow": "এখন নয়"
            },
            "biometricsCooldown": {
                "title": "বায়োমেট্রিক যাচাই সাময়িকভাবে বন্ধ",
                "message": "পরে আবার চেষ্টা করুন অথবা বায়োমেট্রিক যাচাই চালু করতে ডিভাইস লক করে ডিভাইসের পাসকোড দিয়ে আবার আনলক করুন"
            },
            "biometricsCorrupted": {
                "title": "বায়োমেট্রিক যাচাই করা যাচ্ছে না এবং PIN সেট করা নেই",
                "message": "“পুনরুদ্ধার করুন” চাপার আগে আপনার কাছে 24টি গোপন শব্দই আছে কি না দেখে নিন। “পুনরুদ্ধার করুন” চাপলে আপনি লগ আউট হয়ে যাবেন এবং এই ডিভাইস থেকে ওয়ালেটের ডেটা মুছে যাবে। ওই শব্দগুলো দিয়ে ওয়ালেট পুনরুদ্ধার করুন।",
                "messageLogout": "“লগ আউট করুন” চাপলে এই ডিভাইস থেকে সব ওয়ালেট মুছে যাবে। আগে নিশ্চিত করুন যে আপনি সবগুলোই পুনরুদ্ধার করতে পারবেন।",
                "logout": "লগ আউট করুন",
                "restore": "পুনরুদ্ধার করুন"
            },
            "canceled": {
                "title": "বাতিল হয়েছে",
                "message": "পরিচয় যাচাই বাতিল হয়েছে। আবার চেষ্টা করুন"
            }
        }
    },
    "report": {
        "title": "রিপোর্ট করুন",
        "scam": "প্রতারণা",
        "bug": "বাগ",
        "spam": "স্প্যাম",
        "offense": "আপত্তিকর বিষয়বস্তু",
        "posted": "আপনার রিপোর্ট পাঠানো হয়েছে",
        "error": "রিপোর্ট পাঠাতে ত্রুটি",
        "message": "বার্তা (আবশ্যক)",
        "reason": "রিপোর্টের কারণ"
    },
    "review": {
        "title": "এক্সটেনশনের রিভিউ দিন",
        "rating": "রেটিং",
        "review": "রিভিউ (ঐচ্ছিক)",
        "heading": "শিরোনাম",
        "error": "রিভিউ পোস্ট করতে ত্রুটি",
        "posted": "মতামতের জন্য ধন্যবাদ!",
        "postedDescription": "পর্যালোচনার পর আপনার রিভিউ প্রকাশিত হবে"
    },
    "deleteAccount": {
        "title": "আপনি কি সত্যিই আপনার অ্যাকাউন্ট মুছে ফেলতে চান?",
        "action": "অ্যাকাউন্ট ও সব ডেটা মুছে ফেলুন",
        "logOutAndDelete": "লগ আউট করে সব ডেটা মুছে ফেলুন",
        "description": "এই ডিভাইস থেকে সব ডেটা ও নির্বাচিত ওয়ালেট মুছে যাবে। আপনার ব্লকচেইন অ্যাকাউন্টও মুছে যাবে।\nআপনার সব GRAM কয়েন অন্য ওয়ালেটে পাঠাতে হবে। এগোনোর আগে নিশ্চিত করুন যে লেনদেন সম্পূর্ণ করতে আপনার অ্যাকাউন্টে {{amount}} GRAM-এর বেশি আছে।",
        "complete": "অ্যাকাউন্ট মুছে ফেলা হয়েছে",
        "error": {
            "hasNfts": "আপনার ওয়ালেটে NFT আছে। অ্যাকাউন্ট মুছতে সেগুলো অন্য ওয়ালেটে পাঠান।",
            "fetchingNfts": "ওয়ালেটে NFT আছে কি না জানা যায়নি। অ্যাকাউন্ট মুছতে নিশ্চিত করুন যে এতে কোনো NFT নেই।",
            "hasUSDTBalanceTitle": "আপনার ওয়ালেটে USDT ব্যালেন্স আছে",
            "hasUSDTBalanceMessage": "অ্যাকাউন্ট মুছতে আপনার USDT অন্য ওয়ালেটে পাঠান।"
        },
        "confirm": {
            "selectedWalletTitle": "নির্বাচিত ওয়ালেটটি মুছে ফেলবেন?",
            "selectedWalletMessage": "অ্যাপ থেকে শুধু এই ওয়ালেটটি মুছে যাবে। এই ওয়ালেটের সব GRAM আপনার দেওয়া ঠিকানায় পাঠানো হবে।\nএগোনোর আগে প্রাপকের ঠিকানা ভালোভাবে পরীক্ষা করুন। এই লেনদেনের জন্য ব্লকচেইনের নির্ধারিত ফি নেওয়া হবে।",
            "title": "আপনি কি সত্যিই এই অ্যাপ থেকে আপনার অ্যাকাউন্ট ও সব ডেটা মুছে ফেলতে চান?",
            "message": "এই অ্যাপ থেকে আপনার অ্যাকাউন্ট ও সব ডেটা মুছে যাবে এবং আপনার সব GRAM কয়েন আপনার দেওয়া ওয়ালেটের ঠিকানায় পাঠানো হবে।\nএগোনোর আগে প্রাপকের ঠিকানা ভালোভাবে পরীক্ষা করুন। এই লেনদেনের জন্য ব্লকচেইনের নির্ধারিত ফি নেওয়া হবে।"
        },
        "checkRecipient": "প্রাপক যাচাই করুন",
        "checkRecipientDescription": "অ্যাকাউন্ট নিষ্ক্রিয় করতে সব অর্থ অন্য ওয়ালেটে (প্রাপকের ঠিকানায়) স্থানান্তর করতে হবে। এগোনোর আগে ঠিকানা ভালো করে মিলিয়ে নিন"
    },
    "logout": {
        "title": "আপনি কি সত্যিই {{name}} থেকে লগ আউট করতে চান?",
        "logoutDescription": "ওয়ালেটের অ্যাক্সেস বন্ধ হয়ে যাবে। আপনার রিকভারি ফ্রেজ কি সংরক্ষণ করেছেন?"
    },
    "contacts": {
        "title": "পরিচিতি তালিকা",
        "contact": "পরিচিতি",
        "unknown": "অজানা",
        "contacts": "আমার পরিচিতি",
        "name": "নাম",
        "lastName": "পদবি",
        "company": "কোম্পানি",
        "add": "পরিচিতি যোগ করুন",
        "edit": "সম্পাদনা করুন",
        "save": "সংরক্ষণ করুন",
        "notes": "নোট",
        "alert": {
            "name": "নাম সঠিক নয়",
            "nameDescription": "পরিচিতির নাম ফাঁকা রাখা যাবে না বা 126 অক্ষরের বেশি হতে পারবে না",
            "notes": "ঘরে ভুল তথ্য",
            "notesDescription": "পরিচিতির প্রতিটি ঘরে সর্বোচ্চ 280 অক্ষর লেখা যাবে"
        },
        "delete": "পরিচিতি মুছে ফেলুন",
        "empty": "এখনো কোনো পরিচিতি নেই",
        "description": "পরিচিতিতে ঠিকানা যোগ করতে কোনো লেনদেন বা ঠিকানা চেপে রাখুন, “পরিচিতি যোগ করুন” বোতাম থাকলে সেটি ব্যবহার করুন অথবা নিচে সাম্প্রতিক লেনদেন থেকে ঠিকানা বেছে নিন।",
        "contactAddress": "পরিচিতির ঠিকানা",
        "search": "নাম বা ওয়ালেটের ঠিকানা",
        "new": "নতুন পরিচিতি"
    },
    "currency": {
        "USD": "মার্কিন ডলার",
        "EUR": "ইউরো",
        "RUB": "রুশ রুবল",
        "GBP": "ব্রিটিশ পাউন্ড",
        "CHF": "সুইস ফ্রাঁ",
        "CNY": "চীনা ইউয়ান",
        "KRW": "দক্ষিণ কোরীয় ওন",
        "IDR": "ইন্দোনেশীয় রুপিয়াহ",
        "INR": "ভারতীয় রুপি",
        "JPY": "জাপানি ইয়েন"
    },
    "txActions": {
        "addressShare": "ঠিকানা শেয়ার করুন",
        "addressContact": "পরিচিতিতে ঠিকানা যোগ করুন",
        "addressContactEdit": "পরিচিতি সম্পাদনা করুন",
        "addressMarkSpam": "ঠিকানাটিকে স্প্যাম হিসেবে চিহ্নিত করুন",
        "viewInExplorer": "এক্সপ্লোরারে দেখুন",
        "txShare": "লেনদেন শেয়ার করুন",
        "txRepeat": "আবার একই লেনদেন করুন",
        "view": "Tonviewer-এ দেখুন",
        "share": {
            "address": "TON ঠিকানা",
            "transaction": "TON লেনদেন"
        }
    },
    "hardwareWallet": {
        "ledger": "Ledger",
        "title": "Ledger সংযুক্ত করুন",
        "description": "আপনার Ledger হার্ডওয়্যার ওয়ালেট",
        "installationIOS": "Ledger আনলক করে Bluetooth দিয়ে স্মার্টফোনে সংযুক্ত করুন এবং Tonhub-কে অ্যাক্সেস দিন।",
        "installationAndroid": "Ledger আনলক করে Bluetooth বা USB কেবল দিয়ে স্মার্টফোনে সংযুক্ত করুন এবং Tonhub-কে অ্যাক্সেস দিন।",
        "installationGuide": "TON-এ Ledger সংযোগের নির্দেশিকা",
        "connectionDescriptionAndroid": "USB বা Bluetooth দিয়ে Ledger সংযুক্ত করুন",
        "connectionDescriptionIOS": "Bluetooth দিয়ে Ledger সংযুক্ত করুন",
        "connectionHIDDescription_1": "1. Ledger চালু করে আনলক করুন",
        "connectionHIDDescription_2": "2. “চালিয়ে যান” চাপুন",
        "openTheAppDescription": "Ledger-এ TON অ্যাপ খুলুন",
        "unlockLedgerDescription": "Ledger আনলক করুন",
        "chooseAccountDescription": "যে অ্যাকাউন্ট ব্যবহার করতে চান তা বেছে নিন",
        "bluetoothScanDescription_1": "1. Ledger চালু করে আনলক করুন",
        "bluetoothScanDescription_2": "2. Bluetooth চালু আছে কি না নিশ্চিত করুন",
        "bluetoothScanDescription_3": "3. সংযোগযোগ্য ডিভাইস খুঁজতে “স্ক্যান করুন” চাপুন এবং সঠিক Ledger Nano X বেছে নিন",
        "bluetoothScanDescription_3_and": "3. সংযোগযোগ্য ডিভাইস খুঁজতে “স্ক্যান করুন” চাপুন (ডিভাইসের অবস্থানের তথ্য ও আশপাশের ডিভাইস খোঁজার অনুমতি প্রয়োজন)",
        "bluetoothScanDescription_4_and": "4. তারপর সঠিক Ledger Nano X বেছে নিন",
        "openAppVerifyAddress": "নির্বাচিত অ্যাকাউন্টের ঠিকানা পরীক্ষা করুন এবং নির্দেশ এলে Ledger-এর TON অ্যাপ দিয়ে ঠিকানা যাচাই করুন",
        "devices": "আপনার ডিভাইসগুলো",
        "connection": "সংযোগ",
        "actions": {
            "connect": "Ledger সংযুক্ত করুন",
            "selectAccount": "অ্যাকাউন্ট বেছে নিন",
            "account": "অ্যাকাউন্ট #{{account}}",
            "loadAddress": "ঠিকানা যাচাই করুন",
            "connectHid": "USB দিয়ে Ledger সংযুক্ত করুন",
            "connectBluetooth": "Bluetooth দিয়ে Ledger সংযুক্ত করুন",
            "scanBluetooth": "আবার স্ক্যান করুন",
            "confirmOnLedger": "Ledger-এ যাচাই করুন",
            "sending": "লেনদেনের অপেক্ষা চলছে",
            "sent": "লেনদেন পাঠানো হয়েছে",
            "mainAddress": "প্রধান ঠিকানা",
            "givePermissions": "অনুমতি দিন"
        },
        "confirm": {
            "add": "আপনি কি সত্যিই এই অ্যাপটি যোগ করতে চান?",
            "remove": "আপনি কি সত্যিই এই অ্যাপটি সরাতে চান?"
        },
        "errors": {
            "bleTitle": "Bluetooth ত্রুটি",
            "noDevice": "ডিভাইস পাওয়া যায়নি",
            "appNotOpen": "Ledger-এ TON অ্যাপ খোলা নেই",
            "openApp": "আপনার Ledger-এ TON অ্যাপ খুলুন",
            "turnOnBluetooth": "Bluetooth চালু করে আবার চেষ্টা করুন",
            "lostConnection": "Ledger-এর সঙ্গে সংযোগ বিচ্ছিন্ন হয়েছে",
            "transactionNotFound": "লেনদেন পাওয়া যায়নি",
            "transactionRejected": "লেনদেন প্রত্যাখ্যাত হয়েছে",
            "transferFailed": "স্থানান্তর ব্যর্থ হয়েছে",
            "permissions": "Bluetooth ও অবস্থান ব্যবহারের অনুমতি দিন",
            "unknown": "অজানা ত্রুটি",
            "reboot": "ডিভাইস রিস্টার্ট করে আবার চেষ্টা করুন",
            "turnOnLocation": "অবস্থান পরিষেবা চালু করে আবার চেষ্টা করুন। আশপাশের ডিভাইস স্ক্যান করতে এটি প্রয়োজন",
            "locationServicesUnauthorized": "অবস্থান পরিষেবা ব্যবহারের অনুমতি নেই",
            "bluetoothScanFailed": "Bluetooth স্ক্যান ব্যর্থ হয়েছে",
            "unsafeTransfer": "TON Ledger অ্যাপে ব্লাইন্ড সাইনিংয়ের অনুমতি দিন",
            "userCanceled": "Ledger-এ প্রত্যাখ্যাত হয়েছে",
            "updateApp": "Ledger Live-এ TON অ্যাপ সর্বশেষ সংস্করণে আপডেট করুন",
            "permissionsIos": "Bluetooth ব্যবহারের অনুমতি দিন"
        },
        "moreAbout": "Ledger সম্পর্কে আরও জানুন",
        "verifyAddress": {
            "title": "Ledger-এ ঠিকানা নিশ্চিত করুন",
            "message": "আপনার Ledger ডিভাইসে এই ঠিকানা যাচাই করুন: {{address}}",
            "action": "যাচাই করুন",
            "invalidAddressTitle": "ঠিকানা সঠিক নয়",
            "invalidAddressMessage": "এই ঠিকানা সঠিক নয়। ঠিকানা পরীক্ষা করে আবার চেষ্টা করুন",
            "failed": "ঠিকানা যাচাই করা যায়নি",
            "failedMessage": "Ledger আবার সংযুক্ত করে চেষ্টা করুন",
            "verifying": "Ledger-এ নিশ্চিত করুন",
            "validAddressTitle": "এই ঠিকানা সঠিক"
        }
    },
    "devTools": {
        "webView": {
            "domainKey": "ডোমেইন কী",
            "createDomainKey": "ডোমেইন কী তৈরি করুন",
            "exists": "আগেই আছে",
            "missing": "ডোমেইন কী নেই",
            "mainButtonApi": "প্রধান বোতামের API",
            "statusBarApi": "স্ট্যাটাস বারের API",
            "toasterApi": "ক্ষণস্থায়ী বিজ্ঞপ্তির API",
            "queryApi": "কোয়েরি API"
        },
        "logs": {
            "empty": "পাঠানোর মতো ত্রুটি নেই",
            "result": "পাঠানো হয়েছে: {{sent}}, ব্যর্থ: {{failed}}",
            "confirmClear": "আপনি কি সত্যিই সংরক্ষিত সব ত্রুটির রেকর্ড মুছে ফেলতে চান?",
            "clear": "সব ত্রুটি মুছুন",
            "cleared": "সব ত্রুটি মুছে ফেলা হয়েছে",
            "title": "ত্রুটির লগ",
            "stored": "সংরক্ষিত ত্রুটি",
            "sending": "পাঠানো হচ্ছে… ({{sent}}/{{total}})",
            "sendAll": "সব ত্রুটি পাঠান",
            "refresh": "রিফ্রেশ করুন",
            "recent": "সাম্প্রতিক ত্রুটি"
        },
        "storage": {
            "kind": "স্টোরেজের ধরন",
            "ref": "স্টোরেজ রেফারেন্স",
            "key": "স্টোরেজ কী",
            "biometrics": "বায়োমেট্রিক যাচাইয়ের অবস্থা",
            "unset": "সেট করা নেই",
            "passcode": "পাসকোডের অবস্থা",
            "check": "কী স্টোরেজের অবস্থা আবার পরীক্ষা করুন",
            "local": "WebView-এর স্থানীয় স্টোরেজ",
            "openHolders": "অবস্থা পরীক্ষা করতে আগে Holders অ্যাকাউন্ট খুলুন",
            "object": "LocalStorage অবজেক্ট",
            "readWrite": "LocalStorage পড়া/লেখা",
            "size": "LocalStorage-এর আকার",
            "count": "কী-এর সংখ্যা",
            "noKeys": "কোনো কী নেই"
        },
        "unavailable": "উপলব্ধ নয়",
        "available": "উপলব্ধ",
        "copyPrivateKeyTitle": "প্রাইভেট কী ক্লিপবোর্ডে কপি করুন",
        "copyPrivateKeyWarning": "সতর্কতা! ক্লিপবোর্ডে আপনার প্রাইভেট কী কপি করা নিরাপদ নয়। নিজের ঝুঁকিতে এগিয়ে যান। শুধু Phantom ওয়ালেটে এক্সপোর্ট করার জন্য এই বিকল্পটি ব্যবহার করুন।",
        "copySolanaKey": "Solana প্রাইভেট কী কপি করুন",
        "clearCache": "ক্যাশ পরিষ্কার করে রিসেট করুন",
        "storageStatus": "স্টোরেজের অবস্থা",
        "screenProtector": "স্ক্রিন সুরক্ষা",
        "enabled": "চালু",
        "disabled": "বন্ধ",
        "refetchCards": "কার্ডের তথ্য আবার আনুন",
        "refetchStatus": "অবস্থা আবার আনুন",
        "devWebView": "ডেভেলপার WebView",
        "exportWallets": "🔐 PGP দিয়ে ওয়ালেট এক্সপোর্ট করুন",
        "importWallets": "📥 PGP দিয়ে ওয়ালেট ইমপোর্ট করুন",
        "openLedgerSignData": "LedgerSignData খুলুন",
        "storeCode": "স্টোর কোড",
        "countryCode": "দেশের কোড",
        "holdersChat": "Holders AI চ্যাট",
        "greeting": "হ্যালো, কেমন আছেন?",
        "flags": {
            "endpoint": "Whales Connect এন্ডপয়েন্ট",
            "resetTo": "{{endpoint}}-এ রিসেট করবেন?",
            "flag": "ফ্ল্যাগ: {{key}}",
            "restart": "পরিবর্তন প্রয়োগ করতে অ্যাপ রিস্টার্ট করুন।",
            "reset": "রিসেট করুন",
            "defaultValue": "{{value}} (ডিফল্ট)",
            "prompt": "ডিফল্ট: {{endpoint}}। ডিফল্ট ফিরিয়ে আনতে ফাঁকা রাখুন।"
        },
        "ledger": {
            "notConnected": "সংযুক্ত নয়",
            "title": "Ledger দিয়ে অ্যাপের ডেটায় স্বাক্ষর করুন",
            "dataCell": "ডেটা সেল (Base64)",
            "extCell": "এক্সটেনশন সেল (Base64)",
            "request": "অনুরোধ",
            "signature": "স্বাক্ষর",
            "cell": "সেল",
            "timestamp": "টাইমস্ট্যাম্প"
        },
        "pgp": {
            "noWallet": "কোনো ওয়ালেট বেছে নেওয়া হয়নি",
            "enterKey": "প্রাপকের PGP পাবলিক কী লিখুন",
            "invalidKey": "PGP পাবলিক কী-এর ফরম্যাট সঠিক নয়",
            "encrypted": "এনক্রিপ্ট হয়েছে!",
            "encryptFailed": "ওয়ালেট এনক্রিপ্ট করা যায়নি",
            "exportTitle": "PGP দিয়ে এক্সপোর্ট",
            "exportHint": "বর্তমান ওয়ালেটের রিকভারি ফ্রেজ PGP দিয়ে এনক্রিপ্ট করুন। এনক্রিপ্ট করা ব্যাকআপ তৈরি করতে প্রাপকের পাবলিক কী লিখুন।",
            "wallet": "যে ওয়ালেট এক্সপোর্ট করবেন",
            "recipientKey": "প্রাপকের PGP পাবলিক কী",
            "encrypting": "এনক্রিপ্ট হচ্ছে...",
            "encrypt": "🔐 এনক্রিপ্ট করুন",
            "message": "এনক্রিপ্ট করা বার্তা",
            "sendHint": "কপি করতে চাপুন। এই এনক্রিপ্ট করা বার্তা প্রাপককে পাঠান।",
            "loadFailed": "PGP কী জোড়া লোড করা যায়নি",
            "created": "PGP কী জোড়া তৈরি হয়েছে!",
            "createFailed": "PGP কী জোড়া তৈরি করা যায়নি",
            "paste": "এনক্রিপ্ট করা বার্তা পেস্ট করুন",
            "missingKeys": "কোনো কী জোড়া নেই। একটি লোড করুন বা তৈরি করুন।",
            "invalidMessage": "PGP দিয়ে এনক্রিপ্ট করা বার্তার ফরম্যাট সঠিক নয়",
            "walletMissing": "ডিক্রিপ্ট করা ডেটায় কোনো ওয়ালেট পাওয়া যায়নি",
            "invalidPhrase": "এনক্রিপ্ট করা ডেটার রিকভারি ফ্রেজ সঠিক নয়",
            "alreadyExists": "ওয়ালেটের দুটি সংস্করণই আগে থেকে আছে",
            "imported": "“{{name}}” ওয়ালেট ইমপোর্ট হয়েছে",
            "decryptFailed": "বার্তা ডিক্রিপ্ট করা যায়নি। নিশ্চিত করুন যে আপনার পাবলিক কী দিয়ে বার্তাটি এনক্রিপ্ট করা হয়েছিল।",
            "importTitle": "PGP দিয়ে ইমপোর্ট",
            "importHint": "PGP দিয়ে এনক্রিপ্ট করা ব্যাকআপ থেকে ওয়ালেট ইমপোর্ট করুন। প্রেরকের সঙ্গে আপনার পাবলিক কী শেয়ার করে নিচে এনক্রিপ্ট করা বার্তা পেস্ট করুন।",
            "publicKey": "আপনার পাবলিক কী",
            "noKeypair": "আপনার এখনো PGP কী জোড়া নেই। এনক্রিপ্ট করা ওয়ালেট ব্যাকআপ পেতে একটি তৈরি করুন।",
            "creating": "তৈরি হচ্ছে...",
            "create": "🔐 PGP কী জোড়া তৈরি করুন",
            "unlockHint": "আপনার PGP কী জোড়া নিরাপদে সংরক্ষিত আছে। পাবলিক কী দেখতে আনলক করুন।",
            "unlock": "🔓 PGP কী জোড়া আনলক করুন",
            "share": "প্রেরকের সঙ্গে এটি শেয়ার করুন যাতে তিনি আপনার জন্য ব্যাকআপ এনক্রিপ্ট করতে পারেন।",
            "copyPublic": "📋 পাবলিক কী কপি করুন",
            "pasteHint": "আপনার পাওয়া এনক্রিপ্ট করা বার্তা পেস্ট করুন।",
            "importing": "ইমপোর্ট হচ্ছে...",
            "importWallet": "📥 ওয়ালেট ইমপোর্ট করুন",
            "complete": "✅ ইমপোর্ট সম্পন্ন"
        },
        "switchNetwork": "নেটওয়ার্ক",
        "switchNetworkAlertTitle": "{{network}} নেটওয়ার্কে বদলানো হচ্ছে",
        "switchNetworkAlertMessage": "আপনি কি সত্যিই নেটওয়ার্ক বদলাতে চান?",
        "switchNetworkAlertAction": "বদলান",
        "copySeed": "রিকভারি ফ্রেজ কপি করুন",
        "copySeedAlertTitle": "24 শব্দের রিকভারি ফ্রেজ ক্লিপবোর্ডে কপি করবেন?",
        "copySeedAlertMessage": "সতর্কতা! 24টি শব্দের রিকভারি ফ্রেজ ক্লিপবোর্ডে কপি করা নিরাপদ নয়। নিজের ঝুঁকিতে এগিয়ে যান।",
        "copySeedAlertAction": "কপি করুন",
        "holdersOfflineApp": "Holders অফলাইন অ্যাপ"
    },
    "wallets": {
        "choose_versions": "যোগ করার জন্য ওয়ালেট বেছে নিন",
        "noVersionTitle": "সংস্করণ বেছে নিন",
        "noVersionDescription": "ওয়ালেটের সংস্করণ বেছে নেওয়া হয়নি",
        "switchToAlertTitle": "{{wallet}}-এ যাওয়া হচ্ছে",
        "switchToAlertMessage": "আপনি কি সত্যিই ওয়ালেট বদলাতে চান?",
        "switchToAlertAction": "বদলান",
        "addNewTitle": "ওয়ালেট যোগ করুন",
        "addNewAlertTitle": "নতুন ওয়ালেট যোগ করা হচ্ছে",
        "addNewAlertMessage": "আপনি কি সত্যিই নতুন ওয়ালেট যোগ করতে চান?",
        "addNewAlertAction": "যোগ করুন",
        "alreadyExistsAlertTitle": "ওয়ালেট আগে থেকেই আছে",
        "alreadyExistsAlertMessage": "এই ঠিকানার ওয়ালেট আগে থেকেই আছে",
        "settings": {
            "changeAvatar": "অ্যাভাটার বদলান",
            "selectAvatarTitle": "ছবি",
            "selectColorTitle": "পটভূমির রং"
        }
    },
    "webView": {
        "errorWithCode": "ত্রুটি {{code}}: {{error}}",
        "checkInternetAndReload": "ইন্টারনেট সংযোগ পরীক্ষা করে পৃষ্ঠাটি আবার লোড করার চেষ্টা করুন",
        "contactSupportOrTryToReload": "সহায়তা দলের সঙ্গে যোগাযোগ করুন বা পৃষ্ঠাটি আবার লোড করে দেখুন",
        "contactSupport": "সহায়তা দলের সঙ্গে যোগাযোগ করুন"
    },
    "appAuth": {
        "description": "অ্যাপে লগ ইন চালিয়ে যেতে"
    },
    "screenCapture": {
        "title": "বাহ, দারুণ স্ক্রিনশট! তবে এটা নিরাপদ নয়",
        "description": "আমরা জোর দিয়ে পরামর্শ দিচ্ছি, এনক্রিপ্ট না করে রিকভারি ফ্রেজের ডিজিটাল কপি রাখবেন না। কম্পিউটারে বা অনলাইন অ্যাকাউন্টে সেভ করা এবং স্ক্রিনশট নেওয়াও এর মধ্যে পড়ে।",
        "action": "ঠিক আছে, ঝুঁকি নিচ্ছি"
    },
    "onboarding": {
        "avatar": "এখানে ওয়ালেটের অ্যাভাটার ও নাম বদলাতে পারেন",
        "wallet": "এখানে নতুন ওয়ালেট যোগ করতে বা অন্য ওয়ালেটে যেতে পারেন",
        "price": "এখানে প্রধান মুদ্রা বদলাতে পারেন"
    },
    "newAddressFormat": {
        "title": "ঠিকানার ফরম্যাট",
        "fragmentTitle": "নতুন ধরনের ঠিকানা",
        "learnMore": "নতুন ঠিকানা সম্পর্কে আরও জানুন",
        "shortDescription": "ঠিকানার আপডেট TON ব্লকচেইনকে আরও নিরাপদ ও স্থিতিশীল করবে। পুরোনো ঠিকানায় পাঠানো সব সম্পদ আগের মতোই আপনার ওয়ালেটে আসবে।",
        "description_0_0": "সম্প্রতি TON ",
        "description_0_link": "ঠিকানার এই আপডেটের ঘোষণা দিয়েছে",
        "description_0_1": " এবং সব ওয়ালেটকে এটি সমর্থন করতে বলেছে।",
        "title_1": "কেন?",
        "description_1": "এই আপডেটের ফলে ডেভেলপাররা ওয়ালেট ও কন্ট্র্যাক্টের ঠিকানা আলাদা করে চিনতে পারবেন এবং লেনদেন পাঠানোর সময় ভুল এড়াতে পারবেন।",
        "title_2": "আপনাকে কী করতে হবে?",
        "description_2": "আগের স্ক্রিনের বোতামে চেপে অ্যাপের সব ঠিকানা নতুন ফরম্যাটে দেখানোর অনুমতি দিন। সেটিংস থেকে পুরোনো ফরম্যাটে ফিরতে পারবেন।",
        "title_3": "পুরোনো ঠিকানার কী হবে?",
        "description_3": "পুরোনো ঠিকানায় পাঠানো সব GRAM, টোকেন, NFT ও অন্যান্য সম্পদ আগের মতোই আপনার ওয়ালেটে আসবে।",
        "description_4": "আপগ্রেডের প্রযুক্তিগত বিবরণ পাবেন এখানে:",
        "action": "{{format}} ব্যবহার করুন",
        "oldAddress": "পুরোনো ঠিকানা",
        "newAddress": "নতুন ঠিকানা",
        "bannerTitle": "আপনার ঠিকানা আপডেট করুন",
        "bannerDescription": "EQ থেকে UQ"
    },
    "changelly": {
        "title": "Changelly তাৎক্ষণিক ক্রিপ্টোকারেন্সি বিনিময়ের সেবা দেয় এবং আপনার অর্থ নিজের হেফাজতে রাখে না",
        "description": "আপনি Changelly পরিষেবা ব্যবহার করতে যাচ্ছেন। এটি পরিচালনা করে একটি স্বাধীন পক্ষ যার সঙ্গে Tonhub-এর কোনো সংশ্লিষ্টতা নেই।\nচালিয়ে যেতে ব্যবহারের শর্তাবলি ও গোপনীয়তা নীতি মেনে নিতে হবে",
        "dontShowTitle": "Changelly-এর জন্য আর দেখাবেন না",
        "bannerTitle": "USDC জমা",
        "bannerDescription": "Tron, Solana, Ethereum ও Polygon এখন উপলব্ধ!",
        "tonhubBannerTitle": "Tonhub-এ এখন Changelly!",
        "tonhubBannerDescription": "অন্য ব্লকচেইন থেকে জমা দিন",
        "minimumAmount": "ন্যূনতম পরিমাণ: {{amount}}",
        "maximumAmount": "সর্বোচ্চ পরিমাণ: {{amount}}"
    },
    "order": {
        "enterAmount": "স্থানান্তরের পরিমাণ লিখুন",
        "give": "দেবেন",
        "get": "পাবেন",
        "exchangeRate": "বিনিময় হার",
        "networkServiceFee": "নেটওয়ার্ক ও পরিষেবা ফি",
        "serviceFee": "পরিষেবা ফি",
        "poweredBy": "পরিষেবা প্রদানকারী",
        "continue": "চালিয়ে যান",
        "sendToDeposit": "জমার ঠিকানায় {{currency}} পাঠান",
        "waitingTransfer": "স্থানান্তরের অপেক্ষা চলছে...",
        "amount": "পরিমাণ",
        "address": "ঠিকানা",
        "network": "নেটওয়ার্ক",
        "youSend": "আপনি পাঠাবেন",
        "wallet": "ওয়ালেট",
        "youGet": "আপনি পাবেন",
        "closeOrder": "অর্ডার বন্ধ করুন",
        "deposit": "জমা দিন",
        "underReview": "যাচাই চলছে",
        "reviewDescription": "Changelly আপনার স্থানান্তর যাচাই করছে। অনুগ্রহ করে অপেক্ষা করুন এবং আবার টাকা পাঠাবেন না।",
        "waitingForTransfer": "স্থানান্তরের অপেক্ষা চলছে",
        "chooseCrypto": "ক্রিপ্টো বেছে নিন",
        "chooseAsset": "যে সম্পদ গ্রহণ করতে চান তা বেছে নিন:",
        "orderCloseTitle": "আপনি কি সত্যিই এই অর্ডারটি বন্ধ করতে চান?",
        "orderCloseDescription": "অর্ডার বন্ধ হলে দেওয়া ঠিকানায় ইতিমধ্যে পাঠানো সব অর্থ চিরতরে হারিয়ে যাবে এবং তা আর ফেরত পাওয়া যাবে না।\n\nকোনো সমস্যা বা প্রশ্ন থাকলে আমাদের সহায়তা দলের সঙ্গে যোগাযোগ করুন।",
        "orderCloseConfirm": "হ্যাঁ, আমি অর্ডার বন্ধ করতে সম্মত",
        "contactSupport": "সহায়তা দলের সঙ্গে যোগাযোগ করুন",
        "info": {
            "title": {
                "pending": "জমার অর্থ আসছে",
                "success": "জমা সফল হয়েছে",
                "failure": "জমা ব্যর্থ হয়েছে"
            },
            "description": {
                "pending": "পেমেন্ট পাওয়া গেছে। ব্যালেন্সে অর্থ যোগ হতে 5 মিনিট থেকে 10 ঘণ্টা লাগবে।",
                "success": "আপনার অ্যাকাউন্টের ক্রিপ্টো",
                "failure": "পেমেন্ট ব্যর্থ হয়েছে। সহায়তা দলের সঙ্গে যোগাযোগ করুন।"
            },
            "notifications": {
                "amountCopiedSuccess": "পরিমাণ কপি হয়েছে",
                "payAddressCopiedSuccess": "ঠিকানা কপি হয়েছে",
                "orderClosedSuccess": "অর্ডার বন্ধ হয়েছে"
            },
            "status": {
                "pending": "পথে আছে",
                "success": "পেমেন্ট সফল হয়েছে",
                "failure": "পেমেন্ট ব্যর্থ হয়েছে"
            }
        }
    },
    "w5": {
        "banner": {
            "title": "W5 ওয়ালেট যোগ করুন",
            "description": "GRAM দিয়ে গ্যাস ফি না দিয়েই USDT পাঠান"
        },
        "update": {
            "title": "ওয়ালেট W5-এ আপডেট করুন",
            "subtitle_1": "GRAM দিয়ে গ্যাস ফি না দিয়েই USDT পাঠান",
            "description_1": "USDT পাঠাতে এখন আর GRAM লাগবে না। আপনার টোকেন ব্যালেন্স থেকে লেনদেনের ফি দেওয়া যাবে।",
            "subtitle_2": "ফি সাশ্রয় করুন",
            "description_2": "W5 দিয়ে একটি লেনদেনে কাজের সংখ্যা 60 গুণ বাড়ানো যায় এবং ফি অনেকটাই সাশ্রয় করা যায়।",
            "subtitle_3": "আপনার রিকভারি ফ্রেজ বদলায়নি",
            "description_3": "V4 ও W5 ওয়ালেটের রিকভারি ফ্রেজ একই। প্রধান স্ক্রিনের ওপরে পছন্দের ঠিকানা বেছে যেকোনো সময় সংস্করণ বদলাতে পারেন।",
            "switch_button": "W5-এ যান"
        },
        "gaslessInfo": "এই টোকেন পাঠানোর সময় গ্যাস ফি দিতে GRAM লাগবে না। আপনার টোকেন ব্যালেন্স থেকে সরাসরি ফি কেটে নেওয়া হবে।"
    },
    "browser": {
        "suggestions": {
            "tonviewer": "Tonviewer-এর TON এক্সপ্লোরার: ব্লকচেইন বিশ্লেষণ",
            "stonFi": "STON.fi — TON ব্লকচেইনের জন্য AMM DEX",
            "domains": ".ton ডোমেইন কিনুন",
            "cryptoBlog": "Crypto Penetration ব্লগ 🔩",
            "getgems": "Getgems — TON-এর NFT মার্কেটপ্লেস"
        },
        "listings": {
            "categories": {
                "other": "অন্যান্য",
                "exchange": "এক্সচেঞ্জ",
                "defi": "DeFi",
                "nft": "NFT",
                "games": "গেম",
                "social": "সামাজিক",
                "utils": "ব্যবহারিক টুল",
                "services": "পরিষেবা"
            },
            "title": "আপনার জন্য"
        },
        "refresh": "আবার লোড করুন",
        "back": "ফিরে যান",
        "forward": "সামনে যান",
        "share": "শেয়ার করুন",
        "search": {
            "placeholder": "খুঁজুন",
            "invalidUrl": "URL সঠিক নয়",
            "urlNotReachable": "URL খোলা যাচ্ছে না",
            "suggestions": {
                "web": "{{engine}}-এ খুঁজুন",
                "ddg": "DuckDuckGo",
                "google": "Google"
            }
        },
        "alertModal": {
            "message": "আপনি তৃতীয় পক্ষের একটি ওয়েব অ্যাপ খুলতে যাচ্ছেন। তৃতীয় পক্ষের অ্যাপের বিষয়বস্তু বা নিরাপত্তার জন্য আমরা দায়ী নই।",
            "action": "খুলুন"
        }
    },
    "swap": {
        "title": "DeDust.io — The Open Network-এ AMM DEX",
        "description": "আপনি DeDust.io পরিষেবা ব্যবহার করতে যাচ্ছেন। এটি পরিচালনা করে একটি স্বাধীন পক্ষ যার সঙ্গে Tonhub-এর কোনো সংশ্লিষ্টতা নেই।\nচালিয়ে যেতে ব্যবহারের শর্তাবলি ও গোপনীয়তা নীতি মেনে নিতে হবে",
        "termsAndPrivacy": "আমি পড়েছি এবং সম্মত হচ্ছি: ",
        "dontShowTitle": "DeDust.io-এর জন্য আর দেখাবেন না"
    },
    "mandatoryAuth": {
        "title": "ব্যাকআপ পরীক্ষা করুন",
        "description": "ওয়ালেট খোলার সময় যাচাই চালু করুন। এতে ব্যাংক কার্ডের তথ্য সুরক্ষিত রাখতে সুবিধা হবে।",
        "alert": "ওয়ালেট সেটিংসের “নিরাপত্তা” অংশ থেকে 24টি গোপন শব্দ লিখে রাখুন। ফোন হারালে বা PIN ভুলে গেলে এগুলো অ্যাক্সেস ফিরে পেতে সাহায্য করবে।",
        "confirmDescription": "আমার ওয়ালেটের 24টি গোপন শব্দ লিখে নিরাপদ জায়গায় রেখেছি",
        "action": "চালু করুন",
        "settingsDescription": "অ্যাপে ব্যাংকিং পণ্য দেখানো হয় বলে পরিচয় যাচাইয়ের অনুরোধ প্রয়োজন। পরিচয় যাচাই চালু না করা পর্যন্ত সংবেদনশীল তথ্য লুকানো থাকবে"
    },
    "update": {
        "callToAction": "Tonhub আপডেট করুন",
        "forceTitle": "আপডেট প্রয়োজন",
        "forceDescription": "Tonhub-এর এই সংস্করণ আর সমর্থিত নয়। চালিয়ে যেতে অ্যাপ আপডেট করুন।",
        "forceSupport": "সহায়তা দলের সঙ্গে যোগাযোগ করুন"
    },
    "savings": {
        "ton": "GRAM সঞ্চয়ী অ্যাকাউন্ট",
        "usdt": "USDT সঞ্চয়ী অ্যাকাউন্ট",
        "general": "{{symbol}} সঞ্চয়ী অ্যাকাউন্ট"
    },
    "spending": {
        "ton": "GRAM খরচের অ্যাকাউন্ট",
        "usdt": "USDT খরচের অ্যাকাউন্ট",
        "general": "{{symbol}} খরচের অ্যাকাউন্ট"
    },
    "solana": {
        "instructions": {
            "createAssociatedTokenAccount": "ATA তৈরি করুন",
            "unknown": "অজানা নির্দেশ",
            "systemTransfer": "SOL স্থানান্তর",
            "createAccount": "অ্যাকাউন্ট তৈরি করুন",
            "tokenTransfer": "টোকেন স্থানান্তর",
            "depositCard": "অ্যাকাউন্টে জমা",
            "closeCard": "কার্ড বন্ধ করুন",
            "updateCardLimits": "কার্ডের সীমা আপডেট করুন",
            "executeWithdrawal": "উত্তোলন সম্পন্ন করুন",
            "cancelWithdrawal": "উত্তোলন বাতিল করুন",
            "allocateWithdrawals": "উত্তোলন বরাদ্দ করুন",
            "deleteCard": "কার্ড মুছে ফেলুন",
            "updateCardStateV2": "কার্ডের অবস্থা আপডেট করুন",
            "createRoot": "রুট তৈরি করুন",
            "issueCard": "কার্ড ইস্যু করুন",
            "refund": "অর্থ ফেরত",
            "syncCardBalance": "কার্ডের ব্যালেন্স সিঙ্ক করুন",
            "updateCardState": "কার্ডের অবস্থা আপডেট করুন",
            "withdrawFromTreasure": "তহবিল থেকে অর্থ তুলুন",
            "addToWhitelist": "অনুমোদিত তালিকায় যোগ করুন",
            "removeFromWhitelist": "অনুমোদিত তালিকা থেকে সরান",
            "resetWhitelist": "অনুমোদিত তালিকা রিসেট করুন",
            "changeController": "নিয়ন্ত্রক বদলান",
            "changeGracefulPeriod": "অতিরিক্ত সময়সীমা বদলান",
            "assignNewTreasureAuthority": "তহবিলের নতুন দায়িত্বপ্রাপ্ত ব্যক্তি নিয়োগ করুন",
            "setSupportAuthority": "সহায়তার দায়িত্বপ্রাপ্ত ব্যক্তি নির্ধারণ করুন",
            "setWithdrawalConfig": "উত্তোলনের সেটিংস নির্ধারণ করুন",
            "fixIncorrectDeposit": "ভুল জমা সংশোধন করুন",
            "instruction-12": "স্থানান্তর করুন"
        },
        "banner": {
            "title": "Solana এখন উপলব্ধ",
            "description": "SOL ও USDC গ্রহণ করুন, রাখুন ও পাঠান"
        }
    },
    "iban": {
        "banner": {
            "title": "IBAN দিয়ে জমা",
            "description": "আগাম অ্যাক্সেস নিন"
        }
    },
    "walletRequests": {
        "title": "কেউ আপনাকে অর্থ পাঠাতে চান। এটি আপনার ঠিকানা কি না নিশ্চিত করুন",
        "description": "এই ঠিকানার মালিক Tonhub ব্যবহার করলে তাঁকে অনুরোধ করতে পারেন যেন তিনি যাচাই করেন যে ঠিকানাটি সঠিক এবং তাঁরই",
        "request": "নিশ্চিতকরণের অনুরোধ করুন",
        "confirmed": "ঠিকানা নিশ্চিত হয়েছে!",
        "declined": "অনুরোধ প্রত্যাখ্যাত হয়েছে",
        "expired": "অনুরোধের মেয়াদ শেষ",
        "pending": "নিশ্চিতকরণের অপেক্ষা চলছে..."
    },
    "aiChat": {
        "title": "AI সহকারী",
        "sessionId": "সেশন",
        "connecting": "সংযোগ করা হচ্ছে...",
        "noConnection": "সংযোগ নেই",
        "welcomeTitle": "AI চ্যাটে স্বাগতম!",
        "welcomeSubtitle": "আপনার খরচ সম্পর্কে প্রশ্ন করুন বা পরামর্শ নিন",
        "placeholder": "বার্তা লিখুন...",
        "characterCount": "{{count}}/1000",
        "recoveringRequest": "অনুরোধ পুনরুদ্ধার হচ্ছে...",
        "clearHistory": "ইতিহাস মুছুন",
        "reconnect": "আবার সংযোগ করুন",
        "messageTooLong": "বার্তা অনেক বড়। সর্বোচ্চ 1000 অক্ষর লেখা যাবে।",
        "notConnected": "চ্যাট সার্ভারে সংযোগ নেই",
        "loadingProfile": "প্রোফাইল লোড হচ্ছে...",
        "profileNotAvailable": "প্রোফাইল পাওয়া যাচ্ছে না। আপনার Holders অ্যাকাউন্ট পরীক্ষা করুন।",
        "errors": {
            "certificateError": "সার্টিফিকেট যাচাই ব্যর্থ হয়েছে। সার্ভারের SSL কনফিগারেশন পরীক্ষা করুন।",
            "connectionError": "WebSocket সংযোগে ত্রুটি",
            "sessionNotFound": "সেশন পাওয়া যায়নি",
            "invalidUserId": "ব্যবহারকারী ID-এর ফরম্যাট সঠিক নয়"
        },
        "initMessage": {
            "holdersTx": "এই লেনদেন সম্পর্কে আরও বলুন: {{tx}}"
        },
        "banner": {
            "title": "স্মার্ট অর্থ ব্যবস্থাপনা",
            "description": "নিজের খরচ আরও ভালোভাবে বোঝার উপায়"
        },
        "tx": {
            "transaction": "{{type}} লেনদেন",
            "categories": {
                "any": "যেকোনো",
                "culture": "সংস্কৃতি",
                "entertainment": "বিনোদন",
                "finance": "অর্থব্যবস্থা",
                "groceries": "মুদিপণ্য",
                "health_and_beauty": "স্বাস্থ্য ও সৌন্দর্য",
                "home_and_utilities": "বাড়ি ও পরিষেবা বিল",
                "professional_services": "পেশাদার পরিষেবা",
                "public_administrations": "সরকারি দপ্তর",
                "restaurants": "রেস্তোরাঁ",
                "shopping": "কেনাকাটা",
                "software": "সফটওয়্যার",
                "transport": "যাতায়াত",
                "travel": "ভ্রমণ",
                "withdrawal": "উত্তোলন",
                "purchase": "কেনাকাটা",
                "general": "সাধারণ",
                "purchase_reversal": "ফেরত পাওয়া অর্থ",
                "deposit": "জমা",
                "other": "সিস্টেম"
            }
        }
    }
};

export default schema;
