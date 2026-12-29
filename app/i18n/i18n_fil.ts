import type { DraftSchema } from "./drafts";

const schema: DraftSchema = {
    "lang": "fil",
    "common": {
        "testnetOnly": "Sa testnet lang available ang {{service}}",
        "mainnetOnly": "Sa mainnet lang available ang {{service}}",
        "and": "at",
        "accept": "Tanggapin",
        "start": "Magsimula",
        "continue": "Magpatuloy",
        "continueAnyway": "Magpatuloy pa rin",
        "back": "Bumalik",
        "logout": "Mag-log out",
        "logoutFrom": "Mag-log out sa {{name}}",
        "cancel": "Kanselahin",
        "balance": "Balanse",
        "totalBalance": "Kabuuang balanse",
        "walletAddress": "Address ng wallet",
        "recipientAddress": "Address ng tatanggap",
        "recipient": "Tatanggap",
        "copy": "Kopyahin",
        "copiedAlert": "Nakopya sa clipboard",
        "copied": "Nakopya na",
        "share": "Ibahagi",
        "send": "Magpadala",
        "yes": "Oo",
        "no": "Hindi",
        "amount": "Halaga",
        "today": "Ngayon",
        "yesterday": "Kahapon",
        "comment": "Komento",
        "products": "Mga produkto",
        "confirm": "Kumpirmahin",
        "soon": "malapit na",
        "in": "sa loob ng",
        "max": "Max",
        "close": "Isara",
        "delete": "Burahin",
        "apply": "Ilapat",
        "domainOrAddress": "Address ng wallet o domain",
        "domainOrAddressOrContact": "Address, domain o pangalan",
        "domain": "Domain",
        "search": "Maghanap",
        "termsOfService": "Mga Tuntunin ng Serbisyo",
        "privacyPolicy": "Patakaran sa Privacy",
        "apy": "APY",
        "tx": "Transaksyon",
        "add": "Idagdag",
        "connect": "Ikonekta",
        "gotIt": "Naiintindihan ko",
        "error": "Error",
        "wallet": "Wallet",
        "wallets": "Mga wallet",
        "cards": "Mga card",
        "later": "Mamaya",
        "select": "Piliin",
        "show": "Ipakita",
        "hide": "Itago",
        "showAll": "Ipakita lahat",
        "hideAll": "Itago lahat",
        "done": "Tapos na",
        "mainWallet": "Pangunahing wallet",
        "walletName": "Pangalan ng wallet",
        "from": "Mula sa",
        "to": "Para sa",
        "transaction": "Transaksyon",
        "somethingWentWrong": "May nangyaring mali",
        "checkInternetConnection": "Suriin ang koneksyon sa internet",
        "reload": "I-reload",
        "errorOccurred": "Nagka-error: {{error}}",
        "recent": "Kamakailan",
        "ok": "OK",
        "attention": "Paalala",
        "save": "I-save",
        "assets": "Mga asset",
        "message": "Mensahe",
        "messages": "Mga mensahe",
        "airdrop": "Airdrop",
        "myWallets": "Mga wallet ko",
        "showMore": "Ipakita pa",
        "balances": "Mga balanse",
        "loading": "Naglo-load...",
        "notFound": "Hindi nakita",
        "unverified": "Hindi pa na-verify",
        "addressBook": "Listahan ng mga address",
        "gasless": "Bayad gamit ang token",
        "address": "Address",
        "poolAddress": "Address ng pool",
        "currencyChanged": "Napalitan na ang currency",
        "required": "kailangan",
        "operation": "Operasyon",
        "description": "Paglalarawan",
        "openSettings": "Buksan ang mga setting",
        "exchanges": "Mga exchange",
        "directDepositAddress": "Address para sa direktang deposito",
        "goBackTo": "Bumalik sa {{name}}",
        "viewIn": "Tingnan sa {{name}}",
        "moreAbout": "Alamin pa ang tungkol sa {{name}}"
    },
    "syncStatus": {
        "connecting": "Kumokonekta",
        "updating": "Nag-a-update",
        "online": "Nakakonekta"
    },
    "home": {
        "home": "Home",
        "history": "Kasaysayan",
        "browser": "Browser",
        "settings": "Mga setting"
    },
    "settings": {
        "version": "Bersyon {{version}}",
        "title": "Higit pa",
        "backupKeys": "I-back up ang wallet",
        "holdersAccounts": "Mga account para sa gastos",
        "migrateOldWallets": "Ilipat ang mga lumang wallet",
        "termsOfService": "Mga Tuntunin ng Serbisyo",
        "privacyPolicy": "Patakaran sa Privacy",
        "developerTools": "Mga tool ng developer",
        "spamFilter": "Filter ng spam",
        "primaryCurrency": "Pangunahing currency",
        "experimental": "Pang-eksperimento",
        "support": {
            "title": "Suporta",
            "telegram": "Telegram",
            "form": "Form para sa tulong",
            "holders": "Bank card at mga account",
            "tonhub": "Tonhub"
        },
        "telegram": "Mag-subscribe sa aming Telegram",
        "rateApp": "I-rate ang app",
        "deleteAccount": "Burahin ang account",
        "theme": "Tema",
        "searchEngine": "Search engine",
        "deleteWallet": "Burahin ang wallet",
        "deleteWalletWithName": "Burahin ang wallet na “{{name}}”",
        "disconnectWallet": "Idiskonekta ang wallet",
        "disconnectWalletWithName": "Idiskonekta ang wallet na “{{name}}”",
        "language": "Wika"
    },
    "walletImportSelector": {
        "description": "Ilagay ang recovery phrase o ligtas na ikonekta ang Ledger",
        "title": "Mag-import ng wallet",
        "seed": "Ilagay ang mga salita ng recovery phrase"
    },
    "ledgerOnboarding": {
        "title": "I-set up ang seguridad",
        "description": "Bago ikonekta ang Ledger, gagawa kami ng isa pang wallet para makumpleto ang pag-set up ng seguridad",
        "button": "Gumawa ng wallet"
    },
    "theme": {
        "title": "Tema",
        "light": "Maliwanag",
        "dark": "Madilim",
        "system": "Ayon sa system"
    },
    "wallet": {
        "sync": "Dina-download ang data ng wallet",
        "balanceTitle": "Balanse sa Gram",
        "owner": "May-ari",
        "mainAccount": "Pangunahing account",
        "actions": {
            "receive": "Tumanggap",
            "send": "Magpadala",
            "buy": "Bumili",
            "swap": "Mag-swap",
            "deposit": "Magdeposito",
            "payments": "Mga bayad",
            "scan": "I-scan"
        },
        "empty": {
            "message": "Wala ka pang transaksyon",
            "receive": "Tumanggap ng GRAM",
            "description": "Gawin ang una mong transaksyon"
        },
        "pendingTransactions": "Mga nakabinbing transaksyon"
    },
    "transactions": {
        "title": "Mga transaksyon",
        "history": "Kasaysayan",
        "filter": {
            "holders": "Mga card",
            "ton": "Mga transaksyon sa wallet",
            "any": "Lahat",
            "type": "Uri",
            "accounts": "Gastos"
        }
    },
    "tx": {
        "sending": "Ipinapadala",
        "sent": "Naipadala",
        "received": "Natanggap",
        "bounced": "Ibinalik sa nagpadala",
        "tokenTransfer": "Paglipat ng token",
        "airdrop": "Airdrop",
        "tokenMint": "Pag-mint ng token",
        "failed": "Hindi nagtagumpay",
        "timeout": "Naubos ang oras",
        "batch": "Pangkat"
    },
    "txPreview": {
        "sendAgain": "Ipadala ulit",
        "blockchainFee": "Bayarin sa network",
        "blockchainFeeDescription": "Tinatawag ding GAS ang bayaring ito. Kailangan ito para matagumpay na maproseso ang transaksyon sa blockchain. Nakadepende ang halaga ng GAS sa dami ng trabahong kailangang gawin ng mga validator para maisama ang transaksyon sa block."
    },
    "receive": {
        "title": "Tumanggap",
        "subtitleTon": "Gram at mga token sa TON network lang ang ipadala sa address na ito. Kung hindi, maaaring mawala ang iyong pondo.",
        "subtitleSolana": "SOL at mga SPL token sa Solana network lang ang ipadala sa address na ito. Kung hindi, maaaring mawala ang iyong pondo.",
        "share": {
            "title": "Ang aking address sa Tonhub",
            "button": "Ibahagi ang mga detalye",
            "error": "Hindi naibahagi ang address. Subukan ulit o makipag-ugnayan sa suporta"
        },
        "holdersJettonWarning": "{{symbol}} lang ang ipadala sa address na ito. Kapag nagpadala ka ng ibang token, mawawala ito.",
        "assets": "Mga token at account",
        "fromExchange": "Magdeposito mula sa exchange",
        "fromAnotherWallet": "Magdeposito mula sa ibang wallet",
        "otherCoins": "Iba pang token",
        "deposit": "Magdeposito sa"
    },
    "transfer": {
        "title": "Magpadala",
        "titleAction": "Aksyon",
        "confirm": "Sigurado ka bang gusto mong magpatuloy?",
        "error": {
            "invalidAddress": "Hindi valid ang address",
            "invalidAddressMessage": "Suriin ang address ng tatanggap",
            "invalidAmount": "Hindi valid ang halaga",
            "invalidDomain": "Hindi valid ang domain",
            "invalidDomainString": "Gumamit ng 4 hanggang 126 na character. Puwede ang mga letrang Latin (a-z), numero (0-9) at gitling (-). Bawal ang gitling sa simula o dulo.",
            "sendingToYourself": "Hindi ka puwedeng magpadala ng coin sa sarili mo",
            "zeroCoins": "Hindi puwedeng zero ang bilang ng coin na ipapadala",
            "zeroCoinsAlert": "Zero ang bilang ng coin na sinusubukan mong ipadala",
            "notEnoughCoins": "Kulang ang iyong balanse",
            "addressIsForTestnet": "Para sa testnet ang address na ito",
            "addressCantReceive": "Hindi makakatanggap ng coin ang address na ito",
            "addressIsNotActive": "Wala pang kasaysayan ang wallet na ito",
            "addressIsNotActiveDescription": "Ibig sabihin, wala pang transaksyong ginawa mula sa address ng wallet na ito",
            "invalidTransaction": "Hindi valid ang transaksyon",
            "invalidTransactionMessage": "Suriin ang mga detalye ng transaksyon",
            "memoRequired": "Magdagdag ng memo/tag para hindi mawala ang pera",
            "holdersMemoRequired": "Komento/MEMO",
            "memoChange": "Gawing “{{memo}}” ang memo/tag",
            "statusUnknown": "Hindi alam ang status ng transaksyon. Tingnan ang history ng wallet mo bago subukan ulit para hindi ka magbayad nang dalawang beses.",
            "gaslessFailed": "Hindi naipadala ang transaksyon",
            "gaslessFailedMessage": "Subukan ulit o makipag-ugnayan sa suporta",
            "gaslessFailedEstimate": "Hindi matantiya ang mga bayarin. Subukan ulit mamaya o makipag-ugnayan sa suporta",
            "gaslessCooldown": "Isang beses lang kada ilang minuto puwedeng bayaran ang gas fee gamit ang token. Maghintay o gamitin ang GRAM para sa bayarin sa transaksyon.",
            "gaslessCooldownTitle": "Maghintay ng ilang minuto bago ang susunod na transaksyon",
            "gaslessCooldownWait": "Maghihintay ako",
            "gaslessCooldownPayTon": "Magbayad ng gas gamit ang GRAM",
            "gaslessNotEnoughFunds": "Kulang ang pondo",
            "gaslessNotEnoughFundsMessage": "Kung sa token ibabawas ang bayarin, lalampas sa balanse mo ang kabuuang halaga ng padala at bayarin. Subukang magpadala ng mas maliit na halaga o makipag-ugnayan sa suporta.",
            "gaslessTryLater": "Subukan ulit mamaya",
            "gaslessTryLaterMessage": "Puwede mong subukan ulit mamaya o makipag-ugnayan sa suporta",
            "gaslessNotEnoughCoins": "Kailangan ng {{fee}} para sa bayarin sa pagpapadala. Kulang ng {{missing}}",
            "notEnoughJettons": "Kulang ang {{symbol}}",
            "jettonChange": "{{symbol}} lang ang puwedeng ipadala sa tatanggap na ito. Palitan ang tatanggap o ang currency na ipapadala",
            "ledgerErrorConnectionTitle": "Hindi nakakonekta ang Ledger",
            "ledgerErrorConnectionMessage": "Ikonekta ang Ledger at subukan ulit",
            "notEnoughGasTitle": "Kulang ang GRAM para sa gas fee",
            "notEnoughGasMessage": "Magdagdag ng GRAM sa wallet (kailangan pa ng hindi bababa sa {{diff}} GRAM) at subukan ulit"
        },
        "changeJetton": "Lumipat sa {{symbol}}",
        "sendAll": "Max",
        "scanQR": "i-scan ang QR code",
        "sendTo": "Ipadala sa",
        "fee": "Bayarin sa blockchain: {{fee}}",
        "feeEmpty": "Kakalkulahin ang mga bayarin mamaya",
        "feeTitle": "Mga bayarin sa blockchain",
        "feeTotalTitle": "Kabuuang bayarin sa blockchain",
        "purpose": "Layunin ng transaksyon",
        "comment": "Mensahe (opsyonal)",
        "commentDescription": "Makikita ng lahat sa blockchain ang mensaheng ito",
        "commentRequired": "Suriin ang memo/tag bago ipadala",
        "commentLabel": "Mensahe",
        "checkComment": "Suriin bago ipadala",
        "confirmTitle": "Kumpirmahin ang transaksyon",
        "confirmManyTitle": "Kumpirmahin ang {{count}} transaksyon",
        "unknown": "Hindi kilalang operasyon",
        "moreDetails": "Higit pang detalye",
        "gasFee": "Gas fee",
        "contact": "Contact mo",
        "firstTime": "Unang pagpapadala",
        "requestsToSign": "Humihingi ng lagda mo ang {{app}}",
        "smartContract": "Operasyon ng smart contract",
        "txsSummary": "Kabuuan",
        "txsTotal": "Kabuuang halaga",
        "gasDetails": "Mga detalye ng gas",
        "jettonGas": "Gas para sa pagpapadala ng token",
        "unusualJettonsGas": "Mas mataas ang gas kaysa dati",
        "unusualJettonsGasTitle": "{{amount}} GRAM ang bayarin sa pagpapadala ng token",
        "unusualJettonsGasMessage": "Mas mataas kaysa karaniwan ang bayarin sa transaksyon ng token (gas)",
        "addressNotActive": "Wala pang palabas na transaksyon ang wallet na ito",
        "wrongJettonTitle": "Maling token",
        "wrongJettonMessage": "Sinusubukan mong magpadala ng token na wala ka",
        "notEnoughJettonsTitle": "Kulang ang mga token",
        "notEnoughJettonsMessage": "Mas marami ang sinusubukan mong ipadala kaysa sa mga token na mayroon ka",
        "aboutFees": "Tungkol sa mga bayarin",
        "aboutFeesDescription": "Nakadepende ang bayarin sa transaksyon sa blockchain sa ilang bagay gaya ng sikip ng network, laki ng transaksyon, presyo ng gas at mga setting ng blockchain. Habang tumataas ang demand sa pagproseso ng mga transaksyon sa blockchain o lumalaki ang transaksyon (mensahe/komento), tumataas din ang bayarin.",
        "gaslessTransferSwitch": "Bayaran ang gas fee gamit ang {{symbol}}",
        "solana": {
            "error": {
                "title": "Error sa transaksyon sa Solana",
                "networkRequestFailed": "May problema sa network. Subukan ulit mamaya o makipag-ugnayan sa suporta",
                "connectionTimeout": "Nag-time out ang koneksyon. Subukan ulit mamaya o makipag-ugnayan sa suporta",
                "connectionRefused": "Tinanggihan ang koneksyon. Subukan ulit mamaya o makipag-ugnayan sa suporta",
                "connectionReset": "Na-reset ang koneksyon. Subukan ulit mamaya o makipag-ugnayan sa suporta",
                "insufficientLamports": "Kulang ang SOL",
                "insufficientLamportsWithAmount": "Kulang ang SOL, kailangan pa ng {{amount}}",
                "insufficientTokenFunds": "Kulang ang balanse ng token",
                "rateLimited": "Mataas ang demand ngayon. Subukan ulit mamaya o makipag-ugnayan sa suporta",
                "signingFailed": "Hindi nalagdaan ang transaksyon",
                "insufficientFundsForRentTitle": "Mas mababa sa minimum ang balanse",
                "insufficientFundsForRent": "Kulang ang SOL para magpadala sa {{address}}. Tinatayang minimum na balanse: {{amount}}",
                "blockhashExpired": "Nag-expire na ang transaksyon. Subukan ulit",
                "accountNotFound": "Hindi makita ang account ng tatanggap",
                "accountNotInitialized": "Hindi pa nasisimulan ang account ng tatanggap sa blockchain",
                "insufficientFundsForFee": "Kulang ang SOL para sa bayarin sa transaksyon",
                "customProgramError": "Error sa programa (code: {{code}})",
                "transactionTooLarge": "Masyadong malaki ang transaksyon",
                "duplicateTransaction": "Naproseso na ang transaksyong ito",
                "simulationFailed": "Hindi nagtagumpay ang simulation ng transaksyon",
                "unknownError": "Nagkaroon ng hindi kilalang error"
            }
        }
    },
    "auth": {
        "phoneVerify": "I-verify ang numero ng telepono",
        "phoneNumber": "Numero ng telepono",
        "phoneTitle": "Numero mo",
        "phoneSubtitle": "Magpapadala kami ng verification code\npara ma-verify ang numero mo.",
        "codeTitle": "Ilagay ang code",
        "codeSubtitle": "Nagpadala kami ng verification code sa ",
        "codeHint": "Code",
        "title": "Mag-log in sa {{name}}",
        "message": "ay humihiling na kumonekta sa wallet account mong {{wallet}}",
        "hint": "Walang pondong ililipat sa app at hindi ito bibigyan ng access sa mga coin mo.",
        "action": "Payagan",
        "expired": "Nag-expire na ang kahilingang ito sa pagpapatunay",
        "failed": "Hindi nagtagumpay ang pagpapatunay",
        "completed": "Natapos na ang kahilingang ito sa pagpapatunay",
        "authorized": "Inaprubahan ang kahilingan sa pahintulot",
        "authorizedDescription": "Puwede ka nang bumalik sa app.",
        "noExtensions": "Wala pang extension",
        "noApps": "Wala pang nakakonektang app",
        "name": "Mga nakakonektang app",
        "yourWallet": "Wallet mo",
        "revoke": {
            "title": "Sigurado ka bang gusto mong bawiin ang access?",
            "message": "Mapuputol ang koneksyon ng wallet mo sa app, pero puwede mong subukang kumonekta ulit anumang oras.",
            "action": "Bawiin ang access"
        },
        "apps": {
            "title": "Mga pinagkakatiwalaang app",
            "delete": {
                "title": "Burahin ang extension na ito?",
                "message": "Mapuputol ang koneksyon ng wallet mo sa extension, pero puwede mong subukang kumonekta ulit anumang oras."
            },
            "description": "Dito makikita ang mga app at extension na pinayagan mo. Puwede mong bawiin ang access ng alinmang app o extension anumang oras.",
            "installExtension": "I-install at buksan ang extension para sa app na ito",
            "moreWallets": "Iba pang wallet ({{count}})",
            "connectionSecureDescription": "Walang pondong ililipat sa app at hindi ito bibigyan ng access sa mga coin mo",
            "invalidManifest": "Error sa manifest ng app",
            "invalidManifestDescription": "Hindi nakakonekta ang app na ito sa wallet mo. Makipag-ugnayan sa support team ng app.",
            "authorized": "Nakakonekta na ang {{name}} sa wallet mo"
        },
        "consent": "Sa pag-tap sa “Magpatuloy”, tinatanggap mo ang aming"
    },
    "install": {
        "title": "Kahilingang kumonekta",
        "message": "Gustong kumonekta ng <strong>{{name}}</strong> sa account mo",
        "action": "I-install"
    },
    "sign": {
        "title": "Kahilingan para sa lagda",
        "message": "May humihiling na lagdaan mo ang isang mensahe",
        "hint": "Walang pondong ililipat sa app at hindi ito bibigyan ng access sa mga coin mo.",
        "action": "Lagdaan",
        "binary": "Mensaheng may binary payload",
        "binaryData": "Binary na data",
        "cellSchema": "Schema ng cell",
        "cellData": "Data ng cell"
    },
    "migrate": {
        "title": "Ilipat ang mga lumang wallet",
        "subtitle": "Kung gumamit ka ng mga lumang bersyon ng wallet, puwede mong awtomatikong ilipat ang lahat ng pondo mula sa mga lumang address.",
        "inProgress": "Inililipat ang mga lumang wallet...",
        "transfer": "Inililipat ang mga coin mula sa {{address}}",
        "check": "Sinusuri ang address na {{address}}",
        "keyStoreTitle": "Paglipat sa bagong paraan ng seguridad",
        "keyStoreSubtitle": "Binago namin ang paraan ng pagprotekta sa mga susi mo para mapanatiling ligtas ang mga ito. Kailangan namin ng pahintulot mo para ilipat ang mga susi sa bagong ligtas na imbakan.",
        "failed": "Hindi nailipat ang data"
    },
    "qr": {
        "title": "Itutok ang camera sa QR code",
        "requestingPermission": "Humihingi ng pahintulot na gamitin ang camera...",
        "noPermission": "Payagang gamitin ang camera para mag-scan ng mga QR code",
        "requestPermission": "Buksan ang mga setting",
        "failedToReadFromImage": "Hindi mabasa ang QR code sa larawan",
        "galleryPermissionTitle": "Kailangan ng pahintulot",
        "galleryPermissionMessage": "Kailangan ng app ng access sa gallery para ma-scan ang mga QR code sa mga larawan mo"
    },
    "products": {
        "addNew": "Magdagdag ng bagong produkto",
        "tonConnect": {
            "errors": {
                "connection": "Error sa koneksyon",
                "invalidKey": "Hindi valid ang susi ng dApp",
                "invalidSession": "Hindi valid ang session",
                "invalidTestnetFlag": "Hindi valid ang network",
                "alreadyCompleted": "Natapos na ang kahilingan",
                "unknown": "Hindi kilalang error. Subukan ulit o makipag-ugnayan sa suporta"
            },
            "successAuth": "Nakakonekta"
        },
        "savings": "Ipon",
        "accounts": "Mga token",
        "services": "Mga extension",
        "oldWallets": {
            "title": "Mga lumang wallet",
            "subtitle": "I-tap para ilipat ang mga lumang wallet"
        },
        "transactionRequest": {
            "title": "May humiling ng transaksyon",
            "subtitle": "I-tap para tingnan ang kahilingan",
            "groupTitle": "Mga kahilingan sa transaksyon",
            "wrongNetwork": "Maling network",
            "wrongFrom": "Maling nagpadala",
            "invalidFrom": "Hindi valid ang address ng nagpadala",
            "noConnection": "Hindi nakakonekta ang app",
            "expired": "Nag-expire ang kahilingan",
            "invalidRequest": "Hindi valid ang kahilingan",
            "failedToReport": "Naipadala ang transaksyon pero hindi naiulat ng Tonhub ang resulta sa app.",
            "failedToReportCanceled": "Hindi naiulat ng Tonhub ang resulta sa app."
        },
        "signatureRequest": {
            "title": "May humihingi ng lagda",
            "subtitle": "I-tap para tingnan ang kahilingan"
        },
        "staking": {
            "stakedUsde": "Naka-stake na USDe",
            "earnings": "Kita",
            "title": "Pag-stake ng Gram (dating TON)",
            "usdeTitle": "Pag-stake ng USDe",
            "balance": "Balanse sa staking",
            "subtitle": {
                "join": "Kumita nang hanggang {{apy}}% gamit ang {{tokenName}}",
                "joined": "Kumita nang hanggang {{apy}}%",
                "rewards": "Tinatayang interes",
                "apy": "APY ng deposito: ~13.3",
                "devPromo": "Paramihin ang mga test coin mo"
            },
            "pools": {
                "title": "Mga staking pool",
                "active": "Aktibo",
                "best": "Pinakamahusay",
                "alternatives": "Ibang opsyon",
                "private": "Mga pribadong pool",
                "restrictedTitle": "Limitado ang access sa pool",
                "restrictedMessage": "Para lang sa mga miyembro ng Whales Club ang staking pool na ito",
                "viewClub": "Tingnan ang Whales Club",
                "nominators": "Mga nominator",
                "nominatorsDescription": "Para sa lahat",
                "club": "Club",
                "clubDescription": "Para sa mga miyembro ng Whales Club",
                "team": "Team",
                "teamDescription": "Para sa team ng Ton Whales at sa nangungunang 15 miyembro ng Whales Club",
                "joinClub": "Sumali",
                "joinTeam": "Sumali",
                "clubBanner": "Sumali sa aming club",
                "clubBannerLearnMore": "Kilalanin ang aming club",
                "clubBannerDescription": "Para sa aming mga miyembro ng Whales Club",
                "teamBanner": "Sumali sa aming team",
                "teamBannerLearnMore": "Kilalanin ang aming team",
                "teamBannerDescription": "Para sa aming team at sa nangungunang 15 miyembro ng Whales Club",
                "epnPartners": "Mga partner ng ePN",
                "epnPartnersDescription": "Sumali sa mahigit 200,000 tagapangasiwa ng website",
                "moreAboutEPN": "Impormasyon",
                "lockups": "Pool para sa naka-lock na pondo",
                "lockupsDescription": "Nagbibigay ng dagdag na pagkakakitaan sa mga may malaking halagang naka-lock sa TON",
                "tonkeeper": "Tonkeeper",
                "tonkeeperDescription": "Madaling gamiting mobile wallet sa TON",
                "liquid": "Liquid staking",
                "liquidDescription": "Mag-stake ng GRAM at tumanggap ng mga wsTON token bilang kapalit",
                "rateTitle": "Rate ng palitan",
                "liquidUsde": "Liquid staking ng USDe",
                "liquidUsdeDescription": "Mag-stake ng USDe at tumanggap ng mga tsUSDe token bilang kapalit",
                "ethenaPoints": "Makakuha ng mas maraming reward",
                "ethenaPointsDescription": "Kumpletuhin ang pag-verify para lumaki ang mga reward mo sa staking"
            },
            "transfer": {
                "stakingWarning": "Puwede kang mag-stake o magdagdag ng anumang halaga sa kasalukuyan mong stake anumang oras. Tandaan ang minimum na halaga: {{minAmount}}",
                "depositStakeTitle": "Staking",
                "depositStakeConfirmTitle": "Kumpirmahin ang pag-stake",
                "withdrawStakeTitle": "Kahilingan sa pag-withdraw",
                "withdrawStakeConfirmTitle": "Kumpirmahin ang pag-withdraw",
                "topUpTitle": "Magdagdag ng pondo",
                "topUpConfirmTitle": "Kumpirmahin ang pagdagdag ng pondo",
                "notEnoughStaked": "Kulang ang mga coin na naka-stake mo",
                "confirmWithdraw": "Humiling ng withdrawal",
                "confirmWithdrawReady": "Mag-withdraw ngayon",
                "restrictedTitle": "Limitado ang access sa staking pool na ito",
                "restrictedMessage": "Kung wala ang address ng wallet mo sa listahan ng mga pinapayagan, hindi isasama sa staking ang pondo mo. Mananatili ito sa balanse ng pool hanggang sa i-withdraw",
                "notEnoughCoinsFee": "Kulang ang GRAM sa wallet mo para sa bayarin. Kailangang higit sa {{amount}} GRAM ang pangunahing balanse mo, hindi ang balanse sa staking.",
                "notEnoughCoins": "Kulang ang balanse sa wallet mo para dagdagan ang balanse sa staking",
                "ledgerSignText": "Staking: {{action}}"
            },
            "nextCycle": "Susunod na cycle",
            "cycleNote": "Magkakabisa ang lahat ng transaksyon sa pagtatapos ng cycle",
            "cycleNoteWithdraw": "Isasagawa ang kahilingan mo pagkatapos ng cycle. Kakailanganin mong kumpirmahin ulit ang pag-withdraw.",
            "buttonTitle": "mag-stake",
            "balanceTitle": "Balanse sa staking",
            "actions": {
                "deposit": "Magdeposito",
                "top_up": "Magdagdag ng pondo",
                "withdraw": "Mag-withdraw",
                "calc": "Kalkulahin",
                "swap": "Mag-swap agad"
            },
            "join": {
                "title": "Maging validator ng TON",
                "message": "Nakikinabang ang buong ecosystem ng TON sa staking. Makakatulong ka sa seguridad ng network habang tumatanggap ng mga reward",
                "buttonTitle": "Magsimulang kumita",
                "moreAbout": "Alamin pa ang tungkol sa staking pool ng Ton Whales",
                "earn": "Kumita nang hanggang",
                "onYourTons": "sa iyong GRAM",
                "apy": "13.3%",
                "yearly": "APY",
                "cycle": "Tumanggap ng mga reward sa staking kada 36 na oras",
                "ownership": "Sa iyo pa rin ang GRAM na ini-stake mo",
                "withdraw": "Mag-withdraw at magdagdag ng pondo anumang oras",
                "successTitle": "Na-stake ang {{amount}} GRAM",
                "successEtimation": "Tinatayang {{amount}} GRAM (${{price}}) ang taunang kita mo.",
                "successNote": "Magiging aktibo ang naka-stake mong GRAM sa simula ng susunod na cycle."
            },
            "pool": {
                "balance": "Kabuuang naka-stake",
                "members": "Mga nominator",
                "profitability": "Kakayahang kumita"
            },
            "empty": {
                "message": "Wala ka pang transaksyon"
            },
            "pending": "nakabinbin",
            "withdrawStatus": {
                "pending": "Nakabinbin ang withdrawal",
                "ready": "Puwede nang i-withdraw",
                "withdrawNow": "I-tap para mag-withdraw ngayon"
            },
            "depositStatus": {
                "pending": "Nakabinbin ang deposito"
            },
            "withdraw": "Mag-withdraw",
            "sync": "Dina-download ang data sa staking",
            "unstake": {
                "title": "Sigurado ka bang gusto mong humiling ng pag-withdraw?",
                "message": "Tandaan: kapag humiling ka ng withdrawal, ibabalik din ang lahat ng nakabinbing deposito."
            },
            "unstakeLiquid": {
                "title": "I-withdraw ang wsTON mo",
                "message": "Direkta kang makakapag-withdraw pagkatapos ng cycle o agad na makakapagpalit ng wsTON sa GRAM sa "
            },
            "unstakeLiquidUsde": {
                "title": "I-withdraw ang tsUSDe mo",
                "message": "Maaari mong i-withdraw agad ang pondo sa pagtatapos ng lock-in (7 araw mula sa unang kahilingang mag-unstake) o ipalit agad ang tsUSDe sa USDe sa "
            },
            "learnMore": "Impormasyon",
            "moreInfo": "Higit pang impormasyon",
            "calc": {
                "yearly": "Taunang reward",
                "monthly": "Buwanang reward",
                "daily": "Arawang reward",
                "note": "Kasama sa kalkulasyon ang lahat ng bayarin",
                "text": "Kalkulador ng kita",
                "yearlyTopUp": "Tubo pagkatapos magdagdag ng pondo",
                "yearlyTotal": "Kabuuang reward sa isang taon",
                "yearlyCurrent": "Kasalukuyang tubo (sa isang taon)",
                "topUpTitle": "Mga taunang reward mo",
                "goToTopUp": "Pumunta sa pagdagdag ng pondo"
            },
            "info": {
                "rate": "hanggang 13.3%",
                "rateTitle": "APY",
                "frequency": "Kada 36 na oras",
                "frequencyTitle": "Dalas ng reward",
                "minDeposit": "Minimum na deposito",
                "poolFee": "3.3%",
                "poolFeeTitle": "Bayarin sa pool",
                "depositFee": "Bayarin sa pagdeposito",
                "withdrawFee": "Bayarin sa pag-withdraw",
                "withdrawRequestFee": "Bayarin sa paghiling ng withdrawal",
                "withdrawCompleteFee": "Bayarin sa paghiling na kumpletuhin ang withdrawal",
                "depositFeeDescription": "Bayad sa pagdeposito ng GRAM. Ibabalik sa wallet mo ang hindi nagamit.",
                "withdrawFeeDescription": "Halaga ng GRAM na kailangang ilipat para sa mga bayarin sa pag-withdraw. Ibabalik sa balanse ng wallet mo ang hindi nagamit",
                "withdrawCompleteDescription": "Halaga ng GRAM na kailangang ilipat para sa mga bayarin sa pagkumpleto ng withdrawal. Ibabalik sa balanse ng wallet mo ang hindi nagamit",
                "blockchainFee": "Bayarin sa blockchain",
                "cooldownTitle": "Panahon ng mabilisang transaksyon",
                "cooldownActive": "Aktibo",
                "cooldownInactive": "Hindi aktibo",
                "cooldownDescription": "Agad na nagkakabisa ang lahat ng transaksyon sa panahong ito",
                "cooldownAlert": "Sa simula ng bawat cycle ng staking, may panahon ng mabilisang transaksyon. Puwede kang mag-withdraw o magdagdag ng pondo agad nang hindi hinihintay ang pagtatapos ng cycle. Hindi na kailangan ng pangalawang transaksyon para mag-withdraw kaya kalahati lang ang bayarin sa withdrawal. Kung parehong nasa panahong ito ang dalawang pool, puwede kang maglipat ng pondo mula sa isa patungo sa isa nang hindi nawawala ang kita sa cycle",
                "lockedAlert": "Nakabinbin ang mga withdrawal at deposito habang tumatakbo ang cycle ng staking. Magkakabisa ang lahat ng transaksyon sa pagtatapos ng cycle"
            },
            "minAmountWarning": "{{minAmount}} GRAM ang minimum na halaga",
            "tryAgainLater": "Pakisubukan ulit mamaya",
            "banner": {
                "estimatedEarnings": "Bababa nang {{amount}} GRAM ({{price}}) ang tinatayang taunang kita mo",
                "estimatedEarningsDev": "Bababa ang tinatayang taunang kita mo",
                "message": "Sigurado ka bang gusto mong ihinto ang pag-stake?"
            },
            "activePools": "Mga aktibong pool",
            "analytics": {
                "operations": "Mga operasyon",
                "operationsDescription": "Magdagdag ng pondo at mag-withdraw",
                "analyticsTitle": "Pagsusuri",
                "analyticsSubtitle": "Kabuuang tubo",
                "labels": {
                    "week": "1 linggo",
                    "month": "1 buwan",
                    "year": "1 taon",
                    "allTime": "Lahat"
                }
            }
        },
        "holders": {
            "title": "Account sa bangko",
            "loadingLongerTitle": "Problema sa koneksyon",
            "loadingLonger": "Suriin ang koneksyon sa internet at i-reload ang page. Kung may problema pa rin, makipag-ugnayan sa suporta",
            "accounts": {
                "title": "Mga gastos",
                "prepaidTitle": "Mga prepaid card",
                "account": "Account",
                "basicAccount": "Account para sa gastos",
                "proAccount": "Pro account",
                "noCards": "Walang card",
                "prepaidCard": "Prepaid na Tonhub *{{lastFourDigits}}",
                "prepaidCardDescription": "Card na puwedeng lagyan ulit ng pondo para sa araw-araw",
                "hiddenCards": "Mga nakatagong card",
                "hiddenAccounts": "Mga nakatagong account",
                "primaryName": "Pangunahing account",
                "paymentName": "Account para sa gastos {{accountIndex}}",
                "vestingName": "Trust account {{accountIndex}}",
                "vestingPrimaryName": "Trust account",
                "topUp": "Magdagdag ng pondo sa account",
                "addNew": "Magdagdag ng bagong account",
                "network": "Network na {{networkName}}"
            },
            "physicalCard": {
                "supportMessage": "Kumusta, may tanong ako tungkol sa paghahatid ng pisikal kong Holders card."
            },
            "pageTitles": {
                "general": "Mga card ng Tonhub",
                "card": "Card ng Tonhub",
                "cardDetails": "Mga detalye ng card",
                "cardCredentials": "Mga detalye ng card",
                "cardLimits": "Mga limitasyon ng card na {{cardNumber}}",
                "cardLimitsDefault": "Mga limitasyon ng card",
                "cardDeposit": "Magdagdag ng GRAM",
                "transfer": "Maglipat",
                "cardSmartContract": "Smart contract ng card",
                "setUpCard": "I-set up ang card",
                "pin": "Palitan ang PIN"
            },
            "card": {
                "card": "Card",
                "cards": "Mga card ng Holders",
                "title": "Card ng Tonhub na {{cardNumber}}",
                "defaultSubtitle": "Gamitin ang card mo para magbayad ng USDT o GRAM kahit saan",
                "defaultTitle": "Card ng Tonhub",
                "eurSubtitle": "Tonhub EUR",
                "type": {
                    "physical": "Pisikal na card",
                    "virtual": "Virtual"
                },
                "notifications": {
                    "type": {
                        "card_ready": "Aktibo na ang card",
                        "deposit": "Pagdagdag ng pondo sa card",
                        "charge": "Bayad",
                        "charge_failed": "Bayad",
                        "limits_change": {
                            "pending": "Binabago ang mga limitasyon",
                            "completed": "Nabago ang mga limitasyon"
                        },
                        "card_withdraw": "Ilipat sa wallet",
                        "contract_closed": "Isinara na ang kontrata",
                        "card_block": "Na-block ang card",
                        "card_freeze": "Na-freeze ang card",
                        "card_unfreeze": "Inalis na ang pag-freeze ng card",
                        "card_paid": "Pag-isyu ng bank card"
                    },
                    "category": {
                        "deposit": "Pagdagdag ng pondo",
                        "card_withdraw": "Paglipat",
                        "charge": "Mga binili",
                        "charge_failed": "Mga binili",
                        "other": "Iba pa"
                    },
                    "status": {
                        "charge_failed": {
                            "limit": {
                                "onetime": "Nabigo (lampas sa limitasyon bawat transaksyon)",
                                "daily": "Nabigo (lampas sa arawang limitasyon)",
                                "monthly": "Nabigo (lampas sa buwanang limitasyon)"
                            },
                            "failed": "Hindi nagtagumpay"
                        },
                        "completed": "Nakumpleto"
                    }
                }
            },
            "confirm": {
                "title": "Sigurado ka bang gusto mong isara ang screen na ito?",
                "message": "Mawawala ang lahat ng binago mo kapag ginawa ito"
            },
            "enroll": {
                "poweredBy": "Nakabatay sa TON, pinapagana ng Holders",
                "description_1": "Ikaw lang ang namamahala sa smart contract",
                "description_2": "Ikaw lang ang may access sa pondo mo",
                "description_3": "Tunay na sa iyo ang pera mo",
                "moreInfo": "Higit pa tungkol sa Holders",
                "buttonSub": "Mga 5 minuto ang KYC at pag-isyu ng card",
                "failed": {
                    "title": "Hindi nakuha ang pahintulot",
                    "noAppData": "Walang data ng app",
                    "noDomainKey": "Walang susi ng domain",
                    "createDomainKey": "Habang ginagawa ang susi ng domain",
                    "fetchToken": "Habang kinukuha ang token",
                    "createSignature": "Habang ginagawa ang lagda"
                },
                "ledger": {
                    "confirmTitle": "Magpatuloy gamit ang Ledger",
                    "confirmMessage": "Lagdaan ang pahintulot at kumpirmahin ang address ng wallet"
                }
            },
            "otpBanner": {
                "title": "Bagong kahilingan sa pagbabayad",
                "accept": "Tanggapin",
                "decline": "Tanggihan",
                "expired": "Nag-expire na"
            },
            "banner": {
                "fewMore": "Ilang hakbang na lang",
                "ready": "Kumpleto na ang pag-verify! Handa na ang card mo!",
                "readyAction": "Kunin na",
                "emailAction": "I-verify ang email mo",
                "kycAction": "I-verify ang pagkakakilanlan mo",
                "failedAction": "Hindi nagtagumpay ang pag-verify",
                "dogsTitle": "Suportado na ang DOGS",
                "dogsSubtitle": "Madaling magdagdag ng pondo sa card gamit ang DOGS"
            },
            "dogsbanner": {
                "subtitle": "I-personalize ang card mo gamit ang DOGS at magbayad sa buong mundo gamit ang mga dagdag na feature.",
                "action": "I-personalize ang card mo"
            },
            "transaction": {
                "type": {
                    "cardReady": "Aktibo na ang card",
                    "accountReady": "Aktibo na ang account",
                    "deposit": "Pagdagdag ng pondo sa account",
                    "prepaidTopUp": "Pagdagdag ng pondo sa prepaid card",
                    "payment": "Bayad",
                    "decline": "Tanggihan",
                    "refund": "Pagbabalik ng bayad",
                    "limitsChanging": "Binabago ang mga limitasyon",
                    "limitsChanged": "Nabago ang mga limitasyon",
                    "cardWithdraw": "Ilipat sa wallet",
                    "contractClosed": "Isinara na ang kontrata",
                    "cardBlock": "Na-block ang card",
                    "cardFreeze": "Na-freeze ang card",
                    "cardUnfreeze": "Inalis na ang pag-freeze ng card",
                    "cardPaid": "Pag-isyu ng bank card",
                    "unknown": "Hindi alam"
                },
                "rejectReason": {
                    "approve": "Walang impormasyon",
                    "generic": "Mukhang may problema. Subukan ulit. Kung may error pa rin, makipag-ugnayan sa customer support",
                    "fraud_or_ban": "Mukhang may problema. Subukan ulit. Kung may error pa rin, makipag-ugnayan sa customer support",
                    "not_able_to_trace_back_to_original_transaction": "Mukhang may problema. Subukan ulit. Kung may error pa rin, makipag-ugnayan sa customer support",
                    "do_not_honour": "Hindi namin magagawa ang operasyong ito para sa nagbebentang ito",
                    "card_not_effective": "Tinanggihan ang transaksyon dahil naka-block ang card mo. Para magpatuloy, i-unblock ang card sa mobile app o makipag-ugnayan sa customer support",
                    "expired_card": "Nag-expire na ang card mo. Umorder ng bago sa mobile app",
                    "incorrect_pin": "Mukhang may problema sa PIN mo. Suriin ang mga detalye at subukan ulit. Kung may problema pa rin, makipag-ugnayan sa customer support",
                    "cvc2_or_cvv2_incorrect": "Mali ang CVV. Suriin ang tatlong digit na code sa likod ng card at subukan ulit",
                    "incorrect_expiry_date": "Mali ang inilagay mong petsa ng pag-expire. Suriin ang petsa sa card o sa mobile app at subukan ulit",
                    "invalid_card_number": "Mali ang inilagay mong numero ng card. Suriin ang numero sa card o sa mobile app at subukan ulit",
                    "blocked_merchant_country_code": "Hindi magagamit ang card mo para sa mga transaksyon sa bansang ito",
                    "insufficient_funds": "Kulang ang pondo sa account mo para makumpleto ang transaksyong ito. Magdagdag ng pondo at subukan ulit",
                    "exceeds_contactless_payments_daily_limit": "Tinanggihan ang transaksyon dahil lampas ito sa arawang limitasyon sa gastos. Makipag-ugnayan sa customer support o subukan ulit bukas",
                    "exceeds_contactless_payments_monthly_limit": "Tinanggihan ang transaksyon dahil lampas ito sa buwanang limitasyon sa gastos. Makipag-ugnayan sa customer support o subukan ulit mamaya",
                    "exceeds_contactless_payments_transaction_limit": "Tinanggihan ang transaksyon dahil lampas ito sa pinakamataas na halaga bawat transaksyon. Makipag-ugnayan sa customer support",
                    "exceeds_contactless_payments_weekly_limit": "Tinanggihan ang transaksyon dahil lampas ito sa lingguhang limitasyon sa gastos. Makipag-ugnayan sa customer support o subukan ulit mamaya",
                    "exceeds_daily_overall_limit": "Tinanggihan ang transaksyon dahil lampas ito sa arawang limitasyon sa gastos gamit ang card. Makipag-ugnayan sa customer support o subukan ulit bukas",
                    "exceeds_internet_purchase_payments_daily_limit": "Tinanggihan ang transaksyon dahil lampas ito sa arawang limitasyon sa mga online na transaksyon. Makipag-ugnayan sa customer support o subukan ulit bukas",
                    "exceeds_internet_purchase_payments_monthly_limit": "Tinanggihan ang transaksyon dahil lampas ito sa buwanang limitasyon sa mga online na transaksyon. Makipag-ugnayan sa customer support o subukan ulit mamaya",
                    "exceeds_internet_purchase_payments_transaction_limit": "Tinanggihan ang transaksyon dahil lampas ito sa pinakamataas na halaga bawat transaksyon. Makipag-ugnayan sa customer support",
                    "exceeds_internet_purchase_payments_weekly_limit": "Tinanggihan ang transaksyon dahil lampas ito sa lingguhang limitasyon sa mga online na transaksyon. Makipag-ugnayan sa customer support o subukan ulit mamaya",
                    "exceeds_monthly_overall_limit": "Tinanggihan ang transaksyon dahil lampas ito sa buwanang limitasyon sa gastos gamit ang card. Makipag-ugnayan sa customer support o subukan ulit mamaya",
                    "exceeds_purchases_daily_limit": "Tinanggihan ang transaksyon dahil lampas ito sa arawang limitasyon sa gastos gamit ang card. Makipag-ugnayan sa customer support o subukan ulit bukas",
                    "exceeds_purchases_monthly_limit": "Tinanggihan ang transaksyon dahil lampas ito sa buwanang limitasyon sa gastos gamit ang card. Makipag-ugnayan sa customer support o subukan ulit mamaya",
                    "exceeds_purchases_transaction_limit": "Tinanggihan ang transaksyon dahil lampas ito sa pinakamataas na halaga bawat transaksyon. Makipag-ugnayan sa customer support",
                    "exceeds_purchases_weekly_limit": "Tinanggihan ang transaksyon dahil lampas ito sa lingguhang limitasyon sa gastos gamit ang card. Makipag-ugnayan sa customer support o subukan ulit mamaya",
                    "exceeds_settlement_risk_limit": "Tinanggihan ang transaksyon dahil lampas ito sa maximum na halaga bawat transaksyon. Makipag-ugnayan sa suporta para sa tulong.",
                    "exceeds_weekly_overall_limit": "Tinanggihan ang transaksyon dahil lampas ito sa lingguhang limitasyon sa gastos gamit ang card. Makipag-ugnayan sa customer support o subukan ulit mamaya",
                    "exceeds_withdrawal_amount_limit": "Tinanggihan ang transaksyon dahil lampas ito sa limitasyon sa pag-withdraw ng cash gamit ang card. Makipag-ugnayan sa customer support",
                    "exceeds_withdrawal_maximum_limit": "Tinanggihan ang transaksyon dahil lampas ito sa limitasyon sa pag-withdraw ng cash gamit ang card. Makipag-ugnayan sa customer support",
                    "exceeds_withdrawal_minimum_limit": "Mali ang halaga ng transaksyon",
                    "exceeds_withdrawals_daily_limit": "Tinanggihan ang transaksyon dahil lampas ito sa arawang limitasyon sa pag-withdraw ng cash gamit ang card. Makipag-ugnayan sa customer support o subukan ulit bukas",
                    "exceeds_withdrawals_monthly_limit": "Tinanggihan ang transaksyon dahil lampas ito sa buwanang limitasyon sa pag-withdraw ng cash gamit ang card. Makipag-ugnayan sa customer support o subukan ulit mamaya",
                    "exceeds_withdrawals_transaction_limit": "Tinanggihan ang transaksyon dahil lampas ito sa limitasyon ng card sa pag-withdraw ng cash. Makipag-ugnayan sa suporta o subukan ulit bukas.",
                    "exceeds_withdrawals_weekly_limit": "Tinanggihan ang transaksyon dahil lampas ito sa lingguhang limitasyon sa pag-withdraw ng cash gamit ang card. Makipag-ugnayan sa customer support o subukan ulit mamaya",
                    "transaction_not_permitted_to_card_holder": "Hindi suportado ang ganitong transaksyon. Makipag-ugnayan sa nagbebenta",
                    "blocked_merchant_category_code": "Hindi namin magagawa ang operasyong ito para sa nagbebentang ito",
                    "blocked_merchant_id": "Hindi namin magagawa ang operasyong ito para sa nagbebentang ito",
                    "blocked_merchant_name": "Hindi namin magagawa ang operasyong ito para sa nagbebentang ito",
                    "blocked_terminal_id": "Mukhang may problema. Subukan ulit. Kung may error pa rin, makipag-ugnayan sa customer support",
                    "no_card_record": "Mukhang may problema. Subukan ulit. Kung may error pa rin, makipag-ugnayan sa customer support",
                    "suspected_fraud": "Mukhang may problema. Subukan ulit. Kung may error pa rin, makipag-ugnayan sa customer support",
                    "token_not_effective": "Mukhang may problema. Subukan ulit. Kung may error pa rin, makipag-ugnayan sa customer support",
                    "client_system_malfunction": "Mukhang may problema. Subukan ulit. Kung may error pa rin, makipag-ugnayan sa customer support",
                    "system_malfunction": "Mukhang may problema. Subukan ulit. Kung may error pa rin, makipag-ugnayan sa customer support",
                    "contactless_payments_switched_off": "Tinanggihan ang transaksyon dahil naka-off sa card mo ang contactless na pagbabayad. Makipag-ugnayan sa customer support",
                    "internet_purchase_payments_switched_off": "Tinanggihan ang transaksyon dahil naka-off sa card mo ang online na pagbili. Makipag-ugnayan sa customer support",
                    "withdrawals_switched_off": "Tinanggihan ang transaksyon dahil naka-off sa card mo ang pag-withdraw ng cash. Makipag-ugnayan sa customer support",
                    "purchases_switched_off": "Tinanggihan ang transaksyon dahil naka-off sa card mo ang pagbili. Makipag-ugnayan sa customer support",
                    "advice_acknowledged_no_financial_liability_accepted": "Hindi namin magagawa ang operasyong ito para sa nagbebentang ito",
                    "merchant_without_3ds": "Hindi namin magagawa ang operasyong ito para sa nagbebentang ito"
                },
                "to": {
                    "single": "Para sa",
                    "prepaidCard": "Sa prepaid card",
                    "wallet": "Sa wallet",
                    "account": "Sa account"
                },
                "from": {
                    "single": "Mula sa",
                    "prepaidCard": "Mula sa prepaid card",
                    "wallet": "Mula sa wallet",
                    "account": "Mula sa account"
                },
                "category": {
                    "transfers": "Mga withdrawal",
                    "purchase": "Pagbili",
                    "cash": "Mga pag-withdraw ng cash",
                    "other": "Iba pa",
                    "deposit": "Mga dagdag na pondo"
                },
                "status": {
                    "failed": "Hindi nagtagumpay",
                    "overOnetimeFailed": "Nabigo (lampas sa limitasyon bawat transaksyon)",
                    "overDailyFailed": "Nabigo (lampas sa arawang limitasyon)",
                    "overMonthlyFailed": "Nabigo (lampas sa buwanang limitasyon)",
                    "complete": "Nakumpleto"
                },
                "statsBlock": {
                    "title": "Mga transaksyon",
                    "description": "Mga gastos noong {{month}}",
                    "spent": "Nagastos",
                    "in": "noong {{month}}"
                },
                "list": {
                    "emptyText": "Wala pang transaksyon"
                },
                "single": {
                    "report": "Mag-ulat ng problema"
                },
                "pendingPopover": {
                    "title": "Nakabinbing transaksyon",
                    "cancelButtonText": "Ipakita ang mga detalye ng transaksyon",
                    "text": "Isinasagawa ang pagpapatunay sa blockchain. Maaaring abutin ito ng ilang minuto"
                }
            },
            "noDirectDeposit": {
                "warningTitle": "Hindi suportado ang direktang deposito",
                "alertTitle": "In-update namin ang kontrata",
                "alertDescription": "Gumawa ng bagong account at ilipat dito ang lahat ng pondo at card mo. Mas ligtas ito at tumatanggap ng direktang deposito",
                "buttonTitle": "Gumawa ng bagong account"
            },
            "dogsInvite": {
                "title": "Magsimula gamit ang DOGS card mo",
                "subtitle": "Dito ka puwedeng magbukas ng DOGS card at direktang magdagdag ng pondo gamit ang DOGS. Mabilis ang pag-set up at madali ang pagdagdag ng pondo, sa iisang lugar."
            }
        }
    },
    "welcome": {
        "title": "Tonhub",
        "titleDev": "Wallet ng Ton Sandbox",
        "subtitle": "Simple at ligtas na wallet sa TON",
        "subtitleDev": "Wallet para sa mga developer",
        "createWallet": "Kumuha ng bagong wallet",
        "importWallet": "Mayroon na ako",
        "slogan": "Ito ang bagong Tonhub",
        "sloganDev": "Ito ang Ton Sandbox",
        "slide_1": {
            "title": "Protektado",
            "subtitle": "Maaasahang smart contract, Touch ID o Face ID na may passcode, at lahat ng transaksyon sa desentralisadong blockchain"
        },
        "slide_2": {
            "title": "May kasamang astig na crypto card",
            "subtitle": "Umorder na ng card. Makakapaglipat ka ng pera sa loob ng app at makakabili sa loob ng ilang minuto.\nLahat ng ito gamit ang natatanging card ng Tonhub"
        },
        "slide_3": {
            "title": "Mabilis",
            "subtitle": "Dahil sa natatanging arkitektura ng TON, ilang segundo lang ang mga transaksyon"
        }
    },
    "legal": {
        "title": "Impormasyong legal",
        "subtitle": "Nabasa ko at tinatanggap ko ang",
        "create": "Gumawa ng backup",
        "createSubtitle": "Itago ang iyong recovery phrase sa ligtas na lugar at huwag itong ibahagi kahit kanino. Kung mawala ang device mo, ito lang ang paraan para ma-access mong muli ang iyong wallet.",
        "privacyPolicy": "Patakaran sa Privacy",
        "termsOfService": "Mga Tuntunin ng Serbisyo"
    },
    "create": {
        "addNew": "Gumawa ng bagong wallet",
        "inProgress": "Ginagawa...",
        "backupTitle": "Ang iyong recovery phrase",
        "backupSubtitle": "Isulat ang 24 na salitang ito sa eksaktong pagkakasunod-sunod at itago sa isang lihim na lugar",
        "okSaved": "OK, naitabi ko na",
        "copy": "Kopyahin sa clipboard"
    },
    "import": {
        "title": "Ilagay ang recovery phrase",
        "subtitle": "Para maibalik ang access sa wallet, ilagay ang 24 na lihim na salitang isinulat mo noong ginawa ang wallet",
        "fullSeedPlaceholder": "Ilagay ang 24 na lihim na salita",
        "fullSeedPaste": "O i-paste ang buong recovery phrase na may espasyo sa pagitan ng mga salita"
    },
    "secure": {
        "title": "Protektahan ang wallet mo",
        "titleUnprotected": "Hindi protektado ang device mo",
        "subtitle": "Makakatulong ang biometrics para matiyak na ikaw lang ang nag-aapruba ng mga paglilipat.",
        "subtitleUnprotected": "Lubos naming inirerekomendang i-on ang passcode ng device para protektahan ang mga asset mo.",
        "subtitleNoBiometrics": "Lubos naming inirerekomendang i-on ang biometrics sa device para protektahan ang mga asset mo. Makakatulong ito para matiyak na ikaw lang ang nag-aapruba ng mga paglilipat.",
        "messageNoBiometrics": "Lubos naming inirerekomendang i-on ang biometrics sa device para protektahan ang mga asset mo.",
        "protectFaceID": "I-on ang Face ID",
        "protectTouchID": "I-on ang Touch ID",
        "protectBiometrics": "I-on ang biometrics",
        "protectPasscode": "I-on ang passcode ng device",
        "upgradeTitle": "Kailangan ng upgrade",
        "upgradeMessage": "Payagan ang app na ma-access ang mga susi ng wallet para sa upgrade. Walang pondong ililipat habang nag-a-upgrade. Tiyaking na-back up mo na ang mga susi.",
        "allowUpgrade": "Payagan ang upgrade",
        "backup": "I-back up ang mga lihim na salita",
        "onLaterTitle": "I-set up mamaya",
        "onLaterMessage": "Puwede mong i-set up ang proteksyon sa mga setting mamaya",
        "onLaterButton": "I-set up mamaya",
        "onBiometricsError": "Error sa pagpapatunay gamit ang biometrics",
        "lockAppWithAuth": "Patunayan ang pagkakakilanlan sa pag-log in sa app",
        "methodPasscode": "passcode",
        "passcodeSetupDescription": "Nakakatulong ang PIN na protektahan ang wallet laban sa pag-access nang walang pahintulot"
    },
    "backup": {
        "title": "Ang iyong recovery phrase",
        "subtitle": "Isulat ang 24 na salitang ito sa pagkakasunod-sunod sa ibaba at itago sa lihim at ligtas na lugar."
    },
    "backupIntro": {
        "title": "I-back up ang wallet mo",
        "subtitle": "Sigurado ka bang naitabi mo na ang lahat ng 24 na lihim na salita?",
        "saved": "Oo, naitabi ko na",
        "goToBackup": "Hindi, pumunta sa backup"
    },
    "errors": {
        "incorrectWords": {
            "title": "Mali ang mga salita",
            "message": "Mali ang inilagay mong mga lihim na salita. Suriing mabuti ang inilagay mo at subukan ulit."
        },
        "secureStorageError": {
            "title": "Error sa ligtas na imbakan",
            "message": "Pasensya na, hindi namin ma-save ang data."
        },
        "title": "Naku!",
        "invalidNumber": "Hindi ito wastong numero. Suriin ang inilagay mo at subukan ulit.",
        "codeTooManyAttempts": "Masyado nang maraming pagsubok. Subukan ulit pagkalipas ng 15 minuto.",
        "codeInvalid": "Hindi valid ang inilagay na code. Suriin ito at subukan ulit.",
        "unknown": "Aw! Hindi kilalang error ito. Wala talaga akong ideya kung ano ang nangyayari. Puwede mo bang subukang patayin at buksan ulit?"
    },
    "confirm": {
        "logout": {
            "title": "Sigurado ka bang gusto mong idiskonekta ang wallet mo sa app na ito at burahin ang lahat ng data mo sa app?",
            "selectedWalletMessage": "Ang wallet lang na ito ang aalisin sa device na ito. Bago ito idiskonekta, tiyaking naitabi mo ang recovery phrase nito.",
            "message": "Mabubura ang lahat ng account sa device na ito. Bago magpatuloy, tiyaking may backup ka ng 24 na lihim na salita mo."
        },
        "changeCurrency": "Gawing {{currency}} ang pangunahing currency"
    },
    "neocrypto": {
        "buttonTitle": "bumili",
        "alert": {
            "title": "Paano magbayad",
            "message": "Punan ang mga kinakailangang field -> Pumili ng crypto at ilagay ang address ng wallet at halagang bibilhin -> Magpatuloy sa pagbabayad -> Ilagay nang tama ang mga detalye sa pagsingil. Ligtas na pinoproseso ng mga kasosyo namin ang bayad mo sa credit card -> Kumpletuhin ang pagbili. Hindi kailangan ng account!"
        },
        "title": "Bumili ng GRAM gamit ang credit card sa USD, EUR o RUB",
        "description": "Dadalhin ka sa Neocrypto. Ang mga serbisyo sa pagbabayad ay ibinibigay ng Neocrypto, isang hiwalay na platform na pag-aari ng ibang kumpanya.\n\nBasahin at sang-ayunan ang Mga Tuntunin ng Serbisyo ng Neocrypto bago gamitin ang serbisyo nito",
        "doNotShow": "Huwag nang ipakita para sa Neocrypto",
        "termsAndPrivacy": "Nabasa ko at sinasang-ayunan ko ang ",
        "confirm": {
            "title": "Sigurado ka bang gusto mong isara ang form na ito?",
            "message": "Mawawala ang lahat ng binago mo kapag ginawa ito"
        }
    },
    "known": {
        "deposit": "Deposito",
        "depositOk": "Tinanggap ang deposito",
        "withdraw": "Kahilingang mag-withdraw ng {{coins}} GRAM",
        "withdrawAll": "Humiling na i-withdraw ang lahat ng coin",
        "withdrawLiquid": "Withdrawal",
        "withdrawCompleted": "Nakumpleto ang withdrawal",
        "withdrawRequested": "Hiniling ang withdrawal",
        "upgrade": "I-upgrade ang code sa {{hash}}",
        "upgradeOk": "Kumpleto na ang upgrade",
        "cashback": "Mga ibinalik na token",
        "tokenSent": "Naipadala ang token",
        "tokenReceived": "Natanggap ang token",
        "holders": {
            "topUpTitle": "Halagang idaragdag",
            "accountTopUp": "Pagdagdag ng {{amount}} GRAM",
            "accountJettonTopUp": "Pagdagdag ng pondo sa account",
            "limitsChange": "Pagbabago ng limitasyon",
            "limitsTitle": "Mga limitasyon",
            "limitsOneTime": "Bawat transaksyon",
            "limitsDaily": "Arawan",
            "limitsMonthly": "Buwanan",
            "accountLimitsChange": "Pagbabago ng limitasyon"
        }
    },
    "jetton": {
        "token": "token",
        "productButtonTitle": "Mga token",
        "productButtonSubtitle": "{{jettonName}} at {{count}} pa",
        "hidden": "Mga nakatagong token",
        "liquidPoolDescriptionDedust": "Liquidity ng {{name0}}/{{name1}} sa DeDust DEX",
        "liquidPoolDescriptionStonFi": "Liquidity ng {{name0}}/{{name1}} sa STON.fi DEX",
        "emptyBalance": "Walang balanse",
        "jettonsNotFound": "Walang nakitang token"
    },
    "connections": {
        "extensions": "Mga extension",
        "connections": "Mga koneksyon"
    },
    "accounts": {
        "active": "Aktibo",
        "noActive": "Walang aktibong account",
        "disabled": "Nakatago",
        "alertActive": "Markahang aktibo ang {{symbol}}",
        "alertDisabled": "Itago ang {{symbol}}",
        "description": "Para baguhin ang status ng account, pindutin nang matagal ang button ng account sa home screen o i-tap ito sa menu na ito. Idaragdag ang account sa home screen o itatago ito.",
        "noAccounts": "Wala ka pang account"
    },
    "spamFilter": {
        "minAmount": "Minimum na halaga ng GRAM",
        "dontShowComments": "Huwag ipakita ang mga komento sa mga transaksyong spam",
        "minAmountDescription": "Awtomatikong mamarkahang spam ang mga transaksyong mas mababa sa {{amount}} GRAM",
        "applyConfig": "Ilapat ang mga napiling setting ng filter ng spam",
        "denyList": "Manu-manong pag-filter ng spam",
        "denyListEmpty": "Walang naka-block na address",
        "unblockConfirm": "I-unblock ang address",
        "blockConfirm": "Markahan ang address bilang spam",
        "description": "Para manu-manong i-block ang isang address, buksan ang menu ng transaksyon o address at piliin ang “Markahan ang address bilang spam”."
    },
    "security": {
        "title": "Seguridad",
        "passcodeSettings": {
            "setupTitle": "I-set up ang PIN",
            "confirmTitle": "Kumpirmahin ang PIN",
            "changeTitle": "Palitan ang PIN",
            "resetTitle": "I-reset ang PIN",
            "resetDescription": "Kung nakalimutan mo ang PIN, puwede mo itong i-reset gamit ang 24 na lihim na salitang isinulat mo noong ginawa ang wallet.",
            "resetAction": "I-reset",
            "error": "Maling PIN",
            "tryAgain": "Subukan ulit",
            "success": "Naitakda na ang PIN",
            "enterNew": "Gumawa ng PIN",
            "confirmNew": "Kumpirmahin ang bagong PIN",
            "enterCurrent": "Ilagay ang PIN mo",
            "enterPrevious": "Ilagay ang kasalukuyang PIN",
            "enterNewDescription": "Nagdaragdag ng proteksyon ang pagtatakda ng PIN kapag ginagamit ang app",
            "changeLength": "Gumamit ng PIN na may {{length}} digit",
            "forgotPasscode": "Nakalimutan ang PIN?",
            "logoutAndReset": "Mag-log out at burahin ang lahat ng data ng wallet sa device na ito"
        },
        "auth": {
            "biometricsPermissionCheck": {
                "title": "Kailangan ng pahintulot",
                "message": "Payagan ang app na gumamit ng biometrics para sa pagpapatunay",
                "openSettings": "Buksan ang mga setting",
                "authenticate": "Magpatunay gamit ang passcode"
            },
            "biometricsSetupAgain": {
                "title": "May nakitang bagong biometrics",
                "message": "I-set up ulit ang biometrics sa mga setting ng seguridad",
                "setup": "I-set up",
                "authenticate": "Magpatuloy gamit ang passcode"
            },
            "biometricsReenable": {
                "title": "I-on ulit ang biometrics?",
                "message": "Nagbago ang biometrics ng device mo kaya na-off ang pagpapatunay gamit ang biometrics. Puwede mo na itong i-on ulit.",
                "enable": "I-on",
                "notNow": "Huwag muna"
            },
            "biometricsCooldown": {
                "title": "Panandaliang hindi magagamit ang biometrics",
                "message": "Subukan ulit mamaya o i-lock ang device at i-unlock ulit gamit ang passcode ng device para mapagana ang biometrics"
            },
            "biometricsCorrupted": {
                "title": "Hindi magamit ang biometrics at walang nakatakdang PIN",
                "message": "Bago mo i-tap ang “I-restore”, tiyaking nasa iyo ang lahat ng 24 na lihim na salita. Kapag na-tap mo ang “I-restore”, mala-log out ka at mabubura ang data ng wallet sa device na ito. Gamitin ang mga salitang iyon para i-restore ang wallet mo.",
                "messageLogout": "Kapag na-tap mo ang “Mag-log out”, mabubura ang lahat ng wallet sa device na ito. Tiyakin muna na maibabalik mo ang mga ito.",
                "logout": "Mag-log out",
                "restore": "I-restore"
            },
            "canceled": {
                "title": "Kinansela",
                "message": "Kinansela ang pagpapatunay. Subukan ulit"
            }
        }
    },
    "report": {
        "title": "Iulat",
        "scam": "panloloko",
        "bug": "bug",
        "spam": "spam",
        "offense": "nakakasakit na nilalaman",
        "posted": "Naipadala ang ulat mo",
        "error": "Error sa pagpapadala ng ulat",
        "message": "Mensahe (kailangan)",
        "reason": "Dahilan ng pag-uulat"
    },
    "review": {
        "title": "Suriin ang extension",
        "rating": "marka",
        "review": "Review (opsyonal)",
        "heading": "Pamagat",
        "error": "Error sa pag-post ng review",
        "posted": "Salamat sa feedback mo!",
        "postedDescription": "Ilalathala ang review mo pagkatapos suriin"
    },
    "deleteAccount": {
        "title": "Sigurado ka bang gusto mong burahin ang iyong account?",
        "action": "Burahin ang account at lahat ng data",
        "logOutAndDelete": "Mag-log out at burahin ang lahat ng data",
        "description": "Mabubura sa device na ito ang lahat ng data at ang napiling wallet. Mabubura rin ang account mo sa blockchain.\nKailangan mong ilipat ang lahat ng GRAM mo sa ibang wallet. Bago magpatuloy, tiyaking higit sa {{amount}} GRAM ang nasa account mo para makumpleto ang transaksyon.",
        "complete": "Nabura na ang account",
        "error": {
            "hasNfts": "May mga NFT sa wallet mo. Para mabura ang account, ipadala ang mga ito sa ibang wallet.",
            "fetchingNfts": "Hindi matukoy kung may mga NFT sa wallet. Para mabura ang account, tiyaking wala itong mga NFT.",
            "hasUSDTBalanceTitle": "May balanse kang USDT sa wallet",
            "hasUSDTBalanceMessage": "Para mabura ang account, ipadala ang USDT mo sa ibang wallet."
        },
        "confirm": {
            "selectedWalletTitle": "Burahin ang napiling wallet?",
            "selectedWalletMessage": "Ang wallet na ito lang ang mabubura sa app. Ililipat ang lahat ng GRAM sa wallet na ito sa address na tinukoy mo.\nSuriing mabuti ang address ng tatanggap bago magpatuloy. Sisingilin ang karaniwang bayarin sa blockchain para sa transaksyong ito.",
            "title": "Sigurado ka bang gusto mong burahin ang account mo at lahat ng data sa app na ito?",
            "message": "Mabubura sa app na ito ang account mo at lahat ng data. Ililipat ang lahat ng GRAM mo sa address ng wallet na tinukoy mo.\nSuriing mabuti ang address ng tatanggap bago magpatuloy. Sisingilin ang karaniwang bayarin sa blockchain para sa transaksyong ito."
        },
        "checkRecipient": "Suriin ang tatanggap",
        "checkRecipientDescription": "Para gawing hindi aktibo ang account, kailangan mong ilipat ang lahat ng pondo sa ibang wallet (address ng tatanggap). Suriing mabuti ang address bago magpatuloy"
    },
    "logout": {
        "title": "Sigurado ka bang gusto mong mag-log out sa {{name}}?",
        "logoutDescription": "Mawawala ang access sa wallet. Naitabi mo na ba ang recovery phrase mo?"
    },
    "contacts": {
        "title": "Mga contact",
        "contact": "Contact",
        "unknown": "Hindi alam",
        "contacts": "Mga contact ko",
        "name": "Pangalan",
        "lastName": "Apelyido",
        "company": "Kumpanya",
        "add": "Magdagdag ng contact",
        "edit": "I-edit",
        "save": "I-save",
        "notes": "Mga tala",
        "alert": {
            "name": "Maling pangalan",
            "nameDescription": "Hindi puwedeng blangko o lampas sa 126 na character ang pangalan ng contact",
            "notes": "Mali ang field",
            "notesDescription": "Hindi puwedeng lumampas sa 280 character ang bawat field ng contact"
        },
        "delete": "Burahin ang contact",
        "empty": "Wala pang contact",
        "description": "Para magdagdag ng address sa mga contact, pindutin nang matagal ang transaksyon o address, gamitin ang button na “Magdagdag ng contact” kung mayroon, o pumili ng address sa mga kamakailang transaksyon sa ibaba.",
        "contactAddress": "Address ng contact",
        "search": "Pangalan o address ng wallet",
        "new": "Bagong contact"
    },
    "currency": {
        "USD": "Dolyar ng US",
        "EUR": "Euro",
        "RUB": "Ruble ng Russia",
        "GBP": "Pound ng Britanya",
        "CHF": "Swiss franc",
        "CNY": "Yuan ng China",
        "KRW": "Won ng South Korea",
        "IDR": "Rupiah ng Indonesia",
        "INR": "Rupee ng India",
        "JPY": "Yen ng Japan"
    },
    "txActions": {
        "addressShare": "Ibahagi ang address",
        "addressContact": "Idagdag ang address sa mga contact",
        "addressContactEdit": "I-edit ang contact",
        "addressMarkSpam": "Markahan ang address bilang spam",
        "viewInExplorer": "Tingnan sa explorer",
        "txShare": "Ibahagi ang transaksyon",
        "txRepeat": "Ulitin ang transaksyon",
        "view": "Tingnan sa Tonviewer",
        "share": {
            "address": "Address sa TON",
            "transaction": "Transaksyon sa TON"
        }
    },
    "hardwareWallet": {
        "ledger": "Ledger",
        "title": "Ikonekta ang Ledger",
        "description": "Ang hardware wallet mong Ledger",
        "installationIOS": "I-unlock ang Ledger, ikonekta ito sa smartphone gamit ang Bluetooth at bigyan ng access ang Tonhub.",
        "installationAndroid": "I-unlock ang Ledger, ikonekta ito sa smartphone gamit ang Bluetooth o USB cable at bigyan ng access ang Tonhub.",
        "installationGuide": "Gabay sa pagkonekta ng Ledger sa TON",
        "connectionDescriptionAndroid": "Ikonekta ang Ledger gamit ang USB o Bluetooth",
        "connectionDescriptionIOS": "Ikonekta ang Ledger gamit ang Bluetooth",
        "connectionHIDDescription_1": "1. I-on at i-unlock ang Ledger",
        "connectionHIDDescription_2": "2. I-tap ang “Magpatuloy”",
        "openTheAppDescription": "Buksan ang TON app sa Ledger",
        "unlockLedgerDescription": "I-unlock ang Ledger mo",
        "chooseAccountDescription": "Piliin ang account na gagamitin mo",
        "bluetoothScanDescription_1": "1. I-on at i-unlock ang Ledger",
        "bluetoothScanDescription_2": "2. Tiyaking naka-on ang Bluetooth",
        "bluetoothScanDescription_3": "3. I-tap ang “I-scan” para maghanap ng mga available na device at piliin ang tamang Ledger Nano X",
        "bluetoothScanDescription_3_and": "3. I-tap ang “I-scan” para maghanap ng mga available na device (kailangan namin ng access sa lokasyon ng device at pahintulot na maghanap ng mga kalapit na device)",
        "bluetoothScanDescription_4_and": "4. Pagkatapos, piliin ang tamang Ledger Nano X",
        "openAppVerifyAddress": "Suriin ang address ng napiling account at i-verify ito sa TON app ng Ledger kapag hiniling",
        "devices": "Mga device mo",
        "connection": "Koneksyon",
        "actions": {
            "connect": "Ikonekta ang Ledger",
            "selectAccount": "Pumili ng account",
            "account": "Account #{{account}}",
            "loadAddress": "I-verify ang address",
            "connectHid": "Ikonekta ang Ledger gamit ang USB",
            "connectBluetooth": "Ikonekta ang Ledger gamit ang Bluetooth",
            "scanBluetooth": "I-scan ulit",
            "confirmOnLedger": "I-verify sa Ledger",
            "sending": "Naghihintay ng transaksyon",
            "sent": "Naipadala ang transaksyon",
            "mainAddress": "Pangunahing address",
            "givePermissions": "Magbigay ng pahintulot"
        },
        "confirm": {
            "add": "Sigurado ka bang gusto mong idagdag ang app na ito?",
            "remove": "Sigurado ka bang gusto mong alisin ang app na ito?"
        },
        "errors": {
            "bleTitle": "Error sa Bluetooth",
            "noDevice": "Walang nakitang device",
            "appNotOpen": "Hindi nakabukas ang TON app sa Ledger",
            "openApp": "Buksan ang TON app sa Ledger mo",
            "turnOnBluetooth": "I-on ang Bluetooth at subukan ulit",
            "lostConnection": "Naputol ang koneksyon sa Ledger",
            "transactionNotFound": "Hindi makita ang transaksyon",
            "transactionRejected": "Tinanggihan ang transaksyon",
            "transferFailed": "Hindi nailipat ang pondo",
            "permissions": "Payagan ang access sa Bluetooth at lokasyon",
            "unknown": "Hindi kilalang error",
            "reboot": "I-restart ang device at subukan ulit",
            "turnOnLocation": "I-on ang mga serbisyo ng lokasyon at subukan ulit. Kailangan ito para mag-scan ng mga kalapit na device",
            "locationServicesUnauthorized": "Walang pahintulot na gamitin ang mga serbisyo ng lokasyon",
            "bluetoothScanFailed": "Hindi nagtagumpay ang pag-scan sa Bluetooth",
            "unsafeTransfer": "Payagan ang blind signing sa TON Ledger app",
            "userCanceled": "Tinanggihan sa Ledger",
            "updateApp": "I-update ang TON app sa pinakabagong bersyon sa Ledger Live",
            "permissionsIos": "Payagan ang access sa Bluetooth"
        },
        "moreAbout": "Alamin pa ang tungkol sa Ledger",
        "verifyAddress": {
            "title": "Kumpirmahin ang address sa Ledger",
            "message": "I-verify sa Ledger mo ang address na {{address}}",
            "action": "I-verify",
            "invalidAddressTitle": "Hindi valid ang address",
            "invalidAddressMessage": "Hindi valid ang address na ito. Suriin ito at subukan ulit",
            "failed": "Hindi ma-verify ang address",
            "failedMessage": "Ikonekta ulit ang Ledger at subukan muli",
            "verifying": "Kumpirmahin sa Ledger",
            "validAddressTitle": "Valid ang address na ito"
        }
    },
    "devTools": {
        "webView": {
            "domainKey": "Susi ng domain",
            "createDomainKey": "Gumawa ng susi ng domain",
            "exists": "Mayroon na",
            "missing": "Walang susi ng domain",
            "mainButtonApi": "API ng pangunahing button",
            "statusBarApi": "API ng status bar",
            "toasterApi": "API ng mga panandaliang abiso",
            "queryApi": "API para sa query"
        },
        "logs": {
            "empty": "Walang error na ipapadala",
            "result": "Naipadala: {{sent}}, nabigo: {{failed}}",
            "confirmClear": "Sigurado ka bang gusto mong burahin ang lahat ng naka-save na error?",
            "clear": "Burahin ang lahat ng error",
            "cleared": "Nabura na ang lahat ng error",
            "title": "Mga log ng error",
            "stored": "Mga naka-save na error",
            "sending": "Ipinapadala… ({{sent}}/{{total}})",
            "sendAll": "Ipadala ang lahat ng error",
            "refresh": "I-refresh",
            "recent": "Mga kamakailang error"
        },
        "storage": {
            "kind": "Uri ng imbakan",
            "ref": "Sanggunian ng imbakan",
            "key": "Susi ng imbakan",
            "biometrics": "Status ng biometrics",
            "unset": "Hindi pa nakatakda",
            "passcode": "Status ng passcode",
            "check": "Suriin ulit ang status ng imbakan ng mga susi",
            "local": "Lokal na imbakan ng WebView",
            "openHolders": "Buksan muna ang Holders account para matingnan ang status",
            "object": "Object ng LocalStorage",
            "readWrite": "Pagbasa/pagsulat sa LocalStorage",
            "size": "Laki ng LocalStorage",
            "count": "Bilang ng mga susi",
            "noKeys": "Walang susi"
        },
        "unavailable": "Hindi available",
        "available": "Available",
        "copyPrivateKeyTitle": "Kopyahin ang pribadong susi sa clipboard",
        "copyPrivateKeyWarning": "BABALA! Hindi ligtas na kopyahin ang iyong pribadong susi sa clipboard. Sarili mong pananagutan ang panganib kung magpapatuloy ka. Gamitin lang ito para mag-export sa Phantom wallet.",
        "copySolanaKey": "Kopyahin ang pribadong susi ng Solana",
        "clearCache": "Burahin ang cache at i-reset",
        "storageStatus": "Status ng imbakan",
        "screenProtector": "Proteksyon sa screen",
        "enabled": "Naka-on",
        "disabled": "Naka-off",
        "refetchCards": "Kunin ulit ang mga card",
        "refetchStatus": "Kunin ulit ang status",
        "devWebView": "WebView para sa developer",
        "exportWallets": "🔐 Mag-export ng mga wallet gamit ang PGP",
        "importWallets": "📥 Mag-import ng mga wallet gamit ang PGP",
        "openLedgerSignData": "Buksan ang LedgerSignData",
        "storeCode": "Code ng tindahan",
        "countryCode": "Code ng bansa",
        "holdersChat": "AI chat ng Holders",
        "greeting": "Kumusta ka?",
        "flags": {
            "endpoint": "Endpoint ng Whales Connect",
            "resetTo": "I-reset sa {{endpoint}}?",
            "flag": "Flag na {{key}}",
            "restart": "I-restart ang app para mailapat ang pagbabago.",
            "reset": "I-reset",
            "defaultValue": "{{value}} (default)",
            "prompt": "Default: {{endpoint}}. Iwang blangko para ibalik ang default."
        },
        "ledger": {
            "notConnected": "Hindi nakakonekta",
            "title": "Lagdaan ang data ng app gamit ang Ledger",
            "dataCell": "Cell ng data (Base64)",
            "extCell": "Cell ng extension (Base64)",
            "request": "Kahilingan",
            "signature": "Lagda",
            "cell": "Cell",
            "timestamp": "Tatak ng oras"
        },
        "pgp": {
            "noWallet": "Walang napiling wallet",
            "enterKey": "Ilagay ang pampublikong susi sa PGP ng tatanggap",
            "invalidKey": "Hindi valid ang format ng pampublikong susi sa PGP",
            "encrypted": "Na-encrypt na!",
            "encryptFailed": "Hindi na-encrypt ang wallet",
            "exportTitle": "Pag-export gamit ang PGP",
            "exportHint": "I-encrypt gamit ang PGP ang recovery phrase ng kasalukuyan mong wallet. Ilagay ang pampublikong susi ng tatanggap para gumawa ng naka-encrypt na backup.",
            "wallet": "Wallet na ie-export",
            "recipientKey": "Pampublikong susi sa PGP ng tatanggap",
            "encrypting": "Ine-encrypt...",
            "encrypt": "🔐 I-encrypt",
            "message": "Naka-encrypt na mensahe",
            "sendHint": "I-tap para kopyahin. Ipadala ang naka-encrypt na mensaheng ito sa tatanggap.",
            "loadFailed": "Hindi na-load ang pares ng susi sa PGP",
            "created": "Nagawa na ang pares ng susi sa PGP!",
            "createFailed": "Hindi nagawa ang pares ng susi sa PGP",
            "paste": "I-paste ang naka-encrypt na mensahe",
            "missingKeys": "Walang pares ng susi. Mag-load o gumawa ng isa.",
            "invalidMessage": "Hindi valid ang format ng mensaheng na-encrypt gamit ang PGP",
            "walletMissing": "Walang nakitang wallet sa na-decrypt na data",
            "invalidPhrase": "Hindi valid ang recovery phrase sa naka-encrypt na data",
            "alreadyExists": "Mayroon na ng parehong bersyon ng wallet",
            "imported": "Na-import na ang wallet na “{{name}}”",
            "decryptFailed": "Hindi na-decrypt ang mensahe. Tiyaking ginamit ang pampublikong susi mo sa pag-encrypt nito.",
            "importTitle": "Pag-import gamit ang PGP",
            "importHint": "Mag-import ng wallet mula sa backup na na-encrypt gamit ang PGP. Ibahagi sa nagpadala ang pampublikong susi mo at i-paste sa ibaba ang naka-encrypt na mensahe.",
            "publicKey": "Pampublikong susi mo",
            "noKeypair": "Wala ka pang pares ng susi sa PGP. Gumawa nito para makatanggap ng mga naka-encrypt na backup ng wallet.",
            "creating": "Ginagawa...",
            "create": "🔐 Gumawa ng pares ng susi sa PGP",
            "unlockHint": "Ligtas na nakatago ang pares ng susi mo sa PGP. I-unlock para makita ang pampublikong susi mo.",
            "unlock": "🔓 I-unlock ang pares ng susi sa PGP",
            "share": "Ibahagi ito sa nagpadala para ma-encrypt niya ang backup para sa iyo.",
            "copyPublic": "📋 Kopyahin ang pampublikong susi",
            "pasteHint": "I-paste ang natanggap mong naka-encrypt na mensahe.",
            "importing": "Ini-import...",
            "importWallet": "📥 Mag-import ng wallet",
            "complete": "✅ Kumpleto na ang pag-import"
        },
        "switchNetwork": "Network",
        "switchNetworkAlertTitle": "Lumilipat sa network na {{network}}",
        "switchNetworkAlertMessage": "Sigurado ka bang gusto mong lumipat ng network?",
        "switchNetworkAlertAction": "Lumipat",
        "copySeed": "Kopyahin ang recovery phrase",
        "copySeedAlertTitle": "Kopyahin sa clipboard ang recovery phrase na may 24 na salita?",
        "copySeedAlertMessage": "BABALA! Hindi ligtas na kopyahin sa clipboard ang recovery phrase na binubuo ng 24 na salita. Pananagutan mo ang anumang panganib kung magpapatuloy ka.",
        "copySeedAlertAction": "Kopyahin",
        "holdersOfflineApp": "Offline na app ng Holders"
    },
    "wallets": {
        "choose_versions": "Piliin ang mga wallet na idaragdag",
        "noVersionTitle": "Pumili ng bersyon",
        "noVersionDescription": "Walang napiling bersyon ng wallet",
        "switchToAlertTitle": "Lumilipat sa {{wallet}}",
        "switchToAlertMessage": "Sigurado ka bang gusto mong lumipat ng wallet?",
        "switchToAlertAction": "Lumipat",
        "addNewTitle": "Magdagdag ng wallet",
        "addNewAlertTitle": "Nagdaragdag ng bagong wallet",
        "addNewAlertMessage": "Sigurado ka bang gusto mong magdagdag ng bagong wallet?",
        "addNewAlertAction": "Idagdag",
        "alreadyExistsAlertTitle": "Mayroon nang ganitong wallet",
        "alreadyExistsAlertMessage": "May wallet nang gumagamit ng address na ito",
        "settings": {
            "changeAvatar": "Palitan ang avatar",
            "selectAvatarTitle": "Larawan",
            "selectColorTitle": "Kulay ng background"
        }
    },
    "webView": {
        "errorWithCode": "Error na {{code}}: {{error}}",
        "checkInternetAndReload": "Suriin ang koneksyon sa internet at subukang i-reload ang page",
        "contactSupportOrTryToReload": "Makipag-ugnayan sa suporta o subukang i-reload ang page",
        "contactSupport": "Makipag-ugnayan sa suporta"
    },
    "appAuth": {
        "description": "Para magpatuloy sa pag-log in sa app"
    },
    "screenCapture": {
        "title": "Ang ganda ng screenshot, pero hindi ito ligtas",
        "description": "Mariin naming ipinapayo na huwag magtago ng digital na kopya ng iyong recovery phrase na hindi naka-encrypt. Kasama rito ang pag-save sa computer o online account at pagkuha ng screenshot.",
        "action": "OK, tanggap ko ang panganib"
    },
    "onboarding": {
        "avatar": "Dito mo mapapalitan ang avatar at pangalan ng wallet",
        "wallet": "Dito ka makakapagdagdag ng bagong wallet o makakalipat sa iba mo pang wallet",
        "price": "Dito mo mapapalitan ang pangunahing currency"
    },
    "newAddressFormat": {
        "title": "Format ng address",
        "fragmentTitle": "Bagong uri ng address",
        "learnMore": "Alamin pa ang tungkol sa mga bagong address",
        "shortDescription": "Mas magiging ligtas at matatag ang blockchain ng TON sa pag-update ng address. Papasok pa rin sa wallet mo ang lahat ng asset na ipinadala sa lumang address.",
        "description_0_0": "Kamakailan, ang TON ",
        "description_0_link": "ay nag-anunsyo ng update na ito",
        "description_0_1": " sa mga address at humiling sa lahat ng wallet na suportahan ito.",
        "title_1": "Bakit?",
        "description_1": "Dahil sa update, matutukoy ng mga developer ang pagkakaiba ng address ng wallet at ng kontrata para maiwasan ang mga pagkakamali sa pagpapadala ng transaksyon.",
        "title_2": "Ano ang kailangan mong gawin?",
        "description_2": "I-tap ang button sa nakaraang screen at payagan kaming ipakita ang lahat ng address sa app sa bagong format. Puwede mong ibalik ang lumang format sa mga setting.",
        "title_3": "Ano ang mangyayari sa lumang address?",
        "description_3": "Papasok pa rin sa wallet mo ang lahat ng GRAM, token, NFT at iba pang asset na ipinadala sa lumang address.",
        "description_4": "Makikita ang mga teknikal na detalye ng upgrade sa",
        "action": "Gamitin ang {{format}}",
        "oldAddress": "Lumang address",
        "newAddress": "Bagong address",
        "bannerTitle": "I-update ang address mo",
        "bannerDescription": "Mula EQ patungong UQ"
    },
    "changelly": {
        "title": "Ang Changelly ay serbisyo para sa agarang pagpapalit ng crypto na hindi humahawak ng mga pondo mo",
        "description": "Gagamit ka ng serbisyo ng Changelly na pinapatakbo ng isang independiyenteng partidong walang kaugnayan sa Tonhub.\nKailangan mong sang-ayunan ang Mga Tuntunin ng Paggamit at Patakaran sa Privacy para magpatuloy",
        "dontShowTitle": "Huwag nang ipakita para sa Changelly",
        "bannerTitle": "Mga deposito sa USDC",
        "bannerDescription": "Available ang Tron, Solana, Ethereum at Polygon!",
        "tonhubBannerTitle": "May Changelly na sa Tonhub!",
        "tonhubBannerDescription": "Magdeposito mula sa ibang blockchain",
        "minimumAmount": "Minimum na halaga: {{amount}}",
        "maximumAmount": "Maximum na halaga: {{amount}}"
    },
    "order": {
        "enterAmount": "Ilagay ang halagang ililipat",
        "give": "Ipapadala",
        "get": "Matatanggap",
        "exchangeRate": "Rate ng palitan",
        "networkServiceFee": "Bayarin sa network at serbisyo",
        "serviceFee": "Bayarin sa serbisyo",
        "poweredBy": "Hatid ng",
        "continue": "Magpatuloy",
        "sendToDeposit": "Magpadala ng {{currency}} sa address ng deposito",
        "waitingTransfer": "Naghihintay ng paglipat...",
        "amount": "Halaga",
        "address": "Address",
        "network": "Network",
        "youSend": "Ipapadala mo",
        "wallet": "Wallet",
        "youGet": "Matatanggap mo",
        "closeOrder": "Isara ang order",
        "deposit": "Magdeposito",
        "underReview": "Sinusuri",
        "reviewDescription": "Sinusuri ng Changelly ang paglipat mo ng pondo. Maghintay at huwag magpadala ulit ng pondo.",
        "waitingForTransfer": "Naghihintay ng paglipat",
        "chooseCrypto": "Pumili ng crypto",
        "chooseAsset": "Piliin ang asset na gusto mong matanggap:",
        "orderCloseTitle": "Sigurado ka bang gusto mong isara ang order na ito?",
        "orderCloseDescription": "Kapag isinara ang order, tuluyang mawawala ang anumang pondong naipadala na sa ibinigay na address at hindi na ito mababawi.\n\nKung may problema o tanong ka, makipag-ugnayan sa aming support team.",
        "orderCloseConfirm": "Oo, pumapayag akong isara ang order",
        "contactSupport": "Makipag-ugnayan sa suporta",
        "info": {
            "title": {
                "pending": "Paparating na ang deposito",
                "success": "Matagumpay ang deposito",
                "failure": "Hindi natuloy ang deposito"
            },
            "description": {
                "pending": "Natanggap ang bayad. Aabutin ng 5 minuto hanggang 10 oras ang pagdagdag sa balanse.",
                "success": "Crypto sa account mo",
                "failure": "Hindi natuloy ang pagbabayad. Makipag-ugnayan sa suporta."
            },
            "notifications": {
                "amountCopiedSuccess": "Nakopya na ang halaga",
                "payAddressCopiedSuccess": "Nakopya na ang address",
                "orderClosedSuccess": "Naisara na ang order"
            },
            "status": {
                "pending": "Paparating na",
                "success": "Matagumpay ang pagbabayad",
                "failure": "Hindi natuloy ang pagbabayad"
            }
        }
    },
    "w5": {
        "banner": {
            "title": "Magdagdag ng W5 wallet",
            "description": "Magpadala ng USDT nang hindi nagbabayad ng gas sa GRAM"
        },
        "update": {
            "title": "I-update ang wallet sa W5",
            "subtitle_1": "Magpadala ng USDT nang hindi nagbabayad ng gas sa GRAM",
            "description_1": "Hindi mo na kailangan ng GRAM para magpadala ng USDT. Puwedeng ibawas sa balanse ng token mo ang bayarin sa transaksyon.",
            "subtitle_2": "Makatipid sa bayarin",
            "description_2": "Sa W5, puwede mong paramihin nang 60 beses ang mga operasyon sa iisang transaksyon at makatipid nang malaki sa bayarin.",
            "subtitle_3": "Hindi nagbago ang iyong recovery phrase",
            "description_3": "Iisa ang recovery phrase ng mga wallet na V4 at W5. Puwede kang lumipat ng bersyon anumang oras sa pagpili ng gustong address sa itaas ng pangunahing screen.",
            "switch_button": "Lumipat sa W5"
        },
        "gaslessInfo": "Hindi mo kailangan ng GRAM para magbayad ng gas kapag ipinapadala ang token na ito. Direktang ibabawas ang bayarin sa balanse ng token mo."
    },
    "browser": {
        "suggestions": {
            "tonviewer": "TON Explorer ng Tonviewer: Pagsusuri ng blockchain",
            "stonFi": "STON.fi — AMM DEX para sa blockchain ng TON",
            "domains": "Bumili ng mga .ton domain",
            "cryptoBlog": "Blog ng Crypto Penetration 🔩",
            "getgems": "Getgems — Pamilihan ng NFT sa TON"
        },
        "listings": {
            "categories": {
                "other": "Iba pa",
                "exchange": "Mga exchange",
                "defi": "DeFi",
                "nft": "NFT",
                "games": "Mga laro",
                "social": "Mga social app",
                "utils": "Mga kasangkapan",
                "services": "Mga serbisyo"
            },
            "title": "Para sa iyo"
        },
        "refresh": "I-reload",
        "back": "Bumalik",
        "forward": "Pasulong",
        "share": "Ibahagi",
        "search": {
            "placeholder": "Maghanap",
            "invalidUrl": "Hindi valid ang URL",
            "urlNotReachable": "Hindi ma-access ang URL",
            "suggestions": {
                "web": "Maghanap sa {{engine}}",
                "ddg": "DuckDuckGo",
                "google": "Google"
            }
        },
        "alertModal": {
            "message": "Magbubukas ka ng web app ng ibang provider. Hindi kami responsable sa nilalaman o seguridad ng mga app ng ibang provider.",
            "action": "Buksan"
        }
    },
    "swap": {
        "title": "DeDust.io — AMM DEX sa The Open Network",
        "description": "Gagamit ka ng serbisyo ng DeDust.io na pinapatakbo ng isang independiyenteng partidong walang kaugnayan sa Tonhub.\nKailangan mong sang-ayunan ang Mga Tuntunin ng Paggamit at Patakaran sa Privacy para magpatuloy",
        "termsAndPrivacy": "Nabasa ko at sinasang-ayunan ko ang ",
        "dontShowTitle": "Huwag nang ipakita para sa DeDust.io"
    },
    "mandatoryAuth": {
        "title": "Suriin ang backup mo",
        "description": "I-on ang pag-verify sa pagbukas ng wallet. Makakatulong ito sa pagprotekta sa mga detalye ng bank card mo.",
        "alert": "Isulat ang 24 na lihim na salita sa seksyong “Seguridad” ng mga setting ng wallet. Makakatulong ito para maibalik ang access kung mawala ang telepono mo o makalimutan mo ang PIN.",
        "confirmDescription": "Isinulat ko ang 24 na lihim na salita ng wallet ko at itinago sa ligtas na lugar",
        "action": "I-on",
        "settingsDescription": "Kailangang humiling ng pagpapatunay dahil nagpapakita ang app ng mga produkto ng bangko. Itatago ang sensitibong data hanggang sa i-on mo ang pagpapatunay"
    },
    "update": {
        "callToAction": "I-update ang Tonhub",
        "forceTitle": "Kailangan ng update",
        "forceDescription": "Hindi na suportado ang bersyong ito ng Tonhub. I-update ang app para magpatuloy.",
        "forceSupport": "Makipag-ugnayan sa suporta"
    },
    "savings": {
        "ton": "Account para sa ipon sa GRAM",
        "usdt": "Account para sa ipon sa USDT",
        "general": "Account para sa ipon sa {{symbol}}"
    },
    "spending": {
        "ton": "Account para sa gastos sa GRAM",
        "usdt": "Account para sa gastos sa USDT",
        "general": "Account para sa gastos sa {{symbol}}"
    },
    "solana": {
        "instructions": {
            "createAssociatedTokenAccount": "Gumawa ng ATA",
            "unknown": "Hindi kilalang utos",
            "systemTransfer": "Paglipat ng SOL",
            "createAccount": "Gumawa ng account",
            "tokenTransfer": "Paglipat ng token",
            "depositCard": "Deposito sa account",
            "closeCard": "Isara ang card",
            "updateCardLimits": "I-update ang mga limitasyon ng card",
            "executeWithdrawal": "Isagawa ang withdrawal",
            "cancelWithdrawal": "Kanselahin ang withdrawal",
            "allocateWithdrawals": "Ilaan ang mga withdrawal",
            "deleteCard": "Burahin ang card",
            "updateCardStateV2": "I-update ang status ng card",
            "createRoot": "Gumawa ng root",
            "issueCard": "Mag-isyu ng card",
            "refund": "Pagbabalik ng bayad",
            "syncCardBalance": "I-sync ang balanse ng card",
            "updateCardState": "I-update ang status ng card",
            "withdrawFromTreasure": "Mag-withdraw mula sa kabang-yaman",
            "addToWhitelist": "Idagdag sa listahan ng mga pinapayagan",
            "removeFromWhitelist": "Alisin sa listahan ng mga pinapayagan",
            "resetWhitelist": "I-reset ang listahan ng mga pinapayagan",
            "changeController": "Palitan ang controller",
            "changeGracefulPeriod": "Baguhin ang palugit",
            "assignNewTreasureAuthority": "Magtalaga ng bagong tagapangasiwa ng kabang-yaman",
            "setSupportAuthority": "Itakda ang kinatawan ng suporta",
            "setWithdrawalConfig": "Itakda ang mga opsyon sa withdrawal",
            "fixIncorrectDeposit": "Itama ang maling deposito",
            "instruction-12": "Maglipat"
        },
        "banner": {
            "title": "Available na ang Solana",
            "description": "Tumanggap, mag-imbak at magpadala ng SOL at USDC"
        }
    },
    "iban": {
        "banner": {
            "title": "Mga deposito gamit ang IBAN",
            "description": "Makakuha ng maagang access"
        }
    },
    "walletRequests": {
        "title": "May gustong magpadala sa iyo ng pera. Kumpirmahing sa iyo ang address na ito",
        "description": "Kung gumagamit ng Tonhub ang may-ari ng address na ito, puwede mong hilingin sa kanya na tiyaking tama ang address at sa kanya ito",
        "request": "Humingi ng kumpirmasyon",
        "confirmed": "Nakumpirma ang address!",
        "declined": "Tinanggihan ang kahilingan",
        "expired": "Nag-expire ang kahilingan",
        "pending": "Naghihintay ng kumpirmasyon..."
    },
    "aiChat": {
        "title": "AI na katulong",
        "sessionId": "Session",
        "connecting": "Kumokonekta...",
        "noConnection": "Walang koneksyon",
        "welcomeTitle": "Maligayang pagdating sa AI chat!",
        "welcomeSubtitle": "Magtanong tungkol sa mga gastos mo o humingi ng payo",
        "placeholder": "Mag-type ng mensahe...",
        "characterCount": "{{count}}/1000",
        "recoveringRequest": "Ibinabalik ang kahilingan...",
        "clearHistory": "Burahin ang kasaysayan",
        "reconnect": "Kumonekta ulit",
        "messageTooLong": "Masyadong mahaba ang mensahe. Hanggang 1000 character lang ang puwede.",
        "notConnected": "Hindi nakakonekta sa chat server",
        "loadingProfile": "Nilo-load ang profile...",
        "profileNotAvailable": "Hindi available ang profile. Suriin ang Holders account mo.",
        "errors": {
            "certificateError": "Hindi napatunayan ang certificate. Suriin ang SSL configuration ng server.",
            "connectionError": "Error sa koneksyon sa WebSocket",
            "sessionNotFound": "Hindi makita ang session",
            "invalidUserId": "Hindi valid ang format ng user ID"
        },
        "initMessage": {
            "holdersTx": "Ikuwento mo pa ang tungkol sa transaksyong ito: {{tx}}"
        },
        "banner": {
            "title": "Matalinong pamamahala ng pera",
            "description": "Mas matalinong paraan para maunawaan ang gastos mo"
        },
        "tx": {
            "transaction": "Transaksyong {{type}}",
            "categories": {
                "any": "Anuman",
                "culture": "Kultura",
                "entertainment": "Libangan",
                "finance": "Pananalapi",
                "groceries": "Mga grocery",
                "health_and_beauty": "Kalusugan at kagandahan",
                "home_and_utilities": "Bahay at mga bayarin sa tubig, kuryente at iba pa",
                "professional_services": "Mga serbisyong propesyonal",
                "public_administrations": "Mga tanggapan ng pamahalaan",
                "restaurants": "Mga restawran",
                "shopping": "Pamimili",
                "software": "Software",
                "transport": "Transportasyon",
                "travel": "Paglalakbay",
                "withdrawal": "Pag-withdraw",
                "purchase": "Pagbili",
                "general": "Pangkalahatan",
                "purchase_reversal": "Mga ibinalik na bayad",
                "deposit": "Deposito",
                "other": "Sistema"
            }
        }
    }
};

export default schema;
