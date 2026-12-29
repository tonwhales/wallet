import type { DraftSchema } from "./drafts";

const schema: DraftSchema = {
    "lang": "az-Latn",
    "common": {
        "testnetOnly": "{{service}} yalnız sınaq şəbəkəsində işləyir",
        "mainnetOnly": "{{service}} yalnız əsas şəbəkədə işləyir",
        "and": "və",
        "accept": "Qəbul et",
        "start": "Başla",
        "continue": "Davam et",
        "continueAnyway": "Yenə də davam et",
        "back": "Geri",
        "logout": "Çıxış et",
        "logoutFrom": "{{name}} hesabından çıx",
        "cancel": "Ləğv et",
        "balance": "Balans",
        "totalBalance": "Ümumi balans",
        "walletAddress": "Pul kisəsinin ünvanı",
        "recipientAddress": "Alıcının ünvanı",
        "recipient": "Alıcı",
        "copy": "Kopyala",
        "copiedAlert": "Mübadilə buferinə kopyalandı",
        "copied": "Kopyalandı",
        "share": "Paylaş",
        "send": "Göndər",
        "yes": "Bəli",
        "no": "Xeyr",
        "amount": "Məbləğ",
        "today": "Bu gün",
        "yesterday": "Dün",
        "comment": "Şərh",
        "products": "Məhsullar",
        "confirm": "Təsdiqlə",
        "soon": "tezliklə",
        "in": "ərzində",
        "max": "Maks.",
        "close": "Bağla",
        "delete": "Sil",
        "apply": "Tətbiq et",
        "domainOrAddress": "Pul kisəsinin ünvanı və ya domen",
        "domainOrAddressOrContact": "Ünvan, domen və ya ad",
        "domain": "Domen",
        "search": "Axtar",
        "termsOfService": "İstifadə şərtləri",
        "privacyPolicy": "Məxfilik siyasəti",
        "apy": "APY",
        "tx": "Əməliyyat",
        "add": "Əlavə et",
        "connect": "Qoş",
        "gotIt": "Aydındır",
        "error": "Xəta",
        "wallet": "Pul kisəsi",
        "wallets": "Pul kisələri",
        "cards": "Kartlar",
        "later": "Daha sonra",
        "select": "Seç",
        "show": "Göstər",
        "hide": "Gizlət",
        "showAll": "Hamısını göstər",
        "hideAll": "Hamısını gizlət",
        "done": "Hazırdır",
        "mainWallet": "Əsas pul kisəsi",
        "walletName": "Pul kisəsinin adı",
        "from": "Kimdən",
        "to": "Kimə",
        "transaction": "Əməliyyat",
        "somethingWentWrong": "Xəta baş verdi",
        "checkInternetConnection": "İnternet bağlantınızı yoxlayın",
        "reload": "Yenidən yüklə",
        "errorOccurred": "Xəta baş verdi: {{error}}",
        "recent": "Son",
        "ok": "OK",
        "attention": "Diqqət",
        "save": "Yadda saxla",
        "assets": "Aktivlər",
        "message": "Mesaj",
        "messages": "Mesajlar",
        "airdrop": "Airdrop",
        "myWallets": "Pul kisələrim",
        "showMore": "Daha çox göstər",
        "balances": "Balanslar",
        "loading": "Yüklənir…",
        "notFound": "Tapılmadı",
        "unverified": "Təsdiqlənməyib",
        "addressBook": "Ünvan kitabçası",
        "gasless": "Komissiya tokenlə",
        "address": "Ünvan",
        "poolAddress": "Hovuzun ünvanı",
        "currencyChanged": "Valyuta dəyişdi",
        "required": "məcburidir",
        "operation": "Əməliyyat",
        "description": "Təsvir",
        "openSettings": "Parametrləri aç",
        "exchanges": "Birjalar",
        "directDepositAddress": "Birbaşa mədaxil ünvanı",
        "goBackTo": "{{name}} səhifəsinə qayıt",
        "viewIn": "{{name}} ilə bax",
        "moreAbout": "{{name}} haqqında ətraflı"
    },
    "syncStatus": {
        "connecting": "Qoşulur",
        "updating": "Yenilənir",
        "online": "Qoşuldu"
    },
    "home": {
        "home": "Əsas səhifə",
        "history": "Tarixçə",
        "browser": "Brauzer",
        "settings": "Parametrlər"
    },
    "settings": {
        "version": "Versiya {{version}}",
        "title": "Daha çox",
        "backupKeys": "Pul kisəsinin ehtiyat nüsxəsini yarat",
        "holdersAccounts": "Xərc hesabları",
        "migrateOldWallets": "Köhnə pul kisələrini köçür",
        "termsOfService": "İstifadə şərtləri",
        "privacyPolicy": "Məxfilik siyasəti",
        "developerTools": "Tərtibatçı alətləri",
        "spamFilter": "Spam filtri",
        "primaryCurrency": "Əsas valyuta",
        "experimental": "Sınaq funksiyaları",
        "support": {
            "title": "Dəstək",
            "telegram": "Telegram",
            "form": "Dəstəyə müraciət forması",
            "holders": "Bank kartı və hesablar",
            "tonhub": "Tonhub"
        },
        "telegram": "Telegram kanalımıza abunə olun",
        "rateApp": "Tətbiqi qiymətləndir",
        "deleteAccount": "Hesabı sil",
        "theme": "Mövzu",
        "searchEngine": "Axtarış sistemi",
        "deleteWallet": "Pul kisəsini sil",
        "deleteWalletWithName": "“{{name}}” pul kisəsini sil",
        "disconnectWallet": "Pul kisəsini ayır",
        "disconnectWalletWithName": "“{{name}}” pul kisəsini ayır",
        "language": "Dil"
    },
    "walletImportSelector": {
        "description": "Bərpa ifadənizi daxil edin və ya Ledger cihazını təhlükəsiz qoşun",
        "title": "Pul kisəsini idxal et",
        "seed": "Bərpa ifadəsindəki sözləri daxil edin"
    },
    "ledgerOnboarding": {
        "title": "Təhlükəsizlik parametrləri",
        "description": "Ledger cihazını qoşmazdan əvvəl təhlükəsizlik ayarlarını tamamlamaq üçün əlavə pul kisəsi yaradacağıq",
        "button": "Pul kisəsi yarat"
    },
    "theme": {
        "title": "Mövzu",
        "light": "Açıq",
        "dark": "Tünd",
        "system": "Sistemə uyğun"
    },
    "wallet": {
        "sync": "Pul kisəsinin məlumatları endirilir",
        "balanceTitle": "Gram balansı",
        "owner": "Sahibi",
        "mainAccount": "Əsas hesab",
        "actions": {
            "receive": "Qəbul et",
            "send": "Göndər",
            "buy": "Al",
            "swap": "Mübadilə et",
            "deposit": "Balansı artır",
            "payments": "Ödənişlər",
            "scan": "Skan et"
        },
        "empty": {
            "message": "Hələ əməliyyatınız yoxdur",
            "receive": "GRAM qəbul et",
            "description": "İlk əməliyyatınızı həyata keçirin"
        },
        "pendingTransactions": "Gözləyən əməliyyatlar"
    },
    "transactions": {
        "title": "Əməliyyatlar",
        "history": "Tarixçə",
        "filter": {
            "holders": "Kartlar",
            "ton": "Pul kisəsi üzrə əməliyyatlar",
            "any": "Hamısı",
            "type": "Növ",
            "accounts": "Xərclər"
        }
    },
    "tx": {
        "sending": "Göndərilir",
        "sent": "Göndərildi",
        "received": "Qəbul edildi",
        "bounced": "Geri qayıtdı",
        "tokenTransfer": "Token köçürməsi",
        "airdrop": "Airdrop",
        "tokenMint": "Token buraxılışı",
        "failed": "Alınmadı",
        "timeout": "Gözləmə vaxtı bitdi",
        "batch": "Əməliyyat paketi"
    },
    "txPreview": {
        "sendAgain": "Yenidən göndər",
        "blockchainFee": "Şəbəkə haqqı",
        "blockchainFeeDescription": "Bu haqqa GAS da deyilir. Əməliyyatın blokçeyndə uğurla emalı üçün bu haqq ödənilməlidir. GAS məbləği validatorların əməliyyatı bloka daxil etmək üçün görəcəyi işin həcmindən asılıdır."
    },
    "receive": {
        "title": "Qəbul et",
        "subtitleTon": "Bu ünvana yalnız TON şəbəkəsindəki Gram və tokenləri göndərin. Əks halda vəsaitinizi itirə bilərsiniz.",
        "subtitleSolana": "Bu ünvana yalnız Solana şəbəkəsindəki SOL və SPL tokenlərini göndərin. Əks halda vəsaitinizi itirə bilərsiniz.",
        "share": {
            "title": "Tonhub ünvanım",
            "button": "Rekvizitləri paylaş",
            "error": "Ünvanı paylaşmaq alınmadı. Yenidən cəhd edin və ya dəstək xidmətinə müraciət edin"
        },
        "holdersJettonWarning": "Bu ünvana yalnız {{symbol}} göndərin. Başqa token göndərsəniz, onu itirəcəksiniz.",
        "assets": "Tokenlər və hesablar",
        "fromExchange": "Birjadan balansı artır",
        "fromAnotherWallet": "Başqa pul kisəsindən mədaxil et",
        "otherCoins": "Digər tokenlər",
        "deposit": "Mədaxil ediləcək hesab"
    },
    "transfer": {
        "title": "Göndər",
        "titleAction": "Əməl",
        "confirm": "Davam etmək istədiyinizə əminsiniz?",
        "error": {
            "invalidAddress": "Ünvan yanlışdır",
            "invalidAddressMessage": "Alıcının ünvanını yoxlayın",
            "invalidAmount": "Məbləğ yanlışdır",
            "invalidDomain": "Domen yanlışdır",
            "invalidDomainString": "Ən azı 4, ən çoxu 126 simvol daxil edin. Latın hərfləri (a-z), rəqəmlər (0-9) və defis (-) işlədə bilərsiniz. Əvvəldə və sonda defis ola bilməz.",
            "sendingToYourself": "Özünüzə koin göndərə bilməzsiniz",
            "zeroCoins": "Təəssüf ki, sıfır koin göndərmək olmaz",
            "zeroCoinsAlert": "Sıfır koin göndərməyə çalışırsınız",
            "notEnoughCoins": "Balansınızda kifayət qədər vəsait yoxdur",
            "addressIsForTestnet": "Bu ünvan sınaq şəbəkəsi üçündür",
            "addressCantReceive": "Bu ünvana koin qəbul etmək olmur",
            "addressIsNotActive": "Bu pul kisəsinin əməliyyat tarixçəsi yoxdur",
            "addressIsNotActiveDescription": "Bu o deməkdir ki, həmin pul kisəsinin ünvanından heç bir əməliyyat aparılmayıb",
            "invalidTransaction": "Əməliyyat etibarsızdır",
            "invalidTransactionMessage": "Əməliyyatın təfərrüatlarını yoxlayın",
            "memoRequired": "Vəsaiti itirməmək üçün memo/teq əlavə edin",
            "holdersMemoRequired": "Şərh/MEMO",
            "memoChange": "Memo/teqi “{{memo}}” ilə əvəz et",
            "statusUnknown": "Əməliyyatın statusu məlum deyil. İki dəfə ödəniş etməmək üçün yenidən cəhd etməzdən əvvəl pul kisənizin tarixçəsini yoxlayın.",
            "gaslessFailed": "Əməliyyatı göndərmək alınmadı",
            "gaslessFailedMessage": "Yenidən cəhd edin və ya dəstək xidmətinə müraciət edin",
            "gaslessFailedEstimate": "Haqları hesablamaq alınmadı. Daha sonra yenidən cəhd edə və ya dəstək xidmətinə müraciət edə bilərsiniz",
            "gaslessCooldown": "Qaz haqqını tokenlə yalnız bir neçə dəqiqədən bir ödəyə bilərsiniz. Gözləyin və ya əməliyyat haqqını GRAM ilə ödəyin.",
            "gaslessCooldownTitle": "Növbəti əməliyyata qədər bir neçə dəqiqə gözləyin",
            "gaslessCooldownWait": "Gözləyəcəyəm",
            "gaslessCooldownPayTon": "Qaz haqqını GRAM ilə ödə",
            "gaslessNotEnoughFunds": "Vəsait kifayət etmir",
            "gaslessNotEnoughFundsMessage": "Qaz haqqı ayrıca ödənilməyən köçürmənin komissiya ilə birlikdə məbləği balansınızı aşır. Daha az göndərin və ya dəstək xidmətinə müraciət edin",
            "gaslessTryLater": "Daha sonra yenidən cəhd edin",
            "gaslessTryLaterMessage": "Daha sonra yenidən cəhd edə və ya dəstək xidmətinə müraciət edə bilərsiniz",
            "gaslessNotEnoughCoins": "Göndəriş üçün {{fee}} komissiya lazımdır, {{missing}} çatmır",
            "notEnoughJettons": "{{symbol}} kifayət etmir",
            "jettonChange": "Alıcı yalnız {{symbol}} köçürmələrini qəbul edir. Alıcını və ya köçürmənin valyutasını dəyişin",
            "ledgerErrorConnectionTitle": "Ledger qoşulmayıb",
            "ledgerErrorConnectionMessage": "Ledger cihazınızı qoşub yenidən cəhd edin",
            "notEnoughGasTitle": "Qaz haqqı üçün GRAM kifayət etmir",
            "notEnoughGasMessage": "Pul kisənizə GRAM əlavə edin (ən azı {{diff}} GRAM da lazımdır) və yenidən cəhd edin"
        },
        "changeJetton": "{{symbol}} valyutasına keç",
        "sendAll": "Maks.",
        "scanQR": "QR kodu skan et",
        "sendTo": "Kimə göndərilir",
        "fee": "Blokçeyn haqqı: {{fee}}",
        "feeEmpty": "Haqlar daha sonra hesablanacaq",
        "feeTitle": "Blokçeyn haqları",
        "feeTotalTitle": "Cəmi blokçeyn haqları",
        "purpose": "Əməliyyatın təyinatı",
        "comment": "Mesaj (istəyə görə)",
        "commentDescription": "Bu mesaj blokçeyndə hamıya görünəcək",
        "commentRequired": "Göndərməzdən əvvəl memo/teqi yoxlayın",
        "commentLabel": "Mesaj",
        "checkComment": "Göndərməzdən əvvəl yoxlayın",
        "confirmTitle": "Əməliyyatı təsdiqlə",
        "confirmManyTitle": "{{count}} əməliyyatı təsdiqlə",
        "unknown": "Naməlum əməliyyat",
        "moreDetails": "Ətraflı",
        "gasFee": "Qaz haqqı",
        "contact": "Kontaktınız",
        "firstTime": "İlk dəfə göndərirsiniz",
        "requestsToSign": "{{app}} imzanızı istəyir",
        "smartContract": "Ağıllı müqavilə əməliyyatı",
        "txsSummary": "Cəmi",
        "txsTotal": "Ümumi məbləğ",
        "gasDetails": "Qaz haqqının təfərrüatları",
        "jettonGas": "Token göndərmək üçün qaz",
        "unusualJettonsGas": "Qaz haqqı adi haldan yüksəkdir",
        "unusualJettonsGasTitle": "Token göndərmə haqqı {{amount}} GRAM təşkil edir",
        "unusualJettonsGasMessage": "Token əməliyyatı üçün komissiya (qaz haqqı) adi haldan yüksəkdir",
        "addressNotActive": "Bu pul kisəsindən hələ əməliyyat göndərilməyib",
        "wrongJettonTitle": "Token yanlışdır",
        "wrongJettonMessage": "Sizdə olmayan tokeni göndərməyə çalışırsınız",
        "notEnoughJettonsTitle": "Token kifayət etmir",
        "notEnoughJettonsMessage": "Balansınızdakından çox token göndərməyə çalışırsınız",
        "aboutFees": "Komissiyalar haqqında",
        "aboutFeesDescription": "Blokçeyndə əməliyyat haqqı şəbəkənin yükü, əməliyyatın həcmi, qazın qiyməti və blokçeynin parametrləri kimi amillərdən asılıdır. Əməliyyatların emalına tələbat və ya əməliyyatın (mesajın/şərhin) həcmi artdıqca haqq da artır.",
        "gaslessTransferSwitch": "Qaz haqqını {{symbol}} ilə ödə",
        "solana": {
            "error": {
                "title": "Solana əməliyyatında xəta",
                "networkRequestFailed": "Şəbəkə xətası. Daha sonra yenidən cəhd edə və ya dəstək xidmətinə müraciət edə bilərsiniz",
                "connectionTimeout": "Bağlantı vaxtı bitdi. Daha sonra yenidən cəhd edə və ya dəstək xidmətinə müraciət edə bilərsiniz",
                "connectionRefused": "Bağlantı rədd edildi. Daha sonra yenidən cəhd edə və ya dəstək xidmətinə müraciət edə bilərsiniz",
                "connectionReset": "Bağlantı kəsildi. Daha sonra yenidən cəhd edə və ya dəstək xidmətinə müraciət edə bilərsiniz",
                "insufficientLamports": "SOL kifayət etmir",
                "insufficientLamportsWithAmount": "SOL kifayət etmir, əlavə {{amount}} lazımdır",
                "insufficientTokenFunds": "Token kifayət etmir",
                "rateLimited": "Hazırda tələbat yüksəkdir. Daha sonra yenidən cəhd edə və ya dəstək xidmətinə müraciət edə bilərsiniz",
                "signingFailed": "Əməliyyatı imzalamaq alınmadı",
                "insufficientFundsForRentTitle": "Balans minimumdan aşağıdır",
                "insufficientFundsForRent": "{{address}} ünvanına göndərmək üçün SOL kifayət etmir. Təxmini minimum balans: {{amount}}",
                "blockhashExpired": "Əməliyyatın vaxtı bitdi. Yenidən cəhd edin",
                "accountNotFound": "Alıcının hesabı tapılmadı",
                "accountNotInitialized": "Alıcının hesabı blokçeyndə hələ aktivləşdirilməyib",
                "insufficientFundsForFee": "Əməliyyat haqqı üçün SOL kifayət etmir",
                "customProgramError": "Proqram xətası (kod: {{code}})",
                "transactionTooLarge": "Əməliyyatın həcmi çox böyükdür",
                "duplicateTransaction": "Bu əməliyyat artıq emal edilib",
                "simulationFailed": "Əməliyyatın simulyasiyası alınmadı",
                "unknownError": "Naməlum xəta baş verdi"
            }
        }
    },
    "auth": {
        "phoneVerify": "Telefonu təsdiqlə",
        "phoneNumber": "Telefon nömrəsi",
        "phoneTitle": "Nömrəniz",
        "phoneSubtitle": "Nömrənizi təsdiqləmək üçün\nkod göndərəcəyik.",
        "codeTitle": "Kodu daxil edin",
        "codeSubtitle": "Təsdiq kodunu bu nömrəyə göndərdik: ",
        "codeHint": "Kod",
        "title": "{{name}} hesabına daxil ol",
        "message": "{{wallet}} pul kisəsi hesabınıza qoşulmaq istəyir",
        "hint": "Tətbiqə vəsait köçürülməyəcək və koinlərinizə giriş icazəsi verilməyəcək.",
        "action": "İcazə ver",
        "expired": "Giriş sorğusunun vaxtı bitib",
        "failed": "Giriş alınmadı",
        "completed": "Giriş sorğusu artıq icra edilib",
        "authorized": "İcazə sorğusu təsdiqləndi",
        "authorizedDescription": "İndi tətbiqə qayıda bilərsiniz.",
        "noExtensions": "Hələ genişlənmə yoxdur",
        "noApps": "Hələ qoşulmuş tətbiq yoxdur",
        "name": "Qoşulmuş tətbiqlər",
        "yourWallet": "Pul kisəniz",
        "revoke": {
            "title": "Giriş icazəsini ləğv etmək istədiyinizə əminsiniz?",
            "message": "Pul kisəsi ilə tətbiq arasındakı əlaqə kəsiləcək, amma istənilən vaxt yenidən qoşulmağa cəhd edə bilərsiniz.",
            "action": "İcazəni ləğv et"
        },
        "apps": {
            "title": "Etibarlı tətbiqlər",
            "delete": {
                "title": "Bu genişlənmə silinsin?",
                "message": "Pul kisəsi ilə genişlənmə arasındakı əlaqə kəsiləcək, amma istənilən vaxt yenidən qoşulmağa cəhd edə bilərsiniz."
            },
            "description": "İcazə verdiyiniz tətbiqlər və genişlənmələr burada görünəcək. İstənilən tətbiqin və ya genişlənmənin giriş icazəsini istədiyiniz vaxt ləğv edə bilərsiniz.",
            "installExtension": "Bu tətbiqin genişlənməsini quraşdırıb açın",
            "moreWallets": "Digər pul kisələri ({{count}})",
            "connectionSecureDescription": "Tətbiqə vəsait köçürülməyəcək və koinlərinizə giriş icazəsi verilməyəcək",
            "invalidManifest": "Tətbiqin manifestində xəta",
            "invalidManifestDescription": "Tətbiq pul kisənizə qoşula bilmədi. Tətbiqin dəstək xidmətinə müraciət edin.",
            "authorized": "{{name}} pul kisənizə qoşuldu"
        },
        "consent": "“Davam et” düyməsinə toxunmaqla aşağıdakıları qəbul edirsiniz:"
    },
    "install": {
        "title": "Qoşulma sorğusu",
        "message": "<strong>{{name}}</strong> hesabınıza qoşulmaq istəyir",
        "action": "Quraşdır"
    },
    "sign": {
        "title": "İmza sorğusu",
        "message": "Mesajın imzalanması istənildi",
        "hint": "Tətbiqə vəsait köçürülməyəcək və ona koinlərinizə giriş icazəsi verilməyəcək.",
        "action": "İmzala",
        "binary": "İkilik məlumatlı mesaj",
        "binaryData": "İkilik məlumatlar",
        "cellSchema": "Xananın sxemi",
        "cellData": "Xananın məlumatları"
    },
    "migrate": {
        "title": "Köhnə pul kisələrini köçür",
        "subtitle": "Köhnəlmiş pul kisələrindən istifadə etmisinizsə, əvvəlki ünvanlarınızdakı bütün vəsaiti avtomatik köçürə bilərsiniz.",
        "inProgress": "Köhnə pul kisələri köçürülür…",
        "transfer": "{{address}} ünvanından koinlər köçürülür",
        "check": "{{address}} ünvanı yoxlanılır",
        "keyStoreTitle": "Yeni mühafizə üsuluna keçid",
        "keyStoreSubtitle": "Açarlarınızın həmişə təhlükəsiz olması üçün qoruma üsulunu yenilədik. Onları yeni təhlükəsiz saxlama yerinə köçürmək üçün icazəniz lazımdır.",
        "failed": "Köçürmə alınmadı"
    },
    "qr": {
        "title": "Kameranı QR koda yönəldin",
        "requestingPermission": "Kameraya giriş icazəsi istənilir…",
        "noPermission": "QR kodları skan etmək üçün kameraya girişə icazə verin",
        "requestPermission": "Parametrləri aç",
        "failedToReadFromImage": "Şəkildəki QR kodu oxumaq alınmadı",
        "galleryPermissionTitle": "İcazə lazımdır",
        "galleryPermissionMessage": "Şəkillərinizdəki QR kodları skan etmək üçün tətbiqə qalereyaya giriş icazəsi lazımdır"
    },
    "products": {
        "addNew": "Yeni məhsul əlavə et",
        "tonConnect": {
            "errors": {
                "connection": "Bağlantı xətası",
                "invalidKey": "dApp açarı yanlışdır",
                "invalidSession": "Sessiya etibarsızdır",
                "invalidTestnetFlag": "Şəbəkə etibarsızdır",
                "alreadyCompleted": "Sorğu artıq icra edilib",
                "unknown": "Naməlum xəta baş verdi. Yenidən cəhd edin və ya dəstək xidmətinə müraciət edin"
            },
            "successAuth": "Qoşuldu"
        },
        "savings": "Yığımlar",
        "accounts": "Tokenlər",
        "services": "Genişlənmələr",
        "oldWallets": {
            "title": "Köhnə pul kisələri",
            "subtitle": "Köhnə pul kisələrini köçürmək üçün toxunun"
        },
        "transactionRequest": {
            "title": "Əməliyyat istənildi",
            "subtitle": "Sorğuya baxmaq üçün toxunun",
            "groupTitle": "Əməliyyat sorğuları",
            "wrongNetwork": "Şəbəkə yanlışdır",
            "wrongFrom": "Göndərən yanlışdır",
            "invalidFrom": "Göndərənin ünvanı yanlışdır",
            "noConnection": "Tətbiq qoşulmayıb",
            "expired": "Sorğunun vaxtı bitdi",
            "invalidRequest": "Sorğu yanlışdır",
            "failedToReport": "Əməliyyat göndərildi, amma Tonhub bunu tətbiqə bildirə bilmədi.",
            "failedToReportCanceled": "Tonhub nəticəni tətbiqə bildirə bilmədi."
        },
        "signatureRequest": {
            "title": "İmza istənildi",
            "subtitle": "Sorğuya baxmaq üçün toxunun"
        },
        "staking": {
            "stakedUsde": "Steykinqdəki USDe",
            "earnings": "Gəlir",
            "title": "Gram (əvvəlki TON) steykinqi",
            "usdeTitle": "USDe steykinqi",
            "balance": "Steykinq balansı",
            "subtitle": {
                "join": "{{tokenName}} ilə {{apy}}%-dək qazanın",
                "joined": "{{apy}}%-dək qazanın",
                "rewards": "Təxmini faiz",
                "apy": "Yatırılan məbləğ üzrə APY: ~13,3",
                "devPromo": "Sınaq koinlərinizi artırın"
            },
            "pools": {
                "title": "Steykinq hovuzları",
                "active": "Aktiv",
                "best": "Ən yaxşı",
                "alternatives": "Alternativ",
                "private": "Qapalı hovuzlar",
                "restrictedTitle": "Hovuza giriş məhduddur",
                "restrictedMessage": "Bu steykinq hovuzu yalnız Whales Club üzvləri üçün açıqdır",
                "viewClub": "Whales Club-a bax",
                "nominators": "Nominatorlar",
                "nominatorsDescription": "Hamı üçün",
                "club": "Klub",
                "clubDescription": "Whales Club üzvləri üçün",
                "team": "Komanda",
                "teamDescription": "Ton Whales komandası və Whales Club-ın ən yaxşı 15 üzvü üçün",
                "joinClub": "Qoşul",
                "joinTeam": "Qoşul",
                "clubBanner": "Klubumuza qoşulun",
                "clubBannerLearnMore": "Klubumuz haqqında",
                "clubBannerDescription": "Whales Club üzvlərimiz üçün",
                "teamBanner": "Komandamıza qoşulun",
                "teamBannerLearnMore": "Komandamız haqqında",
                "teamBannerDescription": "Komandamız və Whales Club-ın ən yaxşı 15 üzvü üçün",
                "epnPartners": "ePN tərəfdaşları",
                "epnPartnersDescription": "200 000-dən çox vebmasterə qoşulun",
                "moreAboutEPN": "Məlumat",
                "lockups": "Bloklanmış aktivlər hovuzu",
                "lockupsDescription": "Böyük məbləğdə bloklanmış TON sahiblərinə əlavə gəlir qazanmaq imkanı verir",
                "tonkeeper": "Tonkeeper",
                "tonkeeperDescription": "TON şəbəkəsində rahat mobil pul kisəsi",
                "liquid": "Likvid steykinq",
                "liquidDescription": "Steykinqə GRAM göndərin, əvəzində wsTON tokenləri alın",
                "rateTitle": "Mübadilə məzənnəsi",
                "liquidUsde": "USDe likvid steykinqi",
                "liquidUsdeDescription": "Steykinqə USDe göndərin, əvəzində tsUSDe tokenləri alın",
                "ethenaPoints": "Daha çox mükafat alın",
                "ethenaPointsDescription": "Steykinq mükafatınızı artırmaq üçün yoxlamadan keçin"
            },
            "transfer": {
                "stakingWarning": "İstənilən vaxt istədiyiniz məbləğlə yeni steykinqə başlaya və ya mövcud məbləği artıra bilərsiniz. Minimum məbləği nəzərə alın: {{minAmount}}",
                "depositStakeTitle": "Steykinq",
                "depositStakeConfirmTitle": "Steykinqi təsdiqlə",
                "withdrawStakeTitle": "Vəsait çıxarma sorğusu",
                "withdrawStakeConfirmTitle": "Çıxarışı təsdiqlə",
                "topUpTitle": "Balansı artır",
                "topUpConfirmTitle": "Balans artımını təsdiqlə",
                "notEnoughStaked": "Təəssüf ki, steykinqdə kifayət qədər koininiz yoxdur",
                "confirmWithdraw": "Çıxarış üçün sorğu göndər",
                "confirmWithdrawReady": "İndi çıxar",
                "restrictedTitle": "Bu steykinq hovuzuna giriş məhduddur",
                "restrictedMessage": "Pul kisənizin ünvanı icazə siyahısında yoxdursa, vəsaitiniz steykinqdə iştirak etməyəcək və çıxarılana qədər hovuzun balansında qalacaq",
                "notEnoughCoinsFee": "Pul kisənizdə komissiyanı ödəmək üçün kifayət qədər GRAM yoxdur. Steykinq balansınızda deyil, əsas balansınızda {{amount}} GRAM-dan çox vəsait olmalıdır.",
                "notEnoughCoins": "Steykinq balansını artırmaq üçün pul kisənizdə kifayət qədər vəsait yoxdur",
                "ledgerSignText": "Steykinq: {{action}}"
            },
            "nextCycle": "Növbəti dövr",
            "cycleNote": "Bütün əməliyyatlar dövr bitəndə qüvvəyə minir",
            "cycleNoteWithdraw": "Sorğunuz dövr bitəndən sonra icra ediləcək. Çıxarışı yenidən təsdiqləməlisiniz.",
            "buttonTitle": "steykinqə yatır",
            "balanceTitle": "Steykinq balansı",
            "actions": {
                "deposit": "Vəsait yatır",
                "top_up": "Balansı artır",
                "withdraw": "Çıxar",
                "calc": "Hesabla",
                "swap": "Dərhal mübadilə et"
            },
            "join": {
                "title": "TON validatoru olun",
                "message": "Steykinq bütün TON ekosisteminə fayda verir. Şəbəkənin təhlükəsizliyinə töhfə verib mükafat qazana bilərsiniz",
                "buttonTitle": "Qazanmağa başla",
                "moreAbout": "Ton Whales steykinq hovuzu haqqında ətraflı",
                "earn": "Maksimum gəlir",
                "onYourTons": "GRAM vəsaitiniz üzrə",
                "apy": "13,3%",
                "yearly": "APY",
                "cycle": "Hər 36 saatdan bir steykinq mükafatı alın",
                "ownership": "Steykinqə yatırdığınız GRAM sizin olaraq qalır",
                "withdraw": "İstənilən vaxt vəsait çıxarın və balansı artırın",
                "successTitle": "{{amount}} GRAM steykinqə qoyuldu",
                "successEtimation": "Təxmini illik gəliriniz {{amount}} GRAM (${{price}}) təşkil edir.",
                "successNote": "Steykinqə yatırdığınız GRAM növbəti dövr başlayanda aktivləşəcək."
            },
            "pool": {
                "balance": "Steykinqə yatırılan ümumi məbləğ",
                "members": "Nominatorlar",
                "profitability": "Gəlirlilik"
            },
            "empty": {
                "message": "Hələ əməliyyatınız yoxdur"
            },
            "pending": "gözləyir",
            "withdrawStatus": {
                "pending": "Çıxarış gözləyir",
                "ready": "Çıxarışa hazırdır",
                "withdrawNow": "İndi çıxarmaq üçün toxunun"
            },
            "depositStatus": {
                "pending": "Mədaxil gözləyir"
            },
            "withdraw": "Çıxar",
            "sync": "Steykinq məlumatları endirilir",
            "unstake": {
                "title": "Vəsaitin çıxarılması üçün sorğu göndərmək istədiyinizə əminsiniz?",
                "message": "Nəzərə alın ki, çıxarış sorğusu göndərsəniz, gözləyən bütün mədaxillər də geri qaytarılacaq."
            },
            "unstakeLiquid": {
                "title": "wsTON çıxar",
                "message": "Dövr bitəndən sonra vəsaiti birbaşa çıxara və ya wsTON-u dərhal GRAM ilə dəyişə bilərsiniz. Mübadilə platforması: "
            },
            "unstakeLiquidUsde": {
                "title": "tsUSDe çıxar",
                "message": "Bloklama müddəti bitən kimi (steykinqdən çıxmaq üçün ilk sorğudan 7 gün sonra) vəsaiti çıxara bilərsiniz. tsUSDe valyutasını dərhal USDe ilə dəyişmək üçün platforma: "
            },
            "learnMore": "Məlumat",
            "moreInfo": "Ətraflı",
            "calc": {
                "yearly": "İllik mükafat",
                "monthly": "Aylıq mükafat",
                "daily": "Gündəlik mükafat",
                "note": "Bütün komissiyalar nəzərə alınıb",
                "text": "Gəlir kalkulyatoru",
                "yearlyTopUp": "Balansı artırdıqdan sonra mənfəət",
                "yearlyTotal": "Bir il üzrə cəmi mükafat",
                "yearlyCurrent": "Cari mənfəət (bir ildə)",
                "topUpTitle": "İllik mükafatınız",
                "goToTopUp": "Balans artımına keç"
            },
            "info": {
                "rate": "13,3%-dək",
                "rateTitle": "APY",
                "frequency": "Hər 36 saatdan bir",
                "frequencyTitle": "Mükafatın verilmə tezliyi",
                "minDeposit": "Minimum yatırılan məbləğ",
                "poolFee": "3,3%",
                "poolFeeTitle": "Hovuz komissiyası",
                "depositFee": "Mədaxil komissiyası",
                "withdrawFee": "Çıxarış komissiyası",
                "withdrawRequestFee": "Çıxarış sorğusunun komissiyası",
                "withdrawCompleteFee": "Çıxarışı tamamlama sorğusunun komissiyası",
                "depositFeeDescription": "GRAM mədaxilinə görə komissiya. İstifadə olunmayan məbləğ pul kisənizə qaytarılacaq.",
                "withdrawFeeDescription": "Çıxarış əməliyyatlarının haqqını ödəmək üçün köçürüləcək GRAM məbləği. İstifadə olunmayan hissə pul kisənizə qaytarılacaq",
                "withdrawCompleteDescription": "Çıxarışı tamamlama əməliyyatlarının haqqını ödəmək üçün köçürüləcək GRAM məbləği. İstifadə olunmayan hissə pul kisənizə qaytarılacaq",
                "blockchainFee": "Blokçeyn haqqı",
                "cooldownTitle": "Sadələşdirilmiş dövr",
                "cooldownActive": "Aktiv",
                "cooldownInactive": "Qeyri-aktiv",
                "cooldownDescription": "Bu müddətdə bütün əməliyyatlar dərhal qüvvəyə minir",
                "cooldownAlert": "Hər steykinq dövrü sadələşdirilmiş müddətlə başlayır. Bu müddətdə dövrün sonunu gözləmədən dərhal vəsait çıxara və ya balansı artıra bilərsiniz. Çıxarış üçün ikinci əməliyyat lazım deyil, buna görə çıxarış komissiyası yarıya enir. Hər iki hovuzda sadələşdirilmiş müddət aktivdirsə, dövrün qazancını itirmədən vəsaiti bir hovuzdan digərinə köçürə bilərsiniz",
                "lockedAlert": "Steykinq dövründə çıxarış və mədaxillər gözləmədə qalır. Bütün əməliyyatlar dövr bitəndə qüvvəyə minir"
            },
            "minAmountWarning": "Minimum məbləğ {{minAmount}} GRAM-dır",
            "tryAgainLater": "Daha sonra yenidən cəhd edin",
            "banner": {
                "estimatedEarnings": "Təxmini illik gəliriniz {{amount}} GRAM ({{price}}) qədər azalacaq",
                "estimatedEarningsDev": "Təxmini illik gəliriniz azalacaq",
                "message": "Steykinqi dayandırmaq istədiyinizə əminsiniz?"
            },
            "activePools": "Aktiv hovuzlar",
            "analytics": {
                "operations": "Əməliyyatlar",
                "operationsDescription": "Mədaxil və çıxarış",
                "analyticsTitle": "Təhlil",
                "analyticsSubtitle": "Ümumi mənfəət",
                "labels": {
                    "week": "1 həf.",
                    "month": "1 ay",
                    "year": "1 il",
                    "allTime": "Hamısı"
                }
            }
        },
        "holders": {
            "title": "Bank hesabı",
            "loadingLongerTitle": "Bağlantı problemləri",
            "loadingLonger": "İnternet bağlantınızı yoxlayıb səhifəni yenidən yükləyin. Problem qalarsa, dəstək xidmətinə müraciət edin",
            "accounts": {
                "title": "Xərclər",
                "prepaidTitle": "Öncədən ödənişli kartlar",
                "account": "Hesab",
                "basicAccount": "Xərc hesabı",
                "proAccount": "Pro hesabı",
                "noCards": "Kart yoxdur",
                "prepaidCard": "Tonhub Prepaid *{{lastFourDigits}}",
                "prepaidCardDescription": "Gündəlik istifadə üçün balansı artırıla bilən kart",
                "hiddenCards": "Gizlədilmiş kartlar",
                "hiddenAccounts": "Gizlədilmiş hesablar",
                "primaryName": "Əsas hesab",
                "paymentName": "Xərc hesabı {{accountIndex}}",
                "vestingName": "Etibarlı idarəetmə hesabı {{accountIndex}}",
                "vestingPrimaryName": "Etibarlı idarəetmə hesabı",
                "topUp": "Hesabı artır",
                "addNew": "Yeni hesab əlavə et",
                "network": "{{networkName}} şəbəkəsi"
            },
            "physicalCard": {
                "supportMessage": "Salam, fiziki Holders kartımın çatdırılması ilə bağlı sualım var."
            },
            "pageTitles": {
                "general": "Tonhub kartları",
                "card": "Tonhub kartı",
                "cardDetails": "Kart rekvizitləri",
                "cardCredentials": "Kart rekvizitləri",
                "cardLimits": "{{cardNumber}} nömrəli kartın limitləri",
                "cardLimitsDefault": "Kart limitləri",
                "cardDeposit": "GRAM ilə balansı artır",
                "transfer": "Köçürmə",
                "cardSmartContract": "Kartın ağıllı müqaviləsi",
                "setUpCard": "Kartı sazla",
                "pin": "PIN kodu dəyiş"
            },
            "card": {
                "card": "Kart",
                "cards": "Holders kartları",
                "title": "Tonhub kartı {{cardNumber}}",
                "defaultSubtitle": "Hər yerdə kartla USDT və ya GRAM ilə ödəyin",
                "defaultTitle": "Tonhub kartı",
                "eurSubtitle": "Tonhub EUR",
                "type": {
                    "physical": "Fiziki kart",
                    "virtual": "Virtual"
                },
                "notifications": {
                    "type": {
                        "card_ready": "Kart aktivləşdirildi",
                        "deposit": "Kart balansının artırılması",
                        "charge": "Ödəniş",
                        "charge_failed": "Ödəniş",
                        "limits_change": {
                            "pending": "Limitlər dəyişdirilir",
                            "completed": "Limitlər dəyişdirildi"
                        },
                        "card_withdraw": "Pul kisəsinə köçür",
                        "contract_closed": "Müqaviləyə xitam verildi",
                        "card_block": "Kart bloklandı",
                        "card_freeze": "Kart donduruldu",
                        "card_unfreeze": "Kart yenidən aktivdir",
                        "card_paid": "Bank kartının buraxılışı"
                    },
                    "category": {
                        "deposit": "Balansı artır",
                        "card_withdraw": "Köçürmə",
                        "charge": "Alışlar",
                        "charge_failed": "Alışlar",
                        "other": "Digər"
                    },
                    "status": {
                        "charge_failed": {
                            "limit": {
                                "onetime": "Alınmadı (bir əməliyyat üzrə limit aşıldı)",
                                "daily": "Alınmadı (gündəlik limit aşıldı)",
                                "monthly": "Alınmadı (aylıq limit aşıldı)"
                            },
                            "failed": "Alınmadı"
                        },
                        "completed": "Tamamlandı"
                    }
                }
            },
            "confirm": {
                "title": "Bu ekranı bağlamaq istədiyinizə əminsiniz?",
                "message": "Bütün dəyişiklikləriniz ləğv ediləcək"
            },
            "enroll": {
                "poweredBy": "TON əsasında, Holders dəstəyi ilə",
                "description_1": "Ağıllı müqaviləni yalnız siz idarə edirsiniz",
                "description_2": "Vəsaitinizə sizdən başqa heç kimin çıxışı yoxdur",
                "description_3": "Pulunuzun əsl sahibi sizsiniz",
                "moreInfo": "Holders haqqında ətraflı",
                "buttonSub": "KYC yoxlaması və kartın buraxılışı təxminən 5 dəqiqə çəkir",
                "failed": {
                    "title": "Avtorizasiya alınmadı",
                    "noAppData": "Tətbiq məlumatları yoxdur",
                    "noDomainKey": "Domen açarı yoxdur",
                    "createDomainKey": "Domen açarı yaradılarkən",
                    "fetchToken": "Token alınarkən",
                    "createSignature": "İmza yaradılarkən"
                },
                "ledger": {
                    "confirmTitle": "Ledger ilə davam et",
                    "confirmMessage": "İcazəni imzalayın və pul kisəsinin ünvanını təsdiqləyin"
                }
            },
            "otpBanner": {
                "title": "Yeni ödəniş sorğusu",
                "accept": "Qəbul et",
                "decline": "Rədd et",
                "expired": "Vaxtı bitib"
            },
            "banner": {
                "fewMore": "Cəmi bir neçə addım qalıb",
                "ready": "Yoxlama tamamlandı! Kartınız hazırdır!",
                "readyAction": "İndi əldə et",
                "emailAction": "E-poçtunuzu təsdiqləyin",
                "kycAction": "Şəxsiyyətinizi təsdiqləyin",
                "failedAction": "Yoxlama uğursuz oldu",
                "dogsTitle": "Artıq DOGS dəstəklənir",
                "dogsSubtitle": "Kart balansınızı DOGS ilə asanlıqla artırın"
            },
            "dogsbanner": {
                "subtitle": "Kartınızı DOGS ilə fərdiləşdirin və əlavə imkanlardan istifadə edərək bütün dünyada ödəniş edin.",
                "action": "Kartınızı fərdiləşdirin"
            },
            "transaction": {
                "type": {
                    "cardReady": "Kart aktivləşdirildi",
                    "accountReady": "Hesab aktivləşdirildi",
                    "deposit": "Hesabı artır",
                    "prepaidTopUp": "Öncədən ödənişli kartın balansının artırılması",
                    "payment": "Ödəniş",
                    "decline": "Rədd et",
                    "refund": "Pulun geri qaytarılması",
                    "limitsChanging": "Limitlər dəyişdirilir",
                    "limitsChanged": "Limitlər dəyişdirildi",
                    "cardWithdraw": "Pul kisəsinə köçür",
                    "contractClosed": "Müqaviləyə xitam verildi",
                    "cardBlock": "Kart bloklandı",
                    "cardFreeze": "Kart donduruldu",
                    "cardUnfreeze": "Kart yenidən aktivdir",
                    "cardPaid": "Bank kartının buraxılışı",
                    "unknown": "Naməlum"
                },
                "rejectReason": {
                    "approve": "məlumat yoxdur",
                    "generic": "Görünür, problem yaranıb. Yenidən cəhd edin. Xəta təkrarlanarsa, dəstək xidmətinə müraciət edin",
                    "fraud_or_ban": "Görünür, problem yaranıb. Yenidən cəhd edin. Xəta təkrarlanarsa, dəstək xidmətinə müraciət edin",
                    "not_able_to_trace_back_to_original_transaction": "Görünür, problem yaranıb. Yenidən cəhd edin. Xəta təkrarlanarsa, dəstək xidmətinə müraciət edin",
                    "do_not_honour": "Bu satıcı üçün əməliyyatı yerinə yetirə bilmirik",
                    "card_not_effective": "Kartınız bloklandığı üçün əməliyyat rədd edildi. Davam etmək üçün mobil tətbiqdə kartı blokdan çıxarın və ya dəstək xidmətinə müraciət edin",
                    "expired_card": "Kartınızın müddəti bitib. Mobil tətbiqdən yeni kart sifariş edin",
                    "incorrect_pin": "Görünür, PIN kodla bağlı problem var. Məlumatları yoxlayıb yenidən cəhd edin. Problem qalarsa, dəstək xidmətinə müraciət edin",
                    "cvc2_or_cvv2_incorrect": "CVV yanlışdır. Kartın arxasındakı üçrəqəmli kodu yoxlayıb yenidən cəhd edin",
                    "incorrect_expiry_date": "Daxil etdiyiniz son istifadə tarixi yanlışdır. Kartdakı və ya mobil tətbiqdəki tarixi yoxlayıb yenidən cəhd edin",
                    "invalid_card_number": "Daxil etdiyiniz kart nömrəsi yanlışdır. Kartdakı və ya mobil tətbiqdəki nömrəni yoxlayıb yenidən cəhd edin",
                    "blocked_merchant_country_code": "Bu ölkədə kartınızla əməliyyat aparmaq olmur",
                    "insufficient_funds": "Bu əməliyyat üçün hesabınızda kifayət qədər vəsait yoxdur. Balansı artırıb yenidən cəhd edin",
                    "exceeds_contactless_payments_daily_limit": "Əməliyyat rədd edildi: gündəlik xərc limiti aşıldı. Dəstək xidmətinə müraciət edin və ya sabah yenidən cəhd edin",
                    "exceeds_contactless_payments_monthly_limit": "Əməliyyat rədd edildi: aylıq xərc limiti aşıldı. Dəstək xidmətinə müraciət edin və ya sonra yenidən cəhd edin",
                    "exceeds_contactless_payments_transaction_limit": "Əməliyyat rədd edildi: bir əməliyyat üzrə maksimum məbləğ aşıldı. Dəstək xidmətinə müraciət edin",
                    "exceeds_contactless_payments_weekly_limit": "Əməliyyat rədd edildi: həftəlik xərc limiti aşıldı. Dəstək xidmətinə müraciət edin və ya sonra yenidən cəhd edin",
                    "exceeds_daily_overall_limit": "Əməliyyat rədd edildi: kart üzrə gündəlik xərc limiti aşıldı. Dəstək xidmətinə müraciət edin və ya sabah yenidən cəhd edin",
                    "exceeds_internet_purchase_payments_daily_limit": "Əməliyyat rədd edildi: internet əməliyyatları üzrə gündəlik limit aşıldı. Dəstək xidmətinə müraciət edin və ya sabah yenidən cəhd edin",
                    "exceeds_internet_purchase_payments_monthly_limit": "Əməliyyat rədd edildi: internet əməliyyatları üzrə aylıq limit aşıldı. Dəstək xidmətinə müraciət edin və ya sonra yenidən cəhd edin",
                    "exceeds_internet_purchase_payments_transaction_limit": "Əməliyyat rədd edildi: bir əməliyyat üzrə maksimum məbləğ aşıldı. Dəstək xidmətinə müraciət edin",
                    "exceeds_internet_purchase_payments_weekly_limit": "Əməliyyat rədd edildi: internet əməliyyatları üzrə həftəlik limit aşıldı. Dəstək xidmətinə müraciət edin və ya sonra yenidən cəhd edin",
                    "exceeds_monthly_overall_limit": "Əməliyyat rədd edildi: kart üzrə aylıq xərc limiti aşıldı. Dəstək xidmətinə müraciət edin və ya sonra yenidən cəhd edin",
                    "exceeds_purchases_daily_limit": "Əməliyyat rədd edildi: kart üzrə gündəlik xərc limiti aşıldı. Dəstək xidmətinə müraciət edin və ya sabah yenidən cəhd edin",
                    "exceeds_purchases_monthly_limit": "Əməliyyat rədd edildi: kart üzrə aylıq xərc limiti aşıldı. Dəstək xidmətinə müraciət edin və ya sonra yenidən cəhd edin",
                    "exceeds_purchases_transaction_limit": "Əməliyyat rədd edildi: bir əməliyyat üzrə maksimum məbləğ aşıldı. Dəstək xidmətinə müraciət edin",
                    "exceeds_purchases_weekly_limit": "Əməliyyat rədd edildi: kart üzrə həftəlik xərc limiti aşıldı. Dəstək xidmətinə müraciət edin və ya sonra yenidən cəhd edin",
                    "exceeds_settlement_risk_limit": "Məbləğ bir əməliyyat üçün maksimum həddi aşdığına görə əməliyyat rədd edildi. Kömək üçün dəstək xidmətinə müraciət edin.",
                    "exceeds_weekly_overall_limit": "Əməliyyat rədd edildi: kart üzrə həftəlik xərc limiti aşıldı. Dəstək xidmətinə müraciət edin və ya sonra yenidən cəhd edin",
                    "exceeds_withdrawal_amount_limit": "Əməliyyat rədd edildi: kartdan nağdlaşdırma üzrə limit aşıldı. Dəstək xidmətinə müraciət edin",
                    "exceeds_withdrawal_maximum_limit": "Əməliyyat rədd edildi: kartdan nağdlaşdırma üzrə limit aşıldı. Dəstək xidmətinə müraciət edin",
                    "exceeds_withdrawal_minimum_limit": "Əməliyyatın məbləği yanlışdır",
                    "exceeds_withdrawals_daily_limit": "Əməliyyat rədd edildi: kartdan nağdlaşdırma üzrə gündəlik limit aşıldı. Dəstək xidmətinə müraciət edin və ya sabah yenidən cəhd edin",
                    "exceeds_withdrawals_monthly_limit": "Əməliyyat rədd edildi: kartdan nağdlaşdırma üzrə aylıq limit aşıldı. Dəstək xidmətinə müraciət edin və ya sonra yenidən cəhd edin",
                    "exceeds_withdrawals_transaction_limit": "Kartdan nağd pul çıxarma limiti aşıldığı üçün əməliyyat rədd edildi. Dəstək xidmətinə müraciət edin və ya sabah yenidən cəhd edin.",
                    "exceeds_withdrawals_weekly_limit": "Əməliyyat rədd edildi: kartdan nağdlaşdırma üzrə həftəlik limit aşıldı. Dəstək xidmətinə müraciət edin və ya sonra yenidən cəhd edin",
                    "transaction_not_permitted_to_card_holder": "Bu əməliyyat növü dəstəklənmir. Satıcıya müraciət edin",
                    "blocked_merchant_category_code": "Bu satıcı üçün əməliyyatı yerinə yetirə bilmirik",
                    "blocked_merchant_id": "Bu satıcı üçün əməliyyatı yerinə yetirə bilmirik",
                    "blocked_merchant_name": "Bu satıcı üçün əməliyyatı yerinə yetirə bilmirik",
                    "blocked_terminal_id": "Görünür, problem yaranıb. Yenidən cəhd edin. Xəta təkrarlanarsa, dəstək xidmətinə müraciət edin",
                    "no_card_record": "Görünür, problem yaranıb. Yenidən cəhd edin. Xəta təkrarlanarsa, dəstək xidmətinə müraciət edin",
                    "suspected_fraud": "Görünür, problem yaranıb. Yenidən cəhd edin. Xəta təkrarlanarsa, dəstək xidmətinə müraciət edin",
                    "token_not_effective": "Görünür, problem yaranıb. Yenidən cəhd edin. Xəta təkrarlanarsa, dəstək xidmətinə müraciət edin",
                    "client_system_malfunction": "Görünür, problem yaranıb. Yenidən cəhd edin. Xəta təkrarlanarsa, dəstək xidmətinə müraciət edin",
                    "system_malfunction": "Görünür, problem yaranıb. Yenidən cəhd edin. Xəta təkrarlanarsa, dəstək xidmətinə müraciət edin",
                    "contactless_payments_switched_off": "Əməliyyat rədd edildi: kartınızda təmassız ödənişlər deaktivdir. Dəstək xidmətinə müraciət edin",
                    "internet_purchase_payments_switched_off": "Əməliyyat rədd edildi: kartınızda onlayn alışlar deaktivdir. Dəstək xidmətinə müraciət edin",
                    "withdrawals_switched_off": "Əməliyyat rədd edildi: kartınızda nağdlaşdırma deaktivdir. Dəstək xidmətinə müraciət edin",
                    "purchases_switched_off": "Əməliyyat rədd edildi: kartınızda alışlar deaktivdir. Dəstək xidmətinə müraciət edin",
                    "advice_acknowledged_no_financial_liability_accepted": "Bu satıcı üçün əməliyyatı yerinə yetirə bilmirik",
                    "merchant_without_3ds": "Bu satıcı üçün əməliyyatı yerinə yetirə bilmirik"
                },
                "to": {
                    "single": "Kimə",
                    "prepaidCard": "Öncədən ödənişli karta",
                    "wallet": "Pul kisəsinə",
                    "account": "Hesaba"
                },
                "from": {
                    "single": "Kimdən",
                    "prepaidCard": "Öncədən ödənişli kartdan",
                    "wallet": "Pul kisəsindən",
                    "account": "Hesabdan"
                },
                "category": {
                    "transfers": "Çıxarışlar",
                    "purchase": "Alış",
                    "cash": "Nağdlaşdırma",
                    "other": "Digər",
                    "deposit": "Mədaxillər"
                },
                "status": {
                    "failed": "Alınmadı",
                    "overOnetimeFailed": "Alınmadı (bir əməliyyat üzrə limit aşıldı)",
                    "overDailyFailed": "Alınmadı (gündəlik limit aşıldı)",
                    "overMonthlyFailed": "Alınmadı (aylıq limit aşıldı)",
                    "complete": "Tamamlandı"
                },
                "statsBlock": {
                    "title": "Əməliyyatlar",
                    "description": "{{month}} ayı üzrə xərclər",
                    "spent": "Xərclənib",
                    "in": "{{month}} ayında"
                },
                "list": {
                    "emptyText": "Hələ əməliyyatınız yoxdur"
                },
                "single": {
                    "report": "Problemi bildir"
                },
                "pendingPopover": {
                    "title": "Gözləyən əməliyyat",
                    "cancelButtonText": "Əməliyyatın təfərrüatlarını göstər",
                    "text": "Blokçeyndə yoxlama gedir. Bu, bir neçə dəqiqə çəkə bilər"
                }
            },
            "noDirectDeposit": {
                "warningTitle": "Birbaşa mədaxil dəstəklənmir",
                "alertTitle": "Müqaviləni yenilədik",
                "alertDescription": "Yeni hesab açıb bütün vəsaitinizi və kartlarınızı ora köçürün. Yeni hesab daha təhlükəsizdir və birbaşa mədaxili dəstəkləyir",
                "buttonTitle": "Yeni hesab aç"
            },
            "dogsInvite": {
                "title": "DOGS kartınızla başlayın",
                "subtitle": "Burada DOGS kartı açıb balansını birbaşa DOGS ilə artıra bilərsiniz. Sürətli quraşdırma və rahat mədaxil bir yerdə."
            }
        }
    },
    "welcome": {
        "title": "Tonhub",
        "titleDev": "Ton Sandbox pul kisəsi",
        "subtitle": "Sadə və təhlükəsiz TON pul kisəsi",
        "subtitleDev": "Tərtibatçılar üçün pul kisəsi",
        "createWallet": "Yeni pul kisəsi aç",
        "importWallet": "Artıq pul kisəm var",
        "slogan": "Bu, yeni Tonhub-dır",
        "sloganDev": "Bu, Ton Sandbox-dır",
        "slide_1": {
            "title": "Qorunur",
            "subtitle": "Etibarlı ağıllı müqavilə, giriş kodu ilə Touch ID və ya Face ID, bütün əməliyyatlar mərkəzləşdirilməmiş blokçeyndə"
        },
        "slide_2": {
            "title": "Əla kriptokartla",
            "subtitle": "Kartı indi sifariş edin. Daxili köçürmələr və alışlar bir neçə dəqiqəyə.\nBütün bunlar unikal Tonhub kartı ilə"
        },
        "slide_3": {
            "title": "Sürətli",
            "subtitle": "TON-un unikal arxitekturası sayəsində əməliyyatlar saniyələr ərzində baş tutur"
        }
    },
    "legal": {
        "title": "Hüquqi məlumat",
        "subtitle": "Aşağıdakıları oxudum və qəbul edirəm:",
        "create": "Ehtiyat nüsxə yarat",
        "createSubtitle": "Bərpa ifadənizi təhlükəsiz yerdə saxlayın və heç kimlə paylaşmayın. Cihazınızı itirsəniz, pul kisənizə yalnız bu ifadə ilə daxil ola bilərsiniz.",
        "privacyPolicy": "Məxfilik siyasəti",
        "termsOfService": "İstifadə şərtləri"
    },
    "create": {
        "addNew": "Yeni pul kisəsi yarat",
        "inProgress": "Yaradılır…",
        "backupTitle": "Bərpa ifadəniz",
        "backupSubtitle": "Bu 24 sözü eyni ardıcıllıqla yazıb gizli yerdə saxlayın",
        "okSaved": "Oldu, saxladım",
        "copy": "Mübadilə buferinə kopyala"
    },
    "import": {
        "title": "Bərpa ifadəsini daxil edin",
        "subtitle": "Pul kisəsinə girişi bərpa etmək üçün onu yaradarkən yazdığınız 24 gizli sözü daxil edin",
        "fullSeedPlaceholder": "24 gizli sözü daxil edin",
        "fullSeedPaste": "Və ya sözləri boşluqla ayıraraq bərpa ifadəsini tam şəkildə yapışdırın"
    },
    "secure": {
        "title": "Pul kisənizi qoruyun",
        "titleUnprotected": "Cihazınız qorunmur",
        "subtitle": "Biometrik yoxlama köçürmələrə yalnız sizin icazə verməyinizə kömək edir.",
        "subtitleUnprotected": "Aktivlərinizi qorumaq üçün cihazda kilid kodunu aktivləşdirməyi israrla tövsiyə edirik.",
        "subtitleNoBiometrics": "Aktivlərinizi qorumaq üçün cihazda biometrik yoxlamanı aktivləşdirməyi israrla tövsiyə edirik. Biometrik yoxlama köçürmələrə yalnız sizin icazə verməyinizə kömək edir.",
        "messageNoBiometrics": "Aktivlərinizi qorumaq üçün cihazda biometrik yoxlamanı aktivləşdirməyi israrla tövsiyə edirik.",
        "protectFaceID": "Face ID-ni aktivləşdir",
        "protectTouchID": "Touch ID-ni aktivləşdir",
        "protectBiometrics": "Biometrik yoxlamanı aktivləşdir",
        "protectPasscode": "Cihazın kilid kodunu aktivləşdir",
        "upgradeTitle": "Yeniləmə lazımdır",
        "upgradeMessage": "Yeniləmə üçün tətbiqə pul kisəsinin açarlarına giriş icazəsi verin. Yeniləmə zamanı vəsait köçürülməyəcək. Açarların ehtiyat nüsxəsini yaratdığınıza əmin olun.",
        "allowUpgrade": "Yeniləməyə icazə ver",
        "backup": "Gizli sözləri yazıb saxla",
        "onLaterTitle": "Sonra sazla",
        "onLaterMessage": "Mühafizəni daha sonra parametrlərdə sazlaya bilərsiniz",
        "onLaterButton": "Sonra sazla",
        "onBiometricsError": "Biometrik yoxlamada xəta",
        "lockAppWithAuth": "Tətbiqə daxil olarkən kimliyi təsdiqlə",
        "methodPasscode": "giriş kodu",
        "passcodeSetupDescription": "PIN kod pul kisənizi icazəsiz girişdən qorumağa kömək edir"
    },
    "backup": {
        "title": "Bərpa ifadəniz",
        "subtitle": "Bu 24 sözü aşağıdakı ardıcıllıqla yazıb gizli və təhlükəsiz yerdə saxlayın."
    },
    "backupIntro": {
        "title": "Pul kisəsinin ehtiyat nüsxəsini yaradın",
        "subtitle": "24 məxfi sözün hamısını yadda saxladığınıza əminsiniz?",
        "saved": "Bəli, saxladım",
        "goToBackup": "Xeyr, ehtiyat nüsxə yarat"
    },
    "errors": {
        "incorrectWords": {
            "title": "Sözlər yanlışdır",
            "message": "Gizli sözləri səhv daxil etmisiniz. Yazdıqlarınızı bir daha yoxlayıb yenidən cəhd edin."
        },
        "secureStorageError": {
            "title": "Təhlükəsiz saxlama xətası",
            "message": "Təəssüf ki, məlumatları saxlaya bilmirik."
        },
        "title": "Vay!",
        "invalidNumber": "Bu, düzgün ədəd deyil. Daxil etdiyiniz dəyəri yoxlayıb yenidən cəhd edin.",
        "codeTooManyAttempts": "Həddən çox cəhd etdiniz. 15 dəqiqədən sonra yenidən cəhd edin.",
        "codeInvalid": "Daxil etdiyiniz kod yanlışdır. Kodu yoxlayıb yenidən cəhd edin.",
        "unknown": "Vay, naməlum xəta! Nə baş verdiyini heç anlamıram. Söndürüb yenidən yandırmağa cəhd edərsiniz?"
    },
    "confirm": {
        "logout": {
            "title": "Pul kisənizin bu tətbiqlə əlaqəsini kəsmək və bütün məlumatlarınızı tətbiqdən silmək istədiyinizə əminsiniz?",
            "selectedWalletMessage": "Bu cihazdan yalnız bu pul kisəsi silinəcək. Ayırmazdan əvvəl onun bərpa ifadəsini saxladığınıza əmin olun.",
            "message": "Bu cihazdan bütün hesablar silinəcək. Davam etməzdən əvvəl 24 məxfi sözün ehtiyat nüsxəsini saxladığınıza əmin olun."
        },
        "changeCurrency": "Əsas valyutanı {{currency}} ilə əvəz et"
    },
    "neocrypto": {
        "buttonTitle": "al",
        "alert": {
            "title": "Ödəniş necə aparılır",
            "message": "Məcburi xanaları doldurun -> Kriptovalyutanı seçin, pul kisəsinin ünvanını və alış məbləğini daxil edin -> Ödənişə keçin -> Ödəniş məlumatlarını düzgün daxil edin. Tərəfdaşlarımız kredit kartı ilə ödənişinizi təhlükəsiz şəkildə emal edir -> Alışı tamamlayın. Hesab tələb olunmur!"
        },
        "title": "Kredit kartı ilə USD, EUR və ya RUB qarşılığında GRAM alın",
        "description": "Neocrypto platformasına yönləndiriləcəksiniz. Ödəniş xidmətlərini üçüncü tərəfə məxsus ayrıca platforma olan Neocrypto təqdim edir.\n\nXidmətdən istifadə etməzdən əvvəl Neocrypto istifadə şərtlərini oxuyub qəbul edin",
        "doNotShow": "Neocrypto üçün bir daha göstərmə",
        "termsAndPrivacy": "Aşağıdakıları oxudum və razıyam: ",
        "confirm": {
            "title": "Bu formanı bağlamaq istədiyinizə əminsiniz?",
            "message": "Bütün dəyişiklikləriniz ləğv ediləcək"
        }
    },
    "known": {
        "deposit": "Balansı artır",
        "depositOk": "Mədaxil qəbul edildi",
        "withdraw": "{{coins}} GRAM çıxarma sorğusu",
        "withdrawAll": "Bütün koinləri çıxarmaq üçün sorğu göndər",
        "withdrawLiquid": "Çıxar",
        "withdrawCompleted": "Çıxarış tamamlandı",
        "withdrawRequested": "Çıxarış sorğusu göndərildi",
        "upgrade": "Kodu {{hash}} versiyasına yenilə",
        "upgradeOk": "Yeniləmə tamamlandı",
        "cashback": "Tokenback",
        "tokenSent": "Token göndərildi",
        "tokenReceived": "Token qəbul edildi",
        "holders": {
            "topUpTitle": "Mədaxil məbləği",
            "accountTopUp": "{{amount}} GRAM mədaxil",
            "accountJettonTopUp": "Hesabı artır",
            "limitsChange": "Limitlərin dəyişdirilməsi",
            "limitsTitle": "Limitlər",
            "limitsOneTime": "Hər əməliyyat üzrə",
            "limitsDaily": "Gündəlik",
            "limitsMonthly": "Aylıq",
            "accountLimitsChange": "Limitlərin dəyişdirilməsi"
        }
    },
    "jetton": {
        "token": "token",
        "productButtonTitle": "Tokenlər",
        "productButtonSubtitle": "{{jettonName}} və daha {{count}} token",
        "hidden": "Gizlədilmiş tokenlər",
        "liquidPoolDescriptionDedust": "DeDust DEX birjasında {{name0}}/{{name1}} cütünün likvidliyi",
        "liquidPoolDescriptionStonFi": "STON.fi DEX birjasında {{name0}}/{{name1}} cütünün likvidliyi",
        "emptyBalance": "Balans boşdur",
        "jettonsNotFound": "Token tapılmadı"
    },
    "connections": {
        "extensions": "Genişlənmələr",
        "connections": "Bağlantılar"
    },
    "accounts": {
        "active": "Aktiv",
        "noActive": "Aktiv hesab yoxdur",
        "disabled": "Gizlədilib",
        "alertActive": "{{symbol}} üçün aktiv statusu təyin et",
        "alertDisabled": "{{symbol}} aktivini gizlət",
        "description": "Hesabın statusunu dəyişmək üçün əsas ekranda hesab düyməsini basıb saxlayın və ya bu menyuda hesaba toxunun. Hesab əsas ekrana əlavə ediləcək və ya gizlədiləcək.",
        "noAccounts": "Hələ hesabınız yoxdur"
    },
    "spamFilter": {
        "minAmount": "Minimum GRAM məbləği",
        "dontShowComments": "Spam əməliyyatların şərhlərini göstərmə",
        "minAmountDescription": "{{amount}} GRAM-dan az əməliyyatlar avtomatik olaraq spam kimi işarələnəcək",
        "applyConfig": "Seçilmiş spam filtri parametrlərini tətbiq et",
        "denyList": "Əllə tənzimlənən spam filtri",
        "denyListEmpty": "Bloklanmış ünvan yoxdur",
        "unblockConfirm": "Ünvanı blokdan çıxar",
        "blockConfirm": "Ünvanı spam kimi işarələ",
        "description": "Ünvanı əl ilə bloklamaq üçün əməliyyatın və ya ünvanın menyusunu açıb “Ünvanı spam kimi işarələ” seçin."
    },
    "security": {
        "title": "Təhlükəsizlik",
        "passcodeSettings": {
            "setupTitle": "PIN kod təyin et",
            "confirmTitle": "PIN kodu təsdiqləyin",
            "changeTitle": "PIN kodu dəyiş",
            "resetTitle": "PIN kodu sıfırla",
            "resetDescription": "PIN kodu unutmusunuzsa, pul kisəsini yaradarkən yazdığınız 24 gizli sözü daxil edib kodu sıfırlaya bilərsiniz.",
            "resetAction": "Sıfırla",
            "error": "PIN kod yanlışdır",
            "tryAgain": "Yenidən cəhd et",
            "success": "PIN kod təyin edildi",
            "enterNew": "PIN kod yaradın",
            "confirmNew": "Yeni PIN kodu təsdiqləyin",
            "enterCurrent": "PIN kodunuzu daxil edin",
            "enterPrevious": "Cari PIN kodu daxil edin",
            "enterNewDescription": "PIN kod tətbiqdən istifadə zamanı əlavə mühafizə təmin edir",
            "changeLength": "{{length}} rəqəmli PIN kod istifadə et",
            "forgotPasscode": "PIN kodu unutmusunuz?",
            "logoutAndReset": "Çıxış et və cihazdakı bütün pul kisəsi məlumatlarını sil"
        },
        "auth": {
            "biometricsPermissionCheck": {
                "title": "İcazə lazımdır",
                "message": "Kimliyinizi təsdiqləmək üçün tətbiqə biometrik yoxlamadan istifadəyə icazə verin",
                "openSettings": "Parametrləri aç",
                "authenticate": "Cihaz kodu ilə təsdiqlə"
            },
            "biometricsSetupAgain": {
                "title": "Yeni biometrik məlumat aşkarlandı",
                "message": "Təhlükəsizlik parametrlərində biometrik yoxlamanı yenidən sazlayın",
                "setup": "Sazla",
                "authenticate": "Cihaz kodu ilə davam et"
            },
            "biometricsReenable": {
                "title": "Biometrik yoxlama yenidən aktivləşdirilsin?",
                "message": "Cihazın biometrik məlumatları dəyişdiyi üçün biometrik yoxlama söndürüldü. İndi onu yenidən aktivləşdirə bilərsiniz.",
                "enable": "Aktivləşdir",
                "notNow": "İndi yox"
            },
            "biometricsCooldown": {
                "title": "Biometrik yoxlama müvəqqəti məhdudlaşdırılıb",
                "message": "Daha sonra yenidən cəhd edin və ya biometrik yoxlamanı aktivləşdirmək üçün cihazı kilidləyib kilid kodu ilə açın"
            },
            "biometricsCorrupted": {
                "title": "Biometrik yoxlama əlçatan deyil, PIN kod təyin edilməyib",
                "message": "“Bərpa et” düyməsinə toxunmazdan əvvəl 24 məxfi sözün hamısının əlinizdə olduğundan əmin olun. “Bərpa et” düyməsinə toxunduqda hesabdan çıxacaqsınız və pul kisəsinin məlumatları bu cihazdan silinəcək. Pul kisənizi həmin sözlərlə bərpa edin.",
                "messageLogout": "“Çıxış et” düyməsinə toxunsanız, bütün pul kisələri bu cihazdan silinəcək. Əvvəlcə hamısını bərpa edə biləcəyinizə əmin olun.",
                "logout": "Çıxış et",
                "restore": "Bərpa et"
            },
            "canceled": {
                "title": "Ləğv edildi",
                "message": "Kimliyin təsdiqi ləğv edildi. Yenidən cəhd edin"
            }
        }
    },
    "report": {
        "title": "Şikayət et",
        "scam": "dələduzluq",
        "bug": "proqram xətası",
        "spam": "spam",
        "offense": "təhqiramiz məzmun",
        "posted": "Şikayətiniz göndərildi",
        "error": "Şikayət göndərilərkən xəta baş verdi",
        "message": "Mesaj (məcburi)",
        "reason": "Şikayətin səbəbi"
    },
    "review": {
        "title": "Genişlənmə haqqında rəy yaz",
        "rating": "qiymət",
        "review": "Rəy (istəyə görə)",
        "heading": "Başlıq",
        "error": "Rəyi dərc edərkən xəta baş verdi",
        "posted": "Rəyiniz üçün təşəkkür edirik!",
        "postedDescription": "Rəyiniz yoxlamadan sonra dərc olunacaq"
    },
    "deleteAccount": {
        "title": "Hesabınızı silmək istədiyinizə əminsiniz?",
        "action": "Hesabı və bütün məlumatları sil",
        "logOutAndDelete": "Çıxış et və bütün məlumatları sil",
        "description": "Bu cihazdan bütün məlumatlar və seçilmiş pul kisəsi silinəcək. Blokçeyndəki hesabınız da silinəcək.\nBütün GRAM koinlərinizi başqa pul kisəsinə köçürməlisiniz. Davam etməzdən əvvəl əməliyyatı tamamlamaq üçün hesabınızda {{amount}} GRAM-dan çox vəsait olduğuna əmin olun.",
        "complete": "Hesab silindi",
        "error": {
            "hasNfts": "Pul kisənizdə NFT-lər var. Hesabı silmək üçün onları başqa pul kisəsinə göndərin.",
            "fetchingNfts": "Pul kisəsində NFT olub-olmadığını müəyyən edə bilmədik. Hesabı silmək üçün orada NFT olmadığına əmin olun.",
            "hasUSDTBalanceTitle": "Pul kisənizdə USDT var",
            "hasUSDTBalanceMessage": "Hesabı silmək üçün USDT vəsaitinizi başqa pul kisəsinə göndərin."
        },
        "confirm": {
            "selectedWalletTitle": "Seçilmiş pul kisəsi silinsin?",
            "selectedWalletMessage": "Tətbiqdən yalnız bu pul kisəsi silinəcək. Bu pul kisəsindəki bütün GRAM koinləri göstərdiyiniz ünvana köçürüləcək.\nDavam etməzdən əvvəl alıcının ünvanını diqqətlə yoxlayın. Bu əməliyyat üçün standart blokçeyn komissiyası tutulur.",
            "title": "Hesabınızı və bütün məlumatları bu tətbiqdən silmək istədiyinizə əminsiniz?",
            "message": "Hesabınız və bütün məlumatlar bu tətbiqdən silinəcək, bütün GRAM koinləriniz göstərdiyiniz pul kisəsi ünvanına köçürüləcək.\nDavam etməzdən əvvəl alıcının ünvanını diqqətlə yoxlayın. Bu əməliyyat üçün standart blokçeyn komissiyası tutulur."
        },
        "checkRecipient": "Alıcını yoxlayın",
        "checkRecipientDescription": "Hesabı deaktiv etmək üçün bütün vəsaiti başqa pul kisəsinə (alıcının ünvanına) köçürməlisiniz. Davam etməzdən əvvəl ünvanı diqqətlə yoxlayın"
    },
    "logout": {
        "title": "{{name}} hesabından çıxmaq istədiyinizə əminsiniz?",
        "logoutDescription": "Pul kisəsinə giriş bağlanacaq. Bərpa ifadənizi saxlamısınız?"
    },
    "contacts": {
        "title": "Kontaktlar",
        "contact": "Kontakt",
        "unknown": "Naməlum",
        "contacts": "Kontaktlarım",
        "name": "Ad",
        "lastName": "Soyad",
        "company": "Şirkət",
        "add": "Kontakt əlavə et",
        "edit": "Redaktə et",
        "save": "Yadda saxla",
        "notes": "Qeydlər",
        "alert": {
            "name": "Ad yanlışdır",
            "nameDescription": "Kontaktın adı boş və ya 126 simvoldan uzun ola bilməz",
            "notes": "Xana səhv doldurulub",
            "notesDescription": "Kontakt xanaları 280 simvoldan uzun ola bilməz"
        },
        "delete": "Kontaktı sil",
        "empty": "Hələ kontakt yoxdur",
        "description": "Ünvanı kontaktlara əlavə etmək üçün əməliyyatı və ya ünvanı basıb saxlayın, varsa, “Kontakt əlavə et” düyməsinə toxunun, yaxud aşağıdakı son əməliyyatlardan ünvan seçin.",
        "contactAddress": "Kontaktın ünvanı",
        "search": "Ad və ya pul kisəsinin ünvanı",
        "new": "Yeni kontakt"
    },
    "currency": {
        "USD": "ABŞ dolları",
        "EUR": "Avro",
        "RUB": "Rusiya rublu",
        "GBP": "Britaniya funt sterlinqi",
        "CHF": "İsveçrə frankı",
        "CNY": "Çin yuanı",
        "KRW": "Cənubi Koreya vonu",
        "IDR": "İndoneziya rupisi",
        "INR": "Hindistan rupisi",
        "JPY": "Yaponiya yeni"
    },
    "txActions": {
        "addressShare": "Ünvanı paylaş",
        "addressContact": "Ünvanı kontaktlara əlavə et",
        "addressContactEdit": "Kontaktı redaktə et",
        "addressMarkSpam": "Ünvanı spam kimi işarələ",
        "viewInExplorer": "Blokçeyn icmalçısında bax",
        "txShare": "Əməliyyatı paylaş",
        "txRepeat": "Əməliyyatı təkrarla",
        "view": "Tonviewer-də bax",
        "share": {
            "address": "TON ünvanı",
            "transaction": "TON əməliyyatı"
        }
    },
    "hardwareWallet": {
        "ledger": "Ledger",
        "title": "Ledger cihazını qoş",
        "description": "Ledger aparat pul kisəniz",
        "installationIOS": "Ledger cihazının kilidini açın, Bluetooth ilə smartfonunuza qoşun və Tonhub tətbiqinə giriş icazəsi verin.",
        "installationAndroid": "Ledger cihazının kilidini açın, Bluetooth və ya USB kabeli ilə smartfonunuza qoşun və Tonhub tətbiqinə giriş icazəsi verin.",
        "installationGuide": "Ledger cihazını TON şəbəkəsinə qoşmaq üçün təlimat",
        "connectionDescriptionAndroid": "Ledger cihazını USB və ya Bluetooth ilə qoşun",
        "connectionDescriptionIOS": "Ledger cihazını Bluetooth ilə qoşun",
        "connectionHIDDescription_1": "1. Ledger cihazını yandırıb kilidini açın",
        "connectionHIDDescription_2": "2. “Davam et” düyməsinə toxunun",
        "openTheAppDescription": "Ledger cihazında TON tətbiqini açın",
        "unlockLedgerDescription": "Ledger cihazının kilidini açın",
        "chooseAccountDescription": "İstifadə etmək istədiyiniz hesabı seçin",
        "bluetoothScanDescription_1": "1. Ledger cihazını yandırıb kilidini açın",
        "bluetoothScanDescription_2": "2. Bluetooth-un aktiv olduğuna əmin olun",
        "bluetoothScanDescription_3": "3. Mövcud cihazları tapmaq üçün “Skan et” düyməsinə toxunun və uyğun Ledger Nano X cihazını seçin",
        "bluetoothScanDescription_3_and": "3. Mövcud cihazları tapmaq üçün “Skan et” düyməsinə toxunun (cihazın məkan məlumatlarına giriş və yaxınlıqdakı cihazları axtarmaq üçün icazə lazımdır)",
        "bluetoothScanDescription_4_and": "4. Sonra uyğun Ledger Nano X cihazını seçin",
        "openAppVerifyAddress": "Seçdiyiniz hesabın ünvanını yoxlayın, sorğu gələndə ünvanı Ledger TON App vasitəsilə təsdiqləyin",
        "devices": "Cihazlarınız",
        "connection": "Bağlantı",
        "actions": {
            "connect": "Ledger cihazını qoş",
            "selectAccount": "Hesab seç",
            "account": "Hesab №{{account}}",
            "loadAddress": "Ünvanı yoxla",
            "connectHid": "Ledger cihazını USB ilə qoş",
            "connectBluetooth": "Ledger cihazını Bluetooth ilə qoş",
            "scanBluetooth": "Yenidən skan et",
            "confirmOnLedger": "Ledger cihazında yoxla",
            "sending": "Əməliyyat gözlənilir",
            "sent": "Əməliyyat göndərildi",
            "mainAddress": "Əsas ünvan",
            "givePermissions": "İcazələri ver"
        },
        "confirm": {
            "add": "Bu tətbiqi əlavə etmək istədiyinizə əminsiniz?",
            "remove": "Bu tətbiqi silmək istədiyinizə əminsiniz?"
        },
        "errors": {
            "bleTitle": "Bluetooth xətası",
            "noDevice": "Cihaz tapılmadı",
            "appNotOpen": "Ledger cihazında TON tətbiqi açıq deyil",
            "openApp": "Ledger cihazında TON tətbiqini açın",
            "turnOnBluetooth": "Bluetooth-u aktivləşdirib yenidən cəhd edin",
            "lostConnection": "Ledger ilə bağlantı kəsildi",
            "transactionNotFound": "Əməliyyat tapılmadı",
            "transactionRejected": "Əməliyyat rədd edildi",
            "transferFailed": "Köçürmə alınmadı",
            "permissions": "Bluetooth və məkan məlumatlarına girişə icazə verin",
            "unknown": "Naməlum xəta",
            "reboot": "Cihazınızı yenidən başladıb bir daha cəhd edin",
            "turnOnLocation": "Məkan xidmətlərini aktivləşdirib yenidən cəhd edin. Bu, yaxınlıqdakı cihazları tapmaq üçün lazımdır",
            "locationServicesUnauthorized": "Məkan xidmətlərinə icazə verilməyib",
            "bluetoothScanFailed": "Bluetooth ilə axtarış alınmadı",
            "unsafeTransfer": "TON Ledger tətbiqində kor imzalamaya icazə verin",
            "userCanceled": "Ledger cihazında rədd edildi",
            "updateApp": "Ledger Live-da TON tətbiqini son versiyaya yeniləyin",
            "permissionsIos": "Bluetooth-a girişə icazə verin"
        },
        "moreAbout": "Ledger haqqında ətraflı",
        "verifyAddress": {
            "title": "Ünvanı Ledger cihazında təsdiqlə",
            "message": "Ledger cihazında bu ünvanı yoxlayın: {{address}}",
            "action": "Yoxla",
            "invalidAddressTitle": "Ünvan yanlışdır",
            "invalidAddressMessage": "Ünvan etibarsızdır. Ünvanı yoxlayıb yenidən cəhd edin",
            "failed": "Ünvanı yoxlamaq alınmadı",
            "failedMessage": "Ledger cihazını yenidən qoşub bir daha cəhd edin",
            "verifying": "Ledger cihazında təsdiqlə",
            "validAddressTitle": "Ünvan etibarlıdır"
        }
    },
    "devTools": {
        "webView": {
            "domainKey": "Domen açarı",
            "createDomainKey": "Domen açarı yarat",
            "exists": "Mövcuddur",
            "missing": "Domen açarı yoxdur",
            "mainButtonApi": "Əsas düymənin API-si",
            "statusBarApi": "Status sətrinin API-si",
            "toasterApi": "Ani bildirişlərin API-si",
            "queryApi": "Sorğu API-si"
        },
        "logs": {
            "empty": "Göndəriləcək xəta yoxdur",
            "result": "Göndərildi: {{sent}}, alınmadı: {{failed}}",
            "confirmClear": "Yadda saxlanmış bütün xətaları silmək istədiyinizə əminsiniz?",
            "clear": "Bütün xətaları təmizlə",
            "cleared": "Bütün xətalar təmizləndi",
            "title": "Xəta jurnalları",
            "stored": "Saxlanmış xətalar",
            "sending": "Göndərilir… ({{sent}}/{{total}})",
            "sendAll": "Bütün xətaları göndər",
            "refresh": "Yenilə",
            "recent": "Son xətalar"
        },
        "storage": {
            "kind": "Saxlama növü",
            "ref": "Saxlama istinadı",
            "key": "Saxlama açarı",
            "biometrics": "Biometriyanın vəziyyəti",
            "unset": "Təyin edilməyib",
            "passcode": "Giriş kodunun vəziyyəti",
            "check": "Açarların saxlanma vəziyyətini yenidən yoxla",
            "local": "WebView yerli yaddaşı",
            "openHolders": "Vəziyyəti yoxlamaq üçün əvvəlcə Holders hesabını açın",
            "object": "LocalStorage obyekti",
            "readWrite": "LocalStorage: oxuma/yazma",
            "size": "LocalStorage ölçüsü",
            "count": "Açar sayı",
            "noKeys": "Açar yoxdur"
        },
        "unavailable": "Əlçatan deyil",
        "available": "Əlçatandır",
        "copyPrivateKeyTitle": "Məxfi açarı mübadilə buferinə kopyala",
        "copyPrivateKeyWarning": "XƏBƏRDARLIQ! Məxfi açarı mübadilə buferinə köçürmək təhlükəsiz deyil. Davam etsəniz, riski öz üzərinizə götürürsünüz. Bu funksiyadan yalnız Phantom pul kisəsinə ixrac üçün istifadə edin.",
        "copySolanaKey": "Solana məxfi açarını kopyala",
        "clearCache": "Keşi təmizlə və sıfırla",
        "storageStatus": "Yaddaşın vəziyyəti",
        "screenProtector": "Ekran mühafizəsi",
        "enabled": "Aktivdir",
        "disabled": "Deaktivdir",
        "refetchCards": "Kartları yenidən yüklə",
        "refetchStatus": "Statusu yenidən yüklə",
        "devWebView": "Tərtibatçı üçün WebView",
        "exportWallets": "🔐 Pul kisələrini PGP ilə ixrac et",
        "importWallets": "📥 Pul kisələrini PGP ilə idxal et",
        "openLedgerSignData": "LedgerSignData-nı aç",
        "storeCode": "Mağaza kodu",
        "countryCode": "Ölkə kodu",
        "holdersChat": "Holders AI söhbəti",
        "greeting": "Salam, necəsiniz?",
        "flags": {
            "endpoint": "Whales Connect bağlantı ünvanı",
            "resetTo": "{{endpoint}} ünvanına qaytarılsın?",
            "flag": "Bayraq: {{key}}",
            "restart": "Dəyişiklik qüvvəyə minsin deyə tətbiqi yenidən başladın.",
            "reset": "Sıfırla",
            "defaultValue": "{{value}} (standart)",
            "prompt": "Standart ünvan: {{endpoint}}. Onu bərpa etmək üçün boş saxlayın."
        },
        "ledger": {
            "notConnected": "Qoşulmayıb",
            "title": "Tətbiq məlumatlarını Ledger ilə imzala",
            "dataCell": "Məlumat xanası (Base64)",
            "extCell": "Genişlənmə xanası (Base64)",
            "request": "Sorğu",
            "signature": "İmza",
            "cell": "Xana",
            "timestamp": "Vaxt nişanı"
        },
        "pgp": {
            "noWallet": "Pul kisəsi seçilməyib",
            "enterKey": "Alıcının açıq PGP açarını daxil edin",
            "invalidKey": "Açıq PGP açarının formatı yanlışdır",
            "encrypted": "Şifrələndi!",
            "encryptFailed": "Pul kisəsini şifrələmək alınmadı",
            "exportTitle": "PGP ilə ixrac",
            "exportHint": "Cari pul kisənizin bərpa ifadəsini PGP ilə şifrələyin. Şifrələnmiş ehtiyat nüsxə yaratmaq üçün alıcının açıq açarını daxil edin.",
            "wallet": "İxrac ediləcək pul kisəsi",
            "recipientKey": "Alıcının açıq PGP açarı",
            "encrypting": "Şifrələnir…",
            "encrypt": "🔐 Şifrələ",
            "message": "Şifrələnmiş mesaj",
            "sendHint": "Kopyalamaq üçün toxunun. Şifrələnmiş mesajı alıcıya göndərin.",
            "loadFailed": "PGP açar cütünü yükləmək alınmadı",
            "created": "PGP açar cütü yaradıldı!",
            "createFailed": "PGP açar cütünü yaratmaq alınmadı",
            "paste": "Şifrələnmiş mesajı yapışdırın",
            "missingKeys": "Açar cütü yoxdur. Yükləyin və ya yaradın.",
            "invalidMessage": "PGP ilə şifrələnmiş mesajın formatı yanlışdır",
            "walletMissing": "Şifri açılmış məlumatlarda pul kisəsi tapılmadı",
            "invalidPhrase": "Şifrələnmiş məlumatlardakı bərpa ifadəsi etibarsızdır",
            "alreadyExists": "Pul kisəsinin hər iki versiyası artıq mövcuddur",
            "imported": "“{{name}}” pul kisəsi idxal edildi",
            "decryptFailed": "Mesajın şifrini açmaq alınmadı. Mesajın sizin açıq açarınızla şifrələndiyinə əmin olun.",
            "importTitle": "PGP ilə idxal",
            "importHint": "Pul kisəsini PGP ilə şifrələnmiş ehtiyat nüsxədən idxal edin. Açıq açarınızı göndərənlə paylaşın, sonra şifrələnmiş mesajı aşağıya yapışdırın.",
            "publicKey": "Açıq açarınız",
            "noKeypair": "Hələ PGP açar cütünüz yoxdur. Pul kisəsinin şifrələnmiş ehtiyat nüsxələrini almaq üçün açar cütü yaradın.",
            "creating": "Yaradılır…",
            "create": "🔐 PGP açar cütü yarat",
            "unlockHint": "PGP açar cütünüz təhlükəsiz saxlanılır. Açıq açarınızı görmək üçün kilidi açın.",
            "unlock": "🔓 PGP açar cütünün kilidini aç",
            "share": "Göndərənin ehtiyat nüsxəni sizin üçün şifrələyə bilməsi üçün bu açarı onunla paylaşın.",
            "copyPublic": "📋 Açıq açarı kopyala",
            "pasteHint": "Aldığınız şifrələnmiş mesajı yapışdırın.",
            "importing": "İdxal edilir…",
            "importWallet": "📥 Pul kisəsini idxal et",
            "complete": "✅ İdxal tamamlandı"
        },
        "switchNetwork": "Şəbəkə",
        "switchNetworkAlertTitle": "{{network}} şəbəkəsinə keçilir",
        "switchNetworkAlertMessage": "Şəbəkəni dəyişmək istədiyinizə əminsiniz?",
        "switchNetworkAlertAction": "Keç",
        "copySeed": "Bərpa ifadəsini kopyala",
        "copySeedAlertTitle": "24 sözlük bərpa ifadəsinin mübadilə buferinə kopyalanması",
        "copySeedAlertMessage": "XƏBƏRDARLIQ! 24 sözdən ibarət bərpa ifadəsini mübadilə buferinə köçürmək təhlükəsiz deyil. Davam etsəniz, riski öz üzərinizə götürürsünüz.",
        "copySeedAlertAction": "Kopyala",
        "holdersOfflineApp": "Holders oflayn tətbiqi"
    },
    "wallets": {
        "choose_versions": "Əlavə ediləcək pul kisələrini seçin",
        "noVersionTitle": "Versiyanı seçin",
        "noVersionDescription": "Pul kisəsinin versiyası seçilməyib",
        "switchToAlertTitle": "{{wallet}} pul kisəsinə keçilir",
        "switchToAlertMessage": "Başqa pul kisəsinə keçmək istədiyinizə əminsiniz?",
        "switchToAlertAction": "Keç",
        "addNewTitle": "Pul kisəsi əlavə et",
        "addNewAlertTitle": "Yeni pul kisəsi əlavə edilir",
        "addNewAlertMessage": "Yeni pul kisəsi əlavə etmək istədiyinizə əminsiniz?",
        "addNewAlertAction": "Əlavə et",
        "alreadyExistsAlertTitle": "Pul kisəsi artıq mövcuddur",
        "alreadyExistsAlertMessage": "Bu ünvanlı pul kisəsi artıq mövcuddur",
        "settings": {
            "changeAvatar": "Avatarı dəyiş",
            "selectAvatarTitle": "Şəkil",
            "selectColorTitle": "Fon rəngi"
        }
    },
    "webView": {
        "errorWithCode": "Xəta {{code}}: {{error}}",
        "checkInternetAndReload": "İnternet bağlantınızı yoxlayıb səhifəni yenidən yükləməyə çalışın",
        "contactSupportOrTryToReload": "Dəstək xidmətinə müraciət edin və ya səhifəni yenidən yükləməyə çalışın",
        "contactSupport": "Dəstək xidmətinə müraciət et"
    },
    "appAuth": {
        "description": "Tətbiqə girişi davam etdirmək üçün"
    },
    "screenCapture": {
        "title": "Gözəl ekran görüntüsüdür, amma bu, təhlükəsiz deyil",
        "description": "Bərpa ifadənizin şifrələnməmiş rəqəmsal nüsxələrini saxlamağı qətiyyən tövsiyə etmirik. Buraya kompüterdə və ya onlayn hesabda saxlamaq, eləcə də ekran görüntüsü çəkmək daxildir.",
        "action": "Oldu, riski qəbul edirəm"
    },
    "onboarding": {
        "avatar": "Burada pul kisəsinin avatarını və adını dəyişə bilərsiniz",
        "wallet": "Burada yeni pul kisəsi əlavə edə və ya pul kisələriniz arasında keçid edə bilərsiniz",
        "price": "Burada əsas valyutanızı dəyişə bilərsiniz"
    },
    "newAddressFormat": {
        "title": "Ünvan formatı",
        "fragmentTitle": "Yeni ünvan növü",
        "learnMore": "Yeni ünvanlar haqqında ətraflı",
        "shortDescription": "Ünvan yeniləməsi TON blokçeynini daha təhlükəsiz və sabit edəcək. Köhnə ünvanınıza göndərilən bütün aktivlər əvvəlki kimi pul kisənizə gələcək.",
        "description_0_0": "Bu yaxınlarda TON ",
        "description_0_link": "bu yeniliyi elan etdi",
        "description_0_1": " və bütün pul kisələrindən ünvanlardakı bu dəyişikliyi dəstəkləməyi xahiş etdi.",
        "title_1": "Niyə?",
        "description_1": "Yeniləmə tərtibatçılara pul kisəsi və müqavilə ünvanlarını fərqləndirməyə və əməliyyat göndərərkən səhvlərdən yayınmağa imkan verir.",
        "title_2": "Nə etməlisiniz?",
        "description_2": "Əvvəlki ekrandakı düyməyə toxunub tətbiqdə bütün ünvanları yeni formatda göstərməyimizə icazə verin. Parametrlərdə köhnə formata qayıda bilərsiniz.",
        "title_3": "Köhnə ünvana nə olacaq?",
        "description_3": "Köhnə ünvanınıza göndərilən bütün GRAM, tokenlər, NFT-lər və digər aktivlər əvvəlki kimi pul kisənizə gələcək.",
        "description_4": "Yeniləmənin texniki təfərrüatları buradadır:",
        "action": "{{format}} formatından istifadə et",
        "oldAddress": "Köhnə ünvan",
        "newAddress": "Yeni ünvan",
        "bannerTitle": "Ünvanınızı yeniləyin",
        "bannerDescription": "EQ-dan UQ-ya"
    },
    "changelly": {
        "title": "Changelly vəsaitinizi saxlamadan kriptovalyutanı dərhal dəyişməyə imkan verən xidmətdir",
        "description": "Tonhub ilə əlaqəsi olmayan müstəqil tərəfin idarə etdiyi Changelly xidmətindən istifadə etmək üzrəsiniz.\nDavam etmək üçün istifadə şərtləri və məxfilik siyasəti ilə razılaşmalısınız",
        "dontShowTitle": "Changelly üçün bir daha göstərmə",
        "bannerTitle": "USDC mədaxilləri",
        "bannerDescription": "Tron, Solana, Ethereum və Polygon əlçatandır!",
        "tonhubBannerTitle": "Changelly artıq Tonhub-da!",
        "tonhubBannerDescription": "Digər blokçeynlərdən mədaxil",
        "minimumAmount": "Minimum məbləğ: {{amount}}",
        "maximumAmount": "Maksimum məbləğ: {{amount}}"
    },
    "order": {
        "enterAmount": "Köçürmə məbləğini daxil edin",
        "give": "Göndərirsiniz",
        "get": "Alırsınız",
        "exchangeRate": "Məzənnə",
        "networkServiceFee": "Şəbəkə və xidmət haqqı",
        "serviceFee": "Xidmət haqqı",
        "poweredBy": "Xidmət təminatçısı",
        "continue": "Davam et",
        "sendToDeposit": "Mədaxil ünvanına {{currency}} göndərin",
        "waitingTransfer": "Köçürmə gözlənilir…",
        "amount": "Məbləğ",
        "address": "Ünvan",
        "network": "Şəbəkə",
        "youSend": "Göndərirsiniz",
        "wallet": "Pul kisəsi",
        "youGet": "Alırsınız",
        "closeOrder": "Sifarişi bağla",
        "deposit": "Balansı artır",
        "underReview": "Yoxlanılır",
        "reviewDescription": "Changelly köçürmənizi yoxlayır. Zəhmət olmasa, gözləyin və vəsaiti yenidən göndərməyin.",
        "waitingForTransfer": "Köçürmə gözlənilir",
        "chooseCrypto": "Kriptovalyutanı seçin",
        "chooseAsset": "Almaq istədiyiniz aktivi seçin:",
        "orderCloseTitle": "Bu sifarişi bağlamaq istədiyinizə əminsiniz?",
        "orderCloseDescription": "Sifariş bağlandıqda göstərilən ünvana artıq göndərilmiş bütün vəsait həmişəlik itiriləcək və onu geri qaytarmaq mümkün olmayacaq.\n\nProblem və ya sualınız varsa, dəstək xidmətimizə müraciət edin.",
        "orderCloseConfirm": "Bəli, sifarişin bağlanmasına razıyam",
        "contactSupport": "Dəstək xidmətinə müraciət et",
        "info": {
            "title": {
                "pending": "Mədaxil yoldadır",
                "success": "Mədaxil uğurlu oldu",
                "failure": "Mədaxil alınmadı"
            },
            "description": {
                "pending": "Ödəniş alındı. Balansın artırılması 5 dəqiqədən 10 saata qədər çəkəcək.",
                "success": "Kriptovalyuta hesabınızdadır",
                "failure": "Ödəniş alınmadı. Dəstək xidmətinə müraciət edin."
            },
            "notifications": {
                "amountCopiedSuccess": "Məbləğ kopyalandı",
                "payAddressCopiedSuccess": "Ünvan kopyalandı",
                "orderClosedSuccess": "Sifariş bağlandı"
            },
            "status": {
                "pending": "Yoldadır",
                "success": "Ödəniş uğurla tamamlandı",
                "failure": "Ödəniş alınmadı"
            }
        }
    },
    "w5": {
        "banner": {
            "title": "W5 pul kisəsi əlavə et",
            "description": "Qaz haqqını GRAM ilə ödəmədən USDT göndərin"
        },
        "update": {
            "title": "Pul kisəsini W5 versiyasına yenilə",
            "subtitle_1": "Qaz haqqını GRAM ilə ödəmədən USDT göndərin",
            "description_1": "USDT göndərmək üçün artıq GRAM lazım deyil. Əməliyyat komissiyasını token balansınızdan ödəyə bilərsiniz.",
            "subtitle_2": "Komissiyalara qənaət edin",
            "description_2": "W5 bir tranzaksiyada əməliyyatların sayını 60 dəfə artırmağa və komissiyalara xeyli qənaət etməyə imkan verir.",
            "subtitle_3": "Bərpa ifadəniz dəyişmir",
            "description_3": "V4 və W5 pul kisələrinin bərpa ifadəsi eynidir. Əsas ekranın yuxarısında istədiyiniz ünvanı seçərək hər zaman versiyalar arasında keçid edə bilərsiniz.",
            "switch_button": "W5 versiyasına keç"
        },
        "gaslessInfo": "Bu tokeni göndərərkən qaz haqqını ödəmək üçün GRAM lazım deyil. Komissiya birbaşa token balansınızdan çıxılacaq."
    },
    "browser": {
        "suggestions": {
            "tonviewer": "Tonviewer-in TON icmalçısı: blokçeyn təhlili",
            "stonFi": "STON.fi — TON blokçeyni üçün AMM DEX",
            "domains": ".ton domenləri al",
            "cryptoBlog": "Crypto Penetration bloqu 🔩",
            "getgems": "Getgems — TON NFT bazarı"
        },
        "listings": {
            "categories": {
                "other": "Digər",
                "exchange": "Birjalar",
                "defi": "DeFi",
                "nft": "NFT",
                "games": "Oyunlar",
                "social": "Sosial şəbəkələr",
                "utils": "Alətlər",
                "services": "Xidmətlər"
            },
            "title": "Sizin üçün"
        },
        "refresh": "Yenidən yüklə",
        "back": "Geri",
        "forward": "İrəli",
        "share": "Paylaş",
        "search": {
            "placeholder": "Axtar",
            "invalidUrl": "URL yanlışdır",
            "urlNotReachable": "URL əlçatan deyil",
            "suggestions": {
                "web": "{{engine}} ilə axtar",
                "ddg": "DuckDuckGo",
                "google": "Google"
            }
        },
        "alertModal": {
            "message": "Üçüncü tərəfin veb-tətbiqini açmaq üzrəsiniz. Üçüncü tərəf tətbiqlərinin məzmununa və təhlükəsizliyinə görə məsuliyyət daşımırıq.",
            "action": "Aç"
        }
    },
    "swap": {
        "title": "DeDust.io — The Open Network şəbəkəsində AMM DEX",
        "description": "Tonhub ilə əlaqəsi olmayan müstəqil tərəfin idarə etdiyi DeDust.io xidmətindən istifadə etmək üzrəsiniz.\nDavam etmək üçün istifadə şərtləri və məxfilik siyasəti ilə razılaşmalısınız",
        "termsAndPrivacy": "Aşağıdakıları oxudum və razıyam: ",
        "dontShowTitle": "DeDust.io üçün bir daha göstərmə"
    },
    "mandatoryAuth": {
        "title": "Ehtiyat nüsxənizi yoxlayın",
        "description": "Pul kisəsini açarkən yoxlamanı aktivləşdirin. Bu, bank kartınızın məlumatlarını qorumağa kömək edəcək.",
        "alert": "Pul kisəsinin parametrlərində “Təhlükəsizlik” bölməsindəki 24 gizli sözü yazın. Telefonunuzu itirsəniz və ya PIN kodu unutsanız, bu, girişi bərpa etməyə kömək edəcək.",
        "confirmDescription": "Pul kisəmin 24 gizli sözünü yazıb təhlükəsiz yerdə saxladım",
        "action": "Aktivləşdir",
        "settingsDescription": "Tətbiqdə bank məhsulları göstərildiyi üçün kimliyin təsdiqi tələb olunur. Təsdiqi aktivləşdirənədək məxfi məlumatlar gizli qalacaq"
    },
    "update": {
        "callToAction": "Tonhub tətbiqini yenilə",
        "forceTitle": "Yeniləmə lazımdır",
        "forceDescription": "Tonhub tətbiqinin bu versiyası artıq dəstəklənmir. Davam etmək üçün tətbiqi yeniləyin.",
        "forceSupport": "Dəstək xidmətinə müraciət et"
    },
    "savings": {
        "ton": "GRAM yığım hesabı",
        "usdt": "USDT yığım hesabı",
        "general": "{{symbol}} yığım hesabı"
    },
    "spending": {
        "ton": "GRAM xərc hesabı",
        "usdt": "USDT xərc hesabı",
        "general": "{{symbol}} xərc hesabı"
    },
    "solana": {
        "instructions": {
            "createAssociatedTokenAccount": "ATA yarat",
            "unknown": "Naməlum təlimat",
            "systemTransfer": "SOL köçürməsi",
            "createAccount": "Hesab aç",
            "tokenTransfer": "Token köçürməsi",
            "depositCard": "Hesabı artır",
            "closeCard": "Kartı bağla",
            "updateCardLimits": "Kart limitlərini yenilə",
            "executeWithdrawal": "Çıxarışı icra et",
            "cancelWithdrawal": "Çıxarışı ləğv et",
            "allocateWithdrawals": "Çıxarışları bölüşdür",
            "deleteCard": "Kartı sil",
            "updateCardStateV2": "Kartın statusunu yenilə",
            "createRoot": "Root yarat",
            "issueCard": "Kart burax",
            "refund": "Pulun geri qaytarılması",
            "syncCardBalance": "Kart balansını sinxronlaşdır",
            "updateCardState": "Kartın statusunu yenilə",
            "withdrawFromTreasure": "Xəzinədən vəsait çıxar",
            "addToWhitelist": "İcazə siyahısına əlavə et",
            "removeFromWhitelist": "İcazə siyahısından sil",
            "resetWhitelist": "İcazə siyahısını sıfırla",
            "changeController": "İdarəedicini dəyiş",
            "changeGracefulPeriod": "Güzəşt müddətini dəyiş",
            "assignNewTreasureAuthority": "Xəzinəyə yeni idarəçi təyin et",
            "setSupportAuthority": "Dəstək üzrə səlahiyyətli şəxsi təyin et",
            "setWithdrawalConfig": "Çıxarış parametrlərini təyin et",
            "fixIncorrectDeposit": "Səhv mədaxili düzəlt",
            "instruction-12": "Köçürmə"
        },
        "banner": {
            "title": "Solana artıq əlçatandır",
            "description": "SOL və USDC qəbul edin, saxlayın və göndərin"
        }
    },
    "iban": {
        "banner": {
            "title": "IBAN ilə mədaxil",
            "description": "Erkən giriş əldə et"
        }
    },
    "walletRequests": {
        "title": "Kimsə sizə vəsait göndərmək istəyir. Bu ünvanın sizə aid olduğunu təsdiqləyin",
        "description": "Ünvanın sahibi Tonhub istifadəçisidirsə, ondan ünvanın düzgün olduğunu və özünə aid olduğunu təsdiqləməsini istəyə bilərsiniz",
        "request": "Təsdiq istə",
        "confirmed": "Ünvan təsdiqləndi!",
        "declined": "Sorğu rədd edildi",
        "expired": "Sorğunun vaxtı bitdi",
        "pending": "Təsdiq gözlənilir…"
    },
    "aiChat": {
        "title": "Süni intellekt köməkçisi",
        "sessionId": "Sessiya",
        "connecting": "Qoşulur…",
        "noConnection": "Bağlantı yoxdur",
        "welcomeTitle": "Süni intellekt çatına xoş gəlmisiniz!",
        "welcomeSubtitle": "Xərcləriniz barədə sual verin və ya məsləhət istəyin",
        "placeholder": "Mesaj yazın…",
        "characterCount": "{{count}}/1000",
        "recoveringRequest": "Sorğu bərpa edilir…",
        "clearHistory": "Tarixçəni təmizlə",
        "reconnect": "Yenidən qoşul",
        "messageTooLong": "Mesaj çox uzundur. Ən çox 1000 simvola icazə verilir.",
        "notConnected": "Çat serverinə qoşulmayıb",
        "loadingProfile": "Profil yüklənir…",
        "profileNotAvailable": "Profil əlçatan deyil. Holders hesabınızı yoxlayın.",
        "errors": {
            "certificateError": "Sertifikatı yoxlamaq alınmadı. Serverin SSL parametrlərini yoxlayın.",
            "connectionError": "WebSocket bağlantı xətası",
            "sessionNotFound": "Sessiya tapılmadı",
            "invalidUserId": "İstifadəçi ID formatı yanlışdır"
        },
        "initMessage": {
            "holdersTx": "Bu əməliyyat barədə ətraflı məlumat verin: {{tx}}"
        },
        "banner": {
            "title": "Ağıllı maliyyə",
            "description": "Xərclərinizi daha yaxşı anlamağın ağıllı yolları"
        },
        "tx": {
            "transaction": "{{type}} əməliyyatı",
            "categories": {
                "any": "İstənilən",
                "culture": "Mədəniyyət",
                "entertainment": "Əyləncə",
                "finance": "Maliyyə",
                "groceries": "Ərzaq",
                "health_and_beauty": "Sağlamlıq və gözəllik",
                "home_and_utilities": "Ev və kommunal xidmətlər",
                "professional_services": "Peşəkar xidmətlər",
                "public_administrations": "Dövlət qurumları",
                "restaurants": "Restoranlar",
                "shopping": "Alış-veriş",
                "software": "Proqram təminatı",
                "transport": "Nəqliyyat",
                "travel": "Səyahət",
                "withdrawal": "Vəsait çıxarma",
                "purchase": "Alış",
                "general": "Ümumi",
                "purchase_reversal": "Geri ödənişlər",
                "deposit": "Balansı artır",
                "other": "Sistem"
            }
        }
    }
};

export default schema;
