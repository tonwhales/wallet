import type { DraftSchema } from "./drafts";

const schema: DraftSchema = {
    "lang": "kk",
    "common": {
        "testnetOnly": "{{service}} тек сынақ желісінде қолжетімді",
        "mainnetOnly": "{{service}} тек негізгі желіде қолжетімді",
        "and": "және",
        "accept": "Қабылдау",
        "start": "Бастау",
        "continue": "Жалғастыру",
        "continueAnyway": "Сонда да жалғастыру",
        "back": "Артқа",
        "logout": "Шығу",
        "logoutFrom": "{{name}} аккаунтынан шығу",
        "cancel": "Бас тарту",
        "balance": "Баланс",
        "totalBalance": "Жалпы баланс",
        "walletAddress": "Әмиян мекенжайы",
        "recipientAddress": "Алушының мекенжайы",
        "recipient": "Алушы",
        "copy": "Көшіру",
        "copiedAlert": "Алмасу буферіне көшірілді",
        "copied": "Көшірілді",
        "share": "Бөлісу",
        "send": "Жіберу",
        "yes": "Иә",
        "no": "Жоқ",
        "amount": "Сома",
        "today": "Бүгін",
        "yesterday": "Кеше",
        "comment": "Түсініктеме",
        "products": "Өнімдер",
        "confirm": "Растау",
        "soon": "жақында",
        "in": "ішінде",
        "max": "Макс.",
        "close": "Жабу",
        "delete": "Жою",
        "apply": "Қолдану",
        "domainOrAddress": "Әмиян мекенжайы немесе домен",
        "domainOrAddressOrContact": "Мекенжай, домен немесе ат",
        "domain": "Домен",
        "search": "Іздеу",
        "termsOfService": "Пайдалану шарттары",
        "privacyPolicy": "Құпиялық саясаты",
        "apy": "APY",
        "tx": "Транзакция",
        "add": "Қосу",
        "connect": "Жалғау",
        "gotIt": "Түсінікті",
        "error": "Қате",
        "wallet": "Әмиян",
        "wallets": "Әмияндар",
        "cards": "Карталар",
        "later": "Кейінірек",
        "select": "Таңдау",
        "show": "Көрсету",
        "hide": "Жасыру",
        "showAll": "Барлығын көрсету",
        "hideAll": "Барлығын жасыру",
        "done": "Дайын",
        "mainWallet": "Негізгі әмиян",
        "walletName": "Әмиян атауы",
        "from": "Кімнен",
        "to": "Кімге",
        "transaction": "Транзакция",
        "somethingWentWrong": "Бірдеңе дұрыс болмады",
        "checkInternetConnection": "Интернет байланысын тексеріңіз",
        "reload": "Қайта жүктеу",
        "errorOccurred": "Қате шықты: {{error}}",
        "recent": "Соңғы",
        "ok": "OK",
        "attention": "Назар аударыңыз",
        "save": "Сақтау",
        "assets": "Активтер",
        "message": "Хабарлама",
        "messages": "Хабарламалар",
        "airdrop": "Аирдроп",
        "myWallets": "Әмияндарым",
        "showMore": "Тағы көрсету",
        "balances": "Баланстар",
        "loading": "Жүктелуде…",
        "notFound": "Табылмады",
        "unverified": "Расталмаған",
        "addressBook": "Мекенжай кітапшасы",
        "gasless": "Комиссия токенмен",
        "address": "Мекенжай",
        "poolAddress": "Пул мекенжайы",
        "currencyChanged": "Валюта өзгерді",
        "required": "міндетті",
        "operation": "Операция",
        "description": "Сипаттама",
        "openSettings": "Баптауларды ашу",
        "exchanges": "Биржалар",
        "directDepositAddress": "Тікелей толықтыру мекенжайы",
        "goBackTo": "{{name}} бетіне оралу",
        "viewIn": "{{name}} арқылы қарау",
        "moreAbout": "{{name}} туралы толығырақ"
    },
    "syncStatus": {
        "connecting": "Қосылуда",
        "updating": "Жаңартылуда",
        "online": "Қосылды"
    },
    "home": {
        "home": "Басты бет",
        "history": "Тарих",
        "browser": "Браузер",
        "settings": "Баптаулар"
    },
    "settings": {
        "version": "{{version}} нұсқасы",
        "title": "Тағы",
        "backupKeys": "Әмиянның сақтық көшірмесін жасау",
        "holdersAccounts": "Шығын шоттары",
        "migrateOldWallets": "Ескі әмияндарды көшіру",
        "termsOfService": "Пайдалану шарттары",
        "privacyPolicy": "Құпиялық саясаты",
        "developerTools": "Әзірлеуші құралдары",
        "spamFilter": "Спам сүзгісі",
        "primaryCurrency": "Негізгі валюта",
        "experimental": "Сынақ мүмкіндіктері",
        "support": {
            "title": "Қолдау қызметі",
            "telegram": "Telegram",
            "form": "Қолдау қызметіне жазу",
            "holders": "Банк картасы мен шоттар",
            "tonhub": "Tonhub"
        },
        "telegram": "Telegram арнамызға жазылыңыз",
        "rateApp": "Қолданбаны бағалау",
        "deleteAccount": "Аккаунтты жою",
        "theme": "Тақырып",
        "searchEngine": "Іздеу жүйесі",
        "deleteWallet": "Әмиянды жою",
        "deleteWalletWithName": "«{{name}}» әмиянын жою",
        "disconnectWallet": "Әмиянды ажырату",
        "disconnectWalletWithName": "«{{name}}» әмиянын ажырату",
        "language": "Тіл"
    },
    "walletImportSelector": {
        "description": "Қалпына келтіру тіркесін енгізіңіз немесе Ledger құрылғысын қауіпсіз жалғаңыз",
        "title": "Әмиянды импорттау",
        "seed": "Қалпына келтіру тіркесінің сөздерін енгізіңіз"
    },
    "ledgerOnboarding": {
        "title": "Қауіпсіздікті баптау",
        "description": "Ledger құрылғысын жалғамас бұрын қауіпсіздік баптауын аяқтау үшін қосымша әмиян жасаймыз",
        "button": "Әмиян жасау"
    },
    "theme": {
        "title": "Тақырып",
        "light": "Ашық",
        "dark": "Қараңғы",
        "system": "Жүйедегідей"
    },
    "wallet": {
        "sync": "Әмиян деректері жүктелуде",
        "balanceTitle": "Gram балансы",
        "owner": "Иесі",
        "mainAccount": "Негізгі шот",
        "actions": {
            "receive": "Алу",
            "send": "Жіберу",
            "buy": "Сатып алу",
            "swap": "Айырбастау",
            "deposit": "Толықтыру",
            "payments": "Төлемдер",
            "scan": "Сканерлеу"
        },
        "empty": {
            "message": "Әзірге транзакция жоқ",
            "receive": "GRAM алу",
            "description": "Алғашқы транзакцияңызды жасаңыз"
        },
        "pendingTransactions": "Күтудегі транзакциялар"
    },
    "transactions": {
        "title": "Транзакциялар",
        "history": "Тарих",
        "filter": {
            "holders": "Карталар",
            "ton": "Әмиян транзакциялары",
            "any": "Барлығы",
            "type": "Түрі",
            "accounts": "Шығындар"
        }
    },
    "tx": {
        "sending": "Жіберілуде",
        "sent": "Жіберілді",
        "received": "Алынды",
        "bounced": "Кері қайтты",
        "tokenTransfer": "Токен аударымы",
        "airdrop": "Аирдроп",
        "tokenMint": "Токен шығару",
        "failed": "Орындалмады",
        "timeout": "Күту уақыты аяқталды",
        "batch": "Транзакциялар топтамасы"
    },
    "txPreview": {
        "sendAgain": "Қайта жіберу",
        "blockchainFee": "Желі комиссиясы",
        "blockchainFeeDescription": "Бұл комиссия GAS деп те аталады. Ол транзакцияны блокчейнде өңдеу үшін қажет. GAS мөлшері валидаторлардың транзакцияны блокқа қосу үшін атқаратын жұмыс көлеміне байланысты."
    },
    "receive": {
        "title": "Алу",
        "subtitleTon": "Бұл мекенжайға тек TON желісіндегі Gram мен токендерді жіберіңіз. Әйтпесе қаражатыңыздан айырылып қалуыңыз мүмкін.",
        "subtitleSolana": "Бұл мекенжайға тек Solana желісіндегі SOL мен SPL токендерін жіберіңіз. Әйтпесе қаражатыңыздан айырылып қалуыңыз мүмкін.",
        "share": {
            "title": "Tonhub мекенжайым",
            "button": "Деректемелерді бөлісу",
            "error": "Мекенжайды бөлісу мүмкін болмады. Қайталап көріңіз немесе қолдау қызметіне хабарласыңыз"
        },
        "holdersJettonWarning": "Бұл мекенжайға тек {{symbol}} жіберіңіз. Басқа токен жіберсеңіз, одан айырыласыз.",
        "assets": "Токендер мен шоттар",
        "fromExchange": "Биржадан толықтыру",
        "fromAnotherWallet": "Басқа әмияннан толықтыру",
        "otherCoins": "Басқа токендер",
        "deposit": "Қай шотқа"
    },
    "transfer": {
        "title": "Жіберу",
        "titleAction": "Әрекет",
        "confirm": "Жалғастыруды қалайтыныңызға сенімдісіз бе?",
        "error": {
            "invalidAddress": "Мекенжай қате",
            "invalidAddressMessage": "Алушының мекенжайын тексеріңіз",
            "invalidAmount": "Сома қате",
            "invalidDomain": "Домен қате",
            "invalidDomainString": "Кемінде 4, ең көбі 126 таңба енгізіңіз. Латын әріптерін (a-z), сандарды (0-9) және дефисті (-) қолдануға болады. Дефисті басына не соңына қоюға болмайды.",
            "sendingToYourself": "Өзіңізге монета жібере алмайсыз",
            "zeroCoins": "Өкінішке қарай, нөл монета жіберу мүмкін емес",
            "zeroCoinsAlert": "Нөл монета жібермекшісіз",
            "notEnoughCoins": "Балансыңыздағы қаражат жеткіліксіз",
            "addressIsForTestnet": "Бұл сынақ желісінің мекенжайы",
            "addressCantReceive": "Бұл мекенжай монета қабылдай алмайды",
            "addressIsNotActive": "Бұл әмиянда транзакция тарихы жоқ",
            "addressIsNotActiveDescription": "Демек, бұл әмиян мекенжайынан транзакция жасалмаған",
            "invalidTransaction": "Транзакция жарамсыз",
            "invalidTransactionMessage": "Транзакция деректерін тексеріңіз",
            "memoRequired": "Қаражатты жоғалтпау үшін memo/тег қосыңыз",
            "holdersMemoRequired": "Түсініктеме/MEMO",
            "memoChange": "Memo/тег мәнін «{{memo}}» деп өзгерту",
            "statusUnknown": "Транзакция күйі белгісіз. Екі рет төлемеу үшін қайталап көрмес бұрын әмияныңыздың тарихын тексеріңіз.",
            "gaslessFailed": "Транзакция жіберілмеді",
            "gaslessFailedMessage": "Қайталап көріңіз немесе қолдау қызметіне хабарласыңыз",
            "gaslessFailedEstimate": "Комиссияларды есептеу мүмкін болмады. Кейінірек қайталап көруге немесе қолдау қызметіне хабарласуға болады",
            "gaslessCooldown": "Газ ақысын токенмен бірнеше минутта бір рет қана төлеуге болады. Күтіңіз немесе транзакция ақысын GRAM арқылы төлеңіз.",
            "gaslessCooldownTitle": "Келесі транзакцияға дейін бірнеше минут күтіңіз",
            "gaslessCooldownWait": "Күтемін",
            "gaslessCooldownPayTon": "Газ ақысын GRAM арқылы төлеу",
            "gaslessNotEnoughFunds": "Қаражат жеткіліксіз",
            "gaslessNotEnoughFundsMessage": "Газ ақысы бөлек төленбейтін аударым сомасы комиссиямен қоса балансыңыздан асады. Азырақ жіберіп көріңіз немесе қолдау қызметіне хабарласыңыз",
            "gaslessTryLater": "Кейінірек қайталап көріңіз",
            "gaslessTryLaterMessage": "Кейінірек қайталап көруге немесе қолдау қызметіне хабарласуға болады",
            "gaslessNotEnoughCoins": "Жіберу комиссиясы — {{fee}}, {{missing}} жетпейді",
            "notEnoughJettons": "{{symbol}} жеткіліксіз",
            "jettonChange": "Алушы тек {{symbol}} аударымдарын қабылдайды. Алушыны немесе аударым валютасын өзгертіңіз",
            "ledgerErrorConnectionTitle": "Ledger қосылмаған",
            "ledgerErrorConnectionMessage": "Ledger құрылғысын жалғап, қайталап көріңіз",
            "notEnoughGasTitle": "Газ ақысына GRAM жеткіліксіз",
            "notEnoughGasMessage": "Әмияныңызды GRAM арқылы толықтырып (тағы кемінде {{diff}} GRAM қажет), қайталап көріңіз"
        },
        "changeJetton": "{{symbol}} валютасына ауысу",
        "sendAll": "Макс.",
        "scanQR": "QR кодты сканерлеу",
        "sendTo": "Кімге жіберу",
        "fee": "Блокчейн комиссиясы: {{fee}}",
        "feeEmpty": "Комиссиялар кейін есептеледі",
        "feeTitle": "Блокчейн комиссиялары",
        "feeTotalTitle": "Жалпы блокчейн комиссиясы",
        "purpose": "Транзакция мақсаты",
        "comment": "Хабарлама (міндетті емес)",
        "commentDescription": "Бұл хабарлама блокчейнде бәріне көрінеді",
        "commentRequired": "Жібермес бұрын memo/тегті тексеріңіз",
        "commentLabel": "Хабарлама",
        "checkComment": "Жібермес бұрын тексеріңіз",
        "confirmTitle": "Транзакцияны растау",
        "confirmManyTitle": "{{count}} транзакцияны растау",
        "unknown": "Белгісіз операция",
        "moreDetails": "Толығырақ",
        "gasFee": "Газ ақысы",
        "contact": "Контактіңіз",
        "firstTime": "Алғаш рет жіберіп отырсыз",
        "requestsToSign": "{{app}} қол қоюыңызды сұрайды",
        "smartContract": "Смарт-келісімшарт операциясы",
        "txsSummary": "Барлығы",
        "txsTotal": "Жалпы сома",
        "gasDetails": "Газ ақысы туралы",
        "jettonGas": "Токен жіберуге қажет газ",
        "unusualJettonsGas": "Газ ақысы әдеттегіден жоғары",
        "unusualJettonsGasTitle": "Токен жіберу ақысы — {{amount}} GRAM",
        "unusualJettonsGasMessage": "Токен транзакциясының комиссиясы (газ ақысы) әдеттегіден жоғары",
        "addressNotActive": "Бұл әмияннан әлі транзакция жіберілмеген",
        "wrongJettonTitle": "Токен қате",
        "wrongJettonMessage": "Өзіңізде жоқ токенді жібермекшісіз",
        "notEnoughJettonsTitle": "Токен жеткіліксіз",
        "notEnoughJettonsMessage": "Қолыңыздағыдан көп токен жібермекшісіз",
        "aboutFees": "Комиссиялар туралы",
        "aboutFeesDescription": "Блокчейндегі транзакция комиссиясы желі жүктемесіне, транзакция көлеміне, газ бағасына, блокчейн баптауларына және басқа факторларға байланысты. Транзакцияларды өңдеуге сұраныс артқан сайын немесе транзакция (хабарлама/түсініктеме) көлемі ұлғайған сайын комиссия өседі.",
        "gaslessTransferSwitch": "Газ ақысын {{symbol}} арқылы төлеу",
        "solana": {
            "error": {
                "title": "Solana транзакциясының қатесі",
                "networkRequestFailed": "Желі қатесі. Кейінірек қайталап көруге немесе қолдау қызметіне хабарласуға болады",
                "connectionTimeout": "Қосылу уақыты аяқталды. Кейінірек қайталап көруге немесе қолдау қызметіне хабарласуға болады",
                "connectionRefused": "Қосылу қабылданбады. Кейінірек қайталап көруге немесе қолдау қызметіне хабарласуға болады",
                "connectionReset": "Байланыс үзілді. Кейінірек қайталап көруге немесе қолдау қызметіне хабарласуға болады",
                "insufficientLamports": "SOL жеткіліксіз",
                "insufficientLamportsWithAmount": "SOL жеткіліксіз, тағы {{amount}} қажет",
                "insufficientTokenFunds": "Токен жеткіліксіз",
                "rateLimited": "Қазір сұраныс жоғары. Кейінірек қайталап көруге немесе қолдау қызметіне хабарласуға болады",
                "signingFailed": "Транзакцияға қол қойылмады",
                "insufficientFundsForRentTitle": "Баланс ең төменгі сомадан аз",
                "insufficientFundsForRent": "{{address}} мекенжайына жіберуге SOL жеткіліксіз. Болжамды ең төменгі баланс: {{amount}}",
                "blockhashExpired": "Транзакция мерзімі өтті. Қайталап көріңіз",
                "accountNotFound": "Алушының шоты табылмады",
                "accountNotInitialized": "Алушының шоты блокчейнде әлі іске қосылмаған",
                "insufficientFundsForFee": "Транзакция ақысына SOL жеткіліксіз",
                "customProgramError": "Бағдарлама қатесі (коды: {{code}})",
                "transactionTooLarge": "Транзакция көлемі тым үлкен",
                "duplicateTransaction": "Бұл транзакция өңделіп қойған",
                "simulationFailed": "Транзакцияны модельдеу сәтсіз аяқталды",
                "unknownError": "Белгісіз қате шықты"
            }
        }
    },
    "auth": {
        "phoneVerify": "Телефонды растау",
        "phoneNumber": "Телефон нөмірі",
        "phoneTitle": "Нөміріңіз",
        "phoneSubtitle": "Нөміріңізді растау үшін\nкод жібереміз.",
        "codeTitle": "Кодты енгізіңіз",
        "codeSubtitle": "Растау кодын мына нөмірге жібердік: ",
        "codeHint": "Код",
        "title": "{{name}} жүйесіне кіру",
        "message": "{{wallet}} әмиян шотыңызға қосылуды сұрайды",
        "hint": "Қолданбаға қаражат аударылмайды әрі монеталарыңызға қол жеткізу құқығы берілмейді.",
        "action": "Рұқсат беру",
        "expired": "Кіру сұрауының мерзімі өткен",
        "failed": "Кіру мүмкін болмады",
        "completed": "Кіру сұрауы орындалып қойған",
        "authorized": "Рұқсат сұрауы мақұлданды",
        "authorizedDescription": "Енді қолданбаға орала аласыз.",
        "noExtensions": "Әзірге кеңейтім жоқ",
        "noApps": "Әзірге қосылған қолданба жоқ",
        "name": "Қосылған қолданбалар",
        "yourWallet": "Әмияныңыз",
        "revoke": {
            "title": "Қол жеткізу рұқсатын қайтарып алуды қалайтыныңызға сенімдісіз бе?",
            "message": "Әмиян мен қолданба арасындағы байланыс үзіледі, бірақ кез келген уақытта қайта қосылып көре аласыз.",
            "action": "Рұқсатты қайтарып алу"
        },
        "apps": {
            "title": "Сенімді қолданбалар",
            "delete": {
                "title": "Бұл кеңейтімді жоясыз ба?",
                "message": "Әмиян мен кеңейтім арасындағы байланыс үзіледі, бірақ кез келген уақытта қайта қосылып көре аласыз."
            },
            "description": "Мұнда сіз рұқсат берген қолданбалар мен кеңейтімдер көрсетіледі. Кез келген қолданбаның не кеңейтімнің рұқсатын кез келген уақытта қайтарып ала аласыз.",
            "installExtension": "Осы қолданбаның кеңейтімін орнатып, ашыңыз",
            "moreWallets": "Басқа әмияндар ({{count}})",
            "connectionSecureDescription": "Қолданбаға қаражат аударылмайды әрі монеталарыңызға қол жеткізу құқығы берілмейді",
            "invalidManifest": "Қолданба манифесінің қатесі",
            "invalidManifestDescription": "Қолданба әмияныңызға қосыла алмады. Қолданбаның қолдау қызметіне хабарласыңыз.",
            "authorized": "{{name}} әмияныңызға қосылды"
        },
        "consent": "«Жалғастыру» түймесін басу арқылы мына құжаттармен келісесіз:"
    },
    "install": {
        "title": "Қосылу сұрауы",
        "message": "<strong>{{name}}</strong> аккаунтыңызға қосылғысы келеді",
        "action": "Орнату"
    },
    "sign": {
        "title": "Қол қою сұрауы",
        "message": "Хабарламаға қол қою сұралды",
        "hint": "Қолданбаға қаражат аударылмайды және оған монеталарыңызға кіруге рұқсат берілмейді.",
        "action": "Қол қою",
        "binary": "Екілік деректері бар хабарлама",
        "binaryData": "Екілік деректер",
        "cellSchema": "Ұяшық схемасы",
        "cellData": "Ұяшық деректері"
    },
    "migrate": {
        "title": "Ескі әмияндарды көшіру",
        "subtitle": "Ескірген әмияндарды пайдаланған болсаңыз, ескі мекенжайларыңыздағы барлық қаражатты автоматты түрде аудара аласыз.",
        "inProgress": "Ескі әмияндар көшірілуде…",
        "transfer": "{{address}} мекенжайынан монеталар аударылуда",
        "check": "{{address}} мекенжайы тексерілуде",
        "keyStoreTitle": "Жаңа қорғау әдісіне көшу",
        "keyStoreSubtitle": "Кілттеріңіз әрдайым қауіпсіз болуы үшін оларды қорғау әдісін жаңарттық. Кілттерді жаңа қорғалған қоймаға көшіруге рұқсатыңыз қажет.",
        "failed": "Көшіру мүмкін болмады"
    },
    "qr": {
        "title": "Камераны QR кодқа бағыттаңыз",
        "requestingPermission": "Камераны пайдалануға рұқсат сұралуда…",
        "noPermission": "QR кодтарды сканерлеу үшін камераны пайдалануға рұқсат беріңіз",
        "requestPermission": "Баптауларды ашу",
        "failedToReadFromImage": "Суреттегі QR код оқылмады",
        "galleryPermissionTitle": "Рұқсат қажет",
        "galleryPermissionMessage": "Суреттердегі QR кодтарды сканерлеу үшін қолданбаға галереяға кіру рұқсаты қажет"
    },
    "products": {
        "addNew": "Жаңа өнім қосу",
        "tonConnect": {
            "errors": {
                "connection": "Қосылу қатесі",
                "invalidKey": "dApp кілті жарамсыз",
                "invalidSession": "Сеанс жарамсыз",
                "invalidTestnetFlag": "Желі жарамсыз",
                "alreadyCompleted": "Сұрау орындалып қойған",
                "unknown": "Белгісіз қате шықты. Қайталап көріңіз немесе қолдау қызметіне хабарласыңыз"
            },
            "successAuth": "Қосылды"
        },
        "savings": "Жинақ",
        "accounts": "Токендер",
        "services": "Кеңейтімдер",
        "oldWallets": {
            "title": "Ескі әмияндар",
            "subtitle": "Ескі әмияндарды көшіру үшін басыңыз"
        },
        "transactionRequest": {
            "title": "Транзакция сұралды",
            "subtitle": "Сұрауды көру үшін басыңыз",
            "groupTitle": "Транзакция сұраулары",
            "wrongNetwork": "Желі қате",
            "wrongFrom": "Жіберуші қате",
            "invalidFrom": "Жіберушінің мекенжайы қате",
            "noConnection": "Қолданба қосылмаған",
            "expired": "Сұрау мерзімі өтті",
            "invalidRequest": "Сұрау жарамсыз",
            "failedToReport": "Транзакция жіберілді, бірақ Tonhub бұл туралы қолданбаға хабарлай алмады.",
            "failedToReportCanceled": "Tonhub нәтижені қолданбаға жібере алмады."
        },
        "signatureRequest": {
            "title": "Қол қою сұралды",
            "subtitle": "Сұрауды көру үшін басыңыз"
        },
        "staking": {
            "stakedUsde": "Стейкингтегі USDe",
            "earnings": "Табыс",
            "title": "Gram (бұрынғы TON) стейкингі",
            "usdeTitle": "USDe стейкингі",
            "balance": "Стейкинг балансы",
            "subtitle": {
                "join": "{{tokenName}} арқылы {{apy}}%-ға дейін табыс табыңыз",
                "joined": "{{apy}}%-ға дейін табыс табыңыз",
                "rewards": "Болжамды пайыз",
                "apy": "Салымның APY көрсеткіші: ~13,3",
                "devPromo": "Сынақ монеталарын көбейтіңіз"
            },
            "pools": {
                "title": "Стейкинг пулдары",
                "active": "Белсенді",
                "best": "Үздік",
                "alternatives": "Балама",
                "private": "Жабық пулдар",
                "restrictedTitle": "Пулға кіру шектелген",
                "restrictedMessage": "Бұл стейкинг пулы тек Whales Club мүшелеріне қолжетімді",
                "viewClub": "Whales Club туралы көру",
                "nominators": "Номинаторлар",
                "nominatorsDescription": "Баршаға",
                "club": "Клуб",
                "clubDescription": "Whales Club мүшелеріне",
                "team": "Команда",
                "teamDescription": "Ton Whales командасы мен Whales Club үздік 15 мүшесіне",
                "joinClub": "Қосылу",
                "joinTeam": "Қосылу",
                "clubBanner": "Клубымызға қосылыңыз",
                "clubBannerLearnMore": "Клубымыз туралы",
                "clubBannerDescription": "Whales Club мүшелерімізге",
                "teamBanner": "Командамызға қосылыңыз",
                "teamBannerLearnMore": "Командамыз туралы",
                "teamBannerDescription": "Командамыз бен Whales Club үздік 15 мүшесіне",
                "epnPartners": "ePN серіктестері",
                "epnPartnersDescription": "200 000-нан астам веб-шеберге қосылыңыз",
                "moreAboutEPN": "Ақпарат",
                "lockups": "Бұғатталған активтер пулы",
                "lockupsDescription": "Көп мөлшерде бұғатталған TON иелеріне қосымша табыс табуға мүмкіндік береді",
                "tonkeeper": "Tonkeeper",
                "tonkeeperDescription": "TON желісіндегі ыңғайлы мобильді әмиян",
                "liquid": "Өтімді стейкинг",
                "liquidDescription": "Стейкингке GRAM жіберіп, орнына wsTON токендерін алыңыз",
                "rateTitle": "Айырбас бағамы",
                "liquidUsde": "USDe өтімді стейкингі",
                "liquidUsdeDescription": "Стейкингке USDe жіберіп, орнына tsUSDe токендерін алыңыз",
                "ethenaPoints": "Көбірек сыйақы алыңыз",
                "ethenaPointsDescription": "Стейкинг сыйақысын арттыру үшін тексеруден өтіңіз"
            },
            "transfer": {
                "stakingWarning": "Кез келген уақытта қалаған соманы стейкингке салып, жаңа салым аша аласыз немесе бар салымды толықтыра аласыз. Ең аз сома: {{minAmount}}",
                "depositStakeTitle": "Стейкинг",
                "depositStakeConfirmTitle": "Стейкингті растау",
                "withdrawStakeTitle": "Қаражат шығару сұрауы",
                "withdrawStakeConfirmTitle": "Шығаруды растау",
                "topUpTitle": "Толықтыру",
                "topUpConfirmTitle": "Толықтыруды растау",
                "notEnoughStaked": "Өкінішке қарай, стейкингтегі монеталарыңыз жеткіліксіз",
                "confirmWithdraw": "Шығаруға сұрау жіберу",
                "confirmWithdrawReady": "Қазір шығару",
                "restrictedTitle": "Бұл стейкинг пулына кіру шектелген",
                "restrictedMessage": "Әмиян мекенжайы рұқсат тізімінде болмаса, қаражатыңыз стейкингке қатыспайды. Ол шығарылғанша пул балансында қалады",
                "notEnoughCoinsFee": "Әмияныңызда комиссия төлеуге GRAM жеткіліксіз. Стейкинг балансында емес, негізгі балансыңызда {{amount}} GRAM-нан артық қаражат болуы керек.",
                "notEnoughCoins": "Стейкинг балансын толықтыруға әмиянда қаражат жеткіліксіз",
                "ledgerSignText": "Стейкинг: {{action}}"
            },
            "nextCycle": "Келесі кезең",
            "cycleNote": "Барлық транзакция кезең аяқталған соң күшіне енеді",
            "cycleNoteWithdraw": "Сұрауыңыз кезең аяқталған соң орындалады. Қаражат шығаруды қайта растау қажет.",
            "buttonTitle": "стейкингке салу",
            "balanceTitle": "Стейкинг балансы",
            "actions": {
                "deposit": "Қаражат салу",
                "top_up": "Толықтыру",
                "withdraw": "Шығару",
                "calc": "Есептеу",
                "swap": "Бірден айырбастау"
            },
            "join": {
                "title": "TON валидаторы болыңыз",
                "message": "Стейкинг бүкіл TON экожүйесіне пайдалы. Желі қауіпсіздігіне үлес қосып, сыйақы ала аласыз",
                "buttonTitle": "Табыс табуды бастау",
                "moreAbout": "Ton Whales стейкинг пулы туралы толығырақ",
                "earn": "Ең жоғары табыс",
                "onYourTons": "GRAM қаражатыңыздан",
                "apy": "13,3%",
                "yearly": "APY",
                "cycle": "Әр 36 сағат сайын стейкинг сыйақысын алыңыз",
                "ownership": "Стейкингке салған GRAM өзіңізге тиесілі болып қалады",
                "withdraw": "Кез келген уақытта шығарып, толықтырыңыз",
                "successTitle": "{{amount}} GRAM стейкингке салынды",
                "successEtimation": "Болжамды жылдық табысыңыз — {{amount}} GRAM (${{price}}).",
                "successNote": "Стейкингке салған GRAM келесі кезең басталғанда іске қосылады."
            },
            "pool": {
                "balance": "Стейкингке салынған жалпы сома",
                "members": "Номинаторлар",
                "profitability": "Табыстылық"
            },
            "empty": {
                "message": "Әзірге транзакция жоқ"
            },
            "pending": "күтуде",
            "withdrawStatus": {
                "pending": "Шығару күтілуде",
                "ready": "Шығаруға дайын",
                "withdrawNow": "Қазір шығару үшін басыңыз"
            },
            "depositStatus": {
                "pending": "Толықтыру күтілуде"
            },
            "withdraw": "Шығару",
            "sync": "Стейкинг деректері жүктелуде",
            "unstake": {
                "title": "Қаражат шығару туралы өтінім беруді қалайтыныңызға сенімдісіз бе?",
                "message": "Ескеріңіз: шығаруға сұрау жіберсеңіз, әлі есепке алынбаған барлық салым да қайтарылады."
            },
            "unstakeLiquid": {
                "title": "wsTON шығару",
                "message": "Кезең аяқталған соң қаражатты тікелей шығара аласыз немесе wsTON активін бірден GRAM активіне айырбастай аласыз. Айырбастау алаңы: "
            },
            "unstakeLiquidUsde": {
                "title": "tsUSDe шығару",
                "message": "Бұғаттау мерзімі аяқталған бойда (стейкингтен шығаруға алғаш өтінім бергеннен кейін 7 күн өткенде) қаражатты шығара аласыз. tsUSDe токенін бірден USDe токеніне айырбастауға болатын платформа: "
            },
            "learnMore": "Ақпарат",
            "moreInfo": "Толығырақ",
            "calc": {
                "yearly": "Жылдық сыйақы",
                "monthly": "Айлық сыйақы",
                "daily": "Күндік сыйақы",
                "note": "Барлық комиссия ескерілген",
                "text": "Табыс калькуляторы",
                "yearlyTopUp": "Толықтырғаннан кейінгі пайда",
                "yearlyTotal": "Бір жылдағы жалпы сыйақы",
                "yearlyCurrent": "Қазіргі пайда (бір жылда)",
                "topUpTitle": "Жылдық сыйақыңыз",
                "goToTopUp": "Толықтыруға өту"
            },
            "info": {
                "rate": "13,3%-ға дейін",
                "rateTitle": "APY",
                "frequency": "Әр 36 сағат сайын",
                "frequencyTitle": "Сыйақы төлеу жиілігі",
                "minDeposit": "Ең төменгі салым",
                "poolFee": "3,3%",
                "poolFeeTitle": "Пул комиссиясы",
                "depositFee": "Толықтыру комиссиясы",
                "withdrawFee": "Шығару комиссиясы",
                "withdrawRequestFee": "Шығару сұрауының комиссиясы",
                "withdrawCompleteFee": "Шығаруды аяқтау сұрауының комиссиясы",
                "depositFeeDescription": "GRAM салу комиссиясы. Пайдаланылмаған сома әмияныңызға қайтарылады.",
                "withdrawFeeDescription": "Шығару операцияларының ақысын өтеуге аударылатын GRAM сомасы. Пайдаланылмаған бөлігі әмияныңызға қайтарылады",
                "withdrawCompleteDescription": "Шығаруды аяқтау операцияларының ақысын өтеуге аударылатын GRAM сомасы. Пайдаланылмаған бөлігі әмияныңызға қайтарылады",
                "blockchainFee": "Блокчейн комиссиясы",
                "cooldownTitle": "Жеңілдетілген кезең",
                "cooldownActive": "Белсенді",
                "cooldownInactive": "Белсенді емес",
                "cooldownDescription": "Бұл кезеңде барлық транзакция бірден күшіне енеді",
                "cooldownAlert": "Әр стейкинг циклі жеңілдетілген кезеңнен басталады. Осы уақытта циклдің аяқталуын күтпей, бірден қаражат шығаруға немесе баланс толықтыруға болады. Шығару үшін екінші транзакция қажет емес, сондықтан шығару комиссиясы екі есе азаяды. Екі пулда да жеңілдетілген кезең жүріп жатса, цикл табысын жоғалтпай қаражатты бір пулдан екіншісіне аудара аласыз",
                "lockedAlert": "Стейкинг кезеңінде шығару мен толықтыру сұраулары күтуде болады. Барлық транзакция кезең аяқталған соң күшіне енеді"
            },
            "minAmountWarning": "Ең төменгі сома — {{minAmount}} GRAM",
            "tryAgainLater": "Кейінірек қайталап көріңіз",
            "banner": {
                "estimatedEarnings": "Болжамды жылдық табысыңыз {{amount}} GRAM ({{price}}) сомасына азаяды",
                "estimatedEarningsDev": "Болжамды жылдық табысыңыз азаяды",
                "message": "Стейкингті тоқтатуды қалайтыныңызға сенімдісіз бе?"
            },
            "activePools": "Белсенді пулдар",
            "analytics": {
                "operations": "Операциялар",
                "operationsDescription": "Толықтыру және шығару",
                "analyticsTitle": "Талдау",
                "analyticsSubtitle": "Жалпы пайда",
                "labels": {
                    "week": "1 апта",
                    "month": "1 ай",
                    "year": "1 жыл",
                    "allTime": "Барлығы"
                }
            }
        },
        "holders": {
            "title": "Банк шоты",
            "loadingLongerTitle": "Байланыс ақаулары",
            "loadingLonger": "Интернет байланысын тексеріп, бетті қайта жүктеңіз. Мәселе шешілмесе, қолдау қызметіне хабарласыңыз",
            "accounts": {
                "title": "Шығындар",
                "prepaidTitle": "Алдын ала төленетін карталар",
                "account": "Шот",
                "basicAccount": "Шығын шоты",
                "proAccount": "Pro шоты",
                "noCards": "Карта жоқ",
                "prepaidCard": "Tonhub Prepaid *{{lastFourDigits}}",
                "prepaidCardDescription": "Күнделікті қолдануға арналған, толықтыруға болатын карта",
                "hiddenCards": "Жасырылған карталар",
                "hiddenAccounts": "Жасырылған шоттар",
                "primaryName": "Негізгі шот",
                "paymentName": "Шығын шоты {{accountIndex}}",
                "vestingName": "Сенімгерлік шоты {{accountIndex}}",
                "vestingPrimaryName": "Сенімгерлік шоты",
                "topUp": "Шотты толықтыру",
                "addNew": "Жаңа шот қосу",
                "network": "{{networkName}} желісі"
            },
            "physicalCard": {
                "supportMessage": "Сәлеметсіз бе! Holders пластик картамды жеткізу туралы сұрағым бар."
            },
            "pageTitles": {
                "general": "Tonhub карталары",
                "card": "Tonhub картасы",
                "cardDetails": "Карта деректемелері",
                "cardCredentials": "Карта деректемелері",
                "cardLimits": "{{cardNumber}} картасының лимиттері",
                "cardLimitsDefault": "Карта лимиттері",
                "cardDeposit": "GRAM арқылы толықтыру",
                "transfer": "Аударым",
                "cardSmartContract": "Картаның смарт-келісімшарты",
                "setUpCard": "Картаны баптау",
                "pin": "PIN кодты өзгерту"
            },
            "card": {
                "card": "Карта",
                "cards": "Holders карталары",
                "title": "Tonhub картасы {{cardNumber}}",
                "defaultSubtitle": "Барлық жерде картамен USDT немесе GRAM арқылы төлеңіз",
                "defaultTitle": "Tonhub картасы",
                "eurSubtitle": "Tonhub EUR",
                "type": {
                    "physical": "Пластик карта",
                    "virtual": "Виртуалды"
                },
                "notifications": {
                    "type": {
                        "card_ready": "Карта іске қосылды",
                        "deposit": "Картаны толықтыру",
                        "charge": "Төлем",
                        "charge_failed": "Төлем",
                        "limits_change": {
                            "pending": "Лимиттер өзгертілуде",
                            "completed": "Лимиттер өзгертілді"
                        },
                        "card_withdraw": "Әмиянға аудару",
                        "contract_closed": "Келісімшарт жабылды",
                        "card_block": "Карта бұғатталды",
                        "card_freeze": "Карта уақытша тоқтатылды",
                        "card_unfreeze": "Карта қайта іске қосылды",
                        "card_paid": "Банк картасын шығару"
                    },
                    "category": {
                        "deposit": "Толықтыру",
                        "card_withdraw": "Аударым",
                        "charge": "Сатып алулар",
                        "charge_failed": "Сатып алулар",
                        "other": "Басқа"
                    },
                    "status": {
                        "charge_failed": {
                            "limit": {
                                "onetime": "Орындалмады (бір транзакция лимитінен асты)",
                                "daily": "Орындалмады (күндік лимиттен асты)",
                                "monthly": "Орындалмады (айлық лимиттен асты)"
                            },
                            "failed": "Орындалмады"
                        },
                        "completed": "Орындалды"
                    }
                }
            },
            "confirm": {
                "title": "Осы экранды жабуды қалайтыныңызға сенімдісіз бе?",
                "message": "Барлық өзгерісіңіз жойылады"
            },
            "enroll": {
                "poweredBy": "TON негізінде, Holders қолдауымен",
                "description_1": "Смарт-келісімшартты тек сіз басқарасыз",
                "description_2": "Қаражатыңызға сізден басқа ешкім қол жеткізе алмайды",
                "description_3": "Ақшаңыздың шын иесі өзіңізсіз",
                "moreInfo": "Holders туралы толығырақ",
                "buttonSub": "KYC тексерісі мен карта шығару шамамен 5 минут алады",
                "failed": {
                    "title": "Авторизациядан өту мүмкін болмады",
                    "noAppData": "Қолданба деректері жоқ",
                    "noDomainKey": "Домен кілті жоқ",
                    "createDomainKey": "Домен кілтін жасағанда",
                    "fetchToken": "Токенді алғанда",
                    "createSignature": "Қолтаңба жасағанда"
                },
                "ledger": {
                    "confirmTitle": "Ledger арқылы жалғастыру",
                    "confirmMessage": "Рұқсатқа қол қойып, әмиян мекенжайын растаңыз"
                }
            },
            "otpBanner": {
                "title": "Жаңа төлем сұрауы",
                "accept": "Қабылдау",
                "decline": "Қабылдамау",
                "expired": "Мерзімі өткен"
            },
            "banner": {
                "fewMore": "Тағы бірнеше қадам қалды",
                "ready": "Тексеру аяқталды! Картаңыз дайын!",
                "readyAction": "Қазір алу",
                "emailAction": "Электрондық поштаңызды растаңыз",
                "kycAction": "Жеке басыңызды растаңыз",
                "failedAction": "Тексеруден өту мүмкін болмады",
                "dogsTitle": "Енді DOGS қолдауы бар",
                "dogsSubtitle": "Картаңызды DOGS арқылы оңай толықтырыңыз"
            },
            "dogsbanner": {
                "subtitle": "Картаңызды DOGS стилінде безендіріп, қосымша мүмкіндіктермен бүкіл әлемде төлем жасаңыз.",
                "action": "Картаны өзіңізге бейімдеңіз"
            },
            "transaction": {
                "type": {
                    "cardReady": "Карта іске қосылды",
                    "accountReady": "Шот іске қосылды",
                    "deposit": "Шотты толықтыру",
                    "prepaidTopUp": "Алдын ала төленетін картаны толықтыру",
                    "payment": "Төлем",
                    "decline": "Қабылдамау",
                    "refund": "Ақшаны қайтару",
                    "limitsChanging": "Лимиттер өзгертілуде",
                    "limitsChanged": "Лимиттер өзгертілді",
                    "cardWithdraw": "Әмиянға аудару",
                    "contractClosed": "Келісімшарт жабылды",
                    "cardBlock": "Карта бұғатталды",
                    "cardFreeze": "Карта уақытша тоқтатылды",
                    "cardUnfreeze": "Карта қайта іске қосылды",
                    "cardPaid": "Банк картасын шығару",
                    "unknown": "Белгісіз"
                },
                "rejectReason": {
                    "approve": "дерек жоқ",
                    "generic": "Мәселе туындаған сияқты. Қайталап көріңіз. Қате қайталанса, қолдау қызметіне хабарласыңыз",
                    "fraud_or_ban": "Мәселе туындаған сияқты. Қайталап көріңіз. Қате қайталанса, қолдау қызметіне хабарласыңыз",
                    "not_able_to_trace_back_to_original_transaction": "Мәселе туындаған сияқты. Қайталап көріңіз. Қате қайталанса, қолдау қызметіне хабарласыңыз",
                    "do_not_honour": "Бұл сатушы үшін операцияны орындай алмаймыз",
                    "card_not_effective": "Картаңыз бұғатталғандықтан транзакция қабылданбады. Жалғастыру үшін мобильді қолданбада картаны бұғаттан шығарыңыз немесе қолдау қызметіне хабарласыңыз",
                    "expired_card": "Картаңыздың мерзімі аяқталды. Мобильді қолданбада жаңа картаға тапсырыс беріңіз",
                    "incorrect_pin": "PIN кодта мәселе бар сияқты. Деректерді тексеріп, қайталап көріңіз. Мәселе шешілмесе, қолдау қызметіне хабарласыңыз",
                    "cvc2_or_cvv2_incorrect": "CVV қате. Картаның артындағы үш таңбалы кодты тексеріп, қайталап көріңіз",
                    "incorrect_expiry_date": "Жарамдылық мерзімі қате енгізілген. Картадағы немесе мобильді қолданбадағы мерзімді тексеріп, қайталап көріңіз",
                    "invalid_card_number": "Карта нөмірі қате енгізілген. Картадағы немесе мобильді қолданбадағы нөмірді тексеріп, қайталап көріңіз",
                    "blocked_merchant_country_code": "Бұл елде картаңызбен транзакция жасауға болмайды",
                    "insufficient_funds": "Бұл транзакцияға шотыңыздағы қаражат жеткіліксіз. Шотты толықтырып, қайталап көріңіз",
                    "exceeds_contactless_payments_daily_limit": "Транзакция қабылданбады: күндік шығын лимитінен асты. Қолдау қызметіне хабарласыңыз немесе ертең қайталап көріңіз",
                    "exceeds_contactless_payments_monthly_limit": "Транзакция қабылданбады: айлық шығын лимитінен асты. Қолдау қызметіне хабарласыңыз немесе кейінірек қайталап көріңіз",
                    "exceeds_contactless_payments_transaction_limit": "Транзакция қабылданбады: бір транзакцияның ең жоғары сомасынан асты. Қолдау қызметіне хабарласыңыз",
                    "exceeds_contactless_payments_weekly_limit": "Транзакция қабылданбады: апталық шығын лимитінен асты. Қолдау қызметіне хабарласыңыз немесе кейінірек қайталап көріңіз",
                    "exceeds_daily_overall_limit": "Транзакция қабылданбады: картадағы күндік шығын лимитінен асты. Қолдау қызметіне хабарласыңыз немесе ертең қайталап көріңіз",
                    "exceeds_internet_purchase_payments_daily_limit": "Транзакция қабылданбады: интернеттегі транзакциялардың күндік лимитінен асты. Қолдау қызметіне хабарласыңыз немесе ертең қайталап көріңіз",
                    "exceeds_internet_purchase_payments_monthly_limit": "Транзакция қабылданбады: интернеттегі транзакциялардың айлық лимитінен асты. Қолдау қызметіне хабарласыңыз немесе кейінірек қайталап көріңіз",
                    "exceeds_internet_purchase_payments_transaction_limit": "Транзакция қабылданбады: бір транзакцияның ең жоғары сомасынан асты. Қолдау қызметіне хабарласыңыз",
                    "exceeds_internet_purchase_payments_weekly_limit": "Транзакция қабылданбады: интернеттегі транзакциялардың апталық лимитінен асты. Қолдау қызметіне хабарласыңыз немесе кейінірек қайталап көріңіз",
                    "exceeds_monthly_overall_limit": "Транзакция қабылданбады: картадағы айлық шығын лимитінен асты. Қолдау қызметіне хабарласыңыз немесе кейінірек қайталап көріңіз",
                    "exceeds_purchases_daily_limit": "Транзакция қабылданбады: картадағы күндік шығын лимитінен асты. Қолдау қызметіне хабарласыңыз немесе ертең қайталап көріңіз",
                    "exceeds_purchases_monthly_limit": "Транзакция қабылданбады: картадағы айлық шығын лимитінен асты. Қолдау қызметіне хабарласыңыз немесе кейінірек қайталап көріңіз",
                    "exceeds_purchases_transaction_limit": "Транзакция қабылданбады: бір транзакцияның ең жоғары сомасынан асты. Қолдау қызметіне хабарласыңыз",
                    "exceeds_purchases_weekly_limit": "Транзакция қабылданбады: картадағы апталық шығын лимитінен асты. Қолдау қызметіне хабарласыңыз немесе кейінірек қайталап көріңіз",
                    "exceeds_settlement_risk_limit": "Сома бір транзакцияға рұқсат етілген шектен асқандықтан, транзакция қабылданбады. Қолдау қызметіне хабарласыңыз.",
                    "exceeds_weekly_overall_limit": "Транзакция қабылданбады: картадағы апталық шығын лимитінен асты. Қолдау қызметіне хабарласыңыз немесе кейінірек қайталап көріңіз",
                    "exceeds_withdrawal_amount_limit": "Транзакция қабылданбады: картадан қолма-қол ақша алудың лимитінен асты. Қолдау қызметіне хабарласыңыз",
                    "exceeds_withdrawal_maximum_limit": "Транзакция қабылданбады: картадан қолма-қол ақша алудың лимитінен асты. Қолдау қызметіне хабарласыңыз",
                    "exceeds_withdrawal_minimum_limit": "Транзакция сомасы қате",
                    "exceeds_withdrawals_daily_limit": "Транзакция қабылданбады: картадан қолма-қол ақша алудың күндік лимитінен асты. Қолдау қызметіне хабарласыңыз немесе ертең қайталап көріңіз",
                    "exceeds_withdrawals_monthly_limit": "Транзакция қабылданбады: картадан қолма-қол ақша алудың айлық лимитінен асты. Қолдау қызметіне хабарласыңыз немесе кейінірек қайталап көріңіз",
                    "exceeds_withdrawals_transaction_limit": "Картадан қолма-қол ақша алу лимитінен асқандықтан, транзакция қабылданбады. Қолдау қызметіне хабарласыңыз немесе ертең қайталап көріңіз.",
                    "exceeds_withdrawals_weekly_limit": "Транзакция қабылданбады: картадан қолма-қол ақша алудың апталық лимитінен асты. Қолдау қызметіне хабарласыңыз немесе кейінірек қайталап көріңіз",
                    "transaction_not_permitted_to_card_holder": "Бұл транзакция түріне қолдау көрсетілмейді. Сатушыға хабарласыңыз",
                    "blocked_merchant_category_code": "Бұл сатушы үшін операцияны орындай алмаймыз",
                    "blocked_merchant_id": "Бұл сатушы үшін операцияны орындай алмаймыз",
                    "blocked_merchant_name": "Бұл сатушы үшін операцияны орындай алмаймыз",
                    "blocked_terminal_id": "Мәселе туындаған сияқты. Қайталап көріңіз. Қате қайталанса, қолдау қызметіне хабарласыңыз",
                    "no_card_record": "Мәселе туындаған сияқты. Қайталап көріңіз. Қате қайталанса, қолдау қызметіне хабарласыңыз",
                    "suspected_fraud": "Мәселе туындаған сияқты. Қайталап көріңіз. Қате қайталанса, қолдау қызметіне хабарласыңыз",
                    "token_not_effective": "Мәселе туындаған сияқты. Қайталап көріңіз. Қате қайталанса, қолдау қызметіне хабарласыңыз",
                    "client_system_malfunction": "Мәселе туындаған сияқты. Қайталап көріңіз. Қате қайталанса, қолдау қызметіне хабарласыңыз",
                    "system_malfunction": "Мәселе туындаған сияқты. Қайталап көріңіз. Қате қайталанса, қолдау қызметіне хабарласыңыз",
                    "contactless_payments_switched_off": "Транзакция қабылданбады: картаңызда контактісіз төлемдер өшірілген. Қолдау қызметіне хабарласыңыз",
                    "internet_purchase_payments_switched_off": "Транзакция қабылданбады: картаңызда интернеттегі сатып алулар өшірілген. Қолдау қызметіне хабарласыңыз",
                    "withdrawals_switched_off": "Транзакция қабылданбады: картаңызда қолма-қол ақша алу өшірілген. Қолдау қызметіне хабарласыңыз",
                    "purchases_switched_off": "Транзакция қабылданбады: картаңызда сатып алулар өшірілген. Қолдау қызметіне хабарласыңыз",
                    "advice_acknowledged_no_financial_liability_accepted": "Бұл сатушы үшін операцияны орындай алмаймыз",
                    "merchant_without_3ds": "Бұл сатушы үшін операцияны орындай алмаймыз"
                },
                "to": {
                    "single": "Кімге",
                    "prepaidCard": "Алдын ала төленетін картаға",
                    "wallet": "Әмиянға",
                    "account": "Шотқа"
                },
                "from": {
                    "single": "Кімнен",
                    "prepaidCard": "Алдын ала төленетін картадан",
                    "wallet": "Әмияннан",
                    "account": "Шоттан"
                },
                "category": {
                    "transfers": "Қаражат шығару",
                    "purchase": "Сатып алу",
                    "cash": "Қолма-қол ақша алу",
                    "other": "Басқа",
                    "deposit": "Толықтырулар"
                },
                "status": {
                    "failed": "Орындалмады",
                    "overOnetimeFailed": "Орындалмады (бір транзакция лимитінен асты)",
                    "overDailyFailed": "Орындалмады (күндік лимиттен асты)",
                    "overMonthlyFailed": "Орындалмады (айлық лимиттен асты)",
                    "complete": "Орындалды"
                },
                "statsBlock": {
                    "title": "Транзакциялар",
                    "description": "{{month}} айындағы шығындар",
                    "spent": "Жұмсалды",
                    "in": "{{month}} айында"
                },
                "list": {
                    "emptyText": "Әзірге транзакция жоқ"
                },
                "single": {
                    "report": "Мәселе туралы хабарлау"
                },
                "pendingPopover": {
                    "title": "Күтудегі транзакция",
                    "cancelButtonText": "Транзакция деректерін көрсету",
                    "text": "Блокчейнде тексеріліп жатыр. Бұл бірнеше минут алуы мүмкін"
                }
            },
            "noDirectDeposit": {
                "warningTitle": "Тікелей толықтыруға қолдау жоқ",
                "alertTitle": "Келісімшартты жаңарттық",
                "alertDescription": "Жаңа шот ашып, барлық қаражат пен карталарыңызды соған көшіріңіз. Жаңа шот қауіпсіздеу әрі оны тікелей толықтыруға болады",
                "buttonTitle": "Жаңа шот ашу"
            },
            "dogsInvite": {
                "title": "DOGS картаңыздан бастаңыз",
                "subtitle": "Мұнда DOGS картасын ашып, оны тікелей DOGS арқылы толықтыра аласыз. Жылдам баптау мен оңай толықтыру бір жерде."
            }
        }
    },
    "welcome": {
        "title": "Tonhub",
        "titleDev": "Ton Sandbox әмияны",
        "subtitle": "Қарапайым әрі қауіпсіз TON әмияны",
        "subtitleDev": "Әзірлеушілерге арналған әмиян",
        "createWallet": "Жаңа әмиян ашу",
        "importWallet": "Әмияным бар",
        "slogan": "Бұл — жаңа Tonhub",
        "sloganDev": "Бұл — Ton Sandbox",
        "slide_1": {
            "title": "Қорғалған",
            "subtitle": "Сенімді смарт-келісімшарт, кіру кодымен бірге Touch ID немесе Face ID және барлық транзакция орталықсыздандырылған блокчейнде"
        },
        "slide_2": {
            "title": "Керемет криптокартамен",
            "subtitle": "Картаға қазір тапсырыс беріңіз. Ішкі аударымдар мен сатып алуға бірнеше минут қана кетеді.\nМұның бәрі ерекше Tonhub картасымен мүмкін"
        },
        "slide_3": {
            "title": "Жылдам",
            "subtitle": "TON желісінің бірегей архитектурасы арқасында транзакциялар бірнеше секундта орындалады"
        }
    },
    "legal": {
        "title": "Құқықтық ақпарат",
        "subtitle": "Мына құжаттарды оқып, қабылдаймын:",
        "create": "Сақтық көшірме жасау",
        "createSubtitle": "Қалпына келтіру тіркесін қауіпсіз жерде сақтаңыз және ешкімге айтпаңыз. Құрылғыңызды жоғалтсаңыз, әмияныңызға тек осы тіркес арқылы кіре аласыз.",
        "privacyPolicy": "Құпиялық саясаты",
        "termsOfService": "Пайдалану шарттары"
    },
    "create": {
        "addNew": "Жаңа әмиян жасау",
        "inProgress": "Жасалуда…",
        "backupTitle": "Қалпына келтіру тіркесіңіз",
        "backupSubtitle": "Осы 24 сөзді дәл осы ретпен жазып алып, құпия жерде сақтаңыз",
        "okSaved": "Жарайды, сақтадым",
        "copy": "Алмасу буферіне көшіру"
    },
    "import": {
        "title": "Қалпына келтіру тіркесін енгізіңіз",
        "subtitle": "Әмиянға кіруді қалпына келтіру үшін оны жасағанда жазып алған 24 құпия сөзді енгізіңіз",
        "fullSeedPlaceholder": "24 құпия сөзді енгізіңіз",
        "fullSeedPaste": "Немесе сөздерді бос орынмен бөліп, қалпына келтіру тіркесін түгел қойыңыз"
    },
    "secure": {
        "title": "Әмияныңызды қорғаңыз",
        "titleUnprotected": "Құрылғыңыз қорғалмаған",
        "subtitle": "Биометрия аударымдарға тек өзіңіз рұқсат беруіңізге көмектеседі.",
        "subtitleUnprotected": "Активтеріңізді қорғау үшін құрылғыда құлыптау кодын қосуды қатаң ұсынамыз.",
        "subtitleNoBiometrics": "Активтеріңізді қорғау үшін құрылғыда биометрияны қосуды қатаң ұсынамыз. Биометрия аударымдарға тек өзіңіз рұқсат беруіңізге көмектеседі.",
        "messageNoBiometrics": "Активтеріңізді қорғау үшін құрылғыда биометрияны қосуды қатаң ұсынамыз.",
        "protectFaceID": "Face ID қосу",
        "protectTouchID": "Touch ID қосу",
        "protectBiometrics": "Биометрияны қосу",
        "protectPasscode": "Құрылғының құлыптау кодын қосу",
        "upgradeTitle": "Жаңарту қажет",
        "upgradeMessage": "Жаңарту үшін қолданбаға әмиян кілттеріне қол жеткізуге рұқсат беріңіз. Жаңарту кезінде қаражат аударылмайды. Кілттердің сақтық көшірмесін жасағаныңызға көз жеткізіңіз.",
        "allowUpgrade": "Жаңартуға рұқсат беру",
        "backup": "Құпия сөздерді жазып алу",
        "onLaterTitle": "Кейін баптау",
        "onLaterMessage": "Қорғанысты кейін баптауларда реттей аласыз",
        "onLaterButton": "Кейін баптау",
        "onBiometricsError": "Биометриялық тексеру қатесі",
        "lockAppWithAuth": "Қолданбаға кіргенде жеке басты растау",
        "methodPasscode": "кіру коды",
        "passcodeSetupDescription": "PIN код әмияныңызды рұқсатсыз кіруден қорғауға көмектеседі"
    },
    "backup": {
        "title": "Қалпына келтіру тіркесіңіз",
        "subtitle": "Осы 24 сөзді төмендегі ретпен жазып алып, құпия әрі қауіпсіз жерде сақтаңыз."
    },
    "backupIntro": {
        "title": "Әмиянның сақтық көшірмесін жасаңыз",
        "subtitle": "24 құпия сөздің бәрін сақтағаныңызға сенімдісіз бе?",
        "saved": "Иә, сақтадым",
        "goToBackup": "Жоқ, сақтық көшірме жасауға өту"
    },
    "errors": {
        "incorrectWords": {
            "title": "Сөздер қате",
            "message": "Құпия сөздер қате енгізілген. Жазғаныңызды мұқият тексеріп, қайталап көріңіз."
        },
        "secureStorageError": {
            "title": "Қорғалған қойма қатесі",
            "message": "Өкінішке қарай, деректерді сақтай алмадық."
        },
        "title": "Қап!",
        "invalidNumber": "Бұл жарамды сан емес. Енгізген мәнді тексеріп, қайталап көріңіз.",
        "codeTooManyAttempts": "Тым көп әрекет жасадыңыз. 15 минуттан кейін қайталап көріңіз.",
        "codeInvalid": "Енгізілген код қате. Кодты тексеріп, қайталап көріңіз.",
        "unknown": "Қап, белгісіз қате! Не болғанын мүлде түсінбедім. Өшіріп, қайта қосып көресіз бе?"
    },
    "confirm": {
        "logout": {
            "title": "Әмиянды осы қолданбадан ажыратып, қолданбадағы барлық деректеріңізді жойғыңыз келетініне сенімдісіз бе?",
            "selectedWalletMessage": "Бұл құрылғыдан тек осы әмиян жойылады. Ажыратпас бұрын оның қалпына келтіру тіркесін сақтағаныңызға көз жеткізіңіз.",
            "message": "Бұл құрылғыдан барлық аккаунт жойылады. Жалғастырмас бұрын 24 құпия сөздің сақтық көшірмесін жасағаныңызға көз жеткізіңіз."
        },
        "changeCurrency": "Негізгі валютаны {{currency}} деп өзгерту"
    },
    "neocrypto": {
        "buttonTitle": "сатып алу",
        "alert": {
            "title": "Төлем қалай жасалады",
            "message": "Міндетті өрістерді толтырыңыз -> Криптовалютаны таңдап, әмиян мекенжайы мен сатып алу сомасын көрсетіңіз -> Төлемге өтіңіз -> Төлем деректерін дұрыс енгізіңіз. Серіктестеріміз кредиттік картамен жасалған төлемді қауіпсіз өңдейді -> Сатып алуды аяқтаңыз. Аккаунт қажет емес!"
        },
        "title": "Кредиттік картамен USD, EUR немесе RUB төлеп, GRAM сатып алыңыз",
        "description": "Neocrypto платформасына өтесіз. Төлем қызметтерін үшінші тарапқа тиесілі бөлек Neocrypto платформасы көрсетеді.\n\nҚызметті пайдаланбас бұрын Neocrypto пайдалану шарттарын оқып, қабылдаңыз",
        "doNotShow": "Neocrypto үшін қайта көрсетпеу",
        "termsAndPrivacy": "Мына құжаттарды оқып, келісемін: ",
        "confirm": {
            "title": "Осы форманы жабуды қалайтыныңызға сенімдісіз бе?",
            "message": "Барлық өзгерісіңіз жойылады"
        }
    },
    "known": {
        "deposit": "Толықтыру",
        "depositOk": "Салым қабылданды",
        "withdraw": "{{coins}} GRAM шығару сұрауы",
        "withdrawAll": "Барлық монетаны шығаруға сұрау жіберу",
        "withdrawLiquid": "Шығару",
        "withdrawCompleted": "Қаражат шығарылды",
        "withdrawRequested": "Шығаруға сұрау жіберілді",
        "upgrade": "Кодты {{hash}} нұсқасына жаңарту",
        "upgradeOk": "Жаңарту аяқталды",
        "cashback": "Tokenback",
        "tokenSent": "Токен жіберілді",
        "tokenReceived": "Токен алынды",
        "holders": {
            "topUpTitle": "Толықтыру сомасы",
            "accountTopUp": "{{amount}} GRAM сомасына толықтыру",
            "accountJettonTopUp": "Шотты толықтыру",
            "limitsChange": "Лимиттерді өзгерту",
            "limitsTitle": "Лимиттер",
            "limitsOneTime": "Әр транзакцияға",
            "limitsDaily": "Күндік",
            "limitsMonthly": "Айлық",
            "accountLimitsChange": "Лимиттерді өзгерту"
        }
    },
    "jetton": {
        "token": "токен",
        "productButtonTitle": "Токендер",
        "productButtonSubtitle": "{{jettonName}} және тағы {{count}}",
        "hidden": "Жасырылған токендер",
        "liquidPoolDescriptionDedust": "DeDust DEX биржасындағы {{name0}}/{{name1}} жұбының өтімділігі",
        "liquidPoolDescriptionStonFi": "STON.fi DEX биржасындағы {{name0}}/{{name1}} жұбының өтімділігі",
        "emptyBalance": "Баланс бос",
        "jettonsNotFound": "Токендер табылмады"
    },
    "connections": {
        "extensions": "Кеңейтімдер",
        "connections": "Қосылымдар"
    },
    "accounts": {
        "active": "Белсенді",
        "noActive": "Белсенді шот жоқ",
        "disabled": "Жасырылған",
        "alertActive": "{{symbol}} активін белсенді деп белгілеу",
        "alertDisabled": "{{symbol}} активін жасыру",
        "description": "Шот күйін өзгерту үшін басты беттегі шот түймесін басып тұрыңыз немесе осы мәзірде шотты басыңыз. Шот басты бетке қосылады не жасырылады.",
        "noAccounts": "Әзірге шотыңыз жоқ"
    },
    "spamFilter": {
        "minAmount": "Ең төменгі GRAM сомасы",
        "dontShowComments": "Спам транзакциялардың түсініктемелерін көрсетпеу",
        "minAmountDescription": "{{amount}} GRAM-нан аз транзакциялар автоматты түрде спам деп белгіленеді",
        "applyConfig": "Спам сүзгісінің таңдалған баптауларын қолдану",
        "denyList": "Қолмен реттелетін спам сүзгісі",
        "denyListEmpty": "Бұғатталған мекенжай жоқ",
        "unblockConfirm": "Мекенжайды бұғаттан шығару",
        "blockConfirm": "Мекенжайды спам деп белгілеу",
        "description": "Мекенжайды қолмен бұғаттау үшін транзакция не мекенжай мәзірін ашып, «Мекенжайды спам деп белгілеу» тармағын таңдаңыз."
    },
    "security": {
        "title": "Қауіпсіздік",
        "passcodeSettings": {
            "setupTitle": "PIN код орнату",
            "confirmTitle": "PIN кодты растаңыз",
            "changeTitle": "PIN кодты өзгерту",
            "resetTitle": "PIN кодты қайта орнату",
            "resetDescription": "PIN кодты ұмытсаңыз, әмиянды жасағанда жазып алған 24 құпия сөзді енгізіп, оны қайта орната аласыз.",
            "resetAction": "Қайта орнату",
            "error": "PIN код қате",
            "tryAgain": "Қайталап көру",
            "success": "PIN код орнатылды",
            "enterNew": "PIN код жасаңыз",
            "confirmNew": "Жаңа PIN кодты растаңыз",
            "enterCurrent": "PIN кодыңызды енгізіңіз",
            "enterPrevious": "Қазіргі PIN кодты енгізіңіз",
            "enterNewDescription": "PIN код қолданбаны пайдаланғанда қосымша қорғаныс береді",
            "changeLength": "{{length}} таңбалы PIN кодты пайдалану",
            "forgotPasscode": "PIN кодты ұмыттыңыз ба?",
            "logoutAndReset": "Шығу және құрылғыдағы барлық әмиян деректерін жою"
        },
        "auth": {
            "biometricsPermissionCheck": {
                "title": "Рұқсат қажет",
                "message": "Жеке басыңызды растау үшін қолданбаға биометрияны пайдалануға рұқсат беріңіз",
                "openSettings": "Баптауларды ашу",
                "authenticate": "Құрылғы кодымен растау"
            },
            "biometricsSetupAgain": {
                "title": "Жаңа биометриялық дерек анықталды",
                "message": "Қауіпсіздік баптауларында биометрияны қайта баптаңыз",
                "setup": "Баптау",
                "authenticate": "Құрылғы кодымен жалғастыру"
            },
            "biometricsReenable": {
                "title": "Биометрияны қайта қосасыз ба?",
                "message": "Құрылғыдағы биометриялық деректер өзгергендіктен биометриялық тексеру өшірілді. Оны қазір қайта қоса аласыз.",
                "enable": "Қосу",
                "notNow": "Қазір емес"
            },
            "biometricsCooldown": {
                "title": "Биометрия уақытша шектелген",
                "message": "Кейінірек қайталап көріңіз немесе биометрияны қосу үшін құрылғыны құлыптап, құрылғы кодымен қайта ашыңыз"
            },
            "biometricsCorrupted": {
                "title": "Биометрия қолжетімсіз, PIN код орнатылмаған",
                "message": "«Қалпына келтіру» түймесін баспас бұрын 24 құпия сөздің бәрі қолыңызда екеніне көз жеткізіңіз. «Қалпына келтіру» түймесін бассаңыз, жүйеден шығасыз және әмиян деректері осы құрылғыдан өшіріледі. Әмиянды сол сөздермен қалпына келтіріңіз.",
                "messageLogout": "«Шығу» түймесін бассаңыз, осы құрылғыдан барлық әмиян жойылады. Алдымен олардың бәрін қалпына келтіре алатыныңызға көз жеткізіңіз.",
                "logout": "Шығу",
                "restore": "Қалпына келтіру"
            },
            "canceled": {
                "title": "Бас тартылды",
                "message": "Жеке басты растау тоқтатылды. Қайталап көріңіз"
            }
        }
    },
    "report": {
        "title": "Шағымдану",
        "scam": "алаяқтық",
        "bug": "бағдарлама қатесі",
        "spam": "спам",
        "offense": "қорлайтын мазмұн",
        "posted": "Шағымыңыз жіберілді",
        "error": "Шағым жіберу қатесі",
        "message": "Хабарлама (міндетті)",
        "reason": "Шағым себебі"
    },
    "review": {
        "title": "Кеңейтім туралы пікір жазу",
        "rating": "баға",
        "review": "Пікір (міндетті емес)",
        "heading": "Тақырып",
        "error": "Пікір жариялау қатесі",
        "posted": "Пікіріңізге рақмет!",
        "postedDescription": "Пікіріңіз тексеруден кейін жарияланады"
    },
    "deleteAccount": {
        "title": "Аккаунтыңызды жоюды қалайтыныңызға сенімдісіз бе?",
        "action": "Аккаунт пен барлық деректі жою",
        "logOutAndDelete": "Шығу және барлық деректі жою",
        "description": "Осы құрылғыдан барлық дерек пен таңдалған әмиян жойылады. Блокчейндегі аккаунтыңыз да жойылады.\nБарлық GRAM монетаңызды басқа әмиянға аударуыңыз керек. Жалғастырмас бұрын транзакцияны аяқтау үшін шотыңызда {{amount}} GRAM сомасынан артық қаражат бар екеніне көз жеткізіңіз.",
        "complete": "Аккаунт жойылды",
        "error": {
            "hasNfts": "Әмияныңызда NFT бар. Аккаунтты жою үшін оларды басқа әмиянға жіберіңіз.",
            "fetchingNfts": "Әмиянда NFT бар-жоғын анықтау мүмкін болмады. Аккаунтты жою үшін әмиянда NFT жоқ екеніне көз жеткізіңіз.",
            "hasUSDTBalanceTitle": "Әмияныңызда USDT бар",
            "hasUSDTBalanceMessage": "Аккаунтты жою үшін USDT қаражатын басқа әмиянға жіберіңіз."
        },
        "confirm": {
            "selectedWalletTitle": "Таңдалған әмиянды жою керек пе?",
            "selectedWalletMessage": "Қолданбадан тек осы әмиян жойылады. Осы әмияндағы барлық GRAM сіз көрсеткен мекенжайға аударылады.\nЖалғастырмас бұрын алушының мекенжайын мұқият тексеріңіз. Бұл транзакция үшін блокчейннің стандартты комиссиясы алынады.",
            "title": "Аккаунтыңыз бен барлық деректі осы қолданбадан жойғыңыз келетініне сенімдісіз бе?",
            "message": "Аккаунтыңыз бен барлық дерек осы қолданбадан жойылып, барлық GRAM монетаңыз сіз көрсеткен әмиян мекенжайына аударылады.\nЖалғастырмас бұрын алушының мекенжайын мұқият тексеріңіз. Бұл транзакция үшін блокчейннің стандартты комиссиясы алынады."
        },
        "checkRecipient": "Алушыны тексеріңіз",
        "checkRecipientDescription": "Аккаунтты белсенді емес ету үшін барлық қаражатты басқа әмиянға (алушы мекенжайына) аудару қажет. Жалғастырмас бұрын мекенжайды мұқият тексеріңіз"
    },
    "logout": {
        "title": "{{name}} жүйесінен шығуды қалайтыныңызға сенімдісіз бе?",
        "logoutDescription": "Әмиянға кіру мүмкіндігі өшіріледі. Қалпына келтіру тіркесін сақтадыңыз ба?"
    },
    "contacts": {
        "title": "Контактілер",
        "contact": "Контакт",
        "unknown": "Белгісіз",
        "contacts": "Контактілерім",
        "name": "Аты",
        "lastName": "Тегі",
        "company": "Компания",
        "add": "Контакт қосу",
        "edit": "Өңдеу",
        "save": "Сақтау",
        "notes": "Жазбалар",
        "alert": {
            "name": "Аты қате",
            "nameDescription": "Контакт аты бос болмауы және 126 таңбадан аспауы керек",
            "notes": "Өріс қате толтырылған",
            "notesDescription": "Контакт өрістері 280 таңбадан аспауы керек"
        },
        "delete": "Контактіні жою",
        "empty": "Әзірге контакт жоқ",
        "description": "Мекенжайды контактілерге қосу үшін транзакцияны не мекенжайды басып тұрыңыз, «Контакт қосу» түймесі бар болса, соны басыңыз немесе төмендегі соңғы транзакциялардан мекенжай таңдаңыз.",
        "contactAddress": "Контакт мекенжайы",
        "search": "Аты немесе әмиян мекенжайы",
        "new": "Жаңа контакт"
    },
    "currency": {
        "USD": "АҚШ доллары",
        "EUR": "Еуро",
        "RUB": "Ресей рублі",
        "GBP": "Британ фунт стерлингі",
        "CHF": "Швейцария франкі",
        "CNY": "Қытай юані",
        "KRW": "Оңтүстік Корея воны",
        "IDR": "Индонезия рупиясы",
        "INR": "Үндістан рупиясы",
        "JPY": "Жапония иенасы"
    },
    "txActions": {
        "addressShare": "Мекенжайды бөлісу",
        "addressContact": "Мекенжайды контактілерге қосу",
        "addressContactEdit": "Контактіні өңдеу",
        "addressMarkSpam": "Мекенжайды спам деп белгілеу",
        "viewInExplorer": "Блокчейн шолғышында қарау",
        "txShare": "Транзакцияны бөлісу",
        "txRepeat": "Транзакцияны қайталау",
        "view": "Tonviewer арқылы қарау",
        "share": {
            "address": "TON мекенжайы",
            "transaction": "TON транзакциясы"
        }
    },
    "hardwareWallet": {
        "ledger": "Ledger",
        "title": "Ledger құрылғысын жалғау",
        "description": "Ledger аппараттық әмияныңыз",
        "installationIOS": "Ledger құлпын ашып, оны смартфонға Bluetooth арқылы жалғаңыз да, Tonhub қолданбасына кіруге рұқсат беріңіз.",
        "installationAndroid": "Ledger құлпын ашып, оны смартфонға Bluetooth немесе USB кабелі арқылы жалғаңыз да, Tonhub қолданбасына кіруге рұқсат беріңіз.",
        "installationGuide": "Ledger құрылғысын TON желісіне жалғау нұсқаулығы",
        "connectionDescriptionAndroid": "Ledger құрылғысын USB немесе Bluetooth арқылы жалғаңыз",
        "connectionDescriptionIOS": "Ledger құрылғысын Bluetooth арқылы жалғаңыз",
        "connectionHIDDescription_1": "1. Ledger құрылғысын қосып, құлпын ашыңыз",
        "connectionHIDDescription_2": "2. «Жалғастыру» түймесін басыңыз",
        "openTheAppDescription": "Ledger құрылғысында TON қолданбасын ашыңыз",
        "unlockLedgerDescription": "Ledger құлпын ашыңыз",
        "chooseAccountDescription": "Пайдаланатын шотты таңдаңыз",
        "bluetoothScanDescription_1": "1. Ledger құрылғысын қосып, құлпын ашыңыз",
        "bluetoothScanDescription_2": "2. Bluetooth қосулы екеніне көз жеткізіңіз",
        "bluetoothScanDescription_3": "3. Қолжетімді құрылғыларды іздеу үшін «Сканерлеу» түймесін басып, қажетті Ledger Nano X құрылғысын таңдаңыз",
        "bluetoothScanDescription_3_and": "3. Қолжетімді құрылғыларды іздеу үшін «Сканерлеу» түймесін басыңыз (құрылғының орналасқан жері туралы деректерге қол жеткізуге және маңайдағы құрылғыларды іздеуге рұқсат қажет)",
        "bluetoothScanDescription_4_and": "4. Содан кейін қажетті Ledger Nano X құрылғысын таңдаңыз",
        "openAppVerifyAddress": "Таңдалған шоттың мекенжайын тексеріп, сұрау шыққанда Ledger TON App арқылы растаңыз",
        "devices": "Құрылғыларыңыз",
        "connection": "Қосылым",
        "actions": {
            "connect": "Ledger құрылғысын жалғау",
            "selectAccount": "Шотты таңдау",
            "account": "Шот №{{account}}",
            "loadAddress": "Мекенжайды тексеру",
            "connectHid": "Ledger құрылғысын USB арқылы жалғау",
            "connectBluetooth": "Ledger құрылғысын Bluetooth арқылы жалғау",
            "scanBluetooth": "Қайта сканерлеу",
            "confirmOnLedger": "Ledger құрылғысында тексеру",
            "sending": "Транзакция күтілуде",
            "sent": "Транзакция жіберілді",
            "mainAddress": "Негізгі мекенжай",
            "givePermissions": "Рұқсат беру"
        },
        "confirm": {
            "add": "Осы қолданбаны қосуды қалайтыныңызға сенімдісіз бе?",
            "remove": "Осы қолданбаны алып тастауды қалайтыныңызға сенімдісіз бе?"
        },
        "errors": {
            "bleTitle": "Bluetooth қатесі",
            "noDevice": "Құрылғы табылмады",
            "appNotOpen": "Ledger құрылғысында TON қолданбасы ашылмаған",
            "openApp": "Ledger құрылғысында TON қолданбасын ашыңыз",
            "turnOnBluetooth": "Bluetooth қосып, қайталап көріңіз",
            "lostConnection": "Ledger құрылғысымен байланыс үзілді",
            "transactionNotFound": "Транзакция табылмады",
            "transactionRejected": "Транзакция қабылданбады",
            "transferFailed": "Аударым орындалмады",
            "permissions": "Bluetooth пен орналасқан жер деректеріне қол жеткізуге рұқсат беріңіз",
            "unknown": "Белгісіз қате",
            "reboot": "Құрылғыны қайта іске қосып, қайталап көріңіз",
            "turnOnLocation": "Орналасқан жер қызметтерін қосып, қайталап көріңіз. Бұл маңайдағы құрылғыларды іздеу үшін қажет",
            "locationServicesUnauthorized": "Орналасқан жер қызметтеріне рұқсат берілмеген",
            "bluetoothScanFailed": "Bluetooth арқылы іздеу сәтсіз аяқталды",
            "unsafeTransfer": "TON Ledger қолданбасында деректерді көрмей қол қоюға рұқсат беріңіз",
            "userCanceled": "Ledger құрылғысында қабылданбады",
            "updateApp": "Ledger Live арқылы TON қолданбасын соңғы нұсқаға жаңартыңыз",
            "permissionsIos": "Bluetooth пайдалануға рұқсат беріңіз"
        },
        "moreAbout": "Ledger туралы толығырақ",
        "verifyAddress": {
            "title": "Ledger құрылғысында мекенжайды растау",
            "message": "Ledger құрылғысында мына мекенжайды тексеріңіз: {{address}}",
            "action": "Тексеру",
            "invalidAddressTitle": "Мекенжай қате",
            "invalidAddressMessage": "Мекенжай жарамсыз. Оны тексеріп, қайталап көріңіз",
            "failed": "Мекенжайды тексеру мүмкін болмады",
            "failedMessage": "Ledger құрылғысын қайта жалғап, қайталап көріңіз",
            "verifying": "Ledger құрылғысында растау",
            "validAddressTitle": "Мекенжай жарамды"
        }
    },
    "devTools": {
        "webView": {
            "domainKey": "Домен кілті",
            "createDomainKey": "Домен кілтін жасау",
            "exists": "Бар",
            "missing": "Домен кілті жоқ",
            "mainButtonApi": "Негізгі түйме API интерфейсі",
            "statusBarApi": "Күй жолағының API интерфейсі",
            "toasterApi": "Қалқымалы хабарлама API интерфейсі",
            "queryApi": "Сұрау API интерфейсі"
        },
        "logs": {
            "empty": "Жіберетін қате жоқ",
            "result": "Жіберілді: {{sent}}, жіберілмеді: {{failed}}",
            "confirmClear": "Сақталған қателердің бәрін жоюды қалайтыныңызға сенімдісіз бе?",
            "clear": "Барлық қатені өшіру",
            "cleared": "Барлық қате өшірілді",
            "title": "Қателер журналы",
            "stored": "Сақталған қателер",
            "sending": "Жіберілуде… ({{sent}}/{{total}})",
            "sendAll": "Барлық қатені жіберу",
            "refresh": "Жаңарту",
            "recent": "Соңғы қателер"
        },
        "storage": {
            "kind": "Қойма түрі",
            "ref": "Қойма сілтемесі",
            "key": "Қойма кілті",
            "biometrics": "Биометрия күйі",
            "unset": "Орнатылмаған",
            "passcode": "Кіру кодының күйі",
            "check": "Кілттер қоймасының күйін қайта тексеру",
            "local": "WebView жергілікті қоймасы",
            "openHolders": "Күйін тексеру үшін алдымен Holders шотын ашыңыз",
            "object": "LocalStorage нысаны",
            "readWrite": "LocalStorage: оқу/жазу",
            "size": "LocalStorage көлемі",
            "count": "Кілт саны",
            "noKeys": "Кілт жоқ"
        },
        "unavailable": "Қолжетімсіз",
        "available": "Қолжетімді",
        "copyPrivateKeyTitle": "Жеке кілтті алмасу буферіне көшіру",
        "copyPrivateKeyWarning": "ЕСКЕРТУ! Жеке кілтті алмасу буферіне көшіру қауіпті. Жалғастырсаңыз, тәуекелді өз мойныңызға аласыз. Бұл мүмкіндікті тек Phantom әмиянына экспорттау үшін пайдаланыңыз.",
        "copySolanaKey": "Solana жеке кілтін көшіру",
        "clearCache": "Кэшті тазалап, баптауларды ысыру",
        "storageStatus": "Қойма күйі",
        "screenProtector": "Экран қорғанысы",
        "enabled": "Қосулы",
        "disabled": "Өшірулі",
        "refetchCards": "Карталарды қайта жүктеу",
        "refetchStatus": "Күйді қайта жүктеу",
        "devWebView": "Әзірлеуші WebView терезесі",
        "exportWallets": "🔐 Әмияндарды PGP арқылы экспорттау",
        "importWallets": "📥 Әмияндарды PGP арқылы импорттау",
        "openLedgerSignData": "LedgerSignData ашу",
        "storeCode": "Дүкен коды",
        "countryCode": "Ел коды",
        "holdersChat": "Holders AI чаты",
        "greeting": "Сәлеметсіз бе, жағдайыңыз қалай?",
        "flags": {
            "endpoint": "Whales Connect қосылу мекенжайы",
            "resetTo": "{{endpoint}} мекенжайына қайтару керек пе?",
            "flag": "Жалауша: {{key}}",
            "restart": "Өзгерісті қолдану үшін қолданбаны қайта іске қосыңыз.",
            "reset": "Қайта орнату",
            "defaultValue": "{{value}} (әдепкі)",
            "prompt": "Әдепкі мекенжай: {{endpoint}}. Оны қалпына келтіру үшін бос қалдырыңыз."
        },
        "ledger": {
            "notConnected": "Қосылмаған",
            "title": "Қолданба деректеріне Ledger арқылы қол қою",
            "dataCell": "Деректер ұяшығы (Base64)",
            "extCell": "Кеңейтім ұяшығы (Base64)",
            "request": "Сұрау",
            "signature": "Қолтаңба",
            "cell": "Ұяшық",
            "timestamp": "Уақыт белгісі"
        },
        "pgp": {
            "noWallet": "Әмиян таңдалмаған",
            "enterKey": "Алушының ашық PGP кілтін енгізіңіз",
            "invalidKey": "Ашық PGP кілтінің пішімі қате",
            "encrypted": "Шифрланды!",
            "encryptFailed": "Әмиянды шифрлау мүмкін болмады",
            "exportTitle": "PGP арқылы экспорттау",
            "exportHint": "Қазіргі әмиянның қалпына келтіру тіркесін PGP арқылы шифрлаңыз. Шифрланған сақтық көшірме жасау үшін алушының ашық кілтін енгізіңіз.",
            "wallet": "Экспортталатын әмиян",
            "recipientKey": "Алушының ашық PGP кілті",
            "encrypting": "Шифрлануда…",
            "encrypt": "🔐 Шифрлау",
            "message": "Шифрланған хабарлама",
            "sendHint": "Көшіру үшін басыңыз. Шифрланған хабарламаны алушыға жіберіңіз.",
            "loadFailed": "PGP кілттер жұбын жүктеу мүмкін болмады",
            "created": "PGP кілттер жұбы жасалды!",
            "createFailed": "PGP кілттер жұбын жасау мүмкін болмады",
            "paste": "Шифрланған хабарламаны қойыңыз",
            "missingKeys": "Кілттер жұбы жоқ. Оны жүктеңіз немесе жасаңыз.",
            "invalidMessage": "PGP арқылы шифрланған хабарлама пішімі қате",
            "walletMissing": "Шифры ашылған деректерден әмиян табылмады",
            "invalidPhrase": "Шифрланған деректердегі қалпына келтіру тіркесі жарамсыз",
            "alreadyExists": "Әмиянның екі нұсқасы да бар",
            "imported": "«{{name}}» әмияны импортталды",
            "decryptFailed": "Хабарламаның шифрын ашу мүмкін болмады. Оның сіздің ашық кілтіңізбен шифрланғанына көз жеткізіңіз.",
            "importTitle": "PGP арқылы импорттау",
            "importHint": "Әмиянды PGP арқылы шифрланған сақтық көшірмеден импорттаңыз. Ашық кілтіңізді жіберушіге беріп, шифрланған хабарламаны төменге қойыңыз.",
            "publicKey": "Ашық кілтіңіз",
            "noKeypair": "Сізде әлі PGP кілттер жұбы жоқ. Әмиянның шифрланған сақтық көшірмелерін алу үшін кілттер жұбын жасаңыз.",
            "creating": "Жасалуда…",
            "create": "🔐 PGP кілттер жұбын жасау",
            "unlockHint": "PGP кілттер жұбы қауіпсіз сақтаулы. Ашық кілтіңізді көру үшін құлпын ашыңыз.",
            "unlock": "🔓 PGP кілттер жұбының құлпын ашу",
            "share": "Жіберуші сақтық көшірмені сіз үшін шифрлай алуы үшін осы кілтті оған беріңіз.",
            "copyPublic": "📋 Ашық кілтті көшіру",
            "pasteHint": "Алған шифрланған хабарламаны қойыңыз.",
            "importing": "Импортталуда…",
            "importWallet": "📥 Әмиянды импорттау",
            "complete": "✅ Импорт аяқталды"
        },
        "switchNetwork": "Желі",
        "switchNetworkAlertTitle": "{{network}} желісіне ауысуда",
        "switchNetworkAlertMessage": "Желіні ауыстыруды қалайтыныңызға сенімдісіз бе?",
        "switchNetworkAlertAction": "Ауысу",
        "copySeed": "Қалпына келтіру тіркесін көшіру",
        "copySeedAlertTitle": "24 сөзден тұратын қалпына келтіру тіркесін алмасу буферіне көшіру",
        "copySeedAlertMessage": "ЕСКЕРТУ! 24 сөзден тұратын қалпына келтіру тіркесін алмасу буферіне көшіру қауіпті. Жалғастырсаңыз, тәуекелді өз мойныңызға аласыз.",
        "copySeedAlertAction": "Көшіру",
        "holdersOfflineApp": "Holders офлайн қолданбасы"
    },
    "wallets": {
        "choose_versions": "Қосылатын әмияндарды таңдаңыз",
        "noVersionTitle": "Нұсқаны таңдаңыз",
        "noVersionDescription": "Әмиян нұсқасы таңдалмаған",
        "switchToAlertTitle": "{{wallet}} әмиянына ауысуда",
        "switchToAlertMessage": "Басқа әмиянға ауысуды қалайтыныңызға сенімдісіз бе?",
        "switchToAlertAction": "Ауысу",
        "addNewTitle": "Әмиян қосу",
        "addNewAlertTitle": "Жаңа әмиян қосылуда",
        "addNewAlertMessage": "Жаңа әмиян қосуды қалайтыныңызға сенімдісіз бе?",
        "addNewAlertAction": "Қосу",
        "alreadyExistsAlertTitle": "Әмиян бұрыннан бар",
        "alreadyExistsAlertMessage": "Осы мекенжайы бар әмиян бұрыннан бар",
        "settings": {
            "changeAvatar": "Аватарды өзгерту",
            "selectAvatarTitle": "Сурет",
            "selectColorTitle": "Фон түсі"
        }
    },
    "webView": {
        "errorWithCode": "Қате {{code}}: {{error}}",
        "checkInternetAndReload": "Интернет байланысын тексеріп, бетті қайта жүктеп көріңіз",
        "contactSupportOrTryToReload": "Қолдау қызметіне хабарласыңыз немесе бетті қайта жүктеп көріңіз",
        "contactSupport": "Қолдау қызметіне хабарласу"
    },
    "appAuth": {
        "description": "Қолданбаға кіруді жалғастыру үшін"
    },
    "screenCapture": {
        "title": "Скриншот керемет, бірақ бұл қауіпсіз емес",
        "description": "Қалпына келтіру тіркесінің шифрланбаған цифрлық көшірмесін сақтамауға кеңес береміз. Бұған компьютерде немесе онлайн аккаунтта сақтау және скриншот түсіру де жатады.",
        "action": "Жарайды, тәуекелге барамын"
    },
    "onboarding": {
        "avatar": "Мұнда әмиянның аватары мен атауын өзгерте аласыз",
        "wallet": "Мұнда жаңа әмиян қосуға немесе әмияндарыңыз арасында ауысуға болады",
        "price": "Мұнда негізгі валютаны өзгерте аласыз"
    },
    "newAddressFormat": {
        "title": "Мекенжай пішімі",
        "fragmentTitle": "Жаңа мекенжай түрі",
        "learnMore": "Жаңа мекенжайлар туралы толығырақ",
        "shortDescription": "Мекенжайларды жаңарту TON блокчейнінің қауіпсіздігі мен тұрақтылығын арттырады. Ескі мекенжайға жіберілген барлық актив әмияныңызға бұрынғыдай түседі.",
        "description_0_0": "Жақында TON ",
        "description_0_link": "осы жаңартуды жариялап",
        "description_0_1": " барлық әмияннан мекенжайлардағы осы өзгерісті қолдауды сұрады.",
        "title_1": "Неге?",
        "description_1": "Жаңарту әзірлеушілерге әмиян мен келісімшарт мекенжайларын ажыратып, транзакция жібергенде қате жібермеуге мүмкіндік береді.",
        "title_2": "Не істеу керек?",
        "description_2": "Алдыңғы экрандағы түймені басып, қолданбадағы барлық мекенжайды жаңа пішімде көрсетуге рұқсат беріңіз. Баптауларда ескі пішімге қайта аласыз.",
        "title_3": "Ескі мекенжай не болады?",
        "description_3": "Ескі мекенжайға жіберілген барлық GRAM, токендер, NFT және басқа активтер әмияныңызға бұрынғыдай түседі.",
        "description_4": "Жаңартудың техникалық мәліметтері мына жерде:",
        "action": "{{format}} пішімін пайдалану",
        "oldAddress": "Ескі мекенжай",
        "newAddress": "Жаңа мекенжай",
        "bannerTitle": "Мекенжайыңызды жаңартыңыз",
        "bannerDescription": "EQ-дан UQ-ға"
    },
    "changelly": {
        "title": "Changelly — қаражатыңызды сақтамайтын, криптовалютаны лезде айырбастау қызметі",
        "description": "Сіз Tonhub компаниясына қатысы жоқ тәуелсіз тарап басқаратын Changelly қызметін пайдаланғалы тұрсыз.\nЖалғастыру үшін пайдалану шарттары мен құпиялық саясатына келісуіңіз керек",
        "dontShowTitle": "Changelly үшін қайта көрсетпеу",
        "bannerTitle": "USDC арқылы толықтыру",
        "bannerDescription": "Tron, Solana, Ethereum және Polygon қолжетімді!",
        "tonhubBannerTitle": "Changelly енді Tonhub қолданбасында!",
        "tonhubBannerDescription": "Басқа блокчейндерден толықтыру",
        "minimumAmount": "Ең төменгі сома: {{amount}}",
        "maximumAmount": "Ең жоғары сома: {{amount}}"
    },
    "order": {
        "enterAmount": "Аударым сомасын енгізіңіз",
        "give": "Жібересіз",
        "get": "Аласыз",
        "exchangeRate": "Бағам",
        "networkServiceFee": "Желі және қызмет ақысы",
        "serviceFee": "Қызмет ақысы",
        "poweredBy": "Қызмет көрсетуші",
        "continue": "Жалғастыру",
        "sendToDeposit": "Толықтыру мекенжайына {{currency}} жіберіңіз",
        "waitingTransfer": "Аударым күтілуде…",
        "amount": "Сома",
        "address": "Мекенжай",
        "network": "Желі",
        "youSend": "Жібересіз",
        "wallet": "Әмиян",
        "youGet": "Аласыз",
        "closeOrder": "Тапсырысты жабу",
        "deposit": "Толықтыру",
        "underReview": "Тексерілуде",
        "reviewDescription": "Changelly аударымыңызды тексеріп жатыр. Күте тұрыңыз және қаражатты қайта жібермеңіз.",
        "waitingForTransfer": "Аударым күтілуде",
        "chooseCrypto": "Криптовалютаны таңдаңыз",
        "chooseAsset": "Алғыңыз келетін активті таңдаңыз:",
        "orderCloseTitle": "Осы тапсырысты жабуды қалайтыныңызға сенімдісіз бе?",
        "orderCloseDescription": "Тапсырыс жабылған соң көрсетілген мекенжайға жіберіліп қойған қаражаттың бәрі біржола жоғалады, оны қайтару мүмкін болмайды.\n\nМәселе не сұрақ туындаса, қолдау қызметімізге хабарласыңыз.",
        "orderCloseConfirm": "Иә, тапсырысты жабуға келісемін",
        "contactSupport": "Қолдау қызметіне хабарласу",
        "info": {
            "title": {
                "pending": "Қаражат жолда",
                "success": "Қаражат сәтті түсті",
                "failure": "Шотты толықтыру сәтсіз аяқталды"
            },
            "description": {
                "pending": "Төлем қабылданды. Шотты толықтыру 5 минуттан 10 сағатқа дейін созылады.",
                "success": "Криптовалюта шотыңызға түсті",
                "failure": "Төлем өтпеді. Қолдау қызметіне хабарласыңыз."
            },
            "notifications": {
                "amountCopiedSuccess": "Сома көшірілді",
                "payAddressCopiedSuccess": "Мекенжай көшірілді",
                "orderClosedSuccess": "Тапсырыс жабылды"
            },
            "status": {
                "pending": "Жолда",
                "success": "Төлем сәтті өтті",
                "failure": "Төлем өтпеді"
            }
        }
    },
    "w5": {
        "banner": {
            "title": "W5 әмиянын қосу",
            "description": "Газ ақысын GRAM-мен төлемей USDT жіберу"
        },
        "update": {
            "title": "Әмиянды W5 нұсқасына жаңарту",
            "subtitle_1": "Газ ақысын GRAM-мен төлемей USDT жіберу",
            "description_1": "Енді USDT жіберу үшін GRAM қажет емес. Транзакция комиссиясын токен балансынан төлеуге болады.",
            "subtitle_2": "Комиссияны үнемдеңіз",
            "description_2": "W5 бір транзакциядағы операция санын 60 есе арттырып, комиссияны едәуір үнемдеуге мүмкіндік береді.",
            "subtitle_3": "Қалпына келтіру тіркесіңіз өзгермейді",
            "description_3": "V4 және W5 әмияндарының қалпына келтіру тіркесі бірдей. Басты беттің жоғарғы жағынан қажетті мекенжайды таңдап, кез келген уақытта басқа нұсқаға ауыса аласыз.",
            "switch_button": "W5 нұсқасына ауысу"
        },
        "gaslessInfo": "Бұл токенді жібергенде газ ақысын төлеу үшін GRAM қажет емес. Комиссия тікелей токен балансыңыздан алынады."
    },
    "browser": {
        "suggestions": {
            "tonviewer": "Tonviewer ұсынған TON шолғышы: блокчейнді талдау",
            "stonFi": "STON.fi — TON блокчейніне арналған AMM DEX",
            "domains": ".ton домендерін сатып алу",
            "cryptoBlog": "Crypto Penetration блогы 🔩",
            "getgems": "Getgems — TON NFT нарығы"
        },
        "listings": {
            "categories": {
                "other": "Басқа",
                "exchange": "Биржалар",
                "defi": "DeFi",
                "nft": "NFT",
                "games": "Ойындар",
                "social": "Әлеуметтік желілер",
                "utils": "Құралдар",
                "services": "Қызметтер"
            },
            "title": "Сізге арналған"
        },
        "refresh": "Қайта жүктеу",
        "back": "Артқа",
        "forward": "Алға",
        "share": "Бөлісу",
        "search": {
            "placeholder": "Іздеу",
            "invalidUrl": "URL қате",
            "urlNotReachable": "URL мекенжайы қолжетімсіз",
            "suggestions": {
                "web": "{{engine}} арқылы іздеу",
                "ddg": "DuckDuckGo",
                "google": "Google"
            }
        },
        "alertModal": {
            "message": "Сіз үшінші тараптың веб-қолданбасын ашқалы тұрсыз. Мұндай қолданбалардың мазмұны мен қауіпсіздігіне біз жауап бермейміз.",
            "action": "Ашу"
        }
    },
    "swap": {
        "title": "DeDust.io — The Open Network желісіндегі AMM DEX",
        "description": "Сіз Tonhub компаниясына қатысы жоқ тәуелсіз тарап басқаратын DeDust.io қызметін пайдаланғалы тұрсыз.\nЖалғастыру үшін пайдалану шарттары мен құпиялық саясатына келісуіңіз керек",
        "termsAndPrivacy": "Мына құжаттарды оқып, келісемін: ",
        "dontShowTitle": "DeDust.io үшін қайта көрсетпеу"
    },
    "mandatoryAuth": {
        "title": "Сақтық көшірмеңізді тексеріңіз",
        "description": "Әмиянды ашқанда тексеруді қосыңыз. Бұл банк картаңыздың деректерін қорғауға көмектеседі.",
        "alert": "Әмиян баптауларындағы «Қауіпсіздік» бөлімінен 24 құпия сөзді жазып алыңыз. Телефонды жоғалтсаңыз не PIN кодты ұмытсаңыз, бұл әмиянға кіруді қалпына келтіруге көмектеседі.",
        "confirmDescription": "Әмиянымның 24 құпия сөзін жазып алып, қауіпсіз жерге сақтадым",
        "action": "Қосу",
        "settingsDescription": "Қолданбада банк өнімдері көрсетілгендіктен жеке басты растау қажет. Растауды қосқанша құпия деректер жасырын болады"
    },
    "update": {
        "callToAction": "Tonhub қолданбасын жаңарту",
        "forceTitle": "Жаңарту қажет",
        "forceDescription": "Tonhub қолданбасының бұл нұсқасына енді қолдау көрсетілмейді. Жалғастыру үшін қолданбаны жаңартыңыз.",
        "forceSupport": "Қолдау қызметіне хабарласу"
    },
    "savings": {
        "ton": "GRAM жинақ шоты",
        "usdt": "USDT жинақ шоты",
        "general": "{{symbol}} жинақ шоты"
    },
    "spending": {
        "ton": "GRAM шығын шоты",
        "usdt": "USDT шығын шоты",
        "general": "{{symbol}} шығын шоты"
    },
    "solana": {
        "instructions": {
            "createAssociatedTokenAccount": "ATA жасау",
            "unknown": "Белгісіз нұсқау",
            "systemTransfer": "SOL аударымы",
            "createAccount": "Шот ашу",
            "tokenTransfer": "Токен аударымы",
            "depositCard": "Шотты толықтыру",
            "closeCard": "Картаны жабу",
            "updateCardLimits": "Карта лимиттерін жаңарту",
            "executeWithdrawal": "Қаражат шығаруды орындау",
            "cancelWithdrawal": "Шығарудан бас тарту",
            "allocateWithdrawals": "Қаражат шығару өтінімдерін бөлу",
            "deleteCard": "Картаны жою",
            "updateCardStateV2": "Карта күйін жаңарту",
            "createRoot": "Root жасау",
            "issueCard": "Карта шығару",
            "refund": "Ақшаны қайтару",
            "syncCardBalance": "Карта балансын синхрондау",
            "updateCardState": "Карта күйін жаңарту",
            "withdrawFromTreasure": "Қазынадан қаражат шығару",
            "addToWhitelist": "Рұқсат тізіміне қосу",
            "removeFromWhitelist": "Рұқсат тізімінен шығару",
            "resetWhitelist": "Рұқсат тізімін бастапқы күйіне қайтару",
            "changeController": "Басқарушыны өзгерту",
            "changeGracefulPeriod": "Жеңілдік мерзімін өзгерту",
            "assignNewTreasureAuthority": "Қазынаның жаңа басқарушысын тағайындау",
            "setSupportAuthority": "Қолдау қызметінің өкілін белгілеу",
            "setWithdrawalConfig": "Шығару параметрлерін орнату",
            "fixIncorrectDeposit": "Қате толықтыруды түзету",
            "instruction-12": "Аударым"
        },
        "banner": {
            "title": "Енді Solana қолжетімді",
            "description": "SOL және USDC алыңыз, сақтаңыз және жіберіңіз"
        }
    },
    "iban": {
        "banner": {
            "title": "IBAN арқылы толықтыру",
            "description": "Ерте қол жеткізу"
        }
    },
    "walletRequests": {
        "title": "Біреу сізге қаражат жібергісі келеді. Бұл сіздің мекенжайыңыз екенін растаңыз",
        "description": "Мекенжай иесі Tonhub қолданбасын пайдаланса, одан мекенжайдың дұрыс әрі өзіне тиесілі екенін растауды сұрай аласыз",
        "request": "Растауды сұрау",
        "confirmed": "Мекенжай расталды!",
        "declined": "Сұрау қабылданбады",
        "expired": "Сұрау мерзімі өтті",
        "pending": "Растау күтілуде…"
    },
    "aiChat": {
        "title": "ЖИ көмекшісі",
        "sessionId": "Сеанс",
        "connecting": "Қосылуда…",
        "noConnection": "Байланыс жоқ",
        "welcomeTitle": "ЖИ чатына қош келдіңіз!",
        "welcomeSubtitle": "Шығындарыңыз туралы сұрақ қойыңыз немесе кеңес сұраңыз",
        "placeholder": "Хабарлама жазыңыз…",
        "characterCount": "{{count}}/1000",
        "recoveringRequest": "Сұрау қалпына келтірілуде…",
        "clearHistory": "Тарихты тазалау",
        "reconnect": "Қайта қосылу",
        "messageTooLong": "Хабарлама тым ұзын. Ең көбі 1000 таңбаға рұқсат.",
        "notConnected": "Чат серверіне қосылмаған",
        "loadingProfile": "Профиль жүктелуде…",
        "profileNotAvailable": "Профиль қолжетімсіз. Holders шотыңызды тексеріңіз.",
        "errors": {
            "certificateError": "Сертификатты тексеру мүмкін болмады. Сервердің SSL баптауларын тексеріңіз.",
            "connectionError": "WebSocket қосылымының қатесі",
            "sessionNotFound": "Сеанс табылмады",
            "invalidUserId": "Пайдаланушы ID пішімі қате"
        },
        "initMessage": {
            "holdersTx": "Осы транзакция туралы толығырақ айтып беріңіз: {{tx}}"
        },
        "banner": {
            "title": "Ақылды қаржы",
            "description": "Шығындарыңызды жақсырақ түсінудің тиімді жолдары"
        },
        "tx": {
            "transaction": "{{type}} транзакциясы",
            "categories": {
                "any": "Кез келген",
                "culture": "Мәдениет",
                "entertainment": "Ойын-сауық",
                "finance": "Қаржы",
                "groceries": "Азық-түлік",
                "health_and_beauty": "Денсаулық және сұлулық",
                "home_and_utilities": "Үй және коммуналдық қызметтер",
                "professional_services": "Кәсіби қызметтер",
                "public_administrations": "Мемлекеттік органдар",
                "restaurants": "Мейрамханалар",
                "shopping": "Сауда",
                "software": "Бағдарламалық жасақтама",
                "transport": "Көлік",
                "travel": "Саяхат",
                "withdrawal": "Қаражат шығару",
                "purchase": "Сатып алу",
                "general": "Жалпы",
                "purchase_reversal": "Қайтарылған қаражат",
                "deposit": "Толықтыру",
                "other": "Жүйе"
            }
        }
    }
};

export default schema;
