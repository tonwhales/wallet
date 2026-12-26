import type { DraftSchema } from "./drafts";

const schema: DraftSchema = {
    "lang": "ky",
    "common": {
        "testnetOnly": "{{service}} сыноо тармагында гана иштейт",
        "mainnetOnly": "{{service}} негизги тармакта гана иштейт",
        "and": "жана",
        "accept": "Кабыл алуу",
        "start": "Баштоо",
        "continue": "Улантуу",
        "continueAnyway": "Баары бир улантуу",
        "back": "Артка",
        "logout": "Чыгуу",
        "logoutFrom": "{{name}} аккаунтунан чыгуу",
        "cancel": "Жокко чыгаруу",
        "balance": "Баланс",
        "totalBalance": "Жалпы баланс",
        "walletAddress": "Капчыктын дареги",
        "recipientAddress": "Алуучунун дареги",
        "recipient": "Алуучу",
        "copy": "Көчүрүү",
        "copiedAlert": "Алмашуу буферине көчүрүлдү",
        "copied": "Көчүрүлдү",
        "share": "Бөлүшүү",
        "send": "Жөнөтүү",
        "yes": "Ооба",
        "no": "Жок",
        "amount": "Сумма",
        "today": "Бүгүн",
        "yesterday": "Кечээ",
        "comment": "Түшүндүрмө",
        "products": "Өнүмдөр",
        "confirm": "Ырастоо",
        "soon": "жакында",
        "in": "ичинде",
        "max": "Макс.",
        "close": "Жабуу",
        "delete": "Өчүрүү",
        "apply": "Колдонуу",
        "domainOrAddress": "Капчыктын дареги же домен",
        "domainOrAddressOrContact": "Дарек, домен же ат",
        "domain": "Домен",
        "search": "Издөө",
        "termsOfService": "Колдонуу шарттары",
        "privacyPolicy": "Купуялык саясаты",
        "apy": "APY",
        "tx": "Транзакция",
        "add": "Кошуу",
        "connect": "Туташтыруу",
        "gotIt": "Түшүнүктүү",
        "error": "Ката",
        "wallet": "Капчык",
        "wallets": "Капчыктар",
        "cards": "Карталар",
        "later": "Кийинчерээк",
        "select": "Тандоо",
        "show": "Көрсөтүү",
        "hide": "Жашыруу",
        "showAll": "Баарын көрсөтүү",
        "hideAll": "Баарын жашыруу",
        "done": "Даяр",
        "mainWallet": "Негизги капчык",
        "walletName": "Капчыктын аталышы",
        "from": "Кимден",
        "to": "Кимге",
        "transaction": "Транзакция",
        "somethingWentWrong": "Бир нерсе туура эмес кетти",
        "checkInternetConnection": "Интернет байланышын текшериңиз",
        "reload": "Кайра жүктөө",
        "errorOccurred": "Ката чыкты: {{error}}",
        "recent": "Акыркы",
        "ok": "OK",
        "attention": "Көңүл буруңуз",
        "save": "Сактоо",
        "assets": "Активдер",
        "message": "Билдирүү",
        "messages": "Билдирүүлөр",
        "airdrop": "Аирдроп",
        "myWallets": "Капчыктарым",
        "showMore": "Дагы көрсөтүү",
        "balances": "Баланстар",
        "loading": "Жүктөлүүдө…",
        "notFound": "Табылган жок",
        "unverified": "Ырасталган эмес",
        "addressBook": "Дарек китепчеси",
        "gasless": "Комиссия токен менен",
        "address": "Дарек",
        "poolAddress": "Пулдун дареги",
        "currencyChanged": "Валюта өзгөрдү",
        "required": "милдеттүү",
        "operation": "Аракет",
        "description": "Сүрөттөмө",
        "openSettings": "Жөндөөлөрдү ачуу",
        "exchanges": "Биржалар",
        "directDepositAddress": "Түз толуктоо дареги",
        "goBackTo": "{{name}} барагына кайтуу",
        "viewIn": "{{name}} аркылуу көрүү",
        "moreAbout": "{{name}} тууралуу кененирээк"
    },
    "syncStatus": {
        "connecting": "Туташууда",
        "updating": "Жаңыртылууда",
        "online": "Туташты"
    },
    "home": {
        "home": "Башкы бет",
        "history": "Таржымал",
        "browser": "Браузер",
        "settings": "Жөндөөлөр"
    },
    "settings": {
        "version": "{{version}} версиясы",
        "title": "Дагы",
        "backupKeys": "Капчыктын камдык көчүрмөсүн түзүү",
        "holdersAccounts": "Чыгымдар эсептери",
        "migrateOldWallets": "Эски капчыктарды көчүрүү",
        "termsOfService": "Колдонуу шарттары",
        "privacyPolicy": "Купуялык саясаты",
        "developerTools": "Иштеп чыгуучу куралдары",
        "spamFilter": "Спам чыпкасы",
        "primaryCurrency": "Негизги валюта",
        "experimental": "Сыноодогу функциялар",
        "support": {
            "title": "Колдоо кызматы",
            "telegram": "Telegram",
            "form": "Колдоо кызматына кайрылуу",
            "holders": "Банк картасы жана эсептер",
            "tonhub": "Tonhub"
        },
        "telegram": "Telegram каналыбызга жазылыңыз",
        "rateApp": "Колдонмону баалоо",
        "deleteAccount": "Аккаунтту өчүрүү",
        "theme": "Тема",
        "searchEngine": "Издөө тутуму",
        "deleteWallet": "Капчыкты өчүрүү",
        "deleteWalletWithName": "«{{name}}» капчыгын өчүрүү",
        "disconnectWallet": "Капчыкты ажыратуу",
        "disconnectWalletWithName": "«{{name}}» капчыгын ажыратуу",
        "language": "Тил"
    },
    "walletImportSelector": {
        "description": "Калыбына келтирүү сөз айкашын киргизиңиз же Ledger түзмөгүн коопсуз туташтырыңыз",
        "title": "Капчыкты импорттоо",
        "seed": "Калыбына келтирүү сөздөрүн киргизиңиз"
    },
    "ledgerOnboarding": {
        "title": "Коопсуздукту жөндөө",
        "description": "Ledger түзмөгүн туташтыруудан мурун коопсуздукту жөндөөнү аяктоо үчүн кошумча капчык түзөбүз",
        "button": "Капчык түзүү"
    },
    "theme": {
        "title": "Тема",
        "light": "Жарык",
        "dark": "Караңгы",
        "system": "Тутумдагыдай"
    },
    "wallet": {
        "sync": "Капчыктын маалыматтары жүктөлүүдө",
        "balanceTitle": "Gram балансы",
        "owner": "Ээси",
        "mainAccount": "Негизги эсеп",
        "actions": {
            "receive": "Алуу",
            "send": "Жөнөтүү",
            "buy": "Сатып алуу",
            "swap": "Алмаштыруу",
            "deposit": "Толуктоо",
            "payments": "Төлөмдөр",
            "scan": "Сканерлөө"
        },
        "empty": {
            "message": "Азырынча транзакция жок",
            "receive": "GRAM алуу",
            "description": "Биринчи транзакцияңызды жасаңыз"
        },
        "pendingTransactions": "Күтүүдөгү транзакциялар"
    },
    "transactions": {
        "title": "Транзакциялар",
        "history": "Таржымал",
        "filter": {
            "holders": "Карталар",
            "ton": "Капчыктын транзакциялары",
            "any": "Баары",
            "type": "Түрү",
            "accounts": "Чыгымдар"
        }
    },
    "tx": {
        "sending": "Жөнөтүлүүдө",
        "sent": "Жөнөтүлдү",
        "received": "Алынды",
        "bounced": "Кайтып келди",
        "tokenTransfer": "Токен которуу",
        "airdrop": "Аирдроп",
        "tokenMint": "Токен чыгаруу",
        "failed": "Аткарылган жок",
        "timeout": "Күтүү убактысы бүттү",
        "batch": "Транзакциялар топтому"
    },
    "txPreview": {
        "sendAgain": "Кайра жөнөтүү",
        "blockchainFee": "Тармак комиссиясы",
        "blockchainFeeDescription": "Бул комиссия GAS деп да аталат. Ал транзакцияны блокчейнде ийгиликтүү иштетүү үчүн керек. GAS өлчөмү валидаторлор транзакцияны блокко киргизүү үчүн аткара турган иштин көлөмүнө жараша болот."
    },
    "receive": {
        "title": "Алуу",
        "subtitleTon": "Бул дарекке TON тармагындагы Gram жана токендерди гана жөнөтүңүз. Болбосо каражатыңыздан айрылып калышыңыз мүмкүн.",
        "subtitleSolana": "Бул дарекке Solana тармагындагы SOL жана SPL токендерин гана жөнөтүңүз. Болбосо каражатыңыздан айрылып калышыңыз мүмкүн.",
        "share": {
            "title": "Tonhub дарегим",
            "button": "Реквизиттерди бөлүшүү",
            "error": "Даректи бөлүшүү мүмкүн болгон жок. Кайра аракет кылыңыз же колдоо кызматына кайрылыңыз"
        },
        "holdersJettonWarning": "Бул дарекке {{symbol}} гана жөнөтүңүз. Башка токен жөнөтсөңүз, аны жоготосуз.",
        "assets": "Токендер жана эсептер",
        "fromExchange": "Биржадан толуктоо",
        "fromAnotherWallet": "Башка капчыктан толуктоо",
        "otherCoins": "Башка токендер",
        "deposit": "Кайсы эсепке"
    },
    "transfer": {
        "title": "Жөнөтүү",
        "titleAction": "Аракет",
        "confirm": "Улантууну чын эле каалайсызбы?",
        "error": {
            "invalidAddress": "Дарек туура эмес",
            "invalidAddressMessage": "Алуучунун дарегин текшериңиз",
            "invalidAmount": "Сумма туура эмес",
            "invalidDomain": "Домен туура эмес",
            "invalidDomainString": "Кеминде 4, эң көп 126 белги киргизиңиз. Латын тамгаларын (a-z), цифраларды (0-9) жана дефисти (-) колдонсоңуз болот. Башына же аягына дефис коюуга болбойт.",
            "sendingToYourself": "Өзүңүзгө монета жөнөтө албайсыз",
            "zeroCoins": "Тилекке каршы, нөл монета жөнөтүүгө болбойт",
            "zeroCoinsAlert": "Нөл монета жөнөткөнү жатасыз",
            "notEnoughCoins": "Балансыңызда каражат жетишсиз",
            "addressIsForTestnet": "Бул дарек сыноо тармагына таандык",
            "addressCantReceive": "Бул дарек монета кабыл ала албайт",
            "addressIsNotActive": "Бул капчыкта транзакция таржымалы жок",
            "addressIsNotActiveDescription": "Демек, бул капчыктын дарегинен бир да транзакция жасалган эмес",
            "invalidTransaction": "Транзакция жараксыз",
            "invalidTransactionMessage": "Транзакциянын чоо-жайын текшериңиз",
            "memoRequired": "Каражатты жоготпоо үчүн memo/тег кошуңуз",
            "holdersMemoRequired": "Түшүндүрмө/MEMO",
            "memoChange": "Memo/тегди «{{memo}}» деп өзгөртүү",
            "gaslessFailed": "Транзакция жөнөтүлгөн жок",
            "gaslessFailedMessage": "Кайра аракет кылыңыз же колдоо кызматына кайрылыңыз",
            "gaslessFailedEstimate": "Комиссияларды эсептөө мүмкүн болгон жок. Кийинчерээк кайра аракет кылсаңыз же колдоо кызматына кайрылсаңыз болот",
            "gaslessCooldown": "Газ акысын токен менен бир нече мүнөттө бир гана жолу төлөй аласыз. Күтүңүз же транзакция акысын GRAM менен төлөңүз.",
            "gaslessCooldownTitle": "Кийинки транзакцияга чейин бир нече мүнөт күтүңүз",
            "gaslessCooldownWait": "Күтөм",
            "gaslessCooldownPayTon": "Газ акысын GRAM менен төлөө",
            "gaslessNotEnoughFunds": "Каражат жетишсиз",
            "gaslessNotEnoughFundsMessage": "Газ акысы өзүнчө төлөнбөгөн которуунун суммасы комиссия менен кошо балансыңыздан ашат. Азыраак жөнөтүп көрүңүз же колдоо кызматына кайрылыңыз",
            "gaslessTryLater": "Кийинчерээк кайра аракет кылыңыз",
            "gaslessTryLaterMessage": "Кийинчерээк кайра аракет кылсаңыз же колдоо кызматына кайрылсаңыз болот",
            "gaslessNotEnoughCoins": "Жөнөтүү комиссиясы — {{fee}}, {{missing}} жетпейт",
            "notEnoughJettons": "{{symbol}} жетишсиз",
            "jettonChange": "Алуучу {{symbol}} которууларын гана кабыл алат. Алуучуну же которуу валютасын өзгөртүңүз",
            "ledgerErrorConnectionTitle": "Ledger туташкан эмес",
            "ledgerErrorConnectionMessage": "Ledger түзмөгүңүздү туташтырып, кайра аракет кылыңыз",
            "notEnoughGasTitle": "Газ акысына GRAM жетишсиз",
            "notEnoughGasMessage": "Капчыгыңызды GRAM менен толуктап (дагы кеминде {{diff}} GRAM керек), кайра аракет кылыңыз"
        },
        "changeJetton": "{{symbol}} валютасына өтүү",
        "sendAll": "Макс.",
        "scanQR": "QR кодду сканерлөө",
        "sendTo": "Кимге жөнөтүлөт",
        "fee": "Блокчейн комиссиясы: {{fee}}",
        "feeEmpty": "Комиссиялар кийин эсептелет",
        "feeTitle": "Блокчейн комиссиялары",
        "feeTotalTitle": "Жалпы блокчейн комиссиясы",
        "purpose": "Транзакциянын максаты",
        "comment": "Билдирүү (милдеттүү эмес)",
        "commentDescription": "Бул билдирүү блокчейнде баарына көрүнөт",
        "commentRequired": "Жөнөтөрдөн мурун memo/тегди текшериңиз",
        "commentLabel": "Билдирүү",
        "checkComment": "Жөнөтөрдөн мурун текшериңиз",
        "confirmTitle": "Транзакцияны ырастоо",
        "confirmManyTitle": "{{count}} транзакцияны ырастоо",
        "unknown": "Белгисиз аракет",
        "moreDetails": "Кененирээк",
        "gasFee": "Газ акысы",
        "contact": "Байланышыңыз",
        "firstTime": "Биринчи жолу жөнөтүп жатасыз",
        "requestsToSign": "{{app}} кол коюуңузду суранууда",
        "smartContract": "Смарт-келишим аракети",
        "txsSummary": "Жалпы",
        "txsTotal": "Жалпы сумма",
        "gasDetails": "Газ акысы тууралуу",
        "jettonGas": "Токен жөнөтүүгө керектүү газ",
        "unusualJettonsGas": "Газ акысы адаттагыдан жогору",
        "unusualJettonsGasTitle": "Токен жөнөтүү акысы — {{amount}} GRAM",
        "unusualJettonsGasMessage": "Токен транзакциясынын комиссиясы (газ акысы) адаттагыдан жогору",
        "addressNotActive": "Бул капчыктан транзакция жөнөтүлө элек",
        "wrongJettonTitle": "Токен туура эмес",
        "wrongJettonMessage": "Сизде жок токенди жөнөткөнү жатасыз",
        "notEnoughJettonsTitle": "Токен жетишсиз",
        "notEnoughJettonsMessage": "Колуңуздагыдан көп токен жөнөткөнү жатасыз",
        "aboutFees": "Комиссиялар тууралуу",
        "aboutFeesDescription": "Блокчейндеги транзакция комиссиясы тармактын жүгүнө, транзакциянын көлөмүнө, газдын баасына, блокчейндин жөндөөлөрүнө жана башка жагдайларга жараша болот. Транзакцияларды иштетүүгө суроо-талап же транзакциянын (билдирүүнүн/түшүндүрмөнүн) көлөмү өскөн сайын комиссия жогорулайт.",
        "gaslessTransferSwitch": "Газ акысын {{symbol}} менен төлөө",
        "solana": {
            "error": {
                "title": "Solana транзакциясында ката",
                "networkRequestFailed": "Тармак катасы. Кийинчерээк кайра аракет кылсаңыз же колдоо кызматына кайрылсаңыз болот",
                "connectionTimeout": "Туташуу убактысы бүттү. Кийинчерээк кайра аракет кылсаңыз же колдоо кызматына кайрылсаңыз болот",
                "connectionRefused": "Туташуу четке кагылды. Кийинчерээк кайра аракет кылсаңыз же колдоо кызматына кайрылсаңыз болот",
                "connectionReset": "Байланыш үзүлдү. Кийинчерээк кайра аракет кылсаңыз же колдоо кызматына кайрылсаңыз болот",
                "insufficientLamports": "SOL жетишсиз",
                "insufficientLamportsWithAmount": "SOL жетишсиз, дагы {{amount}} керек",
                "insufficientTokenFunds": "Токен жетишсиз",
                "rateLimited": "Азыр суроо-талап жогору. Кийинчерээк кайра аракет кылсаңыз же колдоо кызматына кайрылсаңыз болот",
                "signingFailed": "Транзакцияга кол коюлган жок",
                "insufficientFundsForRentTitle": "Баланс эң аз суммадан төмөн",
                "insufficientFundsForRent": "{{address}} дарегине жөнөтүүгө SOL жетишсиз. Болжолдуу эң аз баланс: {{amount}}",
                "blockhashExpired": "Транзакциянын мөөнөтү бүттү. Кайра аракет кылыңыз",
                "accountNotFound": "Алуучунун эсеби табылган жок",
                "accountNotInitialized": "Алуучунун эсеби блокчейнде ишке кире элек",
                "insufficientFundsForFee": "Транзакция акысына SOL жетишсиз",
                "customProgramError": "Программа катасы (коду: {{code}})",
                "transactionTooLarge": "Транзакциянын көлөмү өтө чоң",
                "duplicateTransaction": "Бул транзакция мурун эле иштетилген",
                "simulationFailed": "Транзакцияны моделдөө ишке ашкан жок",
                "unknownError": "Белгисиз ката чыкты"
            }
        }
    },
    "auth": {
        "phoneVerify": "Телефонду ырастоо",
        "phoneNumber": "Телефон номери",
        "phoneTitle": "Номериңиз",
        "phoneSubtitle": "Номериңизди ырастоо үчүн\nкод жөнөтөбүз.",
        "codeTitle": "Кодду киргизиңиз",
        "codeSubtitle": "Ырастоо кодун бул номерге жөнөттүк: ",
        "codeHint": "Код",
        "title": "{{name}} тутумуна кирүү",
        "message": "{{wallet}} капчык эсебиңизге туташууну суранууда",
        "hint": "Колдонмого каражат которулбайт жана монеталарыңызды колдонууга уруксат берилбейт.",
        "action": "Уруксат берүү",
        "expired": "Кирүү сурамынын мөөнөтү бүттү",
        "failed": "Кирүү мүмкүн болгон жок",
        "completed": "Кирүү сурамы мурун эле аткарылган",
        "authorized": "Уруксат сурамы жактырылды",
        "authorizedDescription": "Эми колдонмого кайта аласыз.",
        "noExtensions": "Азырынча кеңейтме жок",
        "noApps": "Азырынча туташкан колдонмо жок",
        "name": "Туташкан колдонмолор",
        "yourWallet": "Капчыгыңыз",
        "revoke": {
            "title": "Кирүү уруксатын жокко чыгарууну чын эле каалайсызбы?",
            "message": "Капчык менен колдонмонун байланышы үзүлөт, бирок каалаган убакта кайра туташып көрсөңүз болот.",
            "action": "Уруксатты жокко чыгаруу"
        },
        "apps": {
            "title": "Ишенимдүү колдонмолор",
            "delete": {
                "title": "Бул кеңейтме өчүрүлсүнбү?",
                "message": "Капчык менен кеңейтменин байланышы үзүлөт, бирок каалаган убакта кайра туташып көрсөңүз болот."
            },
            "description": "Сиз уруксат берген колдонмолор менен кеңейтмелер бул жерде көрүнөт. Каалаган колдонмонун же кеңейтменин уруксатын каалаган убакта жокко чыгара аласыз.",
            "installExtension": "Бул колдонмонун кеңейтмесин орнотуп, ачыңыз",
            "moreWallets": "Башка капчыктар ({{count}})",
            "connectionSecureDescription": "Колдонмого каражат которулбайт жана монеталарыңызды колдонууга уруксат берилбейт",
            "invalidManifest": "Колдонмонун манифестинде ката",
            "invalidManifestDescription": "Колдонмо капчыгыңызга туташа алган жок. Колдонмонун колдоо кызматына кайрылыңыз.",
            "authorized": "{{name}} капчыгыңызга туташты"
        },
        "consent": "«Улантуу» баскычын басуу менен төмөнкүлөргө макул болосуз:"
    },
    "install": {
        "title": "Туташуу сурамы",
        "message": "<strong>{{name}}</strong> аккаунтуңузга туташкысы келет",
        "action": "Орнотуу"
    },
    "sign": {
        "title": "Кол коюу сурамы",
        "message": "Билдирүүгө кол коюу суралды",
        "hint": "Колдонмого каражат которулбайт жана ага монеталарыңызга кирүүгө уруксат берилбейт.",
        "action": "Кол коюу",
        "binary": "Экилик маалымат камтылган билдирүү",
        "binaryData": "Экилик маалыматтар",
        "cellSchema": "Уячанын схемасы",
        "cellData": "Уячанын маалыматтары"
    },
    "migrate": {
        "title": "Эски капчыктарды көчүрүү",
        "subtitle": "Эскирген капчыктарды колдонгон болсоңуз, эски даректериңиздеги бардык каражатты автоматтык түрдө которо аласыз.",
        "inProgress": "Эски капчыктар көчүрүлүүдө…",
        "transfer": "{{address}} дарегинен монеталар которулууда",
        "check": "{{address}} дареги текшерилүүдө",
        "keyStoreTitle": "Жаңы коргоо ыкмасына өтүү",
        "keyStoreSubtitle": "Ачкычтарыңыз дайыма коопсуз болушу үчүн коргоо ыкмасын жаңырттык. Ачкычтарды жаңы корголгон сактагычка көчүрүүгө уруксатыңыз керек.",
        "failed": "Көчүрүү ишке ашкан жок"
    },
    "qr": {
        "title": "Камераны QR кодго багыттаңыз",
        "requestingPermission": "Камераны колдонууга уруксат суралууда…",
        "noPermission": "QR коддорду сканерлөө үчүн камераны колдонууга уруксат бериңиз",
        "requestPermission": "Жөндөөлөрдү ачуу",
        "failedToReadFromImage": "Сүрөттөгү QR код окулган жок",
        "galleryPermissionTitle": "Уруксат керек",
        "galleryPermissionMessage": "Сүрөттөрдөгү QR коддорду сканерлөө үчүн колдонмого галереяга кирүүгө уруксат керек"
    },
    "products": {
        "addNew": "Жаңы өнүм кошуу",
        "tonConnect": {
            "errors": {
                "connection": "Туташуу катасы",
                "invalidKey": "dApp ачкычы жараксыз",
                "invalidSession": "Сеанс жараксыз",
                "invalidTestnetFlag": "Тармак жараксыз",
                "alreadyCompleted": "Сурам мурун эле аткарылган",
                "unknown": "Белгисиз ката чыкты. Кайра аракет кылыңыз же колдоо кызматына кайрылыңыз"
            },
            "successAuth": "Туташты"
        },
        "savings": "Аманаттар",
        "accounts": "Токендер",
        "services": "Кеңейтмелер",
        "oldWallets": {
            "title": "Эски капчыктар",
            "subtitle": "Эски капчыктарды көчүрүү үчүн басыңыз"
        },
        "transactionRequest": {
            "title": "Транзакция суралды",
            "subtitle": "Сурамды көрүү үчүн басыңыз",
            "groupTitle": "Транзакция сурамдары",
            "wrongNetwork": "Тармак туура эмес",
            "wrongFrom": "Жөнөтүүчү туура эмес",
            "invalidFrom": "Жөнөтүүчүнүн дареги туура эмес",
            "noConnection": "Колдонмо туташкан эмес",
            "expired": "Сурамдын мөөнөтү бүттү",
            "invalidRequest": "Сурам жараксыз",
            "failedToReport": "Транзакция жөнөтүлдү, бирок Tonhub бул тууралуу колдонмого кабарлай алган жок.",
            "failedToReportCanceled": "Tonhub жыйынтыкты колдонмого билдире алган жок."
        },
        "signatureRequest": {
            "title": "Кол коюу суралды",
            "subtitle": "Сурамды көрүү үчүн басыңыз"
        },
        "staking": {
            "stakedUsde": "Стейкингдеги USDe",
            "earnings": "Киреше",
            "title": "Gram (мурдагы TON) стейкинги",
            "usdeTitle": "USDe стейкинги",
            "balance": "Стейкинг балансы",
            "subtitle": {
                "join": "{{tokenName}} менен {{apy}}%га чейин киреше алыңыз",
                "joined": "{{apy}}%га чейин киреше алыңыз",
                "rewards": "Болжолдуу пайыз",
                "apy": "Салымдын APY көрсөткүчү: ~13,3",
                "devPromo": "Сыноо монеталарыңызды көбөйтүңүз"
            },
            "pools": {
                "title": "Стейкинг пулдары",
                "active": "Активдүү",
                "best": "Эң жакшы",
                "alternatives": "Башка вариант",
                "private": "Жабык пулдар",
                "restrictedTitle": "Пулга кирүү чектелген",
                "restrictedMessage": "Бул стейкинг пулу Whales Club мүчөлөрүнө гана жеткиликтүү",
                "viewClub": "Whales Club менен таанышуу",
                "nominators": "Номинаторлор",
                "nominatorsDescription": "Баары үчүн",
                "club": "Клуб",
                "clubDescription": "Whales Club мүчөлөрү үчүн",
                "team": "Команда",
                "teamDescription": "Ton Whales командасы жана Whales Club клубунун мыкты 15 мүчөсү үчүн",
                "joinClub": "Кошулуу",
                "joinTeam": "Кошулуу",
                "clubBanner": "Клубубузга кошулуңуз",
                "clubBannerLearnMore": "Клубубуз тууралуу",
                "clubBannerDescription": "Whales Club мүчөлөрүбүз үчүн",
                "teamBanner": "Командабызга кошулуңуз",
                "teamBannerLearnMore": "Командабыз тууралуу",
                "teamBannerDescription": "Командабыз жана Whales Club клубунун мыкты 15 мүчөсү үчүн",
                "epnPartners": "ePN өнөктөштөрү",
                "epnPartnersDescription": "200 000ден ашык веб-мастерге кошулуңуз",
                "moreAboutEPN": "Маалымат",
                "lockups": "Бөгөттөлгөн активдер пулу",
                "lockupsDescription": "Көп өлчөмдө бөгөттөлгөн TON ээлерине кошумча киреше алууга мүмкүндүк берет",
                "tonkeeper": "Tonkeeper",
                "tonkeeperDescription": "TON тармагындагы ыңгайлуу мобилдик капчык",
                "liquid": "Ликвиддүү стейкинг",
                "liquidDescription": "Стейкингге GRAM жөнөтүп, ордуна wsTON токендерин алыңыз",
                "rateTitle": "Алмашуу курсу",
                "liquidUsde": "USDe ликвиддүү стейкинги",
                "liquidUsdeDescription": "Стейкингге USDe жөнөтүп, ордуна tsUSDe токендерин алыңыз",
                "ethenaPoints": "Көбүрөөк сыйлык алыңыз",
                "ethenaPointsDescription": "Стейкинг сыйлыгын көбөйтүү үчүн текшерүүдөн өтүңүз"
            },
            "transfer": {
                "stakingWarning": "Каалаган убакта каалаган суммага жаңы стейкинг баштасаңыз же учурдагы салымды көбөйтсөңүз болот. Эң аз сумма: {{minAmount}}",
                "depositStakeTitle": "Стейкинг",
                "depositStakeConfirmTitle": "Стейкингди ырастоо",
                "withdrawStakeTitle": "Каражат чыгаруу сурамы",
                "withdrawStakeConfirmTitle": "Чыгарууну ырастоо",
                "topUpTitle": "Толуктоо",
                "topUpConfirmTitle": "Толуктоону ырастоо",
                "notEnoughStaked": "Тилекке каршы, стейкингдеги монеталарыңыз жетишсиз",
                "confirmWithdraw": "Чыгарууга сурам берүү",
                "confirmWithdrawReady": "Азыр чыгаруу",
                "restrictedTitle": "Бул стейкинг пулуна кирүү чектелген",
                "restrictedMessage": "Капчыктын дареги уруксат берилгендердин тизмесинде жок болсо, каражатыңыз стейкингге катышпайт. Ал чыгарылганга чейин пулдун балансында калат",
                "notEnoughCoinsFee": "Капчыгыңызда комиссия төлөөгө GRAM жетишсиз. Стейкинг балансында эмес, негизги балансыңызда {{amount}} GRAMдан көбүрөөк каражат болушу керек.",
                "notEnoughCoins": "Стейкинг балансын толуктоого капчыгыңызда каражат жетишсиз",
                "ledgerSignText": "Стейкинг: {{action}}"
            },
            "nextCycle": "Кийинки мезгил",
            "cycleNote": "Бардык транзакциялар мезгил аяктаганда күчүнө кирет",
            "cycleNoteWithdraw": "Сурамыңыз мезгил аяктагандан кийин аткарылат. Каражат чыгарууну кайра ырасташыңыз керек.",
            "buttonTitle": "стейкингге салуу",
            "balanceTitle": "Стейкинг балансы",
            "actions": {
                "deposit": "Каражат салуу",
                "top_up": "Толуктоо",
                "withdraw": "Чыгаруу",
                "calc": "Эсептөө",
                "swap": "Дароо алмаштыруу"
            },
            "join": {
                "title": "TON валидатору болуңуз",
                "message": "Стейкинг бүтүндөй TON экотутумуна пайдалуу. Тармактын коопсуздугуна салым кошуп, сыйлык ала аласыз",
                "buttonTitle": "Киреше ала баштоо",
                "moreAbout": "Ton Whales стейкинг пулу тууралуу кененирээк",
                "earn": "Эң жогорку киреше",
                "onYourTons": "GRAM каражатыңыздан",
                "apy": "13,3%",
                "yearly": "APY",
                "cycle": "Ар 36 саат сайын стейкинг сыйлыгын алыңыз",
                "ownership": "Стейкингге салган GRAM өзүңүздүкү бойдон калат",
                "withdraw": "Каалаган убакта чыгарып, толуктаңыз",
                "successTitle": "{{amount}} GRAM стейкингге салынды",
                "successEtimation": "Болжолдуу жылдык кирешеңиз — {{amount}} GRAM (${{price}}).",
                "successNote": "Стейкингге салган GRAM кийинки мезгил башталганда активдешет."
            },
            "pool": {
                "balance": "Стейкингге салынган жалпы сумма",
                "members": "Номинаторлор",
                "profitability": "Кирешелүүлүк"
            },
            "empty": {
                "message": "Азырынча транзакция жок"
            },
            "pending": "күтүүдө",
            "withdrawStatus": {
                "pending": "Чыгаруу күтүлүүдө",
                "ready": "Чыгарууга даяр",
                "withdrawNow": "Азыр чыгаруу үчүн басыңыз"
            },
            "depositStatus": {
                "pending": "Толуктоо күтүлүүдө"
            },
            "withdraw": "Чыгаруу",
            "sync": "Стейкинг маалыматтары жүктөлүүдө",
            "unstake": {
                "title": "Каражат чыгарууга өтүнмө берүүнү чын эле каалайсызбы?",
                "message": "Эске алыңыз: чыгарууга сурам берсеңиз, күтүүдөгү бардык салымдар да кайтарылат."
            },
            "unstakeLiquid": {
                "title": "wsTON чыгаруу",
                "message": "Мезгил аяктаганда каражатты түз чыгара аласыз же wsTON активин дароо GRAM активине алмаштыра аласыз. Алмашуу аянтчасы: "
            },
            "unstakeLiquidUsde": {
                "title": "tsUSDe чыгаруу",
                "message": "Бөгөттөө мөөнөтү бүтөрү менен (стейкингден чыгарууга биринчи өтүнмө берилгенден 7 күн өткөндө) каражатты чыгара аласыз. tsUSDe токенин дароо USDe токенине алмаштыруу үчүн платформа: "
            },
            "learnMore": "Маалымат",
            "moreInfo": "Кененирээк",
            "calc": {
                "yearly": "Жылдык сыйлык",
                "monthly": "Айлык сыйлык",
                "daily": "Күнүмдүк сыйлык",
                "note": "Бардык комиссиялар эске алынды",
                "text": "Киреше калькулятору",
                "yearlyTopUp": "Толуктагандан кийинки пайда",
                "yearlyTotal": "Бир жылдык жалпы сыйлык",
                "yearlyCurrent": "Учурдагы пайда (бир жылда)",
                "topUpTitle": "Жылдык сыйлыгыңыз",
                "goToTopUp": "Толуктоого өтүү"
            },
            "info": {
                "rate": "13,3%га чейин",
                "rateTitle": "APY",
                "frequency": "Ар 36 саат сайын",
                "frequencyTitle": "Сыйлык берүү жыштыгы",
                "minDeposit": "Эң аз салым",
                "poolFee": "3,3%",
                "poolFeeTitle": "Пул комиссиясы",
                "depositFee": "Толуктоо комиссиясы",
                "withdrawFee": "Чыгаруу комиссиясы",
                "withdrawRequestFee": "Чыгаруу сурамынын комиссиясы",
                "withdrawCompleteFee": "Чыгарууну аяктоо сурамынын комиссиясы",
                "depositFeeDescription": "GRAM салуу комиссиясы. Колдонулбаган сумма капчыгыңызга кайтарылат.",
                "withdrawFeeDescription": "Чыгаруу аракеттеринин акысын жабуу үчүн которулуучу GRAM суммасы. Колдонулбаган бөлүгү капчыгыңызга кайтарылат",
                "withdrawCompleteDescription": "Чыгарууну аяктоо аракеттеринин акысын жабуу үчүн которулуучу GRAM суммасы. Колдонулбаган бөлүгү капчыгыңызга кайтарылат",
                "blockchainFee": "Блокчейн комиссиясы",
                "cooldownTitle": "Жөнөкөйлөтүлгөн мезгил",
                "cooldownActive": "Активдүү",
                "cooldownInactive": "Активдүү эмес",
                "cooldownDescription": "Бул мезгилде бардык транзакциялар дароо күчүнө кирет",
                "cooldownAlert": "Ар бир стейкинг цикли жөнөкөйлөтүлгөн мезгилден башталат. Бул учурда циклдин аягын күтпөй эле каражатты дароо чыгарып же балансты толуктай аласыз. Чыгаруу үчүн экинчи транзакция талап кылынбайт, ошондуктан чыгаруу комиссиясы эки эсе азаят. Эки пулда тең жөнөкөйлөтүлгөн мезгил жүрүп жатса, циклдин кирешесин жоготпой каражатты бир пулдан экинчисине которо аласыз",
                "lockedAlert": "Стейкинг мезгилинде чыгаруу жана толуктоо сурамдары күтүп турат. Бардык транзакциялар мезгил аяктаганда күчүнө кирет"
            },
            "minAmountWarning": "Эң аз сумма — {{minAmount}} GRAM",
            "tryAgainLater": "Кийинчерээк кайра аракет кылыңыз",
            "banner": {
                "estimatedEarnings": "Болжолдуу жылдык кирешеңиз {{amount}} GRAM ({{price}}) өлчөмүндө азаят",
                "estimatedEarningsDev": "Болжолдуу жылдык кирешеңиз азаят",
                "message": "Стейкингди токтотууну чын эле каалайсызбы?"
            },
            "activePools": "Активдүү пулдар",
            "analytics": {
                "operations": "Аракеттер",
                "operationsDescription": "Толуктоо жана чыгаруу",
                "analyticsTitle": "Талдоо",
                "analyticsSubtitle": "Жалпы пайда",
                "labels": {
                    "week": "1 апта",
                    "month": "1 ай",
                    "year": "1 жыл",
                    "allTime": "Баары"
                }
            }
        },
        "holders": {
            "title": "Банк эсеби",
            "loadingLongerTitle": "Туташууда көйгөй бар",
            "loadingLonger": "Интернет байланышын текшерип, баракты кайра жүктөңүз. Көйгөй чечилбесе, колдоо кызматына кайрылыңыз",
            "accounts": {
                "title": "Чыгымдар",
                "prepaidTitle": "Алдын ала төлөнүүчү карталар",
                "account": "Эсеп",
                "basicAccount": "Чыгымдар эсеби",
                "proAccount": "Pro эсеби",
                "noCards": "Карта жок",
                "prepaidCard": "Tonhub Prepaid *{{lastFourDigits}}",
                "prepaidCardDescription": "Күн сайын колдонууга ылайыктуу, толукталуучу карта",
                "hiddenCards": "Жашырылган карталар",
                "hiddenAccounts": "Жашырылган эсептер",
                "primaryName": "Негизги эсеп",
                "paymentName": "Чыгымдар эсеби {{accountIndex}}",
                "vestingName": "Ишенимдүү башкаруу эсеби {{accountIndex}}",
                "vestingPrimaryName": "Ишенимдүү башкаруу эсеби",
                "topUp": "Эсепти толуктоо",
                "addNew": "Жаңы эсеп кошуу",
                "network": "{{networkName}} тармагы"
            },
            "physicalCard": {
                "supportMessage": "Саламатсызбы! Holders пластик картамды жеткирүү боюнча суроом бар."
            },
            "pageTitles": {
                "general": "Tonhub карталары",
                "card": "Tonhub картасы",
                "cardDetails": "Картанын реквизиттери",
                "cardCredentials": "Картанын реквизиттери",
                "cardLimits": "{{cardNumber}} картасынын лимиттери",
                "cardLimitsDefault": "Карта лимиттери",
                "cardDeposit": "GRAM менен толуктоо",
                "transfer": "Которуу",
                "cardSmartContract": "Картанын смарт-келишими",
                "setUpCard": "Картаны жөндөө",
                "pin": "PIN кодду өзгөртүү"
            },
            "card": {
                "card": "Карта",
                "cards": "Holders карталары",
                "title": "Tonhub картасы {{cardNumber}}",
                "defaultSubtitle": "Бардык жерде карта менен USDT же GRAM аркылуу төлөңүз",
                "defaultTitle": "Tonhub картасы",
                "eurSubtitle": "Tonhub EUR",
                "type": {
                    "physical": "Пластик карта",
                    "virtual": "Виртуалдык"
                },
                "notifications": {
                    "type": {
                        "card_ready": "Карта активдештирилди",
                        "deposit": "Картаны толуктоо",
                        "charge": "Төлөм",
                        "charge_failed": "Төлөм",
                        "limits_change": {
                            "pending": "Лимиттер өзгөртүлүүдө",
                            "completed": "Лимиттер өзгөртүлдү"
                        },
                        "card_withdraw": "Капчыкка которуу",
                        "contract_closed": "Келишим жабылды",
                        "card_block": "Карта бөгөттөлдү",
                        "card_freeze": "Карта убактылуу токтотулду",
                        "card_unfreeze": "Карта кайра иштетилди",
                        "card_paid": "Банк картасын чыгаруу"
                    },
                    "category": {
                        "deposit": "Толуктоо",
                        "card_withdraw": "Которуу",
                        "charge": "Сатып алуулар",
                        "charge_failed": "Сатып алуулар",
                        "other": "Башка"
                    },
                    "status": {
                        "charge_failed": {
                            "limit": {
                                "onetime": "Аткарылган жок (бир транзакциянын лимитинен ашты)",
                                "daily": "Аткарылган жок (күндүк лимиттен ашты)",
                                "monthly": "Аткарылган жок (айлык лимиттен ашты)"
                            },
                            "failed": "Аткарылган жок"
                        },
                        "completed": "Аткарылды"
                    }
                }
            },
            "confirm": {
                "title": "Бул экранды жабууну чын эле каалайсызбы?",
                "message": "Бардык өзгөртүүлөрүңүз жокко чыгарылат"
            },
            "enroll": {
                "poweredBy": "TON негизинде, Holders колдоосу менен",
                "description_1": "Смарт-келишимди сиз гана башкарасыз",
                "description_2": "Каражатыңызды сизден башка эч ким колдоно албайт",
                "description_3": "Акчаңыздын чыныгы ээси өзүңүзсүз",
                "moreInfo": "Holders тууралуу кененирээк",
                "buttonSub": "KYC текшерүүсү жана карта чыгаруу болжол менен 5 мүнөт алат",
                "failed": {
                    "title": "Авторизациядан өтүү мүмкүн болгон жок",
                    "noAppData": "Колдонмонун маалыматы жок",
                    "noDomainKey": "Домен ачкычы жок",
                    "createDomainKey": "Домен ачкычын түзүүдө",
                    "fetchToken": "Токенди алууда",
                    "createSignature": "Кол тамга түзүүдө"
                },
                "ledger": {
                    "confirmTitle": "Ledger менен улантуу",
                    "confirmMessage": "Уруксатка кол коюп, капчыктын дарегин ырастаңыз"
                }
            },
            "otpBanner": {
                "title": "Жаңы төлөм сурамы",
                "accept": "Кабыл алуу",
                "decline": "Четке кагуу",
                "expired": "Мөөнөтү бүткөн"
            },
            "banner": {
                "fewMore": "Дагы бир нече кадам калды",
                "ready": "Текшерүү аяктады! Картаңыз даяр!",
                "readyAction": "Азыр алуу",
                "emailAction": "Электрондук почтаңызды ырастаңыз",
                "kycAction": "Өздүгүңүздү ырастаңыз",
                "failedAction": "Текшерүүдөн өтүү мүмкүн болгон жок",
                "dogsTitle": "Эми DOGS да колдоого алынат",
                "dogsSubtitle": "Картаңызды DOGS менен оңой толуктаңыз"
            },
            "dogsbanner": {
                "subtitle": "Картаңызды DOGS менен кооздоп, кошумча мүмкүнчүлүктөрдү колдонуп дүйнө жүзүндө төлөм жасаңыз.",
                "action": "Картаңызды ыңгайлаштырыңыз"
            },
            "transaction": {
                "type": {
                    "cardReady": "Карта активдештирилди",
                    "accountReady": "Эсеп активдештирилди",
                    "deposit": "Эсепти толуктоо",
                    "prepaidTopUp": "Алдын ала төлөнүүчү картаны толуктоо",
                    "payment": "Төлөм",
                    "decline": "Четке кагуу",
                    "refund": "Акчаны кайтаруу",
                    "limitsChanging": "Лимиттер өзгөртүлүүдө",
                    "limitsChanged": "Лимиттер өзгөртүлдү",
                    "cardWithdraw": "Капчыкка которуу",
                    "contractClosed": "Келишим жабылды",
                    "cardBlock": "Карта бөгөттөлдү",
                    "cardFreeze": "Карта убактылуу токтотулду",
                    "cardUnfreeze": "Карта кайра иштетилди",
                    "cardPaid": "Банк картасын чыгаруу",
                    "unknown": "Белгисиз"
                },
                "rejectReason": {
                    "approve": "маалымат жок",
                    "generic": "Көйгөй жаралды окшойт. Кайра аракет кылыңыз. Ката кайталанса, колдоо кызматына кайрылыңыз",
                    "fraud_or_ban": "Көйгөй жаралды окшойт. Кайра аракет кылыңыз. Ката кайталанса, колдоо кызматына кайрылыңыз",
                    "not_able_to_trace_back_to_original_transaction": "Көйгөй жаралды окшойт. Кайра аракет кылыңыз. Ката кайталанса, колдоо кызматына кайрылыңыз",
                    "do_not_honour": "Бул сатуучу үчүн аракетти аткара албайбыз",
                    "card_not_effective": "Картаңыз бөгөттөлгөндүктөн транзакция четке кагылды. Улантуу үчүн мобилдик колдонмодо картанын бөгөтүн алып салыңыз же колдоо кызматына кайрылыңыз",
                    "expired_card": "Картаңыздын мөөнөтү бүттү. Мобилдик колдонмодон жаңы картага буйрутма бериңиз",
                    "incorrect_pin": "PIN коддо көйгөй бар окшойт. Маалыматты текшерип, кайра аракет кылыңыз. Көйгөй чечилбесе, колдоо кызматына кайрылыңыз",
                    "cvc2_or_cvv2_incorrect": "CVV туура эмес. Картанын артындагы үч орундуу кодду текшерип, кайра аракет кылыңыз",
                    "incorrect_expiry_date": "Жарактуулук мөөнөтү туура эмес киргизилди. Картадагы же мобилдик колдонмодогу мөөнөттү текшерип, кайра аракет кылыңыз",
                    "invalid_card_number": "Картанын номери туура эмес киргизилди. Картадагы же мобилдик колдонмодогу номерди текшерип, кайра аракет кылыңыз",
                    "blocked_merchant_country_code": "Бул өлкөдө картаңыз менен транзакция жасоого болбойт",
                    "insufficient_funds": "Бул транзакцияга эсебиңиздеги каражат жетишсиз. Эсепти толуктап, кайра аракет кылыңыз",
                    "exceeds_contactless_payments_daily_limit": "Транзакция четке кагылды: күндүк чыгым лимитинен ашты. Колдоо кызматына кайрылыңыз же эртең кайра аракет кылыңыз",
                    "exceeds_contactless_payments_monthly_limit": "Транзакция четке кагылды: айлык чыгым лимитинен ашты. Колдоо кызматына кайрылыңыз же кийинчерээк кайра аракет кылыңыз",
                    "exceeds_contactless_payments_transaction_limit": "Транзакция четке кагылды: бир транзакциянын эң жогорку суммасынан ашты. Колдоо кызматына кайрылыңыз",
                    "exceeds_contactless_payments_weekly_limit": "Транзакция четке кагылды: жумалык чыгым лимитинен ашты. Колдоо кызматына кайрылыңыз же кийинчерээк кайра аракет кылыңыз",
                    "exceeds_daily_overall_limit": "Транзакция четке кагылды: картадагы күндүк чыгым лимитинен ашты. Колдоо кызматына кайрылыңыз же эртең кайра аракет кылыңыз",
                    "exceeds_internet_purchase_payments_daily_limit": "Транзакция четке кагылды: интернет транзакцияларынын күндүк лимитинен ашты. Колдоо кызматына кайрылыңыз же эртең кайра аракет кылыңыз",
                    "exceeds_internet_purchase_payments_monthly_limit": "Транзакция четке кагылды: интернет транзакцияларынын айлык лимитинен ашты. Колдоо кызматына кайрылыңыз же кийинчерээк кайра аракет кылыңыз",
                    "exceeds_internet_purchase_payments_transaction_limit": "Транзакция четке кагылды: бир транзакциянын эң жогорку суммасынан ашты. Колдоо кызматына кайрылыңыз",
                    "exceeds_internet_purchase_payments_weekly_limit": "Транзакция четке кагылды: интернет транзакцияларынын жумалык лимитинен ашты. Колдоо кызматына кайрылыңыз же кийинчерээк кайра аракет кылыңыз",
                    "exceeds_monthly_overall_limit": "Транзакция четке кагылды: картадагы айлык чыгым лимитинен ашты. Колдоо кызматына кайрылыңыз же кийинчерээк кайра аракет кылыңыз",
                    "exceeds_purchases_daily_limit": "Транзакция четке кагылды: картадагы күндүк чыгым лимитинен ашты. Колдоо кызматына кайрылыңыз же эртең кайра аракет кылыңыз",
                    "exceeds_purchases_monthly_limit": "Транзакция четке кагылды: картадагы айлык чыгым лимитинен ашты. Колдоо кызматына кайрылыңыз же кийинчерээк кайра аракет кылыңыз",
                    "exceeds_purchases_transaction_limit": "Транзакция четке кагылды: бир транзакциянын эң жогорку суммасынан ашты. Колдоо кызматына кайрылыңыз",
                    "exceeds_purchases_weekly_limit": "Транзакция четке кагылды: картадагы жумалык чыгым лимитинен ашты. Колдоо кызматына кайрылыңыз же кийинчерээк кайра аракет кылыңыз",
                    "exceeds_settlement_risk_limit": "Сумма бир транзакцияга уруксат берилген чектен ашкандыктан, транзакция четке кагылды. Колдоо кызматына кайрылыңыз.",
                    "exceeds_weekly_overall_limit": "Транзакция четке кагылды: картадагы жумалык чыгым лимитинен ашты. Колдоо кызматына кайрылыңыз же кийинчерээк кайра аракет кылыңыз",
                    "exceeds_withdrawal_amount_limit": "Транзакция четке кагылды: картадан накталай акча алуунун лимитинен ашты. Колдоо кызматына кайрылыңыз",
                    "exceeds_withdrawal_maximum_limit": "Транзакция четке кагылды: картадан накталай акча алуунун лимитинен ашты. Колдоо кызматына кайрылыңыз",
                    "exceeds_withdrawal_minimum_limit": "Транзакциянын суммасы туура эмес",
                    "exceeds_withdrawals_daily_limit": "Транзакция четке кагылды: картадан накталай акча алуунун күндүк лимитинен ашты. Колдоо кызматына кайрылыңыз же эртең кайра аракет кылыңыз",
                    "exceeds_withdrawals_monthly_limit": "Транзакция четке кагылды: картадан накталай акча алуунун айлык лимитинен ашты. Колдоо кызматына кайрылыңыз же кийинчерээк кайра аракет кылыңыз",
                    "exceeds_withdrawals_transaction_limit": "Картадан накталай акча алуу чеги ашып кеткендиктен, транзакция четке кагылды. Колдоо кызматына кайрылыңыз же эртең кайра аракет кылыңыз.",
                    "exceeds_withdrawals_weekly_limit": "Транзакция четке кагылды: картадан накталай акча алуунун жумалык лимитинен ашты. Колдоо кызматына кайрылыңыз же кийинчерээк кайра аракет кылыңыз",
                    "transaction_not_permitted_to_card_holder": "Бул транзакция түрү колдоого алынбайт. Сатуучуга кайрылыңыз",
                    "blocked_merchant_category_code": "Бул сатуучу үчүн аракетти аткара албайбыз",
                    "blocked_merchant_id": "Бул сатуучу үчүн аракетти аткара албайбыз",
                    "blocked_merchant_name": "Бул сатуучу үчүн аракетти аткара албайбыз",
                    "blocked_terminal_id": "Көйгөй жаралды окшойт. Кайра аракет кылыңыз. Ката кайталанса, колдоо кызматына кайрылыңыз",
                    "no_card_record": "Көйгөй жаралды окшойт. Кайра аракет кылыңыз. Ката кайталанса, колдоо кызматына кайрылыңыз",
                    "suspected_fraud": "Көйгөй жаралды окшойт. Кайра аракет кылыңыз. Ката кайталанса, колдоо кызматына кайрылыңыз",
                    "token_not_effective": "Көйгөй жаралды окшойт. Кайра аракет кылыңыз. Ката кайталанса, колдоо кызматына кайрылыңыз",
                    "client_system_malfunction": "Көйгөй жаралды окшойт. Кайра аракет кылыңыз. Ката кайталанса, колдоо кызматына кайрылыңыз",
                    "system_malfunction": "Көйгөй жаралды окшойт. Кайра аракет кылыңыз. Ката кайталанса, колдоо кызматына кайрылыңыз",
                    "contactless_payments_switched_off": "Транзакция четке кагылды: картаңызда тийгизбей төлөө өчүрүлгөн. Колдоо кызматына кайрылыңыз",
                    "internet_purchase_payments_switched_off": "Транзакция четке кагылды: картаңызда онлайн сатып алуу өчүрүлгөн. Колдоо кызматына кайрылыңыз",
                    "withdrawals_switched_off": "Транзакция четке кагылды: картаңызда накталай акча алуу өчүрүлгөн. Колдоо кызматына кайрылыңыз",
                    "purchases_switched_off": "Транзакция четке кагылды: картаңызда сатып алуу өчүрүлгөн. Колдоо кызматына кайрылыңыз",
                    "advice_acknowledged_no_financial_liability_accepted": "Бул сатуучу үчүн аракетти аткара албайбыз",
                    "merchant_without_3ds": "Бул сатуучу үчүн аракетти аткара албайбыз"
                },
                "to": {
                    "single": "Кимге",
                    "prepaidCard": "Алдын ала төлөнүүчү картага",
                    "wallet": "Капчыкка",
                    "account": "Эсепке"
                },
                "from": {
                    "single": "Кимден",
                    "prepaidCard": "Алдын ала төлөнүүчү картадан",
                    "wallet": "Капчыктан",
                    "account": "Эсептен"
                },
                "category": {
                    "transfers": "Каражат чыгаруу",
                    "purchase": "Сатып алуу",
                    "cash": "Накталай акча алуу",
                    "other": "Башка",
                    "deposit": "Толуктоолор"
                },
                "status": {
                    "failed": "Аткарылган жок",
                    "overOnetimeFailed": "Аткарылган жок (бир транзакциянын лимитинен ашты)",
                    "overDailyFailed": "Аткарылган жок (күндүк лимиттен ашты)",
                    "overMonthlyFailed": "Аткарылган жок (айлык лимиттен ашты)",
                    "complete": "Аткарылды"
                },
                "statsBlock": {
                    "title": "Транзакциялар",
                    "description": "{{month}} айындагы чыгымдар",
                    "spent": "Сарпталды",
                    "in": "{{month}} айында"
                },
                "list": {
                    "emptyText": "Азырынча транзакция жок"
                },
                "single": {
                    "report": "Көйгөй тууралуу кабарлоо"
                },
                "pendingPopover": {
                    "title": "Күтүүдөгү транзакция",
                    "cancelButtonText": "Транзакциянын чоо-жайын көрсөтүү",
                    "text": "Блокчейнде текшерилүүдө. Буга бир нече мүнөт кетиши мүмкүн"
                }
            },
            "noDirectDeposit": {
                "warningTitle": "Түз толуктоо колдоого алынбайт",
                "alertTitle": "Келишимди жаңырттык",
                "alertDescription": "Жаңы эсеп ачып, бардык каражатыңыз менен карталарыңызды ага которуңуз. Ал коопсузураак жана аны түз толуктаса болот",
                "buttonTitle": "Жаңы эсеп ачуу"
            },
            "dogsInvite": {
                "title": "DOGS картаңыздан баштаңыз",
                "subtitle": "Бул жерден DOGS картасын ачып, аны түз эле DOGS менен толуктай аласыз. Тез жөндөө жана оңой толуктоо бир жерде."
            }
        }
    },
    "welcome": {
        "title": "Tonhub",
        "titleDev": "Ton Sandbox капчыгы",
        "subtitle": "Жөнөкөй жана коопсуз TON капчыгы",
        "subtitleDev": "Иштеп чыгуучулар үчүн капчык",
        "createWallet": "Жаңы капчык ачуу",
        "importWallet": "Капчыгым бар",
        "slogan": "Бул жаңы Tonhub",
        "sloganDev": "Бул Ton Sandbox",
        "slide_1": {
            "title": "Корголгон",
            "subtitle": "Ишенимдүү смарт-келишим, кирүү коду менен Touch ID же Face ID жана бардык транзакциялар борбордон ажыратылган блокчейнде"
        },
        "slide_2": {
            "title": "Сонун криптокарта менен",
            "subtitle": "Картага азыр буйрутма бериңиз. Ички которуулар жана сатып алуулар бир нече мүнөттө.\nМунун баары уникалдуу Tonhub картасы менен"
        },
        "slide_3": {
            "title": "Ыкчам",
            "subtitle": "TON тармагынын өзгөчө архитектурасынын аркасында транзакциялар бир нече секундда аткарылат"
        }
    },
    "legal": {
        "title": "Укуктук маалымат",
        "subtitle": "Төмөнкүлөрдү окуп, кабыл алам:",
        "create": "Камдык көчүрмө түзүү",
        "createSubtitle": "Калыбына келтирүү сөз айкашын коопсуз жерде сактаңыз жана эч кимге айтпаңыз. Түзмөгүңүздү жоготуп алсаңыз, капчыгыңызга ушул сөз айкашы менен гана кире аласыз.",
        "privacyPolicy": "Купуялык саясаты",
        "termsOfService": "Колдонуу шарттары"
    },
    "create": {
        "addNew": "Жаңы капчык түзүү",
        "inProgress": "Түзүлүүдө…",
        "backupTitle": "Калыбына келтирүү сөз айкашыңыз",
        "backupSubtitle": "Бул 24 сөздү дал ушул тартипте жазып алып, жашыруун жерде сактаңыз",
        "okSaved": "Макул, сактадым",
        "copy": "Алмашуу буферине көчүрүү"
    },
    "import": {
        "title": "Калыбына келтирүү сөз айкашын киргизиңиз",
        "subtitle": "Капчыкка кирүү мүмкүнчүлүгүн калыбына келтирүү үчүн аны түзгөндө жазып алган 24 жашыруун сөздү киргизиңиз",
        "fullSeedPlaceholder": "24 жашыруун сөздү киргизиңиз",
        "fullSeedPaste": "Же сөздөрдү боштук менен бөлүп, калыбына келтирүү сөз айкашын толугу менен чаптаңыз"
    },
    "secure": {
        "title": "Капчыгыңызды коргоңуз",
        "titleUnprotected": "Түзмөгүңүз корголгон эмес",
        "subtitle": "Биометрия которууларга өзүңүз гана уруксат беришиңизге жардам берет.",
        "subtitleUnprotected": "Активдериңизди коргоо үчүн түзмөктүн кулпу кодун иштетүүнү өтө сунуштайбыз.",
        "subtitleNoBiometrics": "Активдериңизди коргоо үчүн түзмөктө биометрияны иштетүүнү өтө сунуштайбыз. Биометрия которууларга өзүңүз гана уруксат беришиңизге жардам берет.",
        "messageNoBiometrics": "Активдериңизди коргоо үчүн түзмөктө биометрияны иштетүүнү өтө сунуштайбыз.",
        "protectFaceID": "Face ID иштетүү",
        "protectTouchID": "Touch ID иштетүү",
        "protectBiometrics": "Биометрияны иштетүү",
        "protectPasscode": "Түзмөктүн кулпу кодун иштетүү",
        "upgradeTitle": "Жаңыртуу керек",
        "upgradeMessage": "Жаңыртуу үчүн колдонмого капчыктын ачкычтарын колдонууга уруксат бериңиз. Жаңыртуу учурунда каражат которулбайт. Ачкычтардын камдык көчүрмөсүн түзгөнүңүздү текшериңиз.",
        "allowUpgrade": "Жаңыртууга уруксат берүү",
        "backup": "Жашыруун сөздөрдү жазып алуу",
        "onLaterTitle": "Кийин жөндөө",
        "onLaterMessage": "Коргоону кийин жөндөөлөрдөн иштете аласыз",
        "onLaterButton": "Кийин жөндөө",
        "onBiometricsError": "Биометрикалык текшерүүдө ката",
        "lockAppWithAuth": "Колдонмого киргенде өздүктү ырастоо",
        "methodPasscode": "кирүү коду",
        "passcodeSetupDescription": "PIN код капчыгыңызды уруксатсыз кирүүдөн коргоого жардам берет"
    },
    "backup": {
        "title": "Калыбына келтирүү сөз айкашыңыз",
        "subtitle": "Бул 24 сөздү төмөнкү тартипте жазып алып, жашыруун жана коопсуз жерде сактаңыз."
    },
    "backupIntro": {
        "title": "Капчыктын камдык көчүрмөсүн түзүңүз",
        "subtitle": "24 жашыруун сөздүн баарын чын эле сактадыңызбы?",
        "saved": "Ооба, сактадым",
        "goToBackup": "Жок, камдык көчүрмө түзүүгө өтүү"
    },
    "errors": {
        "incorrectWords": {
            "title": "Сөздөр туура эмес",
            "message": "Жашыруун сөздөрдү туура эмес киргиздиңиз. Киргизген сөздөрдү дагы бир текшерип, кайра аракет кылыңыз."
        },
        "secureStorageError": {
            "title": "Корголгон сактагыч катасы",
            "message": "Тилекке каршы, маалыматты сактай алган жокпуз."
        },
        "title": "Кап!",
        "invalidNumber": "Бул жарактуу сан эмес. Киргизген маанини текшерип, кайра аракет кылыңыз.",
        "codeTooManyAttempts": "Өтө көп аракет кылдыңыз. 15 мүнөттөн кийин кайра аракет кылыңыз.",
        "codeInvalid": "Киргизилген код туура эмес. Кодду текшерип, кайра аракет кылыңыз.",
        "unknown": "Кап, белгисиз ката! Эмне болгонун такыр түшүнбөдүм. Өчүрүп, кайра күйгүзүп көрөсүзбү?"
    },
    "confirm": {
        "logout": {
            "title": "Капчыгыңызды бул колдонмодон ажыратып, колдонмодогу бардык дайындарыңызды чын эле өчүргүңүз келеби?",
            "selectedWalletMessage": "Бул түзмөктөн ушул капчык гана өчүрүлөт. Ажыратуудан мурун анын калыбына келтирүү сөз айкашын сактаганыңызды текшериңиз.",
            "message": "Бул түзмөктөн бардык аккаунттар өчүрүлөт. Улантуудан мурун 24 жашыруун сөздүн камдык көчүрмөсүн сактаганыңызды текшериңиз."
        },
        "changeCurrency": "Негизги валютаны {{currency}} кылып өзгөртүү"
    },
    "neocrypto": {
        "buttonTitle": "сатып алуу",
        "alert": {
            "title": "Төлөм кантип жүргүзүлөт",
            "message": "Милдеттүү талааларды толтуруңуз -> Криптовалютаны тандап, капчыктын дарегин жана сатып алуу суммасын көрсөтүңүз -> Төлөмгө өтүңүз -> Төлөм дайындарын туура киргизиңиз. Өнөктөштөрүбүз кредиттик карта менен төлөмүңүздү коопсуз иштетет -> Сатып алууну аяктаңыз. Аккаунт керек эмес!"
        },
        "title": "Кредиттик карта менен USD, EUR же RUB төлөп, GRAM сатып алыңыз",
        "description": "Neocrypto платформасына өтөсүз. Төлөм кызматтарын үчүнчү тарапка таандык өзүнчө Neocrypto платформасы көрсөтөт.\n\nКызматты колдонуудан мурун Neocrypto колдонуу шарттарын окуп, кабыл алыңыз",
        "doNotShow": "Neocrypto үчүн экинчи көрсөтпөө",
        "termsAndPrivacy": "Төмөнкүлөрдү окудум жана макулмун: ",
        "confirm": {
            "title": "Бул форманы жабууну чын эле каалайсызбы?",
            "message": "Бардык өзгөртүүлөрүңүз жокко чыгарылат"
        }
    },
    "known": {
        "deposit": "Толуктоо",
        "depositOk": "Салым кабыл алынды",
        "withdraw": "{{coins}} GRAM чыгаруу сурамы",
        "withdrawAll": "Бардык монеталарды чыгарууга сурам берүү",
        "withdrawLiquid": "Чыгаруу",
        "withdrawCompleted": "Каражат чыгарылды",
        "withdrawRequested": "Чыгарууга сурам берилди",
        "upgrade": "Кодду {{hash}} версиясына жаңыртуу",
        "upgradeOk": "Жаңыртуу аяктады",
        "cashback": "Tokenback",
        "tokenSent": "Токен жөнөтүлдү",
        "tokenReceived": "Токен алынды",
        "holders": {
            "topUpTitle": "Толуктоо суммасы",
            "accountTopUp": "{{amount}} GRAM менен толуктоо",
            "accountJettonTopUp": "Эсепти толуктоо",
            "limitsChange": "Лимиттерди өзгөртүү",
            "limitsTitle": "Лимиттер",
            "limitsOneTime": "Ар бир транзакцияга",
            "limitsDaily": "Күндүк",
            "limitsMonthly": "Айлык",
            "accountLimitsChange": "Лимиттерди өзгөртүү"
        }
    },
    "jetton": {
        "token": "токен",
        "productButtonTitle": "Токендер",
        "productButtonSubtitle": "{{jettonName}} жана дагы {{count}}",
        "hidden": "Жашырылган токендер",
        "liquidPoolDescriptionDedust": "DeDust DEX биржасындагы {{name0}}/{{name1}} жубунун ликвиддүүлүгү",
        "liquidPoolDescriptionStonFi": "STON.fi DEX биржасындагы {{name0}}/{{name1}} жубунун ликвиддүүлүгү",
        "emptyBalance": "Баланс бош",
        "jettonsNotFound": "Токендер табылган жок"
    },
    "connections": {
        "extensions": "Кеңейтмелер",
        "connections": "Туташуулар"
    },
    "accounts": {
        "active": "Активдүү",
        "noActive": "Активдүү эсеп жок",
        "disabled": "Жашырылган",
        "alertActive": "{{symbol}} активин активдүү деп белгилөө",
        "alertDisabled": "{{symbol}} активин жашыруу",
        "description": "Эсептин абалын өзгөртүү үчүн башкы беттеги эсеп баскычын басып туруңуз же бул менюдан эсепти басыңыз. Эсеп башкы бетке кошулат же жашырылат.",
        "noAccounts": "Азырынча эсебиңиз жок"
    },
    "spamFilter": {
        "minAmount": "Эң аз GRAM суммасы",
        "dontShowComments": "Спам транзакциялардын түшүндүрмөлөрүн көрсөтпөө",
        "minAmountDescription": "{{amount}} GRAM суммасынан аз транзакциялар автоматтык түрдө спам деп белгиленет",
        "applyConfig": "Спам чыпкасынын тандалган жөндөөлөрүн колдонуу",
        "denyList": "Кол менен жөндөлүүчү спам чыпкасы",
        "denyListEmpty": "Бөгөттөлгөн дарек жок",
        "unblockConfirm": "Даректин бөгөтүн алуу",
        "blockConfirm": "Даректи спам деп белгилөө",
        "description": "Даректи кол менен бөгөттөө үчүн транзакциянын же даректин менюсун ачып, «Даректи спам деп белгилөө» пунктун тандаңыз."
    },
    "security": {
        "title": "Коопсуздук",
        "passcodeSettings": {
            "setupTitle": "PIN код коюу",
            "confirmTitle": "PIN кодду ырастаңыз",
            "changeTitle": "PIN кодду өзгөртүү",
            "resetTitle": "PIN кодду кайра коюу",
            "resetDescription": "PIN кодду унутсаңыз, капчыкты түзгөндө жазып алган 24 жашыруун сөздү киргизип, кодду кайра коё аласыз.",
            "resetAction": "Кайра коюу",
            "error": "PIN код туура эмес",
            "tryAgain": "Кайра аракет кылуу",
            "success": "PIN код коюлду",
            "enterNew": "PIN код түзүңүз",
            "confirmNew": "Жаңы PIN кодду ырастаңыз",
            "enterCurrent": "PIN кодуңузду киргизиңиз",
            "enterPrevious": "Учурдагы PIN кодду киргизиңиз",
            "enterNewDescription": "PIN код колдонмону колдонууда кошумча коргоо берет",
            "changeLength": "{{length}} орундуу PIN кодду колдонуу",
            "forgotPasscode": "PIN кодду унуттуңузбу?",
            "logoutAndReset": "Чыгуу жана түзмөктөгү капчыктын бардык маалыматын өчүрүү"
        },
        "auth": {
            "biometricsPermissionCheck": {
                "title": "Уруксат керек",
                "message": "Өздүгүңүздү ырастоо үчүн колдонмого биометрияны колдонууга уруксат бериңиз",
                "openSettings": "Жөндөөлөрдү ачуу",
                "authenticate": "Түзмөктүн коду менен ырастоо"
            },
            "biometricsSetupAgain": {
                "title": "Жаңы биометрикалык маалымат табылды",
                "message": "Коопсуздук жөндөөлөрүнөн биометрияны кайра жөндөңүз",
                "setup": "Жөндөө",
                "authenticate": "Түзмөктүн коду менен улантуу"
            },
            "biometricsReenable": {
                "title": "Биометрия кайра иштетилсинби?",
                "message": "Түзмөктөгү биометрикалык маалыматтар өзгөргөндүктөн биометрикалык текшерүү өчүрүлдү. Аны азыр кайра иштете аласыз.",
                "enable": "Иштетүү",
                "notNow": "Азыр эмес"
            },
            "biometricsCooldown": {
                "title": "Биометрия убактылуу чектелген",
                "message": "Кийинчерээк кайра аракет кылыңыз же биометрияны иштетүү үчүн түзмөктү кулпулап, анын коду менен кайра ачыңыз"
            },
            "biometricsCorrupted": {
                "title": "Биометрия жеткиликсиз, PIN код коюлган эмес",
                "message": "«Калыбына келтирүү» баскычын басардан мурун 24 жашыруун сөздүн баары колуңузда экенин текшериңиз. «Калыбына келтирүү» баскычын басканда аккаунттан чыгасыз жана капчыктын дайындары бул түзмөктөн өчүрүлөт. Капчыкты ошол сөздөр менен калыбына келтириңиз.",
                "messageLogout": "«Чыгуу» баскычын бассаңыз, бул түзмөктөн бардык капчыктар өчүрүлөт. Адегенде алардын баарын калыбына келтире аларыңызды текшериңиз.",
                "logout": "Чыгуу",
                "restore": "Калыбына келтирүү"
            },
            "canceled": {
                "title": "Жокко чыгарылды",
                "message": "Өздүктү ырастоо жокко чыгарылды. Кайра аракет кылыңыз"
            }
        }
    },
    "report": {
        "title": "Даттануу",
        "scam": "алдамчылык",
        "bug": "программа катасы",
        "spam": "спам",
        "offense": "кемсинткен мазмун",
        "posted": "Даттанууңуз жөнөтүлдү",
        "error": "Даттанууну жөнөтүүдө ката чыкты",
        "message": "Билдирүү (милдеттүү)",
        "reason": "Даттануунун себеби"
    },
    "review": {
        "title": "Кеңейтме тууралуу пикир жазуу",
        "rating": "баа",
        "review": "Пикир (милдеттүү эмес)",
        "heading": "Аталыш",
        "error": "Пикир жарыялоодо ката чыкты",
        "posted": "Пикириңиз үчүн рахмат!",
        "postedDescription": "Пикириңиз текшерүүдөн кийин жарыяланат"
    },
    "deleteAccount": {
        "title": "Аккаунтуңузду өчүрүүнү чын эле каалайсызбы?",
        "action": "Аккаунтту жана бардык дайындарды өчүрүү",
        "logOutAndDelete": "Чыгуу жана бардык дайындарды өчүрүү",
        "description": "Бул түзмөктөн бардык дайындар жана тандалган капчык өчүрүлөт. Блокчейндеги аккаунтуңуз да өчүрүлөт.\nБардык GRAM монеталарыңызды башка капчыкка которушуңуз керек. Улантуудан мурун транзакцияны бүтүрүү үчүн эсебиңизде {{amount}} GRAM өлчөмүнөн көп каражат бар экенин текшериңиз.",
        "complete": "Аккаунт өчүрүлдү",
        "error": {
            "hasNfts": "Капчыгыңызда NFT бар. Аккаунтту өчүрүү үчүн аларды башка капчыкка жөнөтүңүз.",
            "fetchingNfts": "Капчыкта NFT бар-жогун аныктай алган жокпуз. Аккаунтту өчүрүү үчүн капчыкта NFT жок экенин текшериңиз.",
            "hasUSDTBalanceTitle": "Капчыгыңызда USDT бар",
            "hasUSDTBalanceMessage": "Аккаунтту өчүрүү үчүн USDT каражатыңызды башка капчыкка жөнөтүңүз."
        },
        "confirm": {
            "selectedWalletTitle": "Тандалган капчыкты өчүрөсүзбү?",
            "selectedWalletMessage": "Колдонмодон ушул капчык гана өчүрүлөт. Андагы бардык GRAM монеталары сиз көрсөткөн дарекке которулат.\nУлантуудан мурун алуучунун дарегин кылдат текшериңиз. Бул транзакция үчүн блокчейндин стандарттык комиссиясы алынат.",
            "title": "Аккаунтуңузду жана бардык дайындарды бул колдонмодон чын эле өчүргүңүз келеби?",
            "message": "Аккаунтуңуз жана бардык дайындар бул колдонмодон өчүрүлүп, бардык GRAM монеталарыңыз сиз көрсөткөн капчык дарегине которулат.\nУлантуудан мурун алуучунун дарегин кылдат текшериңиз. Бул транзакция үчүн блокчейндин стандарттык комиссиясы алынат."
        },
        "checkRecipient": "Алуучуну текшериңиз",
        "checkRecipientDescription": "Аккаунтту жигерсиз кылуу үчүн бардык каражатты башка капчыкка (алуучунун дарегине) которушуңуз керек. Улантуудан мурун даректи кылдат текшериңиз"
    },
    "logout": {
        "title": "{{name}} аккаунтунан чыгууну чын эле каалайсызбы?",
        "logoutDescription": "Капчыкка кирүү мүмкүнчүлүгү өчүрүлөт. Калыбына келтирүү сөз айкашын сактадыңызбы?"
    },
    "contacts": {
        "title": "Байланыштар",
        "contact": "Байланыш",
        "unknown": "Белгисиз",
        "contacts": "Байланыштарым",
        "name": "Аты",
        "lastName": "Фамилиясы",
        "company": "Компания",
        "add": "Байланыш кошуу",
        "edit": "Түзөтүү",
        "save": "Сактоо",
        "notes": "Эскертмелер",
        "alert": {
            "name": "Аты туура эмес",
            "nameDescription": "Байланыштын аты бош болбошу жана 126 белгиден ашпашы керек",
            "notes": "Талаа туура эмес толтурулган",
            "notesDescription": "Байланыштын талаалары 280 белгиден ашпашы керек"
        },
        "delete": "Байланышты өчүрүү",
        "empty": "Азырынча байланыш жок",
        "description": "Даректи байланыштарга кошуу үчүн транзакцияны же даректи басып туруңуз, «Байланыш кошуу» баскычы бар болсо, аны басыңыз же төмөнкү акыркы транзакциялардан даректи тандаңыз.",
        "contactAddress": "Байланыштын дареги",
        "search": "Аты же капчыктын дареги",
        "new": "Жаңы байланыш"
    },
    "currency": {
        "USD": "АКШ доллары",
        "EUR": "Евро",
        "RUB": "Россия рубли",
        "GBP": "Британ фунт стерлинги",
        "CHF": "Швейцария франкы",
        "CNY": "Кытай юаны",
        "KRW": "Түштүк Корея вону",
        "IDR": "Индонезия рупиясы",
        "INR": "Индия рупиясы",
        "JPY": "Жапон иенасы"
    },
    "txActions": {
        "addressShare": "Даректи бөлүшүү",
        "addressContact": "Даректи байланыштарга кошуу",
        "addressContactEdit": "Байланышты түзөтүү",
        "addressMarkSpam": "Даректи спам деп белгилөө",
        "viewInExplorer": "Блокчейн серепчисинен көрүү",
        "txShare": "Транзакцияны бөлүшүү",
        "txRepeat": "Транзакцияны кайталоо",
        "view": "Tonviewer аркылуу көрүү",
        "share": {
            "address": "TON дареги",
            "transaction": "TON транзакциясы"
        }
    },
    "hardwareWallet": {
        "ledger": "Ledger",
        "title": "Ledger түзмөгүн туташтыруу",
        "description": "Ledger аппараттык капчыгыңыз",
        "installationIOS": "Ledger кулпусун ачып, аны смартфонуңузга Bluetooth аркылуу туташтырыңыз жана Tonhub колдонмосуна кирүүгө уруксат бериңиз.",
        "installationAndroid": "Ledger кулпусун ачып, аны смартфонуңузга Bluetooth же USB кабели аркылуу туташтырыңыз жана Tonhub колдонмосуна кирүүгө уруксат бериңиз.",
        "installationGuide": "Ledger түзмөгүн TON тармагына туташтыруу нускамасы",
        "connectionDescriptionAndroid": "Ledger түзмөгүн USB же Bluetooth аркылуу туташтырыңыз",
        "connectionDescriptionIOS": "Ledger түзмөгүн Bluetooth аркылуу туташтырыңыз",
        "connectionHIDDescription_1": "1. Ledger түзмөгүн күйгүзүп, кулпусун ачыңыз",
        "connectionHIDDescription_2": "2. «Улантуу» баскычын басыңыз",
        "openTheAppDescription": "Ledger түзмөгүндө TON колдонмосун ачыңыз",
        "unlockLedgerDescription": "Ledger кулпусун ачыңыз",
        "chooseAccountDescription": "Колдонууну каалаган эсепти тандаңыз",
        "bluetoothScanDescription_1": "1. Ledger түзмөгүн күйгүзүп, кулпусун ачыңыз",
        "bluetoothScanDescription_2": "2. Bluetooth күйүп турганын текшериңиз",
        "bluetoothScanDescription_3": "3. Жеткиликтүү түзмөктөрдү издөө үчүн «Сканерлөө» баскычын басып, керектүү Ledger Nano X түзмөгүн тандаңыз",
        "bluetoothScanDescription_3_and": "3. Жеткиликтүү түзмөктөрдү издөө үчүн «Сканерлөө» баскычын басыңыз (түзмөктүн жайгашкан жери тууралуу маалыматты алууга жана жакынкы түзмөктөрдү издөөгө уруксат керек)",
        "bluetoothScanDescription_4_and": "4. Андан соң керектүү Ledger Nano X түзмөгүн тандаңыз",
        "openAppVerifyAddress": "Тандалган эсептин дарегин текшерип, сурам чыкканда даректи Ledger TON App аркылуу ырастаңыз",
        "devices": "Түзмөктөрүңүз",
        "connection": "Туташуу",
        "actions": {
            "connect": "Ledger түзмөгүн туташтыруу",
            "selectAccount": "Эсеп тандоо",
            "account": "Эсеп №{{account}}",
            "loadAddress": "Даректи текшерүү",
            "connectHid": "Ledger түзмөгүн USB аркылуу туташтыруу",
            "connectBluetooth": "Ledger түзмөгүн Bluetooth аркылуу туташтыруу",
            "scanBluetooth": "Кайра сканерлөө",
            "confirmOnLedger": "Ledger түзмөгүндө текшерүү",
            "sending": "Транзакция күтүлүүдө",
            "sent": "Транзакция жөнөтүлдү",
            "mainAddress": "Негизги дарек",
            "givePermissions": "Уруксат берүү"
        },
        "confirm": {
            "add": "Бул колдонмону кошууну чын эле каалайсызбы?",
            "remove": "Бул колдонмону алып салууну чын эле каалайсызбы?"
        },
        "errors": {
            "bleTitle": "Bluetooth катасы",
            "noDevice": "Түзмөк табылган жок",
            "appNotOpen": "Ledger түзмөгүндө TON колдонмосу ачык эмес",
            "openApp": "Ledger түзмөгүндө TON колдонмосун ачыңыз",
            "turnOnBluetooth": "Bluetooth функциясын күйгүзүп, кайра аракет кылыңыз",
            "lostConnection": "Ledger түзмөгү менен байланыш үзүлдү",
            "transactionNotFound": "Транзакция табылган жок",
            "transactionRejected": "Транзакция четке кагылды",
            "transferFailed": "Которуу аткарылган жок",
            "permissions": "Bluetooth жана жайгашкан жер маалыматын колдонууга уруксат бериңиз",
            "unknown": "Белгисиз ката",
            "reboot": "Түзмөктү өчүрүп-күйгүзүп, кайра аракет кылыңыз",
            "turnOnLocation": "Жайгашкан жер кызматтарын күйгүзүп, кайра аракет кылыңыз. Бул жакынкы түзмөктөрдү табуу үчүн керек",
            "locationServicesUnauthorized": "Жайгашкан жер кызматтарына уруксат берилген эмес",
            "bluetoothScanFailed": "Bluetooth аркылуу издөө ишке ашкан жок",
            "unsafeTransfer": "TON Ledger колдонмосунда маалыматты көрбөй кол коюуга уруксат бериңиз",
            "userCanceled": "Ledger түзмөгүндө четке кагылды",
            "updateApp": "Ledger Live аркылуу TON колдонмосун акыркы версияга жаңыртыңыз",
            "permissionsIos": "Bluetooth колдонууга уруксат бериңиз"
        },
        "moreAbout": "Ledger тууралуу кененирээк",
        "verifyAddress": {
            "title": "Ledger түзмөгүндө даректи ырастоо",
            "message": "Ledger түзмөгүңүздө бул даректи текшериңиз: {{address}}",
            "action": "Текшерүү",
            "invalidAddressTitle": "Дарек туура эмес",
            "invalidAddressMessage": "Дарек жараксыз. Даректи текшерип, кайра аракет кылыңыз",
            "failed": "Даректи текшерүү мүмкүн болгон жок",
            "failedMessage": "Ledger түзмөгүн кайра туташтырып, дагы аракет кылыңыз",
            "verifying": "Ledger түзмөгүндө ырастоо",
            "validAddressTitle": "Дарек жарактуу"
        }
    },
    "devTools": {
        "webView": {
            "domainKey": "Домен ачкычы",
            "createDomainKey": "Домен ачкычын түзүү",
            "exists": "Бар",
            "missing": "Домен ачкычы жок",
            "mainButtonApi": "Негизги баскычтын API интерфейси",
            "statusBarApi": "Абал сабынын API интерфейси",
            "toasterApi": "Калкыма билдирүүлөрдүн API интерфейси",
            "queryApi": "Сурамдардын API интерфейси"
        },
        "logs": {
            "empty": "Жөнөтө турган ката жок",
            "result": "Жөнөтүлдү: {{sent}}, жөнөтүлгөн жок: {{failed}}",
            "confirmClear": "Сакталган каталардын баарын өчүрүүнү чын эле каалайсызбы?",
            "clear": "Бардык каталарды тазалоо",
            "cleared": "Бардык каталар тазаланды",
            "title": "Каталар журналы",
            "stored": "Сакталган каталар",
            "sending": "Жөнөтүлүүдө… ({{sent}}/{{total}})",
            "sendAll": "Бардык каталарды жөнөтүү",
            "refresh": "Жаңыртуу",
            "recent": "Акыркы каталар"
        },
        "storage": {
            "kind": "Сактагычтын түрү",
            "ref": "Сактагычка шилтеме",
            "key": "Сактагычтын ачкычы",
            "biometrics": "Биометриянын абалы",
            "unset": "Коюлган эмес",
            "passcode": "Кирүү кодунун абалы",
            "check": "Ачкычтар сактагычынын абалын кайра текшерүү",
            "local": "WebView жергиликтүү сактагычы",
            "openHolders": "Абалын текшерүү үчүн адегенде Holders эсебин ачыңыз",
            "object": "LocalStorage объекти",
            "readWrite": "LocalStorage: окуу/жазуу",
            "size": "LocalStorage көлөмү",
            "count": "Ачкычтардын саны",
            "noKeys": "Ачкыч жок"
        },
        "unavailable": "Жеткиликсиз",
        "available": "Жеткиликтүү",
        "copyPrivateKeyTitle": "Жеке ачкычты алмашуу буферине көчүрүү",
        "copyPrivateKeyWarning": "ЭСКЕРТҮҮ! Жеке ачкычты алмашуу буферине көчүрүү кооптуу. Улантсаңыз, тобокелдикти өзүңүзгө аласыз. Бул мүмкүнчүлүктү Phantom капчыгына экспорттоо үчүн гана колдонуңуз.",
        "copySolanaKey": "Solana жеке ачкычын көчүрүү",
        "clearCache": "Кэшти тазалап, баштапкы абалга келтирүү",
        "storageStatus": "Сактагычтын абалы",
        "screenProtector": "Экран коргоосу",
        "enabled": "Күйгүзүлгөн",
        "disabled": "Өчүрүлгөн",
        "refetchCards": "Карталарды кайра жүктөө",
        "refetchStatus": "Абалды кайра жүктөө",
        "devWebView": "Иштеп чыгуучу үчүн WebView",
        "exportWallets": "🔐 Капчыктарды PGP аркылуу экспорттоо",
        "importWallets": "📥 Капчыктарды PGP аркылуу импорттоо",
        "openLedgerSignData": "LedgerSignData ачуу",
        "storeCode": "Дүкөн коду",
        "countryCode": "Өлкө коду",
        "holdersChat": "Holders AI чаты",
        "greeting": "Саламатсызбы, кандайсыз?",
        "flags": {
            "endpoint": "Whales Connect туташуу дареги",
            "resetTo": "{{endpoint}} дарегине кайтарылсынбы?",
            "flag": "Желекче: {{key}}",
            "restart": "Өзгөртүү күчүнө кириши үчүн колдонмону кайра иштетиңиз.",
            "reset": "Кайра коюу",
            "defaultValue": "{{value}} (демейки)",
            "prompt": "Демейки дарек: {{endpoint}}. Аны калыбына келтирүү үчүн бош калтырыңыз."
        },
        "ledger": {
            "notConnected": "Туташкан эмес",
            "title": "Колдонмонун маалыматына Ledger аркылуу кол коюу",
            "dataCell": "Маалымат уячасы (Base64)",
            "extCell": "Кеңейтме уячасы (Base64)",
            "request": "Сурам",
            "signature": "Кол тамга",
            "cell": "Уяча",
            "timestamp": "Убакыт белгиси"
        },
        "pgp": {
            "noWallet": "Капчык тандалган эмес",
            "enterKey": "Алуучунун ачык PGP ачкычын киргизиңиз",
            "invalidKey": "Ачык PGP ачкычынын форматы туура эмес",
            "encrypted": "Шифрленди!",
            "encryptFailed": "Капчыкты шифрлөө мүмкүн болгон жок",
            "exportTitle": "PGP аркылуу экспорттоо",
            "exportHint": "Учурдагы капчыктын калыбына келтирүү сөз айкашын PGP аркылуу шифрлеңиз. Шифрленген камдык көчүрмө түзүү үчүн алуучунун ачык ачкычын киргизиңиз.",
            "wallet": "Экспорттолуучу капчык",
            "recipientKey": "Алуучунун ачык PGP ачкычы",
            "encrypting": "Шифрленүүдө…",
            "encrypt": "🔐 Шифрлөө",
            "message": "Шифрленген билдирүү",
            "sendHint": "Көчүрүү үчүн басыңыз. Шифрленген билдирүүнү алуучуга жөнөтүңүз.",
            "loadFailed": "PGP ачкычтар түгөйүн жүктөө мүмкүн болгон жок",
            "created": "PGP ачкычтар түгөйү түзүлдү!",
            "createFailed": "PGP ачкычтар түгөйүн түзүү мүмкүн болгон жок",
            "paste": "Шифрленген билдирүүнү чаптаңыз",
            "missingKeys": "Ачкычтар түгөйү жок. Аны жүктөңүз же түзүңүз.",
            "invalidMessage": "PGP менен шифрленген билдирүүнүн форматы туура эмес",
            "walletMissing": "Шифри чечилген маалыматтан капчык табылган жок",
            "invalidPhrase": "Шифрленген маалыматтагы калыбына келтирүү сөз айкашы жараксыз",
            "alreadyExists": "Капчыктын эки версиясы тең бар",
            "imported": "«{{name}}» капчыгы импорттолду",
            "decryptFailed": "Билдирүүнүн шифрин чечүү мүмкүн болгон жок. Ал сиздин ачык ачкычыңыз менен шифрленгенин текшериңиз.",
            "importTitle": "PGP аркылуу импорттоо",
            "importHint": "Капчыкты PGP менен шифрленген камдык көчүрмөдөн импорттоңуз. Ачык ачкычыңызды жөнөтүүчүгө берип, шифрленген билдирүүнү төмөн жакка чаптаңыз.",
            "publicKey": "Ачык ачкычыңыз",
            "noKeypair": "Сизде PGP ачкычтар түгөйү жок. Капчыктын шифрленген камдык көчүрмөлөрүн алуу үчүн ачкычтар түгөйүн түзүңүз.",
            "creating": "Түзүлүүдө…",
            "create": "🔐 PGP ачкычтар түгөйүн түзүү",
            "unlockHint": "PGP ачкычтар түгөйү коопсуз сакталат. Ачык ачкычыңызды көрүү үчүн кулпусун ачыңыз.",
            "unlock": "🔓 PGP ачкычтар түгөйүнүн кулпусун ачуу",
            "share": "Жөнөтүүчү камдык көчүрмөнү сиз үчүн шифрлей алышы үчүн ага ушул ачкычты бериңиз.",
            "copyPublic": "📋 Ачык ачкычты көчүрүү",
            "pasteHint": "Алган шифрленген билдирүүңүздү чаптаңыз.",
            "importing": "Импорттолууда…",
            "importWallet": "📥 Капчыкты импорттоо",
            "complete": "✅ Импорт аяктады"
        },
        "switchNetwork": "Тармак",
        "switchNetworkAlertTitle": "{{network}} тармагына өтүүдө",
        "switchNetworkAlertMessage": "Тармакты алмаштырууну чын эле каалайсызбы?",
        "switchNetworkAlertAction": "Өтүү",
        "copySeed": "Калыбына келтирүү сөз айкашын көчүрүү",
        "copySeedAlertTitle": "24 сөздөн турган калыбына келтирүү сөз айкашын алмашуу буферине көчүрүү",
        "copySeedAlertMessage": "ЭСКЕРТҮҮ! 24 сөздөн турган калыбына келтирүү сөз айкашын алмашуу буферине көчүрүү кооптуу. Улантсаңыз, тобокелдикти өзүңүзгө аласыз.",
        "copySeedAlertAction": "Көчүрүү",
        "holdersOfflineApp": "Holders офлайн колдонмосу"
    },
    "wallets": {
        "choose_versions": "Кошула турган капчыктарды тандаңыз",
        "noVersionTitle": "Версияны тандаңыз",
        "noVersionDescription": "Капчыктын версиясы тандалган эмес",
        "switchToAlertTitle": "{{wallet}} капчыгына өтүүдө",
        "switchToAlertMessage": "Башка капчыкка өтүүнү чын эле каалайсызбы?",
        "switchToAlertAction": "Өтүү",
        "addNewTitle": "Капчык кошуу",
        "addNewAlertTitle": "Жаңы капчык кошулууда",
        "addNewAlertMessage": "Жаңы капчык кошууну чын эле каалайсызбы?",
        "addNewAlertAction": "Кошуу",
        "alreadyExistsAlertTitle": "Капчык мурунтан бар",
        "alreadyExistsAlertMessage": "Мындай даректеги капчык мурунтан бар",
        "settings": {
            "changeAvatar": "Аватарды өзгөртүү",
            "selectAvatarTitle": "Сүрөт",
            "selectColorTitle": "Фондун түсү"
        }
    },
    "webView": {
        "errorWithCode": "Ката {{code}}: {{error}}",
        "checkInternetAndReload": "Интернет байланышын текшерип, баракты кайра жүктөп көрүңүз",
        "contactSupportOrTryToReload": "Колдоо кызматына кайрылыңыз же баракты кайра жүктөп көрүңүз",
        "contactSupport": "Колдоо кызматына кайрылуу"
    },
    "appAuth": {
        "description": "Колдонмого кирүүнү улантуу үчүн"
    },
    "screenCapture": {
        "title": "Скриншот сонун, бирок бул коопсуз эмес",
        "description": "Калыбына келтирүү сөз айкашынын санарип көчүрмөсүн шифрлебей сактоону такыр сунуштабайбыз. Буга компьютерге же онлайн аккаунтка сактоо жана скриншот алуу да кирет.",
        "action": "Макул, тобокелге барам"
    },
    "onboarding": {
        "avatar": "Бул жерден капчыктын аватарын жана аталышын өзгөртө аласыз",
        "wallet": "Бул жерден жаңы капчык кошуп же башка капчыгыңызга өтө аласыз",
        "price": "Бул жерден негизги валютаны өзгөртө аласыз"
    },
    "newAddressFormat": {
        "title": "Дарек форматы",
        "fragmentTitle": "Даректин жаңы түрү",
        "learnMore": "Жаңы даректер тууралуу кененирээк",
        "shortDescription": "Даректердин жаңыртылышы TON блокчейнин дагы коопсуз жана туруктуу кылат. Эски дарегиңизге жөнөтүлгөн бардык активдер мурдагыдай эле капчыгыңызга түшөт.",
        "description_0_0": "Жакында TON ",
        "description_0_link": "бул жаңыртууну жарыялап",
        "description_0_1": " бардык капчыктардан даректердеги бул өзгөрүүнү колдоону өтүндү.",
        "title_1": "Эмне үчүн?",
        "description_1": "Жаңыртуу иштеп чыгуучуларга капчык менен келишимдин даректерин айырмалап, транзакция жөнөтүүдө каталардан сактанууга мүмкүндүк берет.",
        "title_2": "Эмне кылышыңыз керек?",
        "description_2": "Мурунку экрандагы баскычты басып, колдонмодогу бардык даректерди жаңы форматта көрсөтүүгө уруксат бериңиз. Жөндөөлөрдөн эски форматка кайта аласыз.",
        "title_3": "Эски дарек эмне болот?",
        "description_3": "Эски дарегиңизге жөнөтүлгөн бардык GRAM, токендер, NFT жана башка активдер мурдагыдай эле капчыгыңызга түшөт.",
        "description_4": "Жаңыртуунун техникалык чоо-жайы бул жерде:",
        "action": "{{format}} форматын колдонуу",
        "oldAddress": "Эски дарек",
        "newAddress": "Жаңы дарек",
        "bannerTitle": "Дарегиңизди жаңыртыңыз",
        "bannerDescription": "EQ форматынан UQ форматына"
    },
    "changelly": {
        "title": "Changelly — каражатыңызды сактабастан криптовалютаны заматта алмаштырган кызмат",
        "description": "Сиз Tonhub менен байланышы жок көз карандысыз тарап башкарган Changelly кызматын колдонгону жатасыз.\nУлантуу үчүн колдонуу шарттарына жана купуялык саясатына макул болушуңуз керек",
        "dontShowTitle": "Changelly үчүн экинчи көрсөтпөө",
        "bannerTitle": "USDC менен толуктоо",
        "bannerDescription": "Tron, Solana, Ethereum жана Polygon жеткиликтүү!",
        "tonhubBannerTitle": "Changelly эми Tonhub колдонмосунда!",
        "tonhubBannerDescription": "Башка блокчейндерден толуктоо",
        "minimumAmount": "Эң аз сумма: {{amount}}",
        "maximumAmount": "Эң көп сумма: {{amount}}"
    },
    "order": {
        "enterAmount": "Которуу суммасын киргизиңиз",
        "give": "Жөнөтөсүз",
        "get": "Аласыз",
        "exchangeRate": "Курс",
        "networkServiceFee": "Тармак жана кызмат акысы",
        "serviceFee": "Кызмат акысы",
        "poweredBy": "Кызмат көрсөтүүчү",
        "continue": "Улантуу",
        "sendToDeposit": "Толуктоо дарегине {{currency}} жөнөтүңүз",
        "waitingTransfer": "Которуу күтүлүүдө…",
        "amount": "Сумма",
        "address": "Дарек",
        "network": "Тармак",
        "youSend": "Жөнөтөсүз",
        "wallet": "Капчык",
        "youGet": "Аласыз",
        "closeOrder": "Буйрутманы жабуу",
        "deposit": "Толуктоо",
        "waitingForTransfer": "Которуу күтүлүүдө",
        "chooseCrypto": "Криптовалютаны тандаңыз",
        "chooseAsset": "Алгыңыз келген активди тандаңыз:",
        "orderCloseTitle": "Бул буйрутманы жабууну чын эле каалайсызбы?",
        "orderCloseDescription": "Буйрутма жабылганда көрсөтүлгөн дарекке мурун жөнөтүлгөн каражаттын баары биротоло жоголот жана аны кайтарып алуу мүмкүн эмес.\n\nМаселе же суроо жаралса, колдоо кызматыбызга кайрылыңыз.",
        "orderCloseConfirm": "Ооба, буйрутманы жабууга макулмун",
        "contactSupport": "Колдоо кызматына кайрылуу",
        "info": {
            "title": {
                "pending": "Каражат жолдо",
                "success": "Каражат ийгиликтүү түштү",
                "failure": "Эсеп толукталган жок"
            },
            "description": {
                "pending": "Төлөм алынды. Эсепти толуктоо 5 мүнөттөн 10 саатка чейин созулат.",
                "success": "Криптовалюта эсебиңизге түштү",
                "failure": "Төлөм өткөн жок. Колдоо кызматына кайрылыңыз."
            },
            "notifications": {
                "amountCopiedSuccess": "Сумма көчүрүлдү",
                "payAddressCopiedSuccess": "Дарек көчүрүлдү",
                "orderClosedSuccess": "Буйрутма жабылды"
            },
            "status": {
                "pending": "Жолдо",
                "success": "Төлөм ийгиликтүү өттү",
                "failure": "Төлөм өткөн жок"
            }
        }
    },
    "w5": {
        "banner": {
            "title": "W5 капчыгын кошуу",
            "description": "Газ акысын GRAM менен төлөбөй USDT жөнөтүү"
        },
        "update": {
            "title": "Капчыкты W5 версиясына жаңыртуу",
            "subtitle_1": "Газ акысын GRAM менен төлөбөй USDT жөнөтүү",
            "description_1": "Эми USDT жөнөтүү үчүн GRAM талап кылынбайт. Транзакциянын комиссиясын токен балансыңыздан төлөсөңүз болот.",
            "subtitle_2": "Комиссиядан үнөмдөңүз",
            "description_2": "W5 бир транзакциядагы операциялардын санын 60 эсе көбөйтүп, комиссияны кыйла үнөмдөөгө мүмкүндүк берет.",
            "subtitle_3": "Калыбына келтирүү сөз айкашыңыз өзгөрбөйт",
            "description_3": "V4 жана W5 капчыктарынын калыбына келтирүү сөз айкашы бирдей. Башкы беттин жогору жагынан керектүү даректи тандап, каалаган убакта башка версияга өтө аласыз.",
            "switch_button": "W5 версиясына өтүү"
        },
        "gaslessInfo": "Бул токенди жөнөткөндө газ акысын төлөө үчүн GRAM кереги жок. Комиссия түздөн-түз токен балансыңыздан алынат."
    },
    "browser": {
        "suggestions": {
            "tonviewer": "Tonviewer сунуштаган TON серепчиси: блокчейнди талдоо",
            "stonFi": "STON.fi — TON блокчейни үчүн AMM DEX",
            "domains": ".ton домендерин сатып алуу",
            "cryptoBlog": "Crypto Penetration блогу 🔩",
            "getgems": "Getgems — TON NFT базары"
        },
        "listings": {
            "categories": {
                "other": "Башка",
                "exchange": "Биржалар",
                "defi": "DeFi",
                "nft": "NFT",
                "games": "Оюндар",
                "social": "Социалдык тармактар",
                "utils": "Куралдар",
                "services": "Кызматтар"
            },
            "title": "Сиз үчүн"
        },
        "refresh": "Кайра жүктөө",
        "back": "Артка",
        "forward": "Алга",
        "share": "Бөлүшүү",
        "search": {
            "placeholder": "Издөө",
            "invalidUrl": "URL туура эмес",
            "urlNotReachable": "URL дареги жеткиликсиз",
            "suggestions": {
                "web": "{{engine}} аркылуу издөө",
                "ddg": "DuckDuckGo",
                "google": "Google"
            }
        },
        "alertModal": {
            "message": "Сиз үчүнчү тараптын веб-колдонмосун ачканы жатасыз. Мындай колдонмолордун мазмуну жана коопсуздугу үчүн жооп бербейбиз.",
            "action": "Ачуу"
        }
    },
    "swap": {
        "title": "DeDust.io — The Open Network тармагындагы AMM DEX",
        "description": "Сиз Tonhub менен байланышы жок көз карандысыз тарап башкарган DeDust.io кызматын колдонгону жатасыз.\nУлантуу үчүн колдонуу шарттарына жана купуялык саясатына макул болушуңуз керек",
        "termsAndPrivacy": "Төмөнкүлөрдү окудум жана макулмун: ",
        "dontShowTitle": "DeDust.io үчүн экинчи көрсөтпөө"
    },
    "mandatoryAuth": {
        "title": "Камдык көчүрмөңүздү текшериңиз",
        "description": "Капчыкты ачууда текшерүүнү иштетиңиз. Бул банк картаңыздын маалыматын коргоого жардам берет.",
        "alert": "Капчыктын жөндөөлөрүндөгү «Коопсуздук» бөлүмүнөн 24 жашыруун сөздү жазып алыңыз. Телефонуңузду жоготсоңуз же PIN кодду унутсаңыз, бул капчыкка кирүү мүмкүнчүлүгүн калыбына келтирүүгө жардам берет.",
        "confirmDescription": "Капчыгымдын 24 жашыруун сөзүн жазып алып, коопсуз жерге сактадым",
        "action": "Иштетүү",
        "settingsDescription": "Колдонмодо банк өнүмдөрү көрсөтүлгөндүктөн өздүктү ырастоо талап кылынат. Ырастоону иштетмейинче купуя маалыматтар жашырылат"
    },
    "update": {
        "callToAction": "Tonhub колдонмосун жаңыртуу",
        "forceTitle": "Жаңыртуу керек",
        "forceDescription": "Tonhub колдонмосунун бул версиясы мындан ары колдоого алынбайт. Улантуу үчүн колдонмону жаңыртыңыз.",
        "forceSupport": "Колдоо кызматына кайрылуу"
    },
    "savings": {
        "ton": "GRAM топтоо эсеби",
        "usdt": "USDT топтоо эсеби",
        "general": "{{symbol}} топтоо эсеби"
    },
    "spending": {
        "ton": "GRAM чыгымдар эсеби",
        "usdt": "USDT чыгымдар эсеби",
        "general": "{{symbol}} чыгымдар эсеби"
    },
    "solana": {
        "instructions": {
            "createAssociatedTokenAccount": "ATA түзүү",
            "unknown": "Белгисиз нускама",
            "systemTransfer": "SOL которуу",
            "createAccount": "Эсеп ачуу",
            "tokenTransfer": "Токен которуу",
            "depositCard": "Эсепти толуктоо",
            "closeCard": "Картаны жабуу",
            "updateCardLimits": "Карта лимиттерин жаңыртуу",
            "executeWithdrawal": "Каражат чыгарууну аткаруу",
            "cancelWithdrawal": "Чыгарууну жокко чыгаруу",
            "allocateWithdrawals": "Каражат чыгаруу өтүнмөлөрүн бөлүштүрүү",
            "deleteCard": "Картаны өчүрүү",
            "updateCardStateV2": "Картанын абалын жаңыртуу",
            "createRoot": "Root түзүү",
            "issueCard": "Карта чыгаруу",
            "refund": "Акчаны кайтаруу",
            "syncCardBalance": "Картанын балансын шайкештештирүү",
            "updateCardState": "Картанын абалын жаңыртуу",
            "withdrawFromTreasure": "Казынадан каражат чыгаруу",
            "addToWhitelist": "Уруксат берилгендердин тизмесине кошуу",
            "removeFromWhitelist": "Уруксат берилгендердин тизмесинен чыгаруу",
            "resetWhitelist": "Уруксат тизмесин баштапкы абалга келтирүү",
            "changeController": "Башкаруучуну өзгөртүү",
            "changeGracefulPeriod": "Жеңилдик мөөнөтүн өзгөртүү",
            "assignNewTreasureAuthority": "Казынага жаңы башкаруучу дайындоо",
            "setSupportAuthority": "Колдоо кызматынын өкүлүн белгилөө",
            "setWithdrawalConfig": "Чыгаруу параметрлерин коюу",
            "fixIncorrectDeposit": "Туура эмес толуктоону оңдоо",
            "instruction-12": "Которуу"
        },
        "banner": {
            "title": "Эми Solana жеткиликтүү",
            "description": "SOL жана USDC кабыл алыңыз, сактаңыз жана жөнөтүңүз"
        }
    },
    "iban": {
        "banner": {
            "title": "IBAN аркылуу толуктоо",
            "description": "Эрте колдонууга мүмкүнчүлүк алуу"
        }
    },
    "walletRequests": {
        "title": "Кимдир бирөө сизге каражат жөнөткүсү келет. Бул сиздин дарегиңиз экенин ырастаңыз",
        "description": "Даректин ээси Tonhub колдонмосун колдонсо, андан дарек туура жана өзүнө таандык экенин ырастоону сурай аласыз",
        "request": "Ырастоону суроо",
        "confirmed": "Дарек ырасталды!",
        "declined": "Сурам четке кагылды",
        "expired": "Сурамдын мөөнөтү бүттү",
        "pending": "Ырастоо күтүлүүдө…"
    },
    "aiChat": {
        "title": "ЖИ жардамчысы",
        "sessionId": "Сеанс",
        "connecting": "Туташууда…",
        "noConnection": "Байланыш жок",
        "welcomeTitle": "ЖИ чатына кош келиңиз!",
        "welcomeSubtitle": "Чыгымдарыңыз тууралуу суроо бериңиз же кеңеш сураңыз",
        "placeholder": "Билдирүү жазыңыз…",
        "characterCount": "{{count}}/1000",
        "recoveringRequest": "Сурам калыбына келтирилүүдө…",
        "clearHistory": "Таржымалды тазалоо",
        "reconnect": "Кайра туташуу",
        "messageTooLong": "Билдирүү өтө узун. Эң көп 1000 белги киргизүүгө болот.",
        "notConnected": "Чат серверине туташкан эмес",
        "loadingProfile": "Профиль жүктөлүүдө…",
        "profileNotAvailable": "Профиль жеткиликсиз. Holders эсебиңизди текшериңиз.",
        "errors": {
            "certificateError": "Сертификатты текшерүү мүмкүн болгон жок. Сервердин SSL жөндөөлөрүн текшериңиз.",
            "connectionError": "WebSocket туташуу катасы",
            "sessionNotFound": "Сеанс табылган жок",
            "invalidUserId": "Колдонуучунун ID форматы туура эмес"
        },
        "initMessage": {
            "holdersTx": "Бул транзакция тууралуу кененирээк айтып бериңиз: {{tx}}"
        },
        "banner": {
            "title": "Акылдуу каржы",
            "description": "Чыгымдарыңызды жакшыраак түшүнүүнүн акылдуу жолдору"
        },
        "tx": {
            "transaction": "{{type}} транзакциясы",
            "categories": {
                "any": "Каалаган",
                "culture": "Маданият",
                "entertainment": "Көңүл ачуу",
                "finance": "Каржы",
                "groceries": "Азык-түлүк",
                "health_and_beauty": "Ден соолук жана сулуулук",
                "home_and_utilities": "Үй жана коммуналдык кызматтар",
                "professional_services": "Кесиптик кызматтар",
                "public_administrations": "Мамлекеттик органдар",
                "restaurants": "Ресторандар",
                "shopping": "Соода-сатык",
                "software": "Программалык камсыздоо",
                "transport": "Унаа",
                "travel": "Саякат",
                "withdrawal": "Каражат чыгаруу",
                "purchase": "Сатып алуу",
                "general": "Жалпы",
                "purchase_reversal": "Кайтарылган каражаттар",
                "deposit": "Толуктоо",
                "other": "Тутум"
            }
        }
    }
};

export default schema;
