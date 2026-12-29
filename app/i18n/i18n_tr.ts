import type { DraftSchema } from "./drafts";

const schema: DraftSchema = {
    "lang": "tr",
    "common": {
        "testnetOnly": "{{service}} yalnızca test ağında kullanılabilir",
        "mainnetOnly": "{{service}} yalnızca ana ağda kullanılabilir",
        "and": "ve",
        "accept": "Kabul et",
        "start": "Başla",
        "continue": "Devam et",
        "continueAnyway": "Yine de devam et",
        "back": "Geri",
        "logout": "Çıkış yap",
        "logoutFrom": "{{name}} oturumunu kapat",
        "cancel": "İptal",
        "balance": "Bakiye",
        "totalBalance": "Toplam bakiye",
        "walletAddress": "Cüzdan adresi",
        "recipientAddress": "Alıcı adresi",
        "recipient": "Alıcı",
        "copy": "Kopyala",
        "copiedAlert": "Panoya kopyalandı",
        "copied": "Kopyalandı",
        "share": "Paylaş",
        "send": "Gönder",
        "yes": "Evet",
        "no": "Hayır",
        "amount": "Tutar",
        "today": "Bugün",
        "yesterday": "Dün",
        "comment": "Yorum",
        "products": "Ürünler",
        "confirm": "Onayla",
        "soon": "yakında",
        "in": "Kalan süre:",
        "max": "Maks.",
        "close": "Kapat",
        "delete": "Sil",
        "apply": "Uygula",
        "domainOrAddress": "Cüzdan adresi veya alan adı",
        "domainOrAddressOrContact": "Adres, alan adı veya ad",
        "domain": "Alan adı",
        "search": "Ara",
        "termsOfService": "Hizmet Koşulları",
        "privacyPolicy": "Gizlilik Politikası",
        "apy": "APY",
        "tx": "İşlem",
        "add": "Ekle",
        "connect": "Bağlan",
        "gotIt": "Anladım",
        "error": "Hata",
        "wallet": "Cüzdan",
        "wallets": "Cüzdanlar",
        "cards": "Kartlar",
        "later": "Daha sonra",
        "select": "Seç",
        "show": "Göster",
        "hide": "Gizle",
        "showAll": "Tümünü göster",
        "hideAll": "Tümünü gizle",
        "done": "Bitti",
        "mainWallet": "Ana cüzdan",
        "walletName": "Cüzdan adı",
        "from": "Gönderen",
        "to": "Alıcı",
        "transaction": "İşlem",
        "somethingWentWrong": "Bir şeyler ters gitti",
        "checkInternetConnection": "İnternet bağlantınızı kontrol edin",
        "reload": "Yeniden yükle",
        "errorOccurred": "Bir hata oluştu: {{error}}",
        "recent": "Son kullanılanlar",
        "ok": "Tamam",
        "attention": "Dikkat",
        "save": "Kaydet",
        "assets": "Varlıklar",
        "message": "Mesaj",
        "messages": "Mesajlar",
        "airdrop": "Airdrop",
        "myWallets": "Cüzdanlarım",
        "showMore": "Daha fazla göster",
        "balances": "Bakiyeler",
        "loading": "Yükleniyor…",
        "notFound": "Bulunamadı",
        "unverified": "Doğrulanmadı",
        "addressBook": "Adres defteri",
        "gasless": "Ücreti token ile öde",
        "address": "Adres",
        "poolAddress": "Havuz adresi",
        "currencyChanged": "Para birimi değiştirildi",
        "required": "zorunlu",
        "operation": "İşlem",
        "description": "Açıklama",
        "openSettings": "Ayarları aç",
        "exchanges": "Borsalar",
        "directDepositAddress": "Doğrudan yatırma adresi",
        "goBackTo": "{{name}} uygulamasına dön",
        "viewIn": "{{name}} ile görüntüle",
        "moreAbout": "{{name}} hakkında daha fazla bilgi"
    },
    "syncStatus": {
        "connecting": "Bağlanıyor",
        "updating": "Güncelleniyor",
        "online": "Bağlandı"
    },
    "home": {
        "home": "Ana sayfa",
        "history": "Geçmiş",
        "browser": "Tarayıcı",
        "settings": "Ayarlar"
    },
    "settings": {
        "version": "Sürüm {{version}}",
        "title": "Diğer",
        "backupKeys": "Cüzdanı yedekle",
        "holdersAccounts": "Harcama hesapları",
        "migrateOldWallets": "Eski cüzdanları taşı",
        "termsOfService": "Hizmet Koşulları",
        "privacyPolicy": "Gizlilik Politikası",
        "developerTools": "Geliştirici araçları",
        "spamFilter": "Spam filtresi",
        "primaryCurrency": "Ana para birimi",
        "experimental": "Deneysel özellikler",
        "support": {
            "title": "Destek",
            "telegram": "Telegram",
            "form": "Destek formu",
            "holders": "Banka kartı ve hesaplar",
            "tonhub": "Tonhub"
        },
        "telegram": "Telegram kanalımıza katılın",
        "rateApp": "Uygulamayı değerlendir",
        "deleteAccount": "Hesabı sil",
        "theme": "Tema",
        "searchEngine": "Arama motoru",
        "deleteWallet": "Cüzdanı sil",
        "deleteWalletWithName": "“{{name}}” cüzdanını sil",
        "disconnectWallet": "Cüzdan bağlantısını kes",
        "disconnectWalletWithName": "“{{name}}” cüzdanının bağlantısını kes",
        "language": "Dil"
    },
    "walletImportSelector": {
        "description": "Kurtarma ifadenizi girin veya Ledger cihazınızı güvenle bağlayın",
        "title": "Cüzdanı içe aktar",
        "seed": "Kurtarma kelimelerini girin"
    },
    "ledgerOnboarding": {
        "title": "Güvenlik ayarları",
        "description": "Güvenlik ayarlarını tamamlamak için Ledger cihazınızı bağlamadan önce ek bir cüzdan oluşturacağız.",
        "button": "Cüzdan oluştur"
    },
    "theme": {
        "title": "Tema",
        "light": "Açık",
        "dark": "Koyu",
        "system": "Sistem"
    },
    "wallet": {
        "sync": "Cüzdan verileri indiriliyor",
        "balanceTitle": "Gram bakiyesi",
        "owner": "Sahibi",
        "mainAccount": "Ana hesap",
        "actions": {
            "receive": "Al",
            "send": "Gönder",
            "buy": "Satın al",
            "swap": "Takas et",
            "deposit": "Para yatır",
            "payments": "Ödemeler",
            "scan": "Tara"
        },
        "empty": {
            "message": "Henüz işleminiz yok",
            "receive": "GRAM al",
            "description": "İlk işleminizi yapın"
        },
        "pendingTransactions": "Bekleyen işlemler"
    },
    "transactions": {
        "title": "İşlemler",
        "history": "Geçmiş",
        "filter": {
            "holders": "Kartlar",
            "ton": "Cüzdan işlemleri",
            "any": "Tümü",
            "type": "Tür",
            "accounts": "Harcama"
        }
    },
    "tx": {
        "sending": "Gönderiliyor",
        "sent": "Gönderildi",
        "received": "Alındı",
        "bounced": "İade edildi",
        "tokenTransfer": "Token transferi",
        "airdrop": "Airdrop",
        "tokenMint": "Token basımı",
        "failed": "Başarısız",
        "timeout": "Zaman aşımına uğradı",
        "batch": "Toplu işlem"
    },
    "txPreview": {
        "sendAgain": "Tekrar gönder",
        "blockchainFee": "Ağ ücreti",
        "blockchainFeeDescription": "Gas olarak da bilinen bu ücret, işlemin blok zincirinde gerçekleşmesi için gereklidir. Ücret, doğrulayıcıların işlemi bloka eklemek için yapması gereken işe göre değişir."
    },
    "receive": {
        "title": "Al",
        "subtitleTon": "Bu adrese yalnızca TON ağı üzerinden Gram ve token gönderin. Aksi takdirde varlıklarınızı kaybedebilirsiniz.",
        "subtitleSolana": "Bu adrese yalnızca Solana ağı üzerinden SOL ve SPL tokenları gönderin. Aksi takdirde varlıklarınızı kaybedebilirsiniz.",
        "share": {
            "title": "Tonhub adresim",
            "button": "Bilgileri paylaş",
            "error": "Adres paylaşılamadı. Tekrar deneyin veya destek ekibiyle iletişime geçin."
        },
        "holdersJettonWarning": "Bu adrese yalnızca {{symbol}} gönderin. Başka bir token gönderirseniz o tokenı kaybedersiniz.",
        "assets": "Tokenlar ve hesaplar",
        "fromExchange": "Borsadan para yatır",
        "fromAnotherWallet": "Başka bir cüzdandan para yatır",
        "otherCoins": "Diğer tokenlar",
        "deposit": "Yatırılacak hesap"
    },
    "transfer": {
        "title": "Gönder",
        "titleAction": "Eylem",
        "confirm": "Devam etmek istediğinizden emin misiniz?",
        "error": {
            "invalidAddress": "Geçersiz adres",
            "invalidAddressMessage": "Alıcı adresini kontrol edin",
            "invalidAmount": "Geçersiz tutar",
            "invalidDomain": "Geçersiz alan adı",
            "invalidDomainString": "En az 4, en fazla 126 karakter kullanın. Latin harflerine (a-z), rakamlara (0-9) ve kısa çizgiye (-) izin verilir. Alan adı kısa çizgiyle başlayamaz veya bitemez.",
            "sendingToYourself": "Kendinize coin gönderemezsiniz",
            "zeroCoins": "Gönderim tutarı sıfır olamaz",
            "zeroCoinsAlert": "Sıfır tutarında bir transfer yapmaya çalışıyorsunuz",
            "notEnoughCoins": "Bakiyeniz yetersiz",
            "addressIsForTestnet": "Bu adres test ağına ait",
            "addressCantReceive": "Bu adres coin alamaz",
            "addressIsNotActive": "Bu cüzdanın işlem geçmişi yok",
            "addressIsNotActiveDescription": "Bu cüzdan adresinden henüz işlem yapılmamış",
            "invalidTransaction": "Geçersiz işlem",
            "invalidTransactionMessage": "İşlem bilgilerini kontrol edin",
            "memoRequired": "Varlıklarınızı kaybetmemek için bir not (memo) veya etiket (tag) ekleyin",
            "holdersMemoRequired": "Yorum/MEMO",
            "memoChange": "Notu veya etiketi “{{memo}}” olarak değiştir",
            "statusUnknown": "İşlem durumu bilinmiyor. İki kez ödeme yapmamak için tekrar denemeden önce cüzdan geçmişinizi kontrol edin.",
            "gaslessFailed": "İşlem gönderilemedi",
            "gaslessFailedMessage": "Tekrar deneyin veya destek ekibiyle iletişime geçin",
            "gaslessFailedEstimate": "Ücretler hesaplanamadı. Daha sonra tekrar deneyin veya destek ekibiyle iletişime geçin.",
            "gaslessCooldown": "Gas ücretini yalnızca birkaç dakikada bir token ile ödeyebilirsiniz. Lütfen bekleyin veya işlem ücretini GRAM ile ödeyin.",
            "gaslessCooldownTitle": "Sonraki işlem için birkaç dakika bekleyin",
            "gaslessCooldownWait": "Bekleyeceğim",
            "gaslessCooldownPayTon": "Gas ücretini GRAM ile öde",
            "gaslessNotEnoughFunds": "Bakiye yetersiz",
            "gaslessNotEnoughFundsMessage": "Ücreti token ile ödediğinizde transfer tutarı ve ücretin toplamı bakiyenizi aşıyor. Daha düşük bir tutar gönderin veya destek ekibiyle iletişime geçin.",
            "gaslessTryLater": "Daha sonra tekrar deneyin",
            "gaslessTryLaterMessage": "Daha sonra tekrar deneyebilir veya destek ekibiyle iletişime geçebilirsiniz",
            "gaslessNotEnoughCoins": "Gönderim için {{fee}} ücret gerekiyor. Eksik tutar: {{missing}}",
            "notEnoughJettons": "{{symbol}} bakiyesi yetersiz",
            "jettonChange": "Alıcı yalnızca {{symbol}} transferlerini kabul ediyor. Alıcıyı veya transferin para birimini değiştirin.",
            "ledgerErrorConnectionTitle": "Ledger bağlı değil",
            "ledgerErrorConnectionMessage": "Ledger cihazınızı bağlayıp tekrar deneyin",
            "notEnoughGasTitle": "Gas ücretini ödemek için yeterli GRAM yok",
            "notEnoughGasMessage": "Cüzdanınıza GRAM yükleyip tekrar deneyin. En az {{diff}} GRAM daha gerekiyor."
        },
        "changeJetton": "{{symbol}} kullan",
        "sendAll": "Maks.",
        "scanQR": "QR kodu tara",
        "sendTo": "Alıcı",
        "fee": "Blok zinciri ücreti: {{fee}}",
        "feeEmpty": "Ücretler daha sonra hesaplanacak",
        "feeTitle": "Blok zinciri ücretleri",
        "feeTotalTitle": "Toplam blok zinciri ücreti",
        "purpose": "İşlemin amacı",
        "comment": "Mesaj (isteğe bağlı)",
        "commentDescription": "Bu mesaj blok zincirinde herkes tarafından görülebilir",
        "commentRequired": "Göndermeden önce notu veya etiketi kontrol edin",
        "commentLabel": "Mesaj",
        "checkComment": "Göndermeden önce kontrol edin",
        "confirmTitle": "İşlemi onayla",
        "confirmManyTitle": "{{count}} işlemi onayla",
        "unknown": "Bilinmeyen işlem",
        "moreDetails": "Ayrıntılar",
        "gasFee": "Gas ücreti",
        "contact": "Kişilerinizde kayıtlı",
        "firstTime": "İlk kez gönderiyorsunuz",
        "requestsToSign": "{{app}} imzanızı istiyor",
        "smartContract": "Akıllı sözleşme işlemi",
        "txsSummary": "Toplam",
        "txsTotal": "Toplam tutar",
        "gasDetails": "Gas ücreti ayrıntıları",
        "jettonGas": "Token gönderimi için gas ücreti",
        "unusualJettonsGas": "Gas ücreti normalden yüksek",
        "unusualJettonsGasTitle": "Token gönderme ücreti {{amount}} GRAM",
        "unusualJettonsGasMessage": "Token işlem ücreti (gas) normalden yüksek",
        "addressNotActive": "Bu cüzdandan daha önce gönderim yapılmamış",
        "wrongJettonTitle": "Yanlış token",
        "wrongJettonMessage": "Cüzdanınızda olmayan bir tokenı göndermeye çalışıyorsunuz",
        "notEnoughJettonsTitle": "Yeterli token yok",
        "notEnoughJettonsMessage": "Bakiyenizden daha fazla token göndermeye çalışıyorsunuz",
        "aboutFees": "Ücretler hakkında",
        "aboutFeesDescription": "Blok zincirindeki işlem ücretleri ağ yoğunluğuna, işlemin boyutuna, gas fiyatına ve blok zinciri ayarlarına bağlıdır. İşlem talebi arttıkça veya işlemin boyutu (mesaj ya da yorum) büyüdükçe ücretler yükselir.",
        "gaslessTransferSwitch": "Gas ücretini {{symbol}} ile öde",
        "solana": {
            "error": {
                "title": "Solana işlem hatası",
                "networkRequestFailed": "Ağ hatası. Daha sonra tekrar deneyin veya destek ekibiyle iletişime geçin.",
                "connectionTimeout": "Bağlantı zaman aşımına uğradı. Daha sonra tekrar deneyin veya destek ekibiyle iletişime geçin.",
                "connectionRefused": "Bağlantı reddedildi. Daha sonra tekrar deneyin veya destek ekibiyle iletişime geçin.",
                "connectionReset": "Bağlantı sıfırlandı. Daha sonra tekrar deneyin veya destek ekibiyle iletişime geçin.",
                "insufficientLamports": "SOL bakiyesi yetersiz",
                "insufficientLamportsWithAmount": "SOL bakiyesi yetersiz. Eksik tutar: {{amount}}",
                "insufficientTokenFunds": "Token bakiyesi yetersiz",
                "rateLimited": "Talep şu anda çok yüksek. Daha sonra tekrar deneyin veya destek ekibiyle iletişime geçin.",
                "signingFailed": "İşlem imzalanamadı",
                "insufficientFundsForRentTitle": "Bakiye alt sınırın altında",
                "insufficientFundsForRent": "{{address}} adresine göndermek için yeterli SOL yok. Tahmini minimum bakiye: {{amount}}",
                "blockhashExpired": "İşlemin süresi doldu. Tekrar deneyin.",
                "accountNotFound": "Alıcı hesabı bulunamadı",
                "accountNotInitialized": "Alıcı hesabı henüz blok zincirinde başlatılmadı",
                "insufficientFundsForFee": "İşlem ücreti için yeterli SOL yok",
                "customProgramError": "Program hatası (kod: {{code}})",
                "transactionTooLarge": "İşlem boyutu çok büyük",
                "duplicateTransaction": "Bu işlem daha önce gerçekleştirildi",
                "simulationFailed": "İşlem simülasyonu başarısız oldu",
                "unknownError": "Bilinmeyen bir hata oluştu"
            }
        }
    },
    "auth": {
        "phoneVerify": "Telefonu doğrula",
        "phoneNumber": "Telefon numarası",
        "phoneTitle": "Numaranız",
        "phoneSubtitle": "Numaranızı doğrulamak için\nbir doğrulama kodu göndereceğiz.",
        "codeTitle": "Kodu girin",
        "codeSubtitle": "Doğrulama kodu şu numaraya gönderildi: ",
        "codeHint": "Kod",
        "title": "{{name}} uygulamasına giriş yap",
        "message": "{{wallet}} cüzdan hesabınıza bağlanmak istiyor",
        "hint": "Uygulamaya para aktarılmayacak ve uygulama coinlerinize erişemeyecek.",
        "action": "İzin ver",
        "expired": "Bu kimlik doğrulama isteğinin süresi doldu",
        "failed": "Kimlik doğrulanamadı",
        "completed": "Bu kimlik doğrulama isteği zaten tamamlandı",
        "authorized": "Yetkilendirme isteği onaylandı",
        "authorizedDescription": "Uygulamaya dönebilirsiniz.",
        "noExtensions": "Henüz eklenti yok",
        "noApps": "Henüz bağlı uygulama yok",
        "name": "Bağlı uygulamalar",
        "yourWallet": "Cüzdanınız",
        "revoke": {
            "title": "Erişimi iptal etmek istediğinizden emin misiniz?",
            "message": "Cüzdanınızla uygulama arasındaki bağlantı kesilecek. İstediğiniz zaman yeniden bağlanmayı deneyebilirsiniz.",
            "action": "Erişimi iptal et"
        },
        "apps": {
            "title": "Güvenilen uygulamalar",
            "delete": {
                "title": "Bu eklenti silinsin mi?",
                "message": "Cüzdanınızla eklenti arasındaki bağlantı kesilecek. İstediğiniz zaman yeniden bağlanmayı deneyebilirsiniz."
            },
            "description": "Yetki verdiğiniz uygulama ve eklentiler burada görünür. İstediğiniz zaman her birinin erişimini iptal edebilirsiniz.",
            "installExtension": "Bu uygulamanın eklentisini yükleyip açın",
            "moreWallets": "Diğer cüzdanlar ({{count}})",
            "connectionSecureDescription": "Uygulamaya para aktarılmayacak ve uygulama coinlerinize erişemeyecek",
            "invalidManifest": "Uygulama bildirim dosyasında hata",
            "invalidManifestDescription": "Bu uygulama cüzdanınıza bağlanamadı. Uygulamanın destek ekibiyle iletişime geçin.",
            "authorized": "{{name}} cüzdanınıza bağlandı"
        },
        "consent": "“Devam et”e dokunarak şu belgeleri kabul etmiş olursunuz:"
    },
    "install": {
        "title": "Bağlantı isteği",
        "message": "<strong>{{name}}</strong> hesabınıza bağlanmak istiyor",
        "action": "Yükle"
    },
    "sign": {
        "title": "İmza isteği",
        "message": "Bir mesajı imzalamanız istendi",
        "hint": "Uygulamaya para aktarılmaz ve uygulamanın coinlerinize erişmesine izin verilmez.",
        "action": "İmzala",
        "binary": "İkili veri içeren mesaj",
        "binaryData": "İkili veri",
        "cellSchema": "Hücre şeması",
        "cellData": "Hücre verileri"
    },
    "migrate": {
        "title": "Eski cüzdanları taşı",
        "subtitle": "Artık kullanılmayan cüzdanlarınız varsa eski adreslerinizdeki tüm varlıkları otomatik olarak taşıyabilirsiniz.",
        "inProgress": "Eski cüzdanlar taşınıyor…",
        "transfer": "{{address}} adresinden coinler aktarılıyor",
        "check": "Adres kontrol ediliyor: {{address}}",
        "keyStoreTitle": "Yeni güvenlik yöntemine geçiş",
        "keyStoreSubtitle": "Anahtarlarınızı güvende tutmak için koruma yöntemimizi güncelledik. Anahtarlarınızı yeni ve güvenli bir depolama alanına taşımak için izniniz gerekiyor.",
        "failed": "Taşıma başarısız oldu"
    },
    "qr": {
        "title": "Kamerayı QR koduna doğrultun",
        "requestingPermission": "Kamera izni isteniyor…",
        "noPermission": "QR kodlarını taramak için kameraya erişim izni verin",
        "requestPermission": "Ayarları aç",
        "failedToReadFromImage": "Görseldeki QR kodu okunamadı",
        "galleryPermissionTitle": "İzin gerekiyor",
        "galleryPermissionMessage": "Fotoğraflarınızdaki QR kodlarını tarayabilmek için uygulamanın galerinize erişmesi gerekiyor"
    },
    "products": {
        "addNew": "Yeni ürün ekle",
        "tonConnect": {
            "errors": {
                "connection": "Bağlantı hatası",
                "invalidKey": "Geçersiz dApp anahtarı",
                "invalidSession": "Geçersiz oturum",
                "invalidTestnetFlag": "Geçersiz ağ",
                "alreadyCompleted": "İstek zaten tamamlandı",
                "unknown": "Bilinmeyen hata. Tekrar deneyin veya destek ekibiyle iletişime geçin."
            },
            "successAuth": "Bağlandı"
        },
        "savings": "Birikimler",
        "accounts": "Tokenlar",
        "services": "Eklentiler",
        "oldWallets": {
            "title": "Eski cüzdanlar",
            "subtitle": "Eski cüzdanları taşımak için dokunun"
        },
        "transactionRequest": {
            "title": "İşlem isteği alındı",
            "subtitle": "İsteği görmek için dokunun",
            "groupTitle": "İşlem istekleri",
            "wrongNetwork": "Yanlış ağ",
            "wrongFrom": "Yanlış gönderen",
            "invalidFrom": "Gönderen adresi geçersiz",
            "noConnection": "Uygulama bağlı değil",
            "expired": "İsteğin süresi doldu",
            "invalidRequest": "Geçersiz istek",
            "failedToReport": "İşlem gönderildi ancak Tonhub bunu uygulamaya bildiremedi.",
            "failedToReportCanceled": "Tonhub sonucu uygulamaya bildiremedi."
        },
        "signatureRequest": {
            "title": "İmza istendi",
            "subtitle": "İsteği görmek için dokunun"
        },
        "staking": {
            "stakedUsde": "Stake edilen USDe",
            "earnings": "Kazanç",
            "title": "Gram (eski adıyla TON) staking",
            "usdeTitle": "USDe staking",
            "balance": "Staking bakiyesi",
            "subtitle": {
                "join": "{{tokenName}} ile %{{apy}} oranına kadar kazanın",
                "joined": "%{{apy}} oranına kadar kazanın",
                "rewards": "Tahmini faiz",
                "apy": "Yatırılan tutarın APY’si: ~13,3",
                "devPromo": "Test coinlerinizi artırın"
            },
            "pools": {
                "title": "Staking havuzları",
                "active": "Aktif",
                "best": "En iyi",
                "alternatives": "Alternatif",
                "private": "Özel havuzlar",
                "restrictedTitle": "Havuza erişim kısıtlı",
                "restrictedMessage": "Bu staking havuzu yalnızca Whales Club üyelerine açıktır",
                "viewClub": "Whales Club’ı görüntüle",
                "nominators": "Nominatörler",
                "nominatorsDescription": "Herkese açık",
                "club": "Kulüp",
                "clubDescription": "Whales Club üyelerine özel",
                "team": "Ekip",
                "teamDescription": "Ton Whales ekibi ve Whales Club sıralamasındaki ilk 15 üye için",
                "joinClub": "Katıl",
                "joinTeam": "Katıl",
                "clubBanner": "Kulübümüze katılın",
                "clubBannerLearnMore": "Kulübümüz hakkında bilgi edinin",
                "clubBannerDescription": "Whales Club üyelerimize özel",
                "teamBanner": "Ekibimize katılın",
                "teamBannerLearnMore": "Ekibimiz hakkında bilgi edinin",
                "teamBannerDescription": "Ekibimiz ve Whales Club sıralamasındaki ilk 15 üye için",
                "epnPartners": "ePN Partners",
                "epnPartnersDescription": "200.000’den fazla web yöneticisine katılın",
                "moreAboutEPN": "Bilgi",
                "lockups": "Kilitli varlık havuzu",
                "lockupsDescription": "Yüksek miktarda kilitli TON tutanların ek gelir elde etmesini sağlar",
                "tonkeeper": "Tonkeeper",
                "tonkeeperDescription": "TON için kullanımı kolay mobil cüzdan",
                "liquid": "Likit staking",
                "liquidDescription": "GRAM stake edin, karşılığında wsTON alın",
                "rateTitle": "Dönüşüm oranı",
                "liquidUsde": "USDe likit staking",
                "liquidUsdeDescription": "USDe stake edin, karşılığında tsUSDe alın",
                "ethenaPoints": "Daha fazla ödül kazanın",
                "ethenaPointsDescription": "Staking ödüllerinizi artırmak için doğrulamayı tamamlayın"
            },
            "transfer": {
                "stakingWarning": "İstediğiniz zaman dilediğiniz tutarla staking başlatabilir veya mevcut tutarı artırabilirsiniz. Minimum tutar: {{minAmount}}",
                "depositStakeTitle": "Staking",
                "depositStakeConfirmTitle": "Staking işlemini onayla",
                "withdrawStakeTitle": "Çekim talebi",
                "withdrawStakeConfirmTitle": "Çekimi onayla",
                "topUpTitle": "Bakiye yükle",
                "topUpConfirmTitle": "Yüklemeyi onayla",
                "notEnoughStaked": "Stake ettiğiniz coin miktarı yetersiz",
                "confirmWithdraw": "Çekim talebi oluştur",
                "confirmWithdrawReady": "Şimdi çek",
                "restrictedTitle": "Bu staking havuzuna erişim kısıtlı",
                "restrictedMessage": "Cüzdan adresiniz izin listesinde değilse varlıklarınız staking işlemine katılmaz. Siz çekene kadar havuz bakiyesinde kalır.",
                "notEnoughCoinsFee": "Cüzdanınızda ücreti ödemek için yeterli GRAM yok. Staking bakiyenizde değil, ana bakiyenizde {{amount}} GRAM’dan fazla olması gerekir.",
                "notEnoughCoins": "Staking bakiyenizi artırmak için cüzdanınızda yeterli bakiye yok",
                "ledgerSignText": "Staking: {{action}}"
            },
            "nextCycle": "Sonraki dönem",
            "cycleNote": "Tüm işlemler dönem sonunda geçerli olur",
            "cycleNoteWithdraw": "Talebiniz dönem bittikten sonra işleme alınacak. Çekimi tekrar onaylamanız gerekecek.",
            "buttonTitle": "stake et",
            "balanceTitle": "Staking bakiyesi",
            "actions": {
                "deposit": "Para yatır",
                "top_up": "Bakiye yükle",
                "withdraw": "Para çek",
                "calc": "Hesapla",
                "swap": "Anında takas et"
            },
            "join": {
                "title": "TON doğrulayıcısı olun",
                "message": "Staking tüm TON ekosistemine katkı sağlar. Ağın güvenliğine yardımcı olurken ödül kazanabilirsiniz.",
                "buttonTitle": "Kazanmaya başla",
                "moreAbout": "Ton Whales staking havuzu hakkında",
                "earn": "En fazla",
                "onYourTons": "GRAM bakiyeniz üzerinden",
                "apy": "%13,3",
                "yearly": "APY",
                "cycle": "Her 36 saatte bir staking ödülü alın",
                "ownership": "Stake ettiğiniz GRAM size ait olmaya devam eder",
                "withdraw": "İstediğiniz zaman para çekin veya yatırın",
                "successTitle": "{{amount}} GRAM stake edildi",
                "successEtimation": "Tahmini yıllık kazancınız {{amount}} GRAM (${{price}}).",
                "successNote": "Stake ettiğiniz GRAM bir sonraki dönem başladığında etkinleşecek."
            },
            "pool": {
                "balance": "Toplam stake miktarı",
                "members": "Nominatörler",
                "profitability": "Getiri oranı"
            },
            "empty": {
                "message": "Henüz işleminiz yok"
            },
            "pending": "bekliyor",
            "withdrawStatus": {
                "pending": "Çekim beklemede",
                "ready": "Çekime hazır",
                "withdrawNow": "Şimdi çekmek için dokunun"
            },
            "depositStatus": {
                "pending": "Yatırma işlemi beklemede"
            },
            "withdraw": "Para çek",
            "sync": "Staking verileri indiriliyor",
            "unstake": {
                "title": "Çekim talebi oluşturmak istediğinizden emin misiniz?",
                "message": "Çekim talebi oluşturursanız bekleyen tüm yatırma işlemlerindeki tutarlar da iade edilir."
            },
            "unstakeLiquid": {
                "title": "wsTON bakiyenizi çekin",
                "message": "Dönem sonunda paranızı doğrudan çekebilirsiniz. wsTON varlıklarınızı anında GRAM ile takas etmek için: "
            },
            "unstakeLiquidUsde": {
                "title": "tsUSDe bakiyenizi çekin",
                "message": "Kilit süresi bitince (ilk çekim talebinden 7 gün sonra) paranızı doğrudan çekebilir veya tsUSDe varlığınızı anında USDe ile takas edebilirsiniz. Takas platformu: "
            },
            "learnMore": "Bilgi",
            "moreInfo": "Daha fazla bilgi",
            "calc": {
                "yearly": "Yıllık ödüller",
                "monthly": "Aylık ödüller",
                "daily": "Günlük ödüller",
                "note": "Tüm ücretler hesaba katılmıştır",
                "text": "Kazanç hesaplayıcı",
                "yearlyTopUp": "Yükleme sonrası kâr",
                "yearlyTotal": "Bir yıllık toplam ödül",
                "yearlyCurrent": "Mevcut yıllık kâr",
                "topUpTitle": "Yıllık ödülleriniz",
                "goToTopUp": "Bakiye yüklemeye git"
            },
            "info": {
                "rate": "%13,3’e kadar",
                "rateTitle": "APY",
                "frequency": "Her 36 saatte bir",
                "frequencyTitle": "Ödül sıklığı",
                "minDeposit": "Minimum yatırma tutarı",
                "poolFee": "%3,3",
                "poolFeeTitle": "Havuz ücreti",
                "depositFee": "Yatırma ücreti",
                "withdrawFee": "Çekim ücreti",
                "withdrawRequestFee": "Çekim talebi ücreti",
                "withdrawCompleteFee": "Çekimi tamamlama talebi ücreti",
                "depositFeeDescription": "GRAM yatırma ücreti. Kullanılmayan tutar cüzdanınıza iade edilir.",
                "withdrawFeeDescription": "Çekim işlem ücretlerini karşılamak için gönderilmesi gereken GRAM miktarı. Kullanılmayan tutar cüzdanınıza iade edilir.",
                "withdrawCompleteDescription": "Çekimi tamamlama ücretlerini karşılamak için gönderilmesi gereken GRAM miktarı. Kullanılmayan tutar cüzdanınıza iade edilir.",
                "blockchainFee": "Blok zinciri ücreti",
                "cooldownTitle": "Hızlı işlem süresi",
                "cooldownActive": "Aktif",
                "cooldownInactive": "Aktif değil",
                "cooldownDescription": "Bu süre içinde tüm işlemler anında gerçekleşir",
                "cooldownAlert": "Her staking döneminin başında hızlı işlem süresi vardır. Bu süre içinde dönem sonunu beklemeden anında para çekebilir veya yatırabilirsiniz. Çekim için ikinci bir işlem göndermenize gerek kalmaz, böylece çekim ücreti yarıya iner. İki havuzda da hızlı işlem süresi devam ediyorsa dönem kazancınızı kaybetmeden havuzlar arasında para aktarabilirsiniz.",
                "lockedAlert": "Staking dönemi devam ederken çekim ve yatırma işlemleri beklemede kalır. Tüm işlemler dönem sonunda geçerli olur."
            },
            "minAmountWarning": "Minimum tutar {{minAmount}} GRAM",
            "tryAgainLater": "Lütfen daha sonra tekrar deneyin",
            "banner": {
                "estimatedEarnings": "Tahmini yıllık kazancınız {{amount}} GRAM ({{price}}) azalacak",
                "estimatedEarningsDev": "Tahmini yıllık kazancınız azalacak",
                "message": "Staking işleminden çıkmak istediğinizden emin misiniz?"
            },
            "activePools": "Aktif havuzlar",
            "analytics": {
                "operations": "İşlemler",
                "operationsDescription": "Para yatırma ve çekme",
                "analyticsTitle": "Analizler",
                "analyticsSubtitle": "Toplam kâr",
                "labels": {
                    "week": "1H",
                    "month": "1A",
                    "year": "1Y",
                    "allTime": "Tümü"
                }
            }
        },
        "holders": {
            "title": "Banka hesabı",
            "loadingLongerTitle": "Bağlantı sorunları",
            "loadingLonger": "İnternet bağlantınızı kontrol edip sayfayı yeniden yükleyin. Sorun devam ederse destek ekibiyle iletişime geçin.",
            "accounts": {
                "title": "Harcamalar",
                "prepaidTitle": "Ön ödemeli kartlar",
                "account": "Hesap",
                "basicAccount": "Harcama hesabı",
                "proAccount": "Pro hesap",
                "noCards": "Kart yok",
                "prepaidCard": "Tonhub Ön Ödemeli *{{lastFourDigits}}",
                "prepaidCardDescription": "Günlük kullanım için yeniden yüklenebilir kart",
                "hiddenCards": "Gizli kartlar",
                "hiddenAccounts": "Gizli hesaplar",
                "primaryName": "Ana hesap",
                "paymentName": "Harcama hesabı {{accountIndex}}",
                "vestingName": "Emanet hesabı {{accountIndex}}",
                "vestingPrimaryName": "Emanet hesabı",
                "topUp": "Hesaba para yatır",
                "addNew": "Yeni hesap ekle",
                "network": "{{networkName}} ağı"
            },
            "physicalCard": {
                "supportMessage": "Merhaba, fiziksel Holders kartımın teslimatıyla ilgili bir sorum var."
            },
            "pageTitles": {
                "general": "Tonhub kartları",
                "card": "Tonhub kartı",
                "cardDetails": "Kart bilgileri",
                "cardCredentials": "Kart bilgileri",
                "cardLimits": "{{cardNumber}} numaralı kartın limitleri",
                "cardLimitsDefault": "Kart limitleri",
                "cardDeposit": "GRAM yükle",
                "transfer": "Transfer",
                "cardSmartContract": "Kartın akıllı sözleşmesi",
                "setUpCard": "Kartı ayarla",
                "pin": "PIN’i değiştir"
            },
            "card": {
                "card": "Kart",
                "cards": "Holders kartları",
                "title": "Tonhub kartı {{cardNumber}}",
                "defaultSubtitle": "Kartınızla her yerde USDT veya GRAM ile ödeme yapın",
                "defaultTitle": "Tonhub kartı",
                "eurSubtitle": "Tonhub EUR",
                "type": {
                    "physical": "Fiziksel kart",
                    "virtual": "Sanal"
                },
                "notifications": {
                    "type": {
                        "card_ready": "Kart etkinleştirildi",
                        "deposit": "Karta yükleme",
                        "charge": "Ödeme",
                        "charge_failed": "Ödeme",
                        "limits_change": {
                            "pending": "Limitler değiştiriliyor",
                            "completed": "Limitler değiştirildi"
                        },
                        "card_withdraw": "Cüzdana transfer",
                        "contract_closed": "Sözleşme kapatıldı",
                        "card_block": "Kart bloke edildi",
                        "card_freeze": "Kart donduruldu",
                        "card_unfreeze": "Kartın dondurulması kaldırıldı",
                        "card_paid": "Banka kartı çıkarma"
                    },
                    "category": {
                        "deposit": "Bakiye yükle",
                        "card_withdraw": "Transfer",
                        "charge": "Alışverişler",
                        "charge_failed": "Alışverişler",
                        "other": "Diğer"
                    },
                    "status": {
                        "charge_failed": {
                            "limit": {
                                "onetime": "Başarısız (işlem başına limit aşıldı)",
                                "daily": "Başarısız (günlük limit aşıldı)",
                                "monthly": "Başarısız (aylık limit aşıldı)"
                            },
                            "failed": "Başarısız"
                        },
                        "completed": "Tamamlandı"
                    }
                }
            },
            "confirm": {
                "title": "Bu ekranı kapatmak istediğinizden emin misiniz?",
                "message": "Tüm değişiklikleriniz silinecek"
            },
            "enroll": {
                "poweredBy": "TON altyapısıyla, Holders desteğiyle",
                "description_1": "Akıllı sözleşmeyi yalnızca siz yönetirsiniz",
                "description_2": "Paranıza sizden başka kimse erişemez",
                "description_3": "Paranızın gerçek sahibi sizsiniz",
                "moreInfo": "Holders hakkında daha fazla bilgi",
                "buttonSub": "Kimlik doğrulama (KYC) ve kart çıkarma yaklaşık 5 dakika sürer",
                "failed": {
                    "title": "Yetkilendirme başarısız oldu",
                    "noAppData": "Uygulama verisi yok",
                    "noDomainKey": "Alan adı anahtarı yok",
                    "createDomainKey": "Alan adı anahtarı oluşturulurken",
                    "fetchToken": "Token alınırken",
                    "createSignature": "İmza oluşturulurken"
                },
                "ledger": {
                    "confirmTitle": "Ledger ile devam et",
                    "confirmMessage": "Yetkilendirmeyi imzalayın ve cüzdan adresini doğrulayın"
                }
            },
            "otpBanner": {
                "title": "Yeni ödeme isteği",
                "accept": "Kabul et",
                "decline": "Reddet",
                "expired": "Süresi doldu"
            },
            "banner": {
                "fewMore": "Sadece birkaç adım kaldı",
                "ready": "Doğrulama tamamlandı! Kartınız hazır!",
                "readyAction": "Şimdi al",
                "emailAction": "E-posta adresinizi doğrulayın",
                "kycAction": "Kimliğinizi doğrulayın",
                "failedAction": "Doğrulama başarısız oldu",
                "dogsTitle": "Artık DOGS destekleniyor",
                "dogsSubtitle": "Kartınıza kolayca DOGS yükleyin"
            },
            "dogsbanner": {
                "subtitle": "Kartınızı DOGS ile kişiselleştirin ve ek özelliklerle dünyanın her yerinde ödeme yapın.",
                "action": "Kartınızı kişiselleştirin"
            },
            "transaction": {
                "type": {
                    "cardReady": "Kart etkinleştirildi",
                    "accountReady": "Hesap etkinleştirildi",
                    "deposit": "Hesaba para yatırma",
                    "prepaidTopUp": "Ön ödemeli karta yükleme",
                    "payment": "Ödeme",
                    "decline": "Ret",
                    "refund": "İade",
                    "limitsChanging": "Limitler değiştiriliyor",
                    "limitsChanged": "Limitler değiştirildi",
                    "cardWithdraw": "Cüzdana transfer",
                    "contractClosed": "Sözleşme kapatıldı",
                    "cardBlock": "Kart bloke edildi",
                    "cardFreeze": "Kart donduruldu",
                    "cardUnfreeze": "Kartın dondurulması kaldırıldı",
                    "cardPaid": "Banka kartı çıkarma",
                    "unknown": "Bilinmiyor"
                },
                "rejectReason": {
                    "approve": "Geçerli değil",
                    "generic": "Bir sorun oluştu. Tekrar deneyin. Sorun devam ederse destek ekibiyle iletişime geçin.",
                    "fraud_or_ban": "Bir sorun oluştu. Tekrar deneyin. Sorun devam ederse destek ekibiyle iletişime geçin.",
                    "not_able_to_trace_back_to_original_transaction": "Bir sorun oluştu. Tekrar deneyin. Sorun devam ederse destek ekibiyle iletişime geçin.",
                    "do_not_honour": "Bu iş yeri için işlem yapamıyoruz.",
                    "card_not_effective": "Kartınız bloke olduğu için işlem reddedildi. Devam etmek için mobil uygulamadan kartın blokesini kaldırın veya destek ekibiyle iletişime geçin.",
                    "expired_card": "Kartınızın süresi doldu. Mobil uygulamadan yeni kart sipariş edin.",
                    "incorrect_pin": "PIN’inizle ilgili bir sorun var. Bilgileri kontrol edip tekrar deneyin. Sorun devam ederse destek ekibiyle iletişime geçin.",
                    "cvc2_or_cvv2_incorrect": "CVV yanlış. Kartınızın arkasındaki üç haneli kodu kontrol edip tekrar deneyin.",
                    "incorrect_expiry_date": "Girdiğiniz son kullanma tarihi yanlış. Tarihi kartınızdan veya mobil uygulamadan kontrol edip tekrar deneyin.",
                    "invalid_card_number": "Girdiğiniz kart numarası yanlış. Numarayı kartınızdan veya mobil uygulamadan kontrol edip tekrar deneyin.",
                    "blocked_merchant_country_code": "Kartınız bu ülkede kullanılamıyor.",
                    "insufficient_funds": "Hesabınızda bu işlem için yeterli bakiye yok. Hesabınıza para yatırıp tekrar deneyin.",
                    "exceeds_contactless_payments_daily_limit": "Günlük harcama limitiniz aşıldığı için işlem reddedildi. Destek ekibiyle iletişime geçin veya yarın tekrar deneyin.",
                    "exceeds_contactless_payments_monthly_limit": "Aylık harcama limitiniz aşıldığı için işlem reddedildi. Destek ekibiyle iletişime geçin veya daha sonra tekrar deneyin.",
                    "exceeds_contactless_payments_transaction_limit": "İşlem başına izin verilen en yüksek tutar aşıldığı için işlem reddedildi. Destek ekibiyle iletişime geçin.",
                    "exceeds_contactless_payments_weekly_limit": "Haftalık harcama limitiniz aşıldığı için işlem reddedildi. Destek ekibiyle iletişime geçin veya daha sonra tekrar deneyin.",
                    "exceeds_daily_overall_limit": "Kartınızın günlük harcama limiti aşıldığı için işlem reddedildi. Destek ekibiyle iletişime geçin veya yarın tekrar deneyin.",
                    "exceeds_internet_purchase_payments_daily_limit": "Günlük internet işlemi limitiniz aşıldığı için işlem reddedildi. Destek ekibiyle iletişime geçin veya yarın tekrar deneyin.",
                    "exceeds_internet_purchase_payments_monthly_limit": "Aylık internet işlemi limitiniz aşıldığı için işlem reddedildi. Destek ekibiyle iletişime geçin veya daha sonra tekrar deneyin.",
                    "exceeds_internet_purchase_payments_transaction_limit": "İşlem başına izin verilen en yüksek tutar aşıldığı için işlem reddedildi. Destek ekibiyle iletişime geçin.",
                    "exceeds_internet_purchase_payments_weekly_limit": "Haftalık internet işlemi limitiniz aşıldığı için işlem reddedildi. Destek ekibiyle iletişime geçin veya daha sonra tekrar deneyin.",
                    "exceeds_monthly_overall_limit": "Kartınızın aylık harcama limiti aşıldığı için işlem reddedildi. Destek ekibiyle iletişime geçin veya daha sonra tekrar deneyin.",
                    "exceeds_purchases_daily_limit": "Kartınızın günlük harcama limiti aşıldığı için işlem reddedildi. Destek ekibiyle iletişime geçin veya yarın tekrar deneyin.",
                    "exceeds_purchases_monthly_limit": "Kartınızın aylık harcama limiti aşıldığı için işlem reddedildi. Destek ekibiyle iletişime geçin veya daha sonra tekrar deneyin.",
                    "exceeds_purchases_transaction_limit": "İşlem başına izin verilen en yüksek tutar aşıldığı için işlem reddedildi. Destek ekibiyle iletişime geçin.",
                    "exceeds_purchases_weekly_limit": "Kartınızın haftalık harcama limiti aşıldığı için işlem reddedildi. Destek ekibiyle iletişime geçin veya daha sonra tekrar deneyin.",
                    "exceeds_settlement_risk_limit": "İşlem başına izin verilen en yüksek tutar aşıldığı için işlem reddedildi. Destek ekibiyle iletişime geçin.",
                    "exceeds_weekly_overall_limit": "Kartınızın haftalık harcama limiti aşıldığı için işlem reddedildi. Destek ekibiyle iletişime geçin veya daha sonra tekrar deneyin.",
                    "exceeds_withdrawal_amount_limit": "Kartınızın nakit çekim limiti aşıldığı için işlem reddedildi. Destek ekibiyle iletişime geçin.",
                    "exceeds_withdrawal_maximum_limit": "Kartınızın nakit çekim limiti aşıldığı için işlem reddedildi. Destek ekibiyle iletişime geçin.",
                    "exceeds_withdrawal_minimum_limit": "İşlem tutarı hatalı",
                    "exceeds_withdrawals_daily_limit": "Kartınızın günlük nakit çekim limiti aşıldığı için işlem reddedildi. Destek ekibiyle iletişime geçin veya yarın tekrar deneyin.",
                    "exceeds_withdrawals_monthly_limit": "Kartınızın aylık nakit çekim limiti aşıldığı için işlem reddedildi. Destek ekibiyle iletişime geçin veya daha sonra tekrar deneyin.",
                    "exceeds_withdrawals_transaction_limit": "Kartın nakit çekim limiti aşıldığı için işlem reddedildi. Destek ekibiyle iletişime geçin veya yarın tekrar deneyin.",
                    "exceeds_withdrawals_weekly_limit": "Kartınızın haftalık nakit çekim limiti aşıldığı için işlem reddedildi. Destek ekibiyle iletişime geçin veya daha sonra tekrar deneyin.",
                    "transaction_not_permitted_to_card_holder": "Bu işlem türü desteklenmiyor. İş yeriyle iletişime geçin.",
                    "blocked_merchant_category_code": "Bu iş yeri için işlem yapamıyoruz.",
                    "blocked_merchant_id": "Bu iş yeri için işlem yapamıyoruz.",
                    "blocked_merchant_name": "Bu iş yeri için işlem yapamıyoruz.",
                    "blocked_terminal_id": "Bir sorun oluştu. Tekrar deneyin. Sorun devam ederse destek ekibiyle iletişime geçin.",
                    "no_card_record": "Bir sorun oluştu. Tekrar deneyin. Sorun devam ederse destek ekibiyle iletişime geçin.",
                    "suspected_fraud": "Bir sorun oluştu. Tekrar deneyin. Sorun devam ederse destek ekibiyle iletişime geçin.",
                    "token_not_effective": "Bir sorun oluştu. Tekrar deneyin. Sorun devam ederse destek ekibiyle iletişime geçin.",
                    "client_system_malfunction": "Bir sorun oluştu. Tekrar deneyin. Sorun devam ederse destek ekibiyle iletişime geçin.",
                    "system_malfunction": "Bir sorun oluştu. Tekrar deneyin. Sorun devam ederse destek ekibiyle iletişime geçin.",
                    "contactless_payments_switched_off": "Kartınız temassız ödemelere kapalı olduğu için işlem reddedildi. Destek ekibiyle iletişime geçin.",
                    "internet_purchase_payments_switched_off": "Kartınız internet alışverişlerine kapalı olduğu için işlem reddedildi. Destek ekibiyle iletişime geçin.",
                    "withdrawals_switched_off": "Kartınız nakit çekime kapalı olduğu için işlem reddedildi. Destek ekibiyle iletişime geçin.",
                    "purchases_switched_off": "Kartınız alışverişe kapalı olduğu için işlem reddedildi. Destek ekibiyle iletişime geçin.",
                    "advice_acknowledged_no_financial_liability_accepted": "Bu iş yeri için işlem yapamıyoruz.",
                    "merchant_without_3ds": "Bu iş yeri için işlem yapamıyoruz."
                },
                "to": {
                    "single": "Alıcı",
                    "prepaidCard": "Ön ödemeli karta",
                    "wallet": "Cüzdana",
                    "account": "Hesaba"
                },
                "from": {
                    "single": "Gönderen",
                    "prepaidCard": "Ön ödemeli karttan",
                    "wallet": "Cüzdandan",
                    "account": "Hesaptan"
                },
                "category": {
                    "transfers": "Para çekme",
                    "purchase": "Alışveriş",
                    "cash": "Nakit çekimler",
                    "other": "Diğer",
                    "deposit": "Yüklemeler"
                },
                "status": {
                    "failed": "Başarısız",
                    "overOnetimeFailed": "Başarısız (işlem başına limit aşıldı)",
                    "overDailyFailed": "Başarısız (günlük limit aşıldı)",
                    "overMonthlyFailed": "Başarısız (aylık limit aşıldı)",
                    "complete": "Tamamlandı"
                },
                "statsBlock": {
                    "title": "İşlemler",
                    "description": "{{month}} ayındaki harcamalar",
                    "spent": "Harcanan",
                    "in": "{{month}} ayında"
                },
                "list": {
                    "emptyText": "Henüz işlem yok"
                },
                "single": {
                    "report": "Sorun bildir"
                },
                "pendingPopover": {
                    "title": "Bekleyen işlem",
                    "cancelButtonText": "İşlem ayrıntılarını göster",
                    "text": "İşlem blok zincirinde doğrulanıyor. Bu birkaç dakika sürebilir."
                }
            },
            "noDirectDeposit": {
                "warningTitle": "Doğrudan para yatırma desteklenmiyor",
                "alertTitle": "Sözleşmeyi güncelledik",
                "alertDescription": "Yeni bir hesap açıp tüm paranızı ve kartlarınızı bu hesaba aktarın. Yeni hesap daha güvenli ve doğrudan para yatırmayı destekliyor.",
                "buttonTitle": "Yeni hesap aç"
            },
            "dogsInvite": {
                "title": "DOGS kartınızla başlayın",
                "subtitle": "Buradan DOGS kartınızı açabilir ve doğrudan DOGS yükleyebilirsiniz. Hızlı kurulum ve kolay yükleme tek yerde."
            }
        }
    },
    "welcome": {
        "title": "Tonhub",
        "titleDev": "Ton Sandbox Cüzdanı",
        "subtitle": "Basit ve güvenli TON cüzdanı",
        "subtitleDev": "Geliştiriciler için cüzdan",
        "createWallet": "Yeni cüzdan oluştur",
        "importWallet": "Zaten bir cüzdanım var",
        "slogan": "Yeni Tonhub ile tanışın",
        "sloganDev": "Ton Sandbox ile tanışın",
        "slide_1": {
            "title": "Korumalı",
            "subtitle": "Güvenilir akıllı sözleşme, cihaz parolasıyla birlikte Touch ID veya Face ID ve merkeziyetsiz blok zincirinde gerçekleşen tüm işlemler"
        },
        "slide_2": {
            "title": "Üstelik harika bir kripto kartla",
            "subtitle": "Kartınızı hemen sipariş edin. Dakikalar içinde dahili transfer ve alışveriş yapın.\nHepsi benzersiz Tonhub kartıyla"
        },
        "slide_3": {
            "title": "Hızlı",
            "subtitle": "TON’un benzersiz mimarisi sayesinde işlemler saniyeler içinde gerçekleşir"
        }
    },
    "legal": {
        "title": "Yasal bilgiler",
        "subtitle": "Şu belgeleri okudum ve kabul ediyorum:",
        "create": "Yedek oluşturun",
        "createSubtitle": "Kurtarma ifadenizi güvenli bir yerde saklayın ve kimseyle paylaşmayın. Cihazınızı kaybederseniz cüzdanınıza yalnızca bu ifadeyle erişebilirsiniz.",
        "privacyPolicy": "Gizlilik Politikası",
        "termsOfService": "Hizmet Koşulları"
    },
    "create": {
        "addNew": "Yeni cüzdan oluştur",
        "inProgress": "Oluşturuluyor…",
        "backupTitle": "Kurtarma ifadeniz",
        "backupSubtitle": "Bu 24 kelimeyi tam olarak gösterilen sırayla yazın ve gizli bir yerde saklayın.",
        "okSaved": "Tamam, kaydettim",
        "copy": "Panoya kopyala"
    },
    "import": {
        "title": "Kurtarma ifadenizi girin",
        "subtitle": "Cüzdanınıza yeniden erişmek için cüzdanı oluştururken not ettiğiniz 24 gizli kelimeyi girin.",
        "fullSeedPlaceholder": "24 gizli kelimeyi girin",
        "fullSeedPaste": "İsterseniz kelimeler arasında boşluk bırakarak kurtarma ifadesinin tamamını yapıştırın"
    },
    "secure": {
        "title": "Cüzdanınızı koruyun",
        "titleUnprotected": "Cihazınız korunmuyor",
        "subtitle": "Biyometrik doğrulama, transferleri yalnızca sizin onaylamanıza yardımcı olabilir.",
        "subtitleUnprotected": "Varlıklarınızı korumak için cihazınızda ekran kilidi parolası kullanmanızı önemle öneririz.",
        "subtitleNoBiometrics": "Varlıklarınızı korumak için cihazınızda biyometrik doğrulamayı etkinleştirmenizi önemle öneririz. Bu, transferleri yalnızca sizin onaylamanıza yardımcı olur.",
        "messageNoBiometrics": "Varlıklarınızı korumak için cihazınızda biyometrik doğrulamayı etkinleştirmenizi önemle öneririz.",
        "protectFaceID": "Face ID’yi etkinleştir",
        "protectTouchID": "Touch ID’yi etkinleştir",
        "protectBiometrics": "Biyometrik doğrulamayı etkinleştir",
        "protectPasscode": "Cihaz parolasını etkinleştir",
        "upgradeTitle": "Yükseltme gerekiyor",
        "upgradeMessage": "Yükseltme için uygulamanın cüzdan anahtarlarına erişmesine izin verin. Bu işlem sırasında para aktarılmayacak. Anahtarlarınızı yedeklediğinizden emin olun.",
        "allowUpgrade": "Yükseltmeye izin ver",
        "backup": "Gizli kelimeleri yedekle",
        "onLaterTitle": "Daha sonra ayarla",
        "onLaterMessage": "Korumayı daha sonra Ayarlar’dan yapılandırabilirsiniz",
        "onLaterButton": "Daha sonra ayarla",
        "onBiometricsError": "Biyometrik doğrulama hatası",
        "lockAppWithAuth": "Uygulamaya girerken kimliğimi doğrula",
        "methodPasscode": "cihaz parolası",
        "passcodeSetupDescription": "PIN, cüzdanınızı yetkisiz erişime karşı korumaya yardımcı olur"
    },
    "backup": {
        "title": "Kurtarma ifadeniz",
        "subtitle": "Bu 24 kelimeyi aşağıdaki sırayla yazın ve gizli, güvenli bir yerde saklayın."
    },
    "backupIntro": {
        "title": "Cüzdanınızı yedekleyin",
        "subtitle": "24 gizli kelimenizi kaydettiğinizden emin misiniz?",
        "saved": "Evet, kaydettim",
        "goToBackup": "Hayır, yedeklemeye git"
    },
    "errors": {
        "incorrectWords": {
            "title": "Yanlış kelimeler",
            "message": "Girdiğiniz gizli kelimeler yanlış. Yazdıklarınızı kontrol edip tekrar deneyin."
        },
        "secureStorageError": {
            "title": "Güvenli depolama hatası",
            "message": "Veriler kaydedilemiyor."
        },
        "title": "Hay aksi!",
        "invalidNumber": "Geçerli bir sayı değil. Girdiğiniz değeri kontrol edip tekrar deneyin.",
        "codeTooManyAttempts": "Çok fazla deneme yaptınız. 15 dakika sonra tekrar deneyin.",
        "codeInvalid": "Girdiğiniz kod geçersiz. Kodu kontrol edip tekrar deneyin.",
        "unknown": "Hay aksi, bilinmeyen bir hata oluştu. Neler olduğunu biz de anlayamadık. Kapatıp tekrar açmayı dener misiniz?"
    },
    "confirm": {
        "logout": {
            "title": "Cüzdanınızın bu uygulamayla bağlantısını kesmek ve tüm verilerinizi uygulamadan silmek istediğinizden emin misiniz?",
            "selectedWalletMessage": "Bu cihazdan yalnızca bu cüzdan kaldırılacak. Bağlantıyı kesmeden önce cüzdanın kurtarma ifadesini kaydettiğinizden emin olun.",
            "message": "Bu cihazdaki tüm hesaplar silinecek. Devam etmeden önce 24 gizli kelimenizi yedeklediğinizden emin olun."
        },
        "changeCurrency": "Ana para birimini {{currency}} olarak değiştir"
    },
    "neocrypto": {
        "buttonTitle": "satın al",
        "alert": {
            "title": "Ödeme nasıl yapılır?",
            "message": "Zorunlu alanları doldurun -> Kripto parayı seçip cüzdan adresini ve satın alacağınız tutarı girin -> Ödemeye geçin -> Fatura bilgilerinizi doğru girin. İş ortaklarımız kredi kartı ödemenizi güvenle işler -> Satın alma işlemini tamamlayın. Hesap gerekmez!"
        },
        "title": "Kredi kartıyla USD, EUR veya RUB karşılığında GRAM satın alın",
        "description": "Neocrypto’ya yönlendirileceksiniz. Ödeme hizmetlerini, üçüncü bir tarafa ait bağımsız bir platform olan Neocrypto sağlar.\n\nHizmeti kullanmadan önce Neocrypto Hizmet Koşulları’nı okuyup kabul edin.",
        "doNotShow": "Neocrypto için bir daha gösterme",
        "termsAndPrivacy": "Şu koşulları okudum ve kabul ediyorum: ",
        "confirm": {
            "title": "Bu formu kapatmak istediğinizden emin misiniz?",
            "message": "Tüm değişiklikleriniz silinecek"
        }
    },
    "known": {
        "deposit": "Para yatırma",
        "depositOk": "Yatırılan tutar kabul edildi",
        "withdraw": "{{coins}} GRAM çekim talebi",
        "withdrawAll": "Tüm coinler için çekim talebi oluştur",
        "withdrawLiquid": "Para çek",
        "withdrawCompleted": "Çekim tamamlandı",
        "withdrawRequested": "Çekim talebi oluşturuldu",
        "upgrade": "Kodu {{hash}} sürümüne yükselt",
        "upgradeOk": "Yükseltme tamamlandı",
        "cashback": "Tokenback",
        "tokenSent": "Token gönderildi",
        "tokenReceived": "Token alındı",
        "holders": {
            "topUpTitle": "Yükleme tutarı",
            "accountTopUp": "{{amount}} GRAM yükleme",
            "accountJettonTopUp": "Hesaba para yatırma",
            "limitsChange": "Limit değişikliği",
            "limitsTitle": "Limitler",
            "limitsOneTime": "İşlem başına",
            "limitsDaily": "Günlük",
            "limitsMonthly": "Aylık",
            "accountLimitsChange": "Limit değişikliği"
        }
    },
    "jetton": {
        "token": "token",
        "productButtonTitle": "Tokenlar",
        "productButtonSubtitle": "{{jettonName}} ve {{count}} diğer token",
        "hidden": "Gizli tokenlar",
        "liquidPoolDescriptionDedust": "DeDust DEX üzerinde {{name0}}/{{name1}} likiditesi",
        "liquidPoolDescriptionStonFi": "STON.fi DEX üzerinde {{name0}}/{{name1}} likiditesi",
        "emptyBalance": "Bakiye yok",
        "jettonsNotFound": "Token bulunamadı"
    },
    "connections": {
        "extensions": "Eklentiler",
        "connections": "Bağlantılar"
    },
    "accounts": {
        "active": "Aktif",
        "noActive": "Aktif hesap yok",
        "disabled": "Gizli",
        "alertActive": "{{symbol}} varlığını aktif olarak işaretle",
        "alertDisabled": "{{symbol}} varlığını gizle",
        "description": "Hesabı ana ekranda göstermek veya gizlemek için ana ekrandaki hesap düğmesine basılı tutun ya da bu menüde hesaba dokunun.",
        "noAccounts": "Henüz hesabınız yok"
    },
    "spamFilter": {
        "minAmount": "Minimum GRAM tutarı",
        "dontShowComments": "Spam işlemlerindeki yorumları gösterme",
        "minAmountDescription": "{{amount}} GRAM’ın altındaki işlemler otomatik olarak spam sayılır",
        "applyConfig": "Seçili spam filtresi ayarlarını uygula",
        "denyList": "Manuel spam filtresi",
        "denyListEmpty": "Engellenen adres yok",
        "unblockConfirm": "Adresin engelini kaldır",
        "blockConfirm": "Adresi spam olarak işaretle",
        "description": "Bir adresi elle engellemek için işlem veya adres menüsünü açıp “Adresi spam olarak işaretle” seçeneğini belirleyin."
    },
    "security": {
        "title": "Güvenlik",
        "passcodeSettings": {
            "setupTitle": "PIN belirle",
            "confirmTitle": "PIN’i doğrula",
            "changeTitle": "PIN’i değiştir",
            "resetTitle": "PIN’i sıfırla",
            "resetDescription": "PIN’inizi unuttuysanız cüzdanınızı oluştururken yazdığınız 24 gizli kelimeyi girerek sıfırlayabilirsiniz.",
            "resetAction": "Sıfırla",
            "error": "PIN yanlış",
            "tryAgain": "Tekrar dene",
            "success": "PIN belirlendi",
            "enterNew": "PIN oluştur",
            "confirmNew": "Yeni PIN’i doğrula",
            "enterCurrent": "PIN’inizi girin",
            "enterPrevious": "Mevcut PIN’inizi girin",
            "enterNewDescription": "PIN belirlemek, uygulamayı kullanırken ek koruma sağlar",
            "changeLength": "{{length}} haneli PIN kullan",
            "forgotPasscode": "PIN’inizi mi unuttunuz?",
            "logoutAndReset": "Çıkış yap ve cihazdaki tüm cüzdan verilerini temizle"
        },
        "auth": {
            "biometricsPermissionCheck": {
                "title": "İzin gerekiyor",
                "message": "Kimliğinizi doğrulamak için uygulamanın biyometrik doğrulamayı kullanmasına izin verin",
                "openSettings": "Ayarları aç",
                "authenticate": "Cihaz parolasıyla doğrula"
            },
            "biometricsSetupAgain": {
                "title": "Yeni biyometrik veriler algılandı",
                "message": "Güvenlik ayarlarından biyometrik doğrulamayı yeniden ayarlayın",
                "setup": "Ayarla",
                "authenticate": "Cihaz parolasıyla devam et"
            },
            "biometricsReenable": {
                "title": "Biyometrik doğrulama yeniden etkinleştirilsin mi?",
                "message": "Cihazınızdaki biyometrik veriler değiştiği için biyometrik doğrulama kapatıldı. Şimdi tekrar açabilirsiniz.",
                "enable": "Etkinleştir",
                "notNow": "Şimdi değil"
            },
            "biometricsCooldown": {
                "title": "Biyometrik doğrulama geçici olarak devre dışı",
                "message": "Daha sonra tekrar deneyin veya biyometrik doğrulamayı etkinleştirmek için cihazınızı kilitleyip cihaz parolasıyla açın."
            },
            "biometricsCorrupted": {
                "title": "Biyometrik doğrulama kullanılamıyor ve PIN belirlenmemiş",
                "message": "“Geri yükle”ye dokunmadan önce 24 gizli kelimenizin elinizde olduğundan emin olun. “Geri yükle”ye dokunduğunuzda oturumunuz kapatılacak ve cihazdaki cüzdan verileri temizlenecek. Cüzdanınızı bu kelimelerle geri yükleyin.",
                "messageLogout": "“Çıkış yap” düğmesine dokunursanız bu cihazdaki tüm cüzdanlar silinir. Önce hepsini geri yükleyebileceğinizden emin olun.",
                "logout": "Çıkış yap",
                "restore": "Geri yükle"
            },
            "canceled": {
                "title": "İptal edildi",
                "message": "Kimlik doğrulama iptal edildi. Tekrar deneyin."
            }
        }
    },
    "report": {
        "title": "Bildir",
        "scam": "dolandırıcılık",
        "bug": "hata",
        "spam": "spam",
        "offense": "rahatsız edici içerik",
        "posted": "Bildiriminiz gönderildi",
        "error": "Bildirim gönderilemedi",
        "message": "Mesaj (zorunlu)",
        "reason": "Bildirme nedeni"
    },
    "review": {
        "title": "Eklentiyi değerlendir",
        "rating": "puan",
        "review": "Yorum (isteğe bağlı)",
        "heading": "Başlık",
        "error": "Yorum yayımlanamadı",
        "posted": "Geri bildiriminiz için teşekkürler!",
        "postedDescription": "Yorumunuz incelendikten sonra yayımlanacak"
    },
    "deleteAccount": {
        "title": "Hesabınızı silmek istediğinizden emin misiniz?",
        "action": "Hesabı ve tüm verileri sil",
        "logOutAndDelete": "Çıkış yap ve tüm verileri sil",
        "description": "Tüm veriler ve seçili cüzdan bu cihazdan silinecek. Blokzincir hesabınız da silinecek.\nTüm GRAM coinlerinizi başka bir cüzdana aktarmanız gerekir. Devam etmeden önce işlemi tamamlamak için hesabınızda {{amount}} GRAM’dan fazla bakiye olduğundan emin olun.",
        "complete": "Hesabınız silindi",
        "error": {
            "hasNfts": "Cüzdanınızda NFT’ler var. Hesabı silmek için önce bunları başka bir cüzdana gönderin.",
            "fetchingNfts": "Cüzdanınızda NFT olup olmadığı belirlenemedi. Hesabı silmek için cüzdanınızda NFT kalmadığından emin olun.",
            "hasUSDTBalanceTitle": "Cüzdanınızda USDT bakiyesi var",
            "hasUSDTBalanceMessage": "Hesabı silmek için USDT bakiyenizi başka bir cüzdana gönderin."
        },
        "confirm": {
            "selectedWalletTitle": "Seçili cüzdan silinsin mi?",
            "selectedWalletMessage": "Uygulamadan yalnızca bu cüzdan silinecek. Bu cüzdandaki tüm GRAM belirttiğiniz adrese aktarılacak.\nDevam etmeden önce alıcı adresini dikkatle kontrol edin. Bu işlem için standart blokzincir ücreti alınır.",
            "title": "Hesabınızı ve tüm verileri bu uygulamadan silmek istediğinizden emin misiniz?",
            "message": "Hesabınız ve tüm veriler bu uygulamadan silinecek, tüm GRAM coinleriniz belirttiğiniz cüzdan adresine aktarılacak.\nDevam etmeden önce alıcı adresini dikkatle kontrol edin. Bu işlem için standart blokzincir ücreti alınır."
        },
        "checkRecipient": "Alıcıyı kontrol edin",
        "checkRecipientDescription": "Hesabınızı pasif duruma getirmek için tüm varlıklarınızı başka bir cüzdana (alıcı adresine) aktarmanız gerekir. Devam etmeden önce adresi dikkatle kontrol edin."
    },
    "logout": {
        "title": "{{name}} oturumunu kapatmak istediğinizden emin misiniz?",
        "logoutDescription": "Cüzdana erişim devre dışı bırakılacak. Kurtarma ifadenizi kaydettiniz mi?"
    },
    "contacts": {
        "title": "Kişiler",
        "contact": "Kişi",
        "unknown": "Bilinmiyor",
        "contacts": "Kişilerim",
        "name": "Ad",
        "lastName": "Soyad",
        "company": "Şirket",
        "add": "Kişi ekle",
        "edit": "Düzenle",
        "save": "Kaydet",
        "notes": "Notlar",
        "alert": {
            "name": "Geçersiz ad",
            "nameDescription": "Kişi adı boş bırakılamaz veya 126 karakterden uzun olamaz",
            "notes": "Geçersiz alan",
            "notesDescription": "Kişi bilgileri her alanda en fazla 280 karakter olabilir"
        },
        "delete": "Kişiyi sil",
        "empty": "Henüz kişi yok",
        "description": "Kişilerinize adres eklemek için bir işleme veya adrese basılı tutun, varsa “Kişi ekle” düğmesine dokunun ya da aşağıdaki son işlemlerden bir adres seçin.",
        "contactAddress": "Kişinin adresi",
        "search": "Ad veya cüzdan adresi",
        "new": "Yeni kişi"
    },
    "currency": {
        "USD": "ABD doları",
        "EUR": "Euro",
        "RUB": "Rus rublesi",
        "GBP": "İngiliz sterlini",
        "CHF": "İsviçre frangı",
        "CNY": "Çin yuanı",
        "KRW": "Güney Kore wonu",
        "IDR": "Endonezya rupisi",
        "INR": "Hindistan rupisi",
        "JPY": "Japon yeni"
    },
    "txActions": {
        "addressShare": "Adresi paylaş",
        "addressContact": "Adresi kişilere ekle",
        "addressContactEdit": "Kişiyi düzenle",
        "addressMarkSpam": "Adresi spam olarak işaretle",
        "viewInExplorer": "Gezginde görüntüle",
        "txShare": "İşlemi paylaş",
        "txRepeat": "İşlemi tekrarla",
        "view": "Tonviewer’da görüntüle",
        "share": {
            "address": "TON adresi",
            "transaction": "TON işlemi"
        }
    },
    "hardwareWallet": {
        "ledger": "Ledger",
        "title": "Ledger bağla",
        "description": "Ledger donanım cüzdanınız",
        "installationIOS": "Ledger kilidini açın, Bluetooth ile telefonunuza bağlayın ve Tonhub’a erişim izni verin.",
        "installationAndroid": "Ledger kilidini açın, Bluetooth veya USB kablosuyla telefonunuza bağlayın ve Tonhub’a erişim izni verin.",
        "installationGuide": "Ledger ile TON bağlantı kılavuzu",
        "connectionDescriptionAndroid": "Ledger cihazınızı USB veya Bluetooth ile bağlayın",
        "connectionDescriptionIOS": "Ledger cihazınızı Bluetooth ile bağlayın",
        "connectionHIDDescription_1": "1. Ledger cihazınızı açıp kilit ekranını geçin",
        "connectionHIDDescription_2": "2. “Devam et”e dokunun",
        "openTheAppDescription": "Ledger cihazınızda TON uygulamasını açın",
        "unlockLedgerDescription": "Ledger kilidini açın",
        "chooseAccountDescription": "Kullanmak istediğiniz hesabı seçin",
        "bluetoothScanDescription_1": "1. Ledger cihazınızı açıp kilit ekranını geçin",
        "bluetoothScanDescription_2": "2. Bluetooth’un açık olduğundan emin olun",
        "bluetoothScanDescription_3": "3. Kullanılabilir cihazları bulmak için “Tara”ya dokunun ve ilgili Ledger Nano X’i seçin",
        "bluetoothScanDescription_3_and": "3. Kullanılabilir cihazları bulmak için “Tara”ya dokunun. Cihazın konum verilerine erişim ve yakındaki cihazları arama izni gerekecek.",
        "bluetoothScanDescription_4_and": "4. Ardından ilgili Ledger Nano X’i seçin",
        "openAppVerifyAddress": "Seçtiğiniz hesabın adresini kontrol edin. İstendiğinde adresi Ledger cihazınızdaki TON uygulamasında doğrulayın.",
        "devices": "Cihazlarınız",
        "connection": "Bağlantı",
        "actions": {
            "connect": "Ledger bağla",
            "selectAccount": "Hesap seç",
            "account": "Hesap #{{account}}",
            "loadAddress": "Adresi doğrula",
            "connectHid": "Ledger cihazını USB ile bağla",
            "connectBluetooth": "Ledger cihazını Bluetooth ile bağla",
            "scanBluetooth": "Yeniden tara",
            "confirmOnLedger": "Ledger’da doğrula",
            "sending": "İşlem bekleniyor",
            "sent": "İşlem gönderildi",
            "mainAddress": "Ana adres",
            "givePermissions": "İzin ver"
        },
        "confirm": {
            "add": "Bu uygulamayı eklemek istediğinizden emin misiniz?",
            "remove": "Bu uygulamayı kaldırmak istediğinizden emin misiniz?"
        },
        "errors": {
            "bleTitle": "Bluetooth hatası",
            "noDevice": "Cihaz bulunamadı",
            "appNotOpen": "Ledger’da TON uygulaması açık değil",
            "openApp": "Ledger cihazınızda TON uygulamasını açın",
            "turnOnBluetooth": "Bluetooth’u açıp tekrar deneyin",
            "lostConnection": "Ledger bağlantısı kesildi",
            "transactionNotFound": "İşlem bulunamadı",
            "transactionRejected": "İşlem reddedildi",
            "transferFailed": "Transfer başarısız oldu",
            "permissions": "Bluetooth ve konum erişimine izin verin",
            "unknown": "Bilinmeyen hata",
            "reboot": "Cihazınızı yeniden başlatıp tekrar deneyin",
            "turnOnLocation": "Konum servislerini açıp tekrar deneyin. Yakındaki cihazları taramak için bu servisler gerekir.",
            "locationServicesUnauthorized": "Konum servisleri için izin verilmedi",
            "bluetoothScanFailed": "Bluetooth taraması başarısız oldu",
            "unsafeTransfer": "TON Ledger uygulamasında kör imzalamaya izin verin",
            "userCanceled": "Ledger’da reddedildi",
            "updateApp": "Ledger Live’da TON uygulamasını en son sürüme güncelleyin",
            "permissionsIos": "Bluetooth erişimine izin verin"
        },
        "moreAbout": "Ledger hakkında daha fazla bilgi",
        "verifyAddress": {
            "title": "Adresi Ledger’da onayla",
            "message": "Ledger cihazınızda şu adresi doğrulayın: {{address}}",
            "action": "Doğrula",
            "invalidAddressTitle": "Geçersiz adres",
            "invalidAddressMessage": "Bu adres geçerli değil. Adresi kontrol edip tekrar deneyin.",
            "failed": "Adres doğrulanamadı",
            "failedMessage": "Ledger cihazınızı yeniden bağlayıp tekrar deneyin",
            "verifying": "Ledger’da onayla",
            "validAddressTitle": "Bu adres geçerli"
        }
    },
    "devTools": {
        "webView": {
            "domainKey": "Alan adı anahtarı",
            "createDomainKey": "Alan adı anahtarı oluştur",
            "exists": "Mevcut",
            "missing": "Alan adı anahtarı yok",
            "mainButtonApi": "Ana düğme API’si",
            "statusBarApi": "Durum çubuğu API’si",
            "toasterApi": "Bildirim API’si",
            "queryApi": "Sorgu API’si"
        },
        "logs": {
            "empty": "Gönderilecek hata yok",
            "result": "Gönderilen: {{sent}}, başarısız: {{failed}}",
            "confirmClear": "Kayıtlı tüm hataları silmek istediğinizden emin misiniz?",
            "clear": "Tüm hataları temizle",
            "cleared": "Tüm hatalar temizlendi",
            "title": "Hata günlükleri",
            "stored": "Kayıtlı hatalar",
            "sending": "Gönderiliyor… ({{sent}}/{{total}})",
            "sendAll": "Tüm hataları gönder",
            "refresh": "Yenile",
            "recent": "Son hatalar"
        },
        "storage": {
            "kind": "Depolama türü",
            "ref": "Depolama referansı",
            "key": "Depolama anahtarı",
            "biometrics": "Biyometrik doğrulama durumu",
            "unset": "Ayarlanmadı",
            "passcode": "Cihaz parolası durumu",
            "check": "Anahtarların saklama durumunu tekrar kontrol et",
            "local": "WebView yerel depolaması",
            "openHolders": "Durumu kontrol etmek için önce Holders hesabını açın",
            "object": "LocalStorage nesnesi",
            "readWrite": "LocalStorage okuma/yazma",
            "size": "LocalStorage boyutu",
            "count": "Anahtar sayısı",
            "noKeys": "Anahtar yok"
        },
        "unavailable": "Kullanılamıyor",
        "available": "Kullanılabilir",
        "copyPrivateKeyTitle": "Özel anahtarı panoya kopyala",
        "copyPrivateKeyWarning": "UYARI! Özel anahtarınızı panoya kopyalamak güvenli değildir. Devam ederseniz risk size aittir. Bu özelliği yalnızca Phantom cüzdanına aktarmak için kullanın.",
        "copySolanaKey": "Solana özel anahtarını kopyala",
        "clearCache": "Önbelleği temizle ve sıfırla",
        "storageStatus": "Depolama durumu",
        "screenProtector": "Ekran koruması",
        "enabled": "Açık",
        "disabled": "Kapalı",
        "refetchCards": "Kartları yeniden getir",
        "refetchStatus": "Durumu yeniden getir",
        "devWebView": "Geliştirici WebView’ı",
        "exportWallets": "🔐 PGP ile cüzdanları dışa aktar",
        "importWallets": "📥 PGP ile cüzdanları içe aktar",
        "openLedgerSignData": "LedgerSignData’yı aç",
        "storeCode": "Mağaza kodu",
        "countryCode": "Ülke kodu",
        "holdersChat": "Holders yapay zekâ sohbeti",
        "greeting": "Merhaba, nasılsınız?",
        "flags": {
            "endpoint": "Whales Connect uç noktası",
            "resetTo": "{{endpoint}} değerine sıfırlansın mı?",
            "flag": "Bayrak: {{key}}",
            "restart": "Değişikliğin uygulanması için uygulamayı yeniden başlatın.",
            "reset": "Sıfırla",
            "defaultValue": "{{value}} (varsayılan)",
            "prompt": "Varsayılan: {{endpoint}}. Varsayılana dönmek için boş bırakın."
        },
        "ledger": {
            "notConnected": "Bağlı değil",
            "title": "Uygulama verilerini Ledger ile imzala",
            "dataCell": "Veri hücresi (Base64)",
            "extCell": "Eklenti hücresi (Base64)",
            "request": "İstek",
            "signature": "İmza",
            "cell": "Hücre",
            "timestamp": "Zaman damgası"
        },
        "pgp": {
            "noWallet": "Cüzdan seçilmedi",
            "enterKey": "Alıcının PGP açık anahtarını girin",
            "invalidKey": "PGP açık anahtar biçimi geçersiz",
            "encrypted": "Şifreleme tamamlandı!",
            "encryptFailed": "Cüzdan şifrelenemedi",
            "exportTitle": "PGP ile dışa aktar",
            "exportHint": "Mevcut cüzdanınızın kurtarma ifadesini PGP ile şifreleyin. Şifreli bir yedek oluşturmak için alıcının açık anahtarını girin.",
            "wallet": "Dışa aktarılacak cüzdan",
            "recipientKey": "Alıcının PGP açık anahtarı",
            "encrypting": "Şifreleniyor…",
            "encrypt": "🔐 Şifrele",
            "message": "Şifreli mesaj",
            "sendHint": "Kopyalamak için dokunun. Bu şifreli mesajı alıcıya gönderin.",
            "loadFailed": "PGP anahtar çifti yüklenemedi",
            "created": "PGP anahtar çifti oluşturuldu!",
            "createFailed": "PGP anahtar çifti oluşturulamadı",
            "paste": "Şifreli mesajı yapıştırın",
            "missingKeys": "Anahtar çifti yok. Bir anahtar çifti yükleyin veya oluşturun.",
            "invalidMessage": "PGP ile şifrelenmiş mesajın biçimi geçersiz",
            "walletMissing": "Şifresi çözülen verilerde cüzdan bulunamadı",
            "invalidPhrase": "Şifreli verilerdeki kurtarma ifadesi geçersiz",
            "alreadyExists": "Her iki cüzdan sürümü de zaten mevcut",
            "imported": "“{{name}}” cüzdanı içe aktarıldı",
            "decryptFailed": "Mesajın şifresi çözülemedi. Mesajın sizin açık anahtarınızla şifrelendiğinden emin olun.",
            "importTitle": "PGP ile içe aktar",
            "importHint": "PGP ile şifrelenmiş bir yedekten cüzdanı içe aktarın. Açık anahtarınızı gönderenle paylaşın, ardından şifreli mesajı aşağıya yapıştırın.",
            "publicKey": "Açık anahtarınız",
            "noKeypair": "Henüz bir PGP anahtar çiftiniz yok. Şifreli cüzdan yedekleri almak için bir anahtar çifti oluşturun.",
            "creating": "Oluşturuluyor…",
            "create": "🔐 PGP anahtar çifti oluştur",
            "unlockHint": "PGP anahtar çiftiniz güvenle saklanıyor. Açık anahtarınızı görmek için kilidi açın.",
            "unlock": "🔓 PGP anahtar çiftinin kilidini aç",
            "share": "Gönderenin yedeği sizin için şifreleyebilmesi için bu anahtarı onunla paylaşın.",
            "copyPublic": "📋 Açık anahtarı kopyala",
            "pasteHint": "Aldığınız şifreli mesajı yapıştırın.",
            "importing": "İçe aktarılıyor…",
            "importWallet": "📥 Cüzdanı içe aktar",
            "complete": "✅ İçe aktarma tamamlandı"
        },
        "switchNetwork": "Ağ",
        "switchNetworkAlertTitle": "{{network}} ağına geçiliyor",
        "switchNetworkAlertMessage": "Ağ değiştirmek istediğinizden emin misiniz?",
        "switchNetworkAlertAction": "Değiştir",
        "copySeed": "Kurtarma ifadesini kopyala",
        "copySeedAlertTitle": "24 kelimelik kurtarma ifadesi panoya kopyalansın mı?",
        "copySeedAlertMessage": "UYARI! 24 kelimelik kurtarma ifadesini panoya kopyalamak güvenli değildir. Devam ederseniz risk size aittir.",
        "copySeedAlertAction": "Kopyala",
        "holdersOfflineApp": "Holders çevrimdışı uygulaması"
    },
    "wallets": {
        "choose_versions": "Eklenecek cüzdanları seçin",
        "noVersionTitle": "Sürüm seçin",
        "noVersionDescription": "Cüzdan sürümü seçilmedi",
        "switchToAlertTitle": "{{wallet}} cüzdanına geçiliyor",
        "switchToAlertMessage": "Cüzdan değiştirmek istediğinizden emin misiniz?",
        "switchToAlertAction": "Değiştir",
        "addNewTitle": "Cüzdan ekle",
        "addNewAlertTitle": "Yeni cüzdan ekleniyor",
        "addNewAlertMessage": "Yeni bir cüzdan eklemek istediğinizden emin misiniz?",
        "addNewAlertAction": "Ekle",
        "alreadyExistsAlertTitle": "Cüzdan zaten var",
        "alreadyExistsAlertMessage": "Bu adrese sahip bir cüzdan zaten var",
        "settings": {
            "changeAvatar": "Profil resmini değiştir",
            "selectAvatarTitle": "Resim",
            "selectColorTitle": "Arka plan rengi"
        }
    },
    "webView": {
        "errorWithCode": "Hata {{code}}: {{error}}",
        "checkInternetAndReload": "İnternet bağlantınızı kontrol edip sayfayı yeniden yüklemeyi deneyin",
        "contactSupportOrTryToReload": "Destek ekibiyle iletişime geçin veya sayfayı yeniden yüklemeyi deneyin",
        "contactSupport": "Destek ekibiyle iletişime geç"
    },
    "appAuth": {
        "description": "Uygulamaya giriş yapmaya devam etmek için"
    },
    "screenCapture": {
        "title": "Güzel ekran görüntüsü ama bunu yapmak güvenli değil",
        "description": "Kurtarma ifadenizin şifrelenmemiş dijital kopyalarını saklamanızı kesinlikle önermiyoruz. Buna bilgisayara veya çevrimiçi bir hesaba kaydetmek ve ekran görüntüsü almak da dahildir.",
        "action": "Riski kabul ediyorum"
    },
    "onboarding": {
        "avatar": "Buradan cüzdanınızın profil resmini ve adını değiştirebilirsiniz",
        "wallet": "Buradan yeni cüzdan ekleyebilir veya cüzdanlar arasında geçiş yapabilirsiniz",
        "price": "Buradan ana para biriminizi değiştirebilirsiniz"
    },
    "newAddressFormat": {
        "title": "Adres biçimi",
        "fragmentTitle": "Yeni adres türü",
        "learnMore": "Yeni adresler hakkında",
        "shortDescription": "Adres güncellemesi TON blok zincirini daha güvenli ve kararlı hâle getirecek. Eski adresinize gönderilen tüm varlıklar cüzdanınıza ulaşmaya devam edecek.",
        "description_0_0": "TON kısa süre önce ",
        "description_0_link": "adres güncellemesini duyurdu",
        "description_0_1": " ve tüm cüzdanlardan yeni biçimi desteklemelerini istedi.",
        "title_1": "Neden?",
        "description_1": "Güncelleme, geliştiricilerin cüzdan ve sözleşme adreslerini birbirinden ayırt etmesini ve işlem gönderirken hatalardan kaçınmasını sağlar.",
        "title_2": "Ne yapmanız gerekiyor?",
        "description_2": "Önceki ekrandaki düğmeye dokunup uygulamadaki tüm adresleri yeni biçimde göstermemize izin verin. Ayarlar’dan eski biçime dönebilirsiniz.",
        "title_3": "Eski adrese ne olacak?",
        "description_3": "Eski adresinize gönderilen tüm GRAM, token, NFT ve diğer varlıklar cüzdanınıza ulaşmaya devam edecek.",
        "description_4": "Güncellemenin teknik ayrıntıları için:",
        "action": "{{format}} biçimini kullan",
        "oldAddress": "Eski adres",
        "newAddress": "Yeni adres",
        "bannerTitle": "Adresinizi güncelleyin",
        "bannerDescription": "EQ’dan UQ’ya"
    },
    "changelly": {
        "title": "Changelly, varlıklarınızı saklamadan anında kripto para takası sağlayan bir platformdur",
        "description": "Tonhub ile bağlantısı olmayan bağımsız bir tarafın işlettiği Changelly hizmetini kullanmak üzeresiniz.\nDevam etmek için Kullanım Koşulları’nı ve Gizlilik Politikası’nı kabul etmelisiniz.",
        "dontShowTitle": "Changelly için bir daha gösterme",
        "bannerTitle": "USDC yatırma",
        "bannerDescription": "Tron, Solana, Ethereum ve Polygon destekleniyor!",
        "tonhubBannerTitle": "Changelly artık Tonhub’da!",
        "tonhubBannerDescription": "Diğer blok zincirlerinden para yatırın",
        "minimumAmount": "Minimum tutar: {{amount}}",
        "maximumAmount": "Maksimum tutar: {{amount}}"
    },
    "order": {
        "enterAmount": "Transfer tutarını girin",
        "give": "Verilen",
        "get": "Alınan",
        "exchangeRate": "Kur",
        "networkServiceFee": "Ağ ve hizmet ücreti",
        "serviceFee": "Hizmet ücreti",
        "poweredBy": "Altyapı sağlayıcısı:",
        "continue": "Devam et",
        "sendToDeposit": "Yatırma adresine {{currency}} gönderin",
        "waitingTransfer": "Transfer bekleniyor…",
        "amount": "Tutar",
        "address": "Adres",
        "network": "Ağ",
        "youSend": "Gönderdiğiniz",
        "wallet": "Cüzdan",
        "youGet": "Alacağınız",
        "closeOrder": "Emri kapat",
        "deposit": "Para yatır",
        "underReview": "İnceleniyor",
        "reviewDescription": "Changelly transferinizi inceliyor. Lütfen bekleyin ve tekrar para göndermeyin.",
        "waitingForTransfer": "Transfer bekleniyor",
        "chooseCrypto": "Kripto para seçin",
        "chooseAsset": "Almak istediğiniz varlığı seçin:",
        "orderCloseTitle": "Bu emri kapatmak istediğinizden emin misiniz?",
        "orderCloseDescription": "Emir kapatıldığında, belirtilen adrese daha önce gönderilen tüm varlıklar kalıcı olarak kaybolacak ve geri alınamayacak.\n\nSorun veya sorularınız varsa destek ekibimizle iletişime geçin.",
        "orderCloseConfirm": "Evet, emri kapatmayı kabul ediyorum",
        "contactSupport": "Destek ekibiyle iletişime geç",
        "info": {
            "title": {
                "pending": "Para yatırma işlemi sürüyor",
                "success": "Para yatırma işlemi başarılı",
                "failure": "Para yatırma işlemi başarısız"
            },
            "description": {
                "pending": "Ödeme alındı. Paranın hesaba geçmesi 5 dakika ile 10 saat arasında sürecek.",
                "success": "Kripto para hesabınıza geçti",
                "failure": "Ödeme başarısız. Destek ekibiyle iletişime geçin."
            },
            "notifications": {
                "amountCopiedSuccess": "Tutar kopyalandı",
                "payAddressCopiedSuccess": "Adres kopyalandı",
                "orderClosedSuccess": "Emir kapatıldı"
            },
            "status": {
                "pending": "Yolda",
                "success": "Ödeme başarılı",
                "failure": "Ödeme başarısız"
            }
        }
    },
    "w5": {
        "banner": {
            "title": "W5 cüzdanı ekle",
            "description": "Gas ücretini GRAM ile ödemeden USDT gönderin"
        },
        "update": {
            "title": "Cüzdanı W5’e yükselt",
            "subtitle_1": "Gas ücretini GRAM ile ödemeden USDT gönderin",
            "description_1": "USDT göndermek için artık GRAM gerekmiyor. İşlem ücretleri token bakiyenizden karşılanabilir.",
            "subtitle_2": "Ücretlerden tasarruf edin",
            "description_2": "W5, tek bir işlemdeki operasyon sayısını 60 katına çıkarmanızı ve ücretlerden önemli ölçüde tasarruf etmenizi sağlar.",
            "subtitle_3": "Kurtarma ifadeniz değişmez",
            "description_3": "V4 ve W5 cüzdanlarının kurtarma ifadesi aynıdır. Ana ekranın üst kısmından istediğiniz adresi seçerek sürümler arasında dilediğiniz zaman geçiş yapabilirsiniz.",
            "switch_button": "W5’e geç"
        },
        "gaslessInfo": "Bu tokenı gönderirken gas ücretini ödemek için GRAM gerekmez. Ücret doğrudan token bakiyenizden düşülür."
    },
    "browser": {
        "suggestions": {
            "tonviewer": "Tonviewer ile TON blok gezgini: blok zinciri analizi",
            "stonFi": "STON.fi — TON blok zinciri için AMM tabanlı merkeziyetsiz borsa",
            "domains": ".ton alan adı satın al",
            "cryptoBlog": "Crypto Penetration blogu 🔩",
            "getgems": "Getgems — TON NFT pazarı"
        },
        "listings": {
            "categories": {
                "other": "Diğer",
                "exchange": "Borsalar",
                "defi": "DeFi",
                "nft": "NFT",
                "games": "Oyunlar",
                "social": "Sosyal",
                "utils": "Araçlar",
                "services": "Hizmetler"
            },
            "title": "Sizin için"
        },
        "refresh": "Yeniden yükle",
        "back": "Geri",
        "forward": "İleri",
        "share": "Paylaş",
        "search": {
            "placeholder": "Ara",
            "invalidUrl": "Geçersiz URL",
            "urlNotReachable": "URL’ye erişilemiyor",
            "suggestions": {
                "web": "{{engine}} ile ara",
                "ddg": "DuckDuckGo",
                "google": "Google"
            }
        },
        "alertModal": {
            "message": "Üçüncü bir tarafın web uygulamasını açmak üzeresiniz. Üçüncü taraf uygulamalarının içeriğinden veya güvenliğinden sorumlu değiliz.",
            "action": "Aç"
        }
    },
    "swap": {
        "title": "DeDust.io — The Open Network üzerinde AMM tabanlı merkeziyetsiz borsa",
        "description": "Tonhub ile bağlantısı olmayan bağımsız bir tarafın işlettiği DeDust.io hizmetini kullanmak üzeresiniz.\nDevam etmek için Kullanım Koşulları’nı ve Gizlilik Politikası’nı kabul etmelisiniz.",
        "termsAndPrivacy": "Şu belgeleri okudum ve kabul ediyorum: ",
        "dontShowTitle": "DeDust.io için bir daha gösterme"
    },
    "mandatoryAuth": {
        "title": "Yedeğinizi kontrol edin",
        "description": "Cüzdanı açarken kimlik doğrulamayı etkinleştirin. Bu, banka kartı bilgilerinizi korumaya yardımcı olur.",
        "alert": "Cüzdan ayarlarının “Güvenlik” bölümündeki 24 gizli kelimeyi not edin. Telefonunuzu kaybederseniz veya PIN’inizi unutursanız bu kelimeler cüzdanınıza yeniden erişmenize yardımcı olur.",
        "confirmDescription": "Cüzdanımın 24 gizli kelimesini yazdım ve güvenli bir yerde sakladım",
        "action": "Etkinleştir",
        "settingsDescription": "Uygulamada bankacılık ürünleri gösterildiği için kimlik doğrulaması zorunludur. Doğrulamayı açana kadar hassas veriler gizlenir."
    },
    "update": {
        "callToAction": "Tonhub’ı güncelle",
        "forceTitle": "Güncelleme gerekiyor",
        "forceDescription": "Tonhub’ın bu sürümü artık desteklenmiyor. Devam etmek için uygulamayı güncelleyin.",
        "forceSupport": "Destek ekibiyle iletişime geç"
    },
    "savings": {
        "ton": "GRAM birikim hesabı",
        "usdt": "USDT birikim hesabı",
        "general": "{{symbol}} birikim hesabı"
    },
    "spending": {
        "ton": "GRAM harcama hesabı",
        "usdt": "USDT harcama hesabı",
        "general": "{{symbol}} harcama hesabı"
    },
    "solana": {
        "instructions": {
            "createAssociatedTokenAccount": "ATA oluştur",
            "unknown": "Bilinmeyen talimat",
            "systemTransfer": "SOL transferi",
            "createAccount": "Hesap oluştur",
            "tokenTransfer": "Token transferi",
            "depositCard": "Hesaba para yatırma",
            "closeCard": "Kartı kapat",
            "updateCardLimits": "Kart limitlerini güncelle",
            "executeWithdrawal": "Çekimi gerçekleştir",
            "cancelWithdrawal": "Çekimi iptal et",
            "allocateWithdrawals": "Çekimleri tahsis et",
            "deleteCard": "Kartı sil",
            "updateCardStateV2": "Kart durumunu güncelle",
            "createRoot": "Kök oluştur",
            "issueCard": "Kart çıkar",
            "refund": "İade",
            "syncCardBalance": "Kart bakiyesini eşitle",
            "updateCardState": "Kart durumunu güncelle",
            "withdrawFromTreasure": "Hazineden para çek",
            "addToWhitelist": "İzin listesine ekle",
            "removeFromWhitelist": "İzin listesinden çıkar",
            "resetWhitelist": "İzin listesini sıfırla",
            "changeController": "Denetleyiciyi değiştir",
            "changeGracefulPeriod": "Ek süreyi değiştir",
            "assignNewTreasureAuthority": "Yeni hazine yetkilisi ata",
            "setSupportAuthority": "Destek yetkilisini belirle",
            "setWithdrawalConfig": "Çekim ayarlarını belirle",
            "fixIncorrectDeposit": "Hatalı yatırma işlemini düzelt",
            "instruction-12": "Transfer"
        },
        "banner": {
            "title": "Solana artık kullanılabilir",
            "description": "SOL ve USDC alın, saklayın ve gönderin"
        }
    },
    "iban": {
        "banner": {
            "title": "IBAN ile para yatırma",
            "description": "Erken erişim al"
        }
    },
    "walletRequests": {
        "title": "Birisi size para göndermek istiyor. Bu adresin size ait olduğunu doğrulayın.",
        "description": "Adresin sahibi Tonhub kullanıyorsa adresin doğru olduğunu ve kendisine ait olduğunu doğrulamasını isteyebilirsiniz.",
        "request": "Doğrulama iste",
        "confirmed": "Adres doğrulandı!",
        "declined": "İstek reddedildi",
        "expired": "İsteğin süresi doldu",
        "pending": "Onay bekleniyor…"
    },
    "aiChat": {
        "title": "Yapay zekâ asistanı",
        "sessionId": "Oturum",
        "connecting": "Bağlanıyor…",
        "noConnection": "Bağlantı yok",
        "welcomeTitle": "Yapay zekâ sohbetine hoş geldiniz!",
        "welcomeSubtitle": "Harcamalarınız hakkında soru sorun veya tavsiye isteyin",
        "placeholder": "Mesaj yazın…",
        "characterCount": "{{count}}/1000",
        "recoveringRequest": "İstek geri yükleniyor…",
        "clearHistory": "Geçmişi temizle",
        "reconnect": "Yeniden bağlan",
        "messageTooLong": "Mesaj çok uzun. En fazla 1000 karakter kullanabilirsiniz.",
        "notConnected": "Sohbet sunucusuna bağlı değilsiniz",
        "loadingProfile": "Profil yükleniyor…",
        "profileNotAvailable": "Profile erişilemiyor. Lütfen Holders hesabınızı kontrol edin.",
        "errors": {
            "certificateError": "Sertifika doğrulanamadı. Sunucunun SSL ayarlarını kontrol edin.",
            "connectionError": "WebSocket bağlantı hatası",
            "sessionNotFound": "Oturum bulunamadı",
            "invalidUserId": "Geçersiz kullanıcı kimliği biçimi"
        },
        "initMessage": {
            "holdersTx": "Bu işlem hakkında daha fazla bilgi ver: {{tx}}"
        },
        "banner": {
            "title": "Akıllı finans",
            "description": "Harcamalarınızı daha iyi anlayın"
        },
        "tx": {
            "transaction": "İşlem: {{type}}",
            "categories": {
                "any": "Tümü",
                "culture": "Kültür",
                "entertainment": "Eğlence",
                "finance": "Finans",
                "groceries": "Market alışverişi",
                "health_and_beauty": "Sağlık ve güzellik",
                "home_and_utilities": "Ev ve faturalar",
                "professional_services": "Profesyonel hizmetler",
                "public_administrations": "Kamu kurumları",
                "restaurants": "Restoranlar",
                "shopping": "Alışveriş",
                "software": "Yazılım",
                "transport": "Ulaşım",
                "travel": "Seyahat",
                "withdrawal": "Para çekme",
                "purchase": "Alışveriş",
                "general": "Genel",
                "purchase_reversal": "İadeler",
                "deposit": "Para yatırma",
                "other": "Sistem"
            }
        }
    }
};

export default schema;
