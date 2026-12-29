import type { DraftSchema } from "./drafts";

const schema: DraftSchema = {
    "lang": "pl",
    "common": {
        "testnetOnly": "{{service}} jest dostępny tylko w sieci testowej",
        "mainnetOnly": "{{service}} jest dostępny tylko w sieci głównej",
        "and": "i",
        "accept": "Akceptuj",
        "start": "Zacznij",
        "continue": "Kontynuuj",
        "continueAnyway": "Mimo to kontynuuj",
        "back": "Wstecz",
        "logout": "Wyloguj się",
        "logoutFrom": "Wyloguj się z {{name}}",
        "cancel": "Anuluj",
        "balance": "Saldo",
        "totalBalance": "Łączne saldo",
        "walletAddress": "Adres portfela",
        "recipientAddress": "Adres odbiorcy",
        "recipient": "Odbiorca",
        "copy": "Kopiuj",
        "copiedAlert": "Skopiowano do schowka",
        "copied": "Skopiowano",
        "share": "Udostępnij",
        "send": "Wyślij",
        "yes": "Tak",
        "no": "Nie",
        "amount": "Kwota",
        "today": "Dzisiaj",
        "yesterday": "Wczoraj",
        "comment": "Komentarz",
        "products": "Produkty",
        "confirm": "Potwierdź",
        "soon": "wkrótce",
        "in": "za",
        "max": "Maks.",
        "close": "Zamknij",
        "delete": "Usuń",
        "apply": "Zastosuj",
        "domainOrAddress": "Adres portfela lub domena",
        "domainOrAddressOrContact": "Adres, domena lub nazwa",
        "domain": "Domena",
        "search": "Szukaj",
        "termsOfService": "Warunki korzystania",
        "privacyPolicy": "Polityka prywatności",
        "apy": "APY",
        "tx": "Transakcja",
        "add": "Dodaj",
        "connect": "Połącz",
        "gotIt": "Rozumiem",
        "error": "Błąd",
        "wallet": "Portfel",
        "wallets": "Portfele",
        "cards": "Karty",
        "later": "Później",
        "select": "Wybierz",
        "show": "Pokaż",
        "hide": "Ukryj",
        "showAll": "Pokaż wszystko",
        "hideAll": "Ukryj wszystko",
        "done": "Gotowe",
        "mainWallet": "Portfel główny",
        "walletName": "Nazwa portfela",
        "from": "Od",
        "to": "Do",
        "transaction": "Transakcja",
        "somethingWentWrong": "Coś poszło nie tak",
        "checkInternetConnection": "Sprawdź połączenie z internetem",
        "reload": "Wczytaj ponownie",
        "errorOccurred": "Wystąpił błąd: {{error}}",
        "recent": "Ostatnie",
        "ok": "OK",
        "attention": "Uwaga",
        "save": "Zapisz",
        "assets": "Aktywa",
        "message": "Wiadomość",
        "messages": "Wiadomości",
        "airdrop": "Airdrop",
        "myWallets": "Moje portfele",
        "showMore": "Pokaż więcej",
        "balances": "Salda",
        "loading": "Wczytywanie…",
        "notFound": "Nie znaleziono",
        "unverified": "Bez weryfikacji",
        "addressBook": "Książka adresowa",
        "gasless": "Opłata w tokenach",
        "address": "Adres",
        "poolAddress": "Adres puli",
        "currencyChanged": "Zmieniono walutę",
        "required": "wymagane",
        "operation": "Operacja",
        "description": "Opis",
        "openSettings": "Otwórz ustawienia",
        "exchanges": "Giełdy",
        "directDepositAddress": "Adres wpłaty bezpośredniej",
        "goBackTo": "Wróć do {{name}}",
        "viewIn": "Zobacz w {{name}}",
        "moreAbout": "Więcej o {{name}}"
    },
    "syncStatus": {
        "connecting": "Łączenie",
        "updating": "Aktualizowanie",
        "online": "Połączono"
    },
    "home": {
        "home": "Start",
        "history": "Historia",
        "browser": "Przeglądarka",
        "settings": "Ustawienia"
    },
    "settings": {
        "version": "Wersja {{version}}",
        "title": "Więcej",
        "backupKeys": "Utwórz kopię zapasową portfela",
        "holdersAccounts": "Konta płatnicze",
        "migrateOldWallets": "Przenieś stare portfele",
        "termsOfService": "Warunki korzystania",
        "privacyPolicy": "Polityka prywatności",
        "developerTools": "Narzędzia programistyczne",
        "spamFilter": "Filtr spamu",
        "primaryCurrency": "Waluta główna",
        "experimental": "Eksperymentalne",
        "support": {
            "title": "Pomoc",
            "telegram": "Telegram",
            "form": "Formularz kontaktowy",
            "holders": "Karta bankowa i konta",
            "tonhub": "Tonhub"
        },
        "telegram": "Dołącz do naszego kanału w aplikacji Telegram",
        "rateApp": "Oceń aplikację",
        "deleteAccount": "Usuń konto",
        "theme": "Motyw",
        "searchEngine": "Wyszukiwarka",
        "deleteWallet": "Usuń portfel",
        "deleteWalletWithName": "Usuń portfel „{{name}}”",
        "disconnectWallet": "Odłącz portfel",
        "disconnectWalletWithName": "Odłącz portfel „{{name}}”",
        "language": "Język"
    },
    "walletImportSelector": {
        "description": "Wpisz frazę odzyskiwania lub bezpiecznie połącz Ledger",
        "title": "Importuj portfel",
        "seed": "Wpisz słowa frazy odzyskiwania"
    },
    "ledgerOnboarding": {
        "title": "Konfiguracja zabezpieczeń",
        "description": "Przed połączeniem z Ledger utworzymy dodatkowy portfel, aby dokończyć konfigurację zabezpieczeń",
        "button": "Utwórz portfel"
    },
    "theme": {
        "title": "Motyw",
        "light": "Jasny",
        "dark": "Ciemny",
        "system": "Systemowy"
    },
    "wallet": {
        "sync": "Pobieranie danych portfela",
        "balanceTitle": "Saldo Gram",
        "owner": "Właściciel",
        "mainAccount": "Konto główne",
        "actions": {
            "receive": "Odbierz",
            "send": "Wyślij",
            "buy": "Kup",
            "swap": "Wymień",
            "deposit": "Wpłać",
            "payments": "Płatności",
            "scan": "Skanuj"
        },
        "empty": {
            "message": "Nie masz jeszcze transakcji",
            "receive": "Odbierz GRAM",
            "description": "Wykonaj pierwszą transakcję"
        },
        "pendingTransactions": "Transakcje oczekujące"
    },
    "transactions": {
        "title": "Transakcje",
        "history": "Historia",
        "filter": {
            "holders": "Karty",
            "ton": "Transakcje portfela",
            "any": "Wszystkie",
            "type": "Typ",
            "accounts": "Wydatki"
        }
    },
    "tx": {
        "sending": "Wysyłanie",
        "sent": "Wysłano",
        "received": "Odebrano",
        "bounced": "Zwrócono do nadawcy",
        "tokenTransfer": "Transfer tokenów",
        "airdrop": "Airdrop",
        "tokenMint": "Emisja tokenów",
        "failed": "Niepowodzenie",
        "timeout": "Upłynął limit czasu",
        "batch": "Pakiet"
    },
    "txPreview": {
        "sendAgain": "Wyślij ponownie",
        "blockchainFee": "Opłata sieciowa",
        "blockchainFeeDescription": "Ta opłata, zwana też GAS, jest niezbędna do przetworzenia transakcji w łańcuchu bloków. Wysokość GAS zależy od nakładu pracy walidatorów przy dodawaniu transakcji do bloku."
    },
    "receive": {
        "title": "Odbierz",
        "subtitleTon": "Na ten adres wysyłaj tylko Gram i tokeny w sieci TON. W przeciwnym razie możesz stracić środki.",
        "subtitleSolana": "Na ten adres wysyłaj tylko SOL i tokeny SPL w sieci Solana. W przeciwnym razie możesz stracić środki.",
        "share": {
            "title": "Mój adres w Tonhub",
            "button": "Udostępnij szczegóły",
            "error": "Nie udało się udostępnić adresu. Spróbuj ponownie lub skontaktuj się z pomocą techniczną"
        },
        "holdersJettonWarning": "Na ten adres wysyłaj wyłącznie {{symbol}}. Jeśli wyślesz inny token, stracisz go.",
        "assets": "Tokeny i konta",
        "fromExchange": "Wpłać z giełdy",
        "fromAnotherWallet": "Wpłać z innego portfela",
        "otherCoins": "Pozostałe tokeny",
        "deposit": "Wpłać na"
    },
    "transfer": {
        "title": "Wyślij",
        "titleAction": "Działanie",
        "confirm": "Czy na pewno chcesz kontynuować?",
        "error": {
            "invalidAddress": "Nieprawidłowy adres",
            "invalidAddressMessage": "Sprawdź adres odbiorcy",
            "invalidAmount": "Nieprawidłowa kwota",
            "invalidDomain": "Nieprawidłowa domena",
            "invalidDomainString": "Od 4 do 126 znaków. Dozwolone są litery łacińskie (a-z), cyfry (0-9) i łącznik (-). Łącznik nie może być na początku ani na końcu.",
            "sendingToYourself": "Nie możesz wysłać monet do siebie",
            "zeroCoins": "Nie możesz wysłać zera monet",
            "zeroCoinsAlert": "Próbujesz wysłać zero monet",
            "notEnoughCoins": "Masz za mało środków",
            "addressIsForTestnet": "To adres sieci testowej",
            "addressCantReceive": "Na ten adres nie można odbierać monet",
            "addressIsNotActive": "Ten portfel nie ma historii",
            "addressIsNotActiveDescription": "Z adresu tego portfela nie wykonano jeszcze żadnej transakcji",
            "invalidTransaction": "Nieprawidłowa transakcja",
            "invalidTransactionMessage": "Sprawdź szczegóły transakcji",
            "memoRequired": "Dodaj memo lub tag, aby nie stracić środków",
            "holdersMemoRequired": "Komentarz/MEMO",
            "memoChange": "Zmień memo lub tag na „{{memo}}”",
            "statusUnknown": "Status transakcji jest nieznany. Przed ponowną próbą sprawdź historię portfela, aby uniknąć podwójnej płatności.",
            "gaslessFailed": "Nie udało się wysłać transakcji",
            "gaslessFailedMessage": "Spróbuj ponownie lub skontaktuj się z pomocą techniczną",
            "gaslessFailedEstimate": "Nie udało się oszacować opłat. Spróbuj ponownie później lub skontaktuj się z pomocą techniczną",
            "gaslessCooldown": "Opłatę za gaz można pokryć tokenem tylko raz na kilka minut. Poczekaj lub zapłać za transakcję w GRAM.",
            "gaslessCooldownTitle": "Odczekaj kilka minut przed kolejną transakcją",
            "gaslessCooldownWait": "Poczekam",
            "gaslessCooldownPayTon": "Zapłać za gaz w GRAM",
            "gaslessNotEnoughFunds": "Za mało środków",
            "gaslessNotEnoughFundsMessage": "Przy płatności tokenem kwota przelewu wraz z opłatą przekracza Twoje saldo. Spróbuj wysłać mniej lub skontaktuj się z pomocą techniczną.",
            "gaslessTryLater": "Spróbuj ponownie później",
            "gaslessTryLaterMessage": "Spróbuj ponownie później lub skontaktuj się z pomocą techniczną",
            "gaslessNotEnoughCoins": "Opłaty za wysyłkę: {{fee}}. Brakuje {{missing}}",
            "notEnoughJettons": "Za mało {{symbol}}",
            "jettonChange": "Odbiorca przyjmuje tylko {{symbol}}. Zmień odbiorcę lub walutę przelewu",
            "ledgerErrorConnectionTitle": "Ledger nie jest połączony",
            "ledgerErrorConnectionMessage": "Połącz Ledger i spróbuj ponownie",
            "notEnoughGasTitle": "Za mało GRAM na opłatę za gaz",
            "notEnoughGasMessage": "Doładuj portfel w GRAM (potrzeba jeszcze co najmniej {{diff}} GRAM) i spróbuj ponownie"
        },
        "changeJetton": "Przełącz na {{symbol}}",
        "sendAll": "Maks.",
        "scanQR": "zeskanuj kod QR",
        "sendTo": "Wyślij do",
        "fee": "Opłata sieci blockchain: {{fee}}",
        "feeEmpty": "Opłaty zostaną obliczone później",
        "feeTitle": "Opłaty sieci blockchain",
        "feeTotalTitle": "Łączne opłaty sieci blockchain",
        "purpose": "Cel transakcji",
        "comment": "Wiadomość (opcjonalna)",
        "commentDescription": "Ta wiadomość będzie widoczna dla wszystkich w łańcuchu bloków",
        "commentRequired": "Przed wysłaniem sprawdź memo lub tag",
        "commentLabel": "Wiadomość",
        "checkComment": "Sprawdź przed wysłaniem",
        "confirmTitle": "Potwierdź transakcję",
        "confirmManyTitle": "Potwierdź transakcje ({{count}})",
        "unknown": "Nieznana operacja",
        "moreDetails": "Więcej szczegółów",
        "gasFee": "Opłata za gaz",
        "contact": "Twój kontakt",
        "firstTime": "Pierwsza wysyłka",
        "requestsToSign": "{{app}} prosi o podpis",
        "smartContract": "Operacja inteligentnego kontraktu",
        "txsSummary": "Razem",
        "txsTotal": "Łączna kwota",
        "gasDetails": "Szczegóły opłaty za gaz",
        "jettonGas": "Gaz za wysłanie tokenów",
        "unusualJettonsGas": "Gaz kosztuje więcej niż zwykle",
        "unusualJettonsGasTitle": "Opłata za wysłanie tokenów wynosi {{amount}} GRAM",
        "unusualJettonsGasMessage": "Opłata za transakcję tokenami (gaz) jest wyższa niż zwykle",
        "addressNotActive": "Z tego portfela nie wysłano jeszcze żadnej transakcji",
        "wrongJettonTitle": "Niewłaściwy token",
        "wrongJettonMessage": "Próbujesz wysłać token, którego nie masz",
        "notEnoughJettonsTitle": "Za mało tokenów",
        "notEnoughJettonsMessage": "Próbujesz wysłać więcej tokenów, niż masz",
        "aboutFees": "Informacje o opłatach",
        "aboutFeesDescription": "Opłaty w łańcuchu bloków zależą m.in. od obciążenia sieci, rozmiaru transakcji, ceny gazu i konfiguracji sieci. Im większe zapotrzebowanie na przetwarzanie transakcji lub większy rozmiar transakcji (wiadomości lub komentarza), tym wyższe opłaty.",
        "gaslessTransferSwitch": "Zapłać za gaz w {{symbol}}",
        "solana": {
            "error": {
                "title": "Błąd transakcji Solana",
                "networkRequestFailed": "Błąd sieci. Spróbuj ponownie później lub skontaktuj się z pomocą techniczną",
                "connectionTimeout": "Upłynął limit czasu połączenia. Spróbuj ponownie później lub skontaktuj się z pomocą techniczną",
                "connectionRefused": "Odrzucono połączenie. Spróbuj ponownie później lub skontaktuj się z pomocą techniczną",
                "connectionReset": "Połączenie zostało zresetowane. Spróbuj ponownie później lub skontaktuj się z pomocą techniczną",
                "insufficientLamports": "Za mało SOL",
                "insufficientLamportsWithAmount": "Za mało SOL, brakuje {{amount}}",
                "insufficientTokenFunds": "Za mało tokenów",
                "rateLimited": "Duże obciążenie. Spróbuj ponownie później lub skontaktuj się z pomocą techniczną",
                "signingFailed": "Nie udało się podpisać transakcji",
                "insufficientFundsForRentTitle": "Saldo poniżej minimum",
                "insufficientFundsForRent": "Za mało SOL, aby wysłać na adres {{address}}. Szacowane minimalne saldo: {{amount}}",
                "blockhashExpired": "Transakcja wygasła. Spróbuj ponownie",
                "accountNotFound": "Nie znaleziono konta odbiorcy",
                "accountNotInitialized": "Konto odbiorcy nie zostało jeszcze zainicjowane w łańcuchu bloków",
                "insufficientFundsForFee": "Za mało SOL na opłatę transakcyjną",
                "customProgramError": "Błąd programu (kod: {{code}})",
                "transactionTooLarge": "Transakcja jest zbyt duża",
                "duplicateTransaction": "Ta transakcja została już przetworzona",
                "simulationFailed": "Symulacja transakcji nie powiodła się",
                "unknownError": "Wystąpił nieznany błąd"
            }
        }
    },
    "auth": {
        "phoneVerify": "Zweryfikuj numer telefonu",
        "phoneNumber": "Numer telefonu",
        "phoneTitle": "Twój numer",
        "phoneSubtitle": "Wyślemy kod weryfikacyjny, aby potwierdzić\nTwój numer.",
        "codeTitle": "Wpisz kod",
        "codeSubtitle": "Kod weryfikacyjny wysłaliśmy na numer ",
        "codeHint": "Kod",
        "title": "Zaloguj się do {{name}}",
        "message": "prosi o połączenie z kontem {{wallet}} w Twoim portfelu",
        "hint": "Aplikacja nie otrzyma żadnych środków ani dostępu do Twoich monet.",
        "action": "Zezwól",
        "expired": "Ta prośba o uwierzytelnienie wygasła",
        "failed": "Uwierzytelnianie nie powiodło się",
        "completed": "Ta prośba o uwierzytelnienie została już zrealizowana",
        "authorized": "Zatwierdzono prośbę o autoryzację",
        "authorizedDescription": "Możesz już wrócić do aplikacji.",
        "noExtensions": "Nie ma jeszcze rozszerzeń",
        "noApps": "Brak połączonych aplikacji",
        "name": "Połączone aplikacje",
        "yourWallet": "Twój portfel",
        "revoke": {
            "title": "Czy na pewno chcesz cofnąć dostęp?",
            "message": "Portfel zostanie odłączony od aplikacji, ale zawsze możesz spróbować połączyć go ponownie.",
            "action": "Cofnij dostęp"
        },
        "apps": {
            "title": "Zaufane aplikacje",
            "delete": {
                "title": "Usunąć to rozszerzenie?",
                "message": "Portfel zostanie odłączony od rozszerzenia, ale zawsze możesz spróbować połączyć go ponownie."
            },
            "description": "Tutaj zobaczysz aplikacje i rozszerzenia, którym przyznano dostęp. W każdej chwili możesz cofnąć dostęp dowolnemu z nich.",
            "installExtension": "Zainstaluj i otwórz rozszerzenie tej aplikacji",
            "moreWallets": "Więcej portfeli ({{count}})",
            "connectionSecureDescription": "Aplikacja nie otrzyma żadnych środków ani dostępu do Twoich monet.",
            "invalidManifest": "Błąd manifestu aplikacji",
            "invalidManifestDescription": "Aplikacja nie połączyła się z portfelem. Skontaktuj się z jej działem pomocy.",
            "authorized": "Połączono {{name}} z Twoim portfelem"
        },
        "consent": "Klikając „Kontynuuj”, akceptujesz nasze"
    },
    "install": {
        "title": "Prośba o połączenie",
        "message": "<strong>{{name}}</strong> chce połączyć się z Twoim kontem",
        "action": "Zainstaluj"
    },
    "sign": {
        "title": "Prośba o podpis",
        "message": "Poproszono o podpisanie wiadomości",
        "hint": "Aplikacja nie otrzyma środków ani dostępu do Twoich monet.",
        "action": "Podpisz",
        "binary": "Wiadomość z danymi binarnymi",
        "binaryData": "Dane binarne",
        "cellSchema": "Schemat komórki",
        "cellData": "Dane komórki"
    },
    "migrate": {
        "title": "Przenieś stare portfele",
        "subtitle": "Jeśli korzystasz z przestarzałych portfeli, możesz automatycznie przenieść wszystkie środki ze starych adresów.",
        "inProgress": "Przenoszenie starych portfeli…",
        "transfer": "Przenoszenie monet z {{address}}",
        "check": "Sprawdzanie adresu {{address}}",
        "keyStoreTitle": "Zmiana metody zabezpieczeń",
        "keyStoreSubtitle": "Aby stale chronić Twoje klucze, zmieniliśmy sposób ich zabezpieczania. Potrzebujemy Twojej zgody na przeniesienie kluczy do nowego bezpiecznego magazynu.",
        "failed": "Migracja nie powiodła się"
    },
    "qr": {
        "title": "Skieruj aparat na kod QR",
        "requestingPermission": "Prośba o dostęp do aparatu…",
        "noPermission": "Zezwól na dostęp do aparatu, aby skanować kody QR",
        "requestPermission": "Otwórz ustawienia",
        "failedToReadFromImage": "Nie udało się odczytać kodu QR z obrazu",
        "galleryPermissionTitle": "Wymagana zgoda",
        "galleryPermissionMessage": "Aby skanować kody QR ze zdjęć, aplikacja potrzebuje dostępu do galerii"
    },
    "products": {
        "addNew": "Dodaj nowy produkt",
        "tonConnect": {
            "errors": {
                "connection": "Błąd połączenia",
                "invalidKey": "Nieprawidłowy klucz dApp",
                "invalidSession": "Nieprawidłowa sesja",
                "invalidTestnetFlag": "Nieprawidłowa sieć",
                "alreadyCompleted": "Już zrealizowano żądanie",
                "unknown": "Wystąpił nieznany błąd. Spróbuj ponownie lub skontaktuj się z pomocą techniczną"
            },
            "successAuth": "Połączono"
        },
        "savings": "Oszczędności",
        "accounts": "Tokeny",
        "services": "Rozszerzenia",
        "oldWallets": {
            "title": "Stare portfele",
            "subtitle": "Dotknij, aby przenieść stare portfele"
        },
        "transactionRequest": {
            "title": "Otrzymano prośbę o transakcję",
            "subtitle": "Dotknij, aby zobaczyć prośbę",
            "groupTitle": "Prośby o transakcje",
            "wrongNetwork": "Niewłaściwa sieć",
            "wrongFrom": "Niewłaściwy nadawca",
            "invalidFrom": "Nieprawidłowy adres nadawcy",
            "noConnection": "Aplikacja nie jest połączona",
            "expired": "Żądanie wygasło",
            "invalidRequest": "Nieprawidłowe żądanie",
            "failedToReport": "Transakcja została wysłana, ale Tonhub nie zdołał powiadomić aplikacji.",
            "failedToReportCanceled": "Tonhub nie zdołał przekazać wyniku aplikacji."
        },
        "signatureRequest": {
            "title": "Poproszono o podpis",
            "subtitle": "Dotknij, aby zobaczyć prośbę"
        },
        "staking": {
            "stakedUsde": "USDe w stakingu",
            "earnings": "Zarobki",
            "title": "Staking Gram (dawniej TON)",
            "usdeTitle": "Staking USDe",
            "balance": "Saldo stakingu",
            "subtitle": {
                "join": "Zarabiaj do {{apy}}% dzięki {{tokenName}}",
                "joined": "Zarabiaj do {{apy}}%",
                "rewards": "Szacowane odsetki",
                "apy": "APY wpłaty: ~13,3",
                "devPromo": "Pomnóż monety testowe"
            },
            "pools": {
                "title": "Pule stakingowe",
                "active": "Aktywne",
                "best": "Najlepsze",
                "alternatives": "Alternatywa",
                "private": "Pule prywatne",
                "restrictedTitle": "Dostęp do puli jest ograniczony",
                "restrictedMessage": "Ta pula stakingowa jest dostępna tylko dla członków Whales Club",
                "viewClub": "Zobacz Whales Club",
                "nominators": "Nominatorzy",
                "nominatorsDescription": "Dla wszystkich",
                "club": "Klub",
                "clubDescription": "Dla członków Whales Club",
                "team": "Zespół",
                "teamDescription": "Dla zespołu Ton Whales i 15 najlepszych członków Whales Club",
                "joinClub": "Dołącz",
                "joinTeam": "Dołącz",
                "clubBanner": "Dołącz do naszego klubu",
                "clubBannerLearnMore": "Poznaj nasz klub",
                "clubBannerDescription": "Dla członków Whales Club",
                "teamBanner": "Dołącz do naszego zespołu",
                "teamBannerLearnMore": "Poznaj nasz zespół",
                "teamBannerDescription": "Dla naszego zespołu i 15 najlepszych członków Whales Club",
                "epnPartners": "Partnerzy ePN",
                "epnPartnersDescription": "Dołącz do ponad 200 000 webmasterów",
                "moreAboutEPN": "Informacje",
                "lockups": "Pula zablokowanych środków",
                "lockupsDescription": "Pozwala posiadaczom dużych kwot zablokowanych w TON uzyskać dodatkowy dochód",
                "tonkeeper": "Tonkeeper",
                "tonkeeperDescription": "Prosty w obsłudze portfel mobilny w sieci TON",
                "liquid": "Płynny staking",
                "liquidDescription": "Przekaż GRAM do stakingu i otrzymaj w zamian tokeny wsTON",
                "rateTitle": "Kurs wymiany",
                "liquidUsde": "Płynny staking USDe",
                "liquidUsdeDescription": "Przekaż USDe do stakingu i otrzymaj w zamian tokeny tsUSDe",
                "ethenaPoints": "Zdobądź więcej nagród",
                "ethenaPointsDescription": "Dokończ weryfikację, aby zwiększyć nagrody za staking"
            },
            "transfer": {
                "stakingWarning": "W każdej chwili możesz rozpocząć staking lub zwiększyć stawkę o dowolną kwotę. Pamiętaj o kwocie minimalnej: {{minAmount}}",
                "depositStakeTitle": "Staking",
                "depositStakeConfirmTitle": "Potwierdź staking",
                "withdrawStakeTitle": "Wniosek o wypłatę",
                "withdrawStakeConfirmTitle": "Potwierdź wypłatę",
                "topUpTitle": "Doładuj",
                "topUpConfirmTitle": "Potwierdź doładowanie",
                "notEnoughStaked": "Masz za mało monet w stakingu",
                "confirmWithdraw": "Zleć wypłatę",
                "confirmWithdrawReady": "Wypłać teraz",
                "restrictedTitle": "Dostęp do tej puli stakingowej jest ograniczony",
                "restrictedMessage": "Jeśli adresu portfela nie ma na liście dozwolonych adresów, środki nie wezmą udziału w stakingu. Pozostaną w saldzie puli do wypłaty",
                "notEnoughCoinsFee": "W portfelu brakuje GRAM na pokrycie opłaty. Na saldzie głównym musisz mieć więcej niż {{amount}} GRAM. Środki w stakingu się nie liczą.",
                "notEnoughCoins": "W portfelu brakuje środków na zwiększenie salda stakingu",
                "ledgerSignText": "Staking: {{action}}"
            },
            "nextCycle": "Następny cykl",
            "cycleNote": "Wszystkie transakcje są realizowane po zakończeniu cyklu",
            "cycleNoteWithdraw": "Zlecenie zostanie zrealizowane po zakończeniu cyklu. Wypłatę trzeba będzie potwierdzić ponownie.",
            "buttonTitle": "Przekaż do stakingu",
            "balanceTitle": "Saldo stakingu",
            "actions": {
                "deposit": "Wpłać",
                "top_up": "Doładuj",
                "withdraw": "Wypłać",
                "calc": "Oblicz",
                "swap": "Wymień natychmiast"
            },
            "join": {
                "title": "Zostań walidatorem TON",
                "message": "Staking przynosi korzyści całemu ekosystemowi TON. Możesz pomagać w zabezpieczaniu sieci i zdobywać za to nagrody",
                "buttonTitle": "Zacznij zarabiać",
                "moreAbout": "Więcej o puli stakingowej Ton Whales",
                "earn": "Zarabiaj do",
                "onYourTons": "na swoich GRAM",
                "apy": "13,3%",
                "yearly": "APY",
                "cycle": "Odbieraj nagrody za staking co 36 godzin",
                "ownership": "GRAM w stakingu nadal należą do Ciebie",
                "withdraw": "Wypłacaj i doładowuj w dowolnym momencie",
                "successTitle": "Przekazano {{amount}} GRAM do stakingu",
                "successEtimation": "Twoje szacowane roczne zarobki to {{amount}} GRAM (${{price}}).",
                "successNote": "Twoje GRAM w stakingu zostaną aktywowane na początku kolejnego cyklu."
            },
            "pool": {
                "balance": "Łącznie w stakingu",
                "members": "Nominatorzy",
                "profitability": "Rentowność"
            },
            "empty": {
                "message": "Nie masz jeszcze transakcji"
            },
            "pending": "oczekuje",
            "withdrawStatus": {
                "pending": "Wypłata oczekuje",
                "ready": "Gotowe do wypłaty",
                "withdrawNow": "Dotknij, aby wypłacić teraz"
            },
            "depositStatus": {
                "pending": "Wpłata oczekuje"
            },
            "withdraw": "Wypłać",
            "sync": "Pobieranie danych stakingu",
            "unstake": {
                "title": "Czy na pewno chcesz zlecić wypłatę?",
                "message": "Pamiętaj, że po zleceniu wypłaty wszystkie oczekujące wpłaty również zostaną zwrócone."
            },
            "unstakeLiquid": {
                "title": "Wypłać wsTON",
                "message": "Możesz wypłacić środki bezpośrednio po zakończeniu cyklu lub od razu wymienić wsTON na GRAM na "
            },
            "unstakeLiquidUsde": {
                "title": "Wypłać tsUSDe",
                "message": "Możesz wypłacić środki zaraz po zakończeniu blokady (7 dni od pierwszego wniosku o zakończenie stakingu) lub natychmiast wymienić tsUSDe na USDe na platformie "
            },
            "learnMore": "Informacje",
            "moreInfo": "Więcej informacji",
            "calc": {
                "yearly": "Nagrody roczne",
                "monthly": "Nagrody miesięczne",
                "daily": "Nagrody dzienne",
                "note": "Uwzględniono wszystkie opłaty",
                "text": "Kalkulator zarobków",
                "yearlyTopUp": "Zysk po doładowaniu",
                "yearlyTotal": "Suma nagród w ciągu roku",
                "yearlyCurrent": "Obecny zysk (w skali roku)",
                "topUpTitle": "Twoje roczne nagrody",
                "goToTopUp": "Przejdź do doładowania"
            },
            "info": {
                "rate": "do 13,3%",
                "rateTitle": "APY",
                "frequency": "Co 36 godzin",
                "frequencyTitle": "Częstotliwość nagród",
                "minDeposit": "Minimalna wpłata",
                "poolFee": "3,3%",
                "poolFeeTitle": "Prowizja puli",
                "depositFee": "Opłata za wpłatę",
                "withdrawFee": "Opłata za wypłatę",
                "withdrawRequestFee": "Opłata za zlecenie wypłaty",
                "withdrawCompleteFee": "Opłata za zlecenie finalizacji wypłaty",
                "depositFeeDescription": "Opłata za wpłatę GRAM. Niewykorzystana kwota wróci do portfela.",
                "withdrawFeeDescription": "Ilość GRAM do przesłania na pokrycie opłat za wypłatę. Niewykorzystana kwota wróci do portfela",
                "withdrawCompleteDescription": "Ilość GRAM do przesłania na pokrycie opłat za finalizację wypłaty. Niewykorzystana kwota wróci do portfela",
                "blockchainFee": "Opłata sieci blockchain",
                "cooldownTitle": "Okres uproszczony",
                "cooldownActive": "Aktywne",
                "cooldownInactive": "Nieaktywne",
                "cooldownDescription": "W tym okresie wszystkie transakcje są realizowane natychmiast",
                "cooldownAlert": "Każdy cykl stakingu zaczyna się okresem uproszczonym. Wypłaty i doładowania są wtedy natychmiastowe, bez czekania na koniec cyklu. Wypłata nie wymaga drugiej transakcji, więc opłata jest o połowę niższa. Jeśli okres uproszczony trwa w obu pulach, możesz przenieść między nimi środki bez utraty zysku z cyklu.",
                "lockedAlert": "W trakcie cyklu stakingu wypłaty i wpłaty oczekują na realizację. Wszystkie transakcje są realizowane po zakończeniu cyklu"
            },
            "minAmountWarning": "Minimalna kwota to {{minAmount}} GRAM",
            "tryAgainLater": "Spróbuj ponownie później",
            "banner": {
                "estimatedEarnings": "Twoje szacowane roczne zarobki spadną o {{amount}} GRAM ({{price}})",
                "estimatedEarningsDev": "Twoje szacowane roczne zarobki spadną",
                "message": "Czy na pewno chcesz zakończyć staking?"
            },
            "activePools": "Aktywne pule",
            "analytics": {
                "operations": "Operacje",
                "operationsDescription": "Doładowania i wypłaty",
                "analyticsTitle": "Analityka",
                "analyticsSubtitle": "Łączny zysk",
                "labels": {
                    "week": "1 tyg.",
                    "month": "1 mies.",
                    "year": "1 rok",
                    "allTime": "Wszystkie"
                }
            }
        },
        "holders": {
            "title": "Konto bankowe",
            "loadingLongerTitle": "Problemy z połączeniem",
            "loadingLonger": "Sprawdź połączenie z internetem i odśwież stronę. Jeśli problem nie ustąpi, skontaktuj się z pomocą techniczną",
            "accounts": {
                "title": "Wydatki",
                "prepaidTitle": "Karty przedpłacone",
                "account": "Konto",
                "basicAccount": "Konto płatnicze",
                "proAccount": "Konto Pro",
                "noCards": "Brak kart",
                "prepaidCard": "Karta przedpłacona Tonhub *{{lastFourDigits}}",
                "prepaidCardDescription": "Karta do codziennych zakupów z możliwością doładowania",
                "hiddenCards": "Ukryte karty",
                "hiddenAccounts": "Ukryte konta",
                "primaryName": "Konto główne",
                "paymentName": "Konto płatnicze {{accountIndex}}",
                "vestingName": "Konto powiernicze {{accountIndex}}",
                "vestingPrimaryName": "Konto powiernicze",
                "topUp": "Doładuj konto",
                "addNew": "Dodaj nowe konto",
                "network": "Sieć {{networkName}}"
            },
            "physicalCard": {
                "supportMessage": "Dzień dobry, mam pytanie dotyczące dostawy mojej fizycznej karty Holders."
            },
            "pageTitles": {
                "general": "Karty Tonhub",
                "card": "Karta Tonhub",
                "cardDetails": "Dane karty",
                "cardCredentials": "Dane karty",
                "cardLimits": "Limity karty {{cardNumber}}",
                "cardLimitsDefault": "Limity karty",
                "cardDeposit": "Doładuj GRAM",
                "transfer": "Przelew",
                "cardSmartContract": "Inteligentny kontrakt karty",
                "setUpCard": "Skonfiguruj kartę",
                "pin": "Zmień PIN karty"
            },
            "card": {
                "card": "Karta",
                "cards": "Karty Holders",
                "title": "Karta Tonhub {{cardNumber}}",
                "defaultSubtitle": "Płać kartą w USDT lub GRAM, gdziekolwiek jesteś",
                "defaultTitle": "Karta Tonhub",
                "eurSubtitle": "Tonhub EUR",
                "type": {
                    "physical": "Karta fizyczna",
                    "virtual": "Wirtualna"
                },
                "notifications": {
                    "type": {
                        "card_ready": "Aktywowano kartę",
                        "deposit": "Doładowanie karty",
                        "charge": "Płatność",
                        "charge_failed": "Płatność",
                        "limits_change": {
                            "pending": "Zmiana limitów w toku",
                            "completed": "Zmieniono limity"
                        },
                        "card_withdraw": "Przelew do portfela",
                        "contract_closed": "Kontrakt zamknięty",
                        "card_block": "Karta zablokowana",
                        "card_freeze": "Karta zamrożona",
                        "card_unfreeze": "Karta odmrożona",
                        "card_paid": "Wydanie karty bankowej"
                    },
                    "category": {
                        "deposit": "Doładowanie",
                        "card_withdraw": "Przelew",
                        "charge": "Zakupy",
                        "charge_failed": "Zakupy",
                        "other": "Inne"
                    },
                    "status": {
                        "charge_failed": {
                            "limit": {
                                "onetime": "Niepowodzenie (przekroczono limit transakcji)",
                                "daily": "Niepowodzenie (przekroczono limit dzienny)",
                                "monthly": "Niepowodzenie (przekroczono limit miesięczny)"
                            },
                            "failed": "Niepowodzenie"
                        },
                        "completed": "Zakończono"
                    }
                }
            },
            "confirm": {
                "title": "Czy na pewno chcesz zamknąć ten ekran?",
                "message": "Ta czynność spowoduje odrzucenie wszystkich zmian"
            },
            "enroll": {
                "poweredBy": "Na bazie TON, z technologią Holders",
                "description_1": "Tylko Ty zarządzasz inteligentnym kontraktem",
                "description_2": "Tylko Ty masz dostęp do swoich środków",
                "description_3": "Twoje pieniądze naprawdę należą do Ciebie",
                "moreInfo": "Więcej o Holders",
                "buttonSub": "Weryfikacja KYC i wydanie karty zajmują około 5 minut",
                "failed": {
                    "title": "Autoryzacja nie powiodła się",
                    "noAppData": "Brak danych aplikacji",
                    "noDomainKey": "Brak klucza domeny",
                    "createDomainKey": "Podczas tworzenia klucza domeny",
                    "fetchToken": "Podczas pobierania tokenu",
                    "createSignature": "Podczas tworzenia podpisu"
                },
                "ledger": {
                    "confirmTitle": "Kontynuuj z Ledger",
                    "confirmMessage": "Podpisz autoryzację i potwierdź adres portfela"
                }
            },
            "otpBanner": {
                "title": "Nowa prośba o płatność",
                "accept": "Akceptuj",
                "decline": "Odrzuć",
                "expired": "Wygasło"
            },
            "banner": {
                "fewMore": "Zostało tylko kilka kroków",
                "ready": "Weryfikacja zakończona! Karta jest gotowa!",
                "readyAction": "Odbierz teraz",
                "emailAction": "Potwierdź adres e-mail",
                "kycAction": "Potwierdź tożsamość",
                "failedAction": "Weryfikacja nie powiodła się",
                "dogsTitle": "Teraz obsługujemy DOGS",
                "dogsSubtitle": "Łatwo doładuj kartę za pomocą DOGS"
            },
            "dogsbanner": {
                "subtitle": "Dostosuj kartę dzięki DOGS i płać na całym świecie, korzystając z dodatkowych funkcji.",
                "action": "Dostosuj kartę"
            },
            "transaction": {
                "type": {
                    "cardReady": "Aktywowano kartę",
                    "accountReady": "Aktywowano konto",
                    "deposit": "Doładowanie konta",
                    "prepaidTopUp": "Doładowanie karty przedpłaconej",
                    "payment": "Płatność",
                    "decline": "Odmowa płatności",
                    "refund": "Zwrot środków",
                    "limitsChanging": "Zmiana limitów w toku",
                    "limitsChanged": "Zmieniono limity",
                    "cardWithdraw": "Przelew do portfela",
                    "contractClosed": "Kontrakt zamknięty",
                    "cardBlock": "Karta zablokowana",
                    "cardFreeze": "Karta zamrożona",
                    "cardUnfreeze": "Karta odmrożona",
                    "cardPaid": "Wydanie karty bankowej",
                    "unknown": "Nieznane"
                },
                "rejectReason": {
                    "approve": "brak danych",
                    "generic": "Wygląda na to, że wystąpił problem. Spróbuj ponownie. Jeśli błąd nie ustąpi, skontaktuj się z obsługą klienta",
                    "fraud_or_ban": "Wygląda na to, że wystąpił problem. Spróbuj ponownie. Jeśli błąd nie ustąpi, skontaktuj się z obsługą klienta",
                    "not_able_to_trace_back_to_original_transaction": "Wygląda na to, że wystąpił problem. Spróbuj ponownie. Jeśli błąd nie ustąpi, skontaktuj się z obsługą klienta",
                    "do_not_honour": "Nie możemy wykonać tej operacji u tego sprzedawcy",
                    "card_not_effective": "Transakcję odrzucono, ponieważ karta jest zablokowana. Aby kontynuować, odblokuj kartę w aplikacji mobilnej lub skontaktuj się z obsługą klienta",
                    "expired_card": "Karta straciła ważność. Zamów nową w aplikacji mobilnej",
                    "incorrect_pin": "Wygląda na to, że wystąpił problem z kodem PIN karty. Sprawdź dane i spróbuj ponownie. Jeśli problem nie ustąpi, skontaktuj się z obsługą klienta",
                    "cvc2_or_cvv2_incorrect": "Nieprawidłowy CVV. Sprawdź trzycyfrowy kod na odwrocie karty i spróbuj ponownie",
                    "incorrect_expiry_date": "Nieprawidłowa data ważności. Sprawdź datę na karcie lub w aplikacji mobilnej i spróbuj ponownie",
                    "invalid_card_number": "Nieprawidłowy numer karty. Sprawdź numer na karcie lub w aplikacji mobilnej i spróbuj ponownie",
                    "blocked_merchant_country_code": "Tej karty nie można używać do transakcji w tym kraju",
                    "insufficient_funds": "Na koncie brakuje środków na tę transakcję. Doładuj konto i spróbuj ponownie",
                    "exceeds_contactless_payments_daily_limit": "Transakcję odrzucono, bo przekracza dzienny limit wydatków. Skontaktuj się z obsługą klienta lub spróbuj ponownie jutro",
                    "exceeds_contactless_payments_monthly_limit": "Transakcję odrzucono, bo przekracza miesięczny limit wydatków. Skontaktuj się z obsługą klienta lub spróbuj ponownie później",
                    "exceeds_contactless_payments_transaction_limit": "Transakcję odrzucono, bo przekracza maksymalną kwotę pojedynczej transakcji. Skontaktuj się z obsługą klienta",
                    "exceeds_contactless_payments_weekly_limit": "Transakcję odrzucono, bo przekracza tygodniowy limit wydatków. Skontaktuj się z obsługą klienta lub spróbuj ponownie później",
                    "exceeds_daily_overall_limit": "Transakcję odrzucono, bo przekracza dzienny limit wydatków na karcie. Skontaktuj się z obsługą klienta lub spróbuj ponownie jutro",
                    "exceeds_internet_purchase_payments_daily_limit": "Transakcję odrzucono, bo przekracza dzienny limit transakcji internetowych. Skontaktuj się z obsługą klienta lub spróbuj ponownie jutro",
                    "exceeds_internet_purchase_payments_monthly_limit": "Transakcję odrzucono, bo przekracza miesięczny limit transakcji internetowych. Skontaktuj się z obsługą klienta lub spróbuj ponownie później",
                    "exceeds_internet_purchase_payments_transaction_limit": "Transakcję odrzucono, bo przekracza maksymalną kwotę pojedynczej transakcji. Skontaktuj się z obsługą klienta",
                    "exceeds_internet_purchase_payments_weekly_limit": "Transakcję odrzucono, bo przekracza tygodniowy limit transakcji internetowych. Skontaktuj się z obsługą klienta lub spróbuj ponownie później",
                    "exceeds_monthly_overall_limit": "Transakcję odrzucono, bo przekracza miesięczny limit wydatków na karcie. Skontaktuj się z obsługą klienta lub spróbuj ponownie później",
                    "exceeds_purchases_daily_limit": "Transakcję odrzucono, bo przekracza dzienny limit wydatków na karcie. Skontaktuj się z obsługą klienta lub spróbuj ponownie jutro",
                    "exceeds_purchases_monthly_limit": "Transakcję odrzucono, bo przekracza miesięczny limit wydatków na karcie. Skontaktuj się z obsługą klienta lub spróbuj ponownie później",
                    "exceeds_purchases_transaction_limit": "Transakcję odrzucono, bo przekracza maksymalną kwotę pojedynczej transakcji. Skontaktuj się z obsługą klienta",
                    "exceeds_purchases_weekly_limit": "Transakcję odrzucono, bo przekracza tygodniowy limit wydatków na karcie. Skontaktuj się z obsługą klienta lub spróbuj ponownie później",
                    "exceeds_settlement_risk_limit": "Transakcję odrzucono z powodu przekroczenia maksymalnej kwoty transakcji. Skontaktuj się z pomocą techniczną.",
                    "exceeds_weekly_overall_limit": "Transakcję odrzucono, bo przekracza tygodniowy limit wydatków na karcie. Skontaktuj się z obsługą klienta lub spróbuj ponownie później",
                    "exceeds_withdrawal_amount_limit": "Transakcję odrzucono, bo przekracza limit wypłat gotówki z karty. Skontaktuj się z obsługą klienta",
                    "exceeds_withdrawal_maximum_limit": "Transakcję odrzucono, bo przekracza limit wypłat gotówki z karty. Skontaktuj się z obsługą klienta",
                    "exceeds_withdrawal_minimum_limit": "Nieprawidłowa kwota transakcji",
                    "exceeds_withdrawals_daily_limit": "Transakcję odrzucono, bo przekracza dzienny limit wypłat gotówki z karty. Skontaktuj się z obsługą klienta lub spróbuj ponownie jutro",
                    "exceeds_withdrawals_monthly_limit": "Transakcję odrzucono, bo przekracza miesięczny limit wypłat gotówki z karty. Skontaktuj się z obsługą klienta lub spróbuj ponownie później",
                    "exceeds_withdrawals_transaction_limit": "Transakcję odrzucono z powodu przekroczenia limitu wypłat gotówki z karty. Skontaktuj się z pomocą techniczną lub spróbuj jutro.",
                    "exceeds_withdrawals_weekly_limit": "Transakcję odrzucono, bo przekracza tygodniowy limit wypłat gotówki z karty. Skontaktuj się z obsługą klienta lub spróbuj ponownie później",
                    "transaction_not_permitted_to_card_holder": "Nieobsługiwany typ transakcji. Skontaktuj się ze sprzedawcą",
                    "blocked_merchant_category_code": "Nie możemy wykonać tej operacji u tego sprzedawcy",
                    "blocked_merchant_id": "Nie możemy wykonać tej operacji u tego sprzedawcy",
                    "blocked_merchant_name": "Nie możemy wykonać tej operacji u tego sprzedawcy",
                    "blocked_terminal_id": "Wygląda na to, że wystąpił problem. Spróbuj ponownie. Jeśli błąd nie ustąpi, skontaktuj się z obsługą klienta",
                    "no_card_record": "Wygląda na to, że wystąpił problem. Spróbuj ponownie. Jeśli błąd nie ustąpi, skontaktuj się z obsługą klienta",
                    "suspected_fraud": "Wygląda na to, że wystąpił problem. Spróbuj ponownie. Jeśli błąd nie ustąpi, skontaktuj się z obsługą klienta",
                    "token_not_effective": "Wygląda na to, że wystąpił problem. Spróbuj ponownie. Jeśli błąd nie ustąpi, skontaktuj się z obsługą klienta",
                    "client_system_malfunction": "Wygląda na to, że wystąpił problem. Spróbuj ponownie. Jeśli błąd nie ustąpi, skontaktuj się z obsługą klienta",
                    "system_malfunction": "Wygląda na to, że wystąpił problem. Spróbuj ponownie. Jeśli błąd nie ustąpi, skontaktuj się z obsługą klienta",
                    "contactless_payments_switched_off": "Transakcję odrzucono, bo na karcie wyłączono płatności zbliżeniowe. Skontaktuj się z obsługą klienta",
                    "internet_purchase_payments_switched_off": "Transakcję odrzucono, bo na karcie wyłączono zakupy internetowe. Skontaktuj się z obsługą klienta",
                    "withdrawals_switched_off": "Transakcję odrzucono, bo na karcie wyłączono wypłaty gotówki. Skontaktuj się z obsługą klienta",
                    "purchases_switched_off": "Transakcję odrzucono, bo na karcie wyłączono zakupy. Skontaktuj się z obsługą klienta",
                    "advice_acknowledged_no_financial_liability_accepted": "Nie możemy wykonać tej operacji u tego sprzedawcy",
                    "merchant_without_3ds": "Nie możemy wykonać tej operacji u tego sprzedawcy"
                },
                "to": {
                    "single": "Do",
                    "prepaidCard": "Na kartę przedpłaconą",
                    "wallet": "Do portfela",
                    "account": "Na konto"
                },
                "from": {
                    "single": "Od",
                    "prepaidCard": "Z karty przedpłaconej",
                    "wallet": "Z portfela",
                    "account": "Z konta"
                },
                "category": {
                    "transfers": "Wypłaty",
                    "purchase": "Zakup",
                    "cash": "Wypłaty gotówki",
                    "other": "Inne",
                    "deposit": "Doładowania"
                },
                "status": {
                    "failed": "Niepowodzenie",
                    "overOnetimeFailed": "Niepowodzenie (przekroczono limit transakcji)",
                    "overDailyFailed": "Niepowodzenie (przekroczono limit dzienny)",
                    "overMonthlyFailed": "Niepowodzenie (przekroczono limit miesięczny)",
                    "complete": "Dokończ"
                },
                "statsBlock": {
                    "title": "Transakcje",
                    "description": "Wydatki: {{month}}",
                    "spent": "Wydano",
                    "in": "w miesiącu {{month}}"
                },
                "list": {
                    "emptyText": "Brak transakcji"
                },
                "single": {
                    "report": "Zgłoś problem"
                },
                "pendingPopover": {
                    "title": "Transakcja oczekująca",
                    "cancelButtonText": "Pokaż szczegóły transakcji",
                    "text": "Trwa weryfikacja w łańcuchu bloków. Może to potrwać kilka minut"
                }
            },
            "noDirectDeposit": {
                "warningTitle": "Wpłaty bezpośrednie nie są obsługiwane",
                "alertTitle": "Zaktualizowaliśmy kontrakt",
                "alertDescription": "Utwórz nowe konto i przenieś na nie wszystkie środki oraz karty. Jest bezpieczniejsze i obsługuje wpłaty bezpośrednie",
                "buttonTitle": "Utwórz nowe konto"
            },
            "dogsInvite": {
                "title": "Zacznij od karty DOGS",
                "subtitle": "Tutaj możesz założyć kartę DOGS i doładować ją bezpośrednio w DOGS. Szybka konfiguracja i proste doładowania w jednym miejscu."
            }
        }
    },
    "welcome": {
        "title": "Tonhub",
        "titleDev": "Portfel Ton Sandbox",
        "subtitle": "Prosty i bezpieczny portfel TON",
        "subtitleDev": "Portfel dla programistów",
        "createWallet": "Utwórz nowy portfel",
        "importWallet": "Mam już portfel",
        "slogan": "Oto nowy Tonhub",
        "sloganDev": "Oto Ton Sandbox",
        "slide_1": {
            "title": "Pod ochroną",
            "subtitle": "Niezawodny inteligentny kontrakt, Touch ID lub Face ID z kodem urządzenia i wszystkie transakcje w zdecentralizowanym łańcuchu bloków"
        },
        "slide_2": {
            "title": "Z atrakcyjną kartą kryptowalutową",
            "subtitle": "Zamów kartę już teraz. Przelewy wewnętrzne i zakupy w kilka minut.\nWszystko to z wyjątkową kartą Tonhub"
        },
        "slide_3": {
            "title": "Szybkość",
            "subtitle": "Dzięki wyjątkowej architekturze TON transakcje trwają kilka sekund"
        }
    },
    "legal": {
        "title": "Informacje prawne",
        "subtitle": "Znam i akceptuję",
        "create": "Utwórz kopię zapasową",
        "createSubtitle": "Przechowuj frazę odzyskiwania w bezpiecznym miejscu i nikomu jej nie udostępniaj. W razie utraty urządzenia to jedyny sposób, by uzyskać dostęp do portfela.",
        "privacyPolicy": "Polityka prywatności",
        "termsOfService": "Warunki korzystania"
    },
    "create": {
        "addNew": "Utwórz nowy portfel",
        "inProgress": "Tworzenie…",
        "backupTitle": "Twoja fraza odzyskiwania",
        "backupSubtitle": "Zapisz te 24 słowa dokładnie w tej kolejności i przechowuj je w tajnym miejscu",
        "okSaved": "Gotowe, zapisane",
        "copy": "Kopiuj do schowka"
    },
    "import": {
        "title": "Wpisz frazę odzyskiwania",
        "subtitle": "Aby odzyskać dostęp do portfela, wpisz 24 tajne słowa zapisane przy jego tworzeniu",
        "fullSeedPlaceholder": "Wpisz 24 tajne słowa",
        "fullSeedPaste": "Możesz też wkleić całą frazę odzyskiwania, oddzielając słowa spacjami"
    },
    "secure": {
        "title": "Zabezpiecz portfel",
        "titleUnprotected": "Urządzenie nie jest zabezpieczone",
        "subtitle": "Biometria pomaga zadbać o to, by nikt poza Tobą nie zatwierdzał przelewów.",
        "subtitleUnprotected": "Zdecydowanie zalecamy włączenie kodu urządzenia, aby chronić swoje aktywa.",
        "subtitleNoBiometrics": "Zdecydowanie zalecamy włączenie biometrii na urządzeniu, aby chronić swoje aktywa. Biometria pomaga zadbać o to, by nikt poza Tobą nie zatwierdzał przelewów.",
        "messageNoBiometrics": "Zdecydowanie zalecamy włączenie biometrii na urządzeniu, aby chronić swoje aktywa.",
        "protectFaceID": "Włącz Face ID",
        "protectTouchID": "Włącz Touch ID",
        "protectBiometrics": "Włącz biometrię",
        "protectPasscode": "Włącz kod urządzenia",
        "upgradeTitle": "Wymagana aktualizacja",
        "upgradeMessage": "Zezwól aplikacji na dostęp do kluczy portfela na czas aktualizacji. W jej trakcie żadne środki nie zostaną przeniesione. Upewnij się, że masz kopię zapasową kluczy.",
        "allowUpgrade": "Zezwól na aktualizację",
        "backup": "Utwórz kopię tajnych słów",
        "onLaterTitle": "Skonfiguruj później",
        "onLaterMessage": "Ochronę możesz skonfigurować później w ustawieniach",
        "onLaterButton": "Skonfiguruj później",
        "onBiometricsError": "Błąd uwierzytelniania biometrycznego",
        "lockAppWithAuth": "Wymagaj uwierzytelnienia przy logowaniu do aplikacji",
        "methodPasscode": "kod urządzenia",
        "passcodeSetupDescription": "PIN pomaga chronić portfel przed nieuprawnionym dostępem"
    },
    "backup": {
        "title": "Twoja fraza odzyskiwania",
        "subtitle": "Zapisz te 24 słowa w podanej niżej kolejności i przechowuj je w bezpiecznym, tajnym miejscu."
    },
    "backupIntro": {
        "title": "Utwórz kopię zapasową portfela",
        "subtitle": "Czy na pewno masz zapisane wszystkie 24 tajne słowa?",
        "saved": "Tak, mam je zapisane",
        "goToBackup": "Nie, przejdź do kopii zapasowej"
    },
    "errors": {
        "incorrectWords": {
            "title": "Nieprawidłowe słowa",
            "message": "Wpisane tajne słowa są nieprawidłowe. Sprawdź je dokładnie i spróbuj ponownie."
        },
        "secureStorageError": {
            "title": "Błąd bezpiecznego magazynu",
            "message": "Niestety nie możemy zapisać danych."
        },
        "title": "Ups!",
        "invalidNumber": "To nie jest prawidłowa liczba. Sprawdź wpisaną wartość i spróbuj ponownie.",
        "codeTooManyAttempts": "Zbyt wiele prób. Spróbuj ponownie za 15 minut.",
        "codeInvalid": "Wpisany kod jest nieprawidłowy. Sprawdź go i spróbuj ponownie.",
        "unknown": "Ojej, nieznany błąd. Nie mam pojęcia, co się dzieje. Spróbujesz wyłączyć i włączyć ponownie?"
    },
    "confirm": {
        "logout": {
            "title": "Czy na pewno chcesz odłączyć portfel od tej aplikacji i usunąć z niej wszystkie swoje dane?",
            "selectedWalletMessage": "Z tego urządzenia zostanie usunięty tylko ten portfel. Przed odłączeniem upewnij się, że masz zapisaną jego frazę odzyskiwania.",
            "message": "Wszystkie konta zostaną usunięte z tego urządzenia. Zanim przejdziesz dalej, upewnij się, że masz kopię zapasową 24 tajnych słów."
        },
        "changeCurrency": "Zmień walutę główną na {{currency}}"
    },
    "neocrypto": {
        "buttonTitle": "kup",
        "alert": {
            "title": "Jak przebiega płatność",
            "message": "Wypełnij wymagane pola -> Wybierz kryptowalutę, podaj adres portfela i kwotę zakupu -> Przejdź do płatności -> Podaj prawidłowe dane rozliczeniowe. Nasi partnerzy bezpiecznie obsłużą płatność kartą kredytową -> Dokończ zakup. Nie potrzebujesz konta!"
        },
        "title": "Kup GRAM kartą kredytową za USD, EUR lub RUB",
        "description": "Nastąpi przekierowanie do Neocrypto. Usługi płatnicze świadczy Neocrypto, odrębna platforma należąca do podmiotu trzeciego.\n\nPrzed skorzystaniem z usług Neocrypto przeczytaj i zaakceptuj warunki korzystania z tej platformy",
        "doNotShow": "Nie pokazuj ponownie dla Neocrypto",
        "termsAndPrivacy": "Znam i akceptuję ",
        "confirm": {
            "title": "Czy na pewno chcesz zamknąć ten formularz?",
            "message": "Ta czynność spowoduje odrzucenie wszystkich zmian"
        }
    },
    "known": {
        "deposit": "Wpłata",
        "depositOk": "Wpłata przyjęta",
        "withdraw": "Wniosek o wypłatę {{coins}} GRAM",
        "withdrawAll": "Zleć wypłatę wszystkich monet",
        "withdrawLiquid": "Wypłata",
        "withdrawCompleted": "Wypłata zakończona",
        "withdrawRequested": "Zlecono wypłatę",
        "upgrade": "Zaktualizuj kod do {{hash}}",
        "upgradeOk": "Aktualizacja zakończona",
        "cashback": "Tokenback",
        "tokenSent": "Wysłano token",
        "tokenReceived": "Odebrano token",
        "holders": {
            "topUpTitle": "Kwota doładowania",
            "accountTopUp": "Doładowanie o {{amount}} GRAM",
            "accountJettonTopUp": "Doładowanie konta",
            "limitsChange": "Zmiana limitów",
            "limitsTitle": "Limity",
            "limitsOneTime": "Na transakcję",
            "limitsDaily": "Dziennie",
            "limitsMonthly": "Miesięcznie",
            "accountLimitsChange": "Zmiana limitów"
        }
    },
    "jetton": {
        "token": "token",
        "productButtonTitle": "Tokeny",
        "productButtonSubtitle": "{{jettonName}} i pozostałe ({{count}})",
        "hidden": "Ukryte tokeny",
        "liquidPoolDescriptionDedust": "Płynność pary {{name0}}/{{name1}} na DeDust DEX",
        "liquidPoolDescriptionStonFi": "Płynność pary {{name0}}/{{name1}} na STON.fi DEX",
        "emptyBalance": "Zerowe saldo",
        "jettonsNotFound": "Nie znaleziono tokenów"
    },
    "connections": {
        "extensions": "Rozszerzenia",
        "connections": "Połączenia"
    },
    "accounts": {
        "active": "Aktywne",
        "noActive": "Brak aktywnych kont",
        "disabled": "Ukryte",
        "alertActive": "Oznacz {{symbol}} jako aktywne",
        "alertDisabled": "Ukryj {{symbol}}",
        "description": "Aby zmienić status konta, przytrzymaj przycisk konta na ekranie głównym lub dotknij go w tym menu. Konto pojawi się na ekranie głównym lub zostanie ukryte.",
        "noAccounts": "Nie masz jeszcze kont"
    },
    "spamFilter": {
        "minAmount": "Minimalna ilość GRAM",
        "dontShowComments": "Ukryj komentarze do transakcji oznaczonych jako spam",
        "minAmountDescription": "Transakcje poniżej {{amount}} GRAM będą automatycznie oznaczane jako spam",
        "applyConfig": "Zastosuj wybrane ustawienia filtra spamu",
        "denyList": "Ręczny filtr spamu",
        "denyListEmpty": "Brak zablokowanych adresów",
        "unblockConfirm": "Odblokuj adres",
        "blockConfirm": "Oznacz adres jako spam",
        "description": "Aby ręcznie zablokować adres, otwórz menu transakcji lub adresu i wybierz „Oznacz adres jako spam”."
    },
    "security": {
        "title": "Bezpieczeństwo",
        "passcodeSettings": {
            "setupTitle": "Ustaw PIN",
            "confirmTitle": "Potwierdź PIN",
            "changeTitle": "Zmień PIN",
            "resetTitle": "Zresetuj PIN",
            "resetDescription": "Jeśli nie pamiętasz PIN-u, możesz go zresetować, wpisując 24 tajne słowa zapisane przy tworzeniu portfela.",
            "resetAction": "Resetuj",
            "error": "Nieprawidłowy PIN",
            "tryAgain": "Spróbuj ponownie",
            "success": "Ustawiono PIN",
            "enterNew": "Utwórz PIN",
            "confirmNew": "Potwierdź nowy PIN",
            "enterCurrent": "Wpisz PIN",
            "enterPrevious": "Wpisz obecny PIN",
            "enterNewDescription": "PIN zapewnia dodatkową ochronę podczas korzystania z aplikacji",
            "changeLength": "Użyj kodu PIN o długości {{length}} cyfr",
            "forgotPasscode": "Nie pamiętasz PIN-u?",
            "logoutAndReset": "Wyloguj się i usuń wszystkie lokalne dane portfela"
        },
        "auth": {
            "biometricsPermissionCheck": {
                "title": "Wymagana zgoda",
                "message": "Zezwól aplikacji na korzystanie z biometrii do uwierzytelniania",
                "openSettings": "Otwórz ustawienia",
                "authenticate": "Potwierdź tożsamość kodem urządzenia"
            },
            "biometricsSetupAgain": {
                "title": "Wykryto nowe dane biometryczne",
                "message": "Skonfiguruj biometrię ponownie w ustawieniach bezpieczeństwa",
                "setup": "Skonfiguruj",
                "authenticate": "Kontynuuj z kodem urządzenia"
            },
            "biometricsReenable": {
                "title": "Włączyć biometrię ponownie?",
                "message": "Dane biometryczne urządzenia zmieniły się, dlatego uwierzytelnianie biometryczne zostało wyłączone. Możesz je teraz włączyć ponownie.",
                "enable": "Włącz",
                "notNow": "Nie teraz"
            },
            "biometricsCooldown": {
                "title": "Przerwa w dostępie do biometrii",
                "message": "Spróbuj później lub zablokuj urządzenie i odblokuj je kodem urządzenia, aby włączyć biometrię"
            },
            "biometricsCorrupted": {
                "title": "Biometria niedostępna, a PIN nie jest ustawiony",
                "message": "Zanim wybierzesz „Przywróć”, upewnij się, że masz wszystkie 24 tajne słowa. Po wybraniu „Przywróć” nastąpi wylogowanie i usunięcie danych portfela z tego urządzenia. Użyj tych słów, aby przywrócić portfel.",
                "messageLogout": "Stuknięcie „Wyloguj się” usunie wszystkie portfele z tego urządzenia. Najpierw upewnij się, że możesz je przywrócić.",
                "logout": "Wyloguj się",
                "restore": "Przywróć"
            },
            "canceled": {
                "title": "Anulowano",
                "message": "Uwierzytelnianie anulowano. Spróbuj ponownie"
            }
        }
    },
    "report": {
        "title": "Zgłoś",
        "scam": "oszustwo",
        "bug": "błąd",
        "spam": "spam",
        "offense": "obraźliwe treści",
        "posted": "Zgłoszenie wysłane",
        "error": "Błąd wysyłania zgłoszenia",
        "message": "Wiadomość (wymagana)",
        "reason": "Powód zgłoszenia"
    },
    "review": {
        "title": "Oceń rozszerzenie",
        "rating": "ocena",
        "review": "Opinia (opcjonalna)",
        "heading": "Tytuł",
        "error": "Błąd publikacji opinii",
        "posted": "Dziękujemy za opinię!",
        "postedDescription": "Twoja opinia zostanie opublikowana po moderacji"
    },
    "deleteAccount": {
        "title": "Czy na pewno chcesz usunąć swoje konto?",
        "action": "Usuń konto i wszystkie dane",
        "logOutAndDelete": "Wyloguj się i usuń wszystkie dane",
        "description": "Z tego urządzenia zostaną usunięte wszystkie dane i wybrany portfel. Usunięte zostanie także Twoje konto w sieci blockchain.\nMusisz przenieść wszystkie monety GRAM do innego portfela. Zanim przejdziesz dalej, upewnij się, że masz na koncie więcej niż {{amount}} GRAM, aby dokończyć transakcję.",
        "complete": "Konto zostało usunięte",
        "error": {
            "hasNfts": "W portfelu masz NFT. Aby usunąć konto, wyślij je do innego portfela.",
            "fetchingNfts": "Nie udało się sprawdzić, czy w portfelu są NFT. Aby usunąć konto, upewnij się, że nie ma w nim NFT.",
            "hasUSDTBalanceTitle": "Masz saldo USDT w portfelu",
            "hasUSDTBalanceMessage": "Aby usunąć konto, wyślij swoje USDT do innego portfela."
        },
        "confirm": {
            "selectedWalletTitle": "Usunąć wybrany portfel?",
            "selectedWalletMessage": "Z aplikacji zostanie usunięty tylko ten portfel. Wszystkie monety GRAM z tego portfela zostaną przesłane na wskazany adres.\nZanim przejdziesz dalej, dokładnie sprawdź adres odbiorcy. Za tę transakcję zostanie pobrana standardowa opłata sieci blockchain.",
            "title": "Czy na pewno chcesz usunąć konto i wszystkie dane z tej aplikacji?",
            "message": "Konto i wszystkie dane zostaną usunięte z tej aplikacji, a wszystkie monety GRAM trafią na wskazany adres portfela.\nZanim przejdziesz dalej, dokładnie sprawdź adres odbiorcy. Za tę transakcję zostanie pobrana standardowa opłata sieci blockchain."
        },
        "checkRecipient": "Sprawdź odbiorcę",
        "checkRecipientDescription": "Aby dezaktywować konto, musisz przenieść wszystkie środki do innego portfela (na adres odbiorcy). Zanim przejdziesz dalej, dokładnie sprawdź adres"
    },
    "logout": {
        "title": "Czy na pewno chcesz wylogować się z {{name}}?",
        "logoutDescription": "Dostęp do portfela zostanie wyłączony. Czy masz zapisaną frazę odzyskiwania?"
    },
    "contacts": {
        "title": "Kontakty",
        "contact": "Kontakt",
        "unknown": "Nieznane",
        "contacts": "Moje kontakty",
        "name": "Imię",
        "lastName": "Nazwisko",
        "company": "Firma",
        "add": "Dodaj kontakt",
        "edit": "Edytuj",
        "save": "Zapisz",
        "notes": "Notatki",
        "alert": {
            "name": "Nieprawidłowe imię",
            "nameDescription": "Nazwa kontaktu nie może być pusta ani dłuższa niż 126 znaków",
            "notes": "Nieprawidłowa wartość pola",
            "notesDescription": "Każde pole kontaktu może zawierać maksymalnie 280 znaków"
        },
        "delete": "Usuń kontakt",
        "empty": "Brak kontaktów",
        "description": "Aby dodać adres do kontaktów, przytrzymaj transakcję lub adres, użyj przycisku „Dodaj kontakt”, jeśli jest dostępny, albo wybierz adres z ostatnich transakcji poniżej.",
        "contactAddress": "Adres kontaktu",
        "search": "Nazwa lub adres portfela",
        "new": "Nowy kontakt"
    },
    "currency": {
        "USD": "Dolar amerykański",
        "EUR": "Euro",
        "RUB": "Rubel rosyjski",
        "GBP": "Funt brytyjski",
        "CHF": "Frank szwajcarski",
        "CNY": "Juan chiński",
        "KRW": "Won południowokoreański",
        "IDR": "Rupia indonezyjska",
        "INR": "Rupia indyjska",
        "JPY": "Jen japoński"
    },
    "txActions": {
        "addressShare": "Udostępnij adres",
        "addressContact": "Dodaj adres do kontaktów",
        "addressContactEdit": "Edytuj kontakt",
        "addressMarkSpam": "Oznacz adres jako spam",
        "viewInExplorer": "Zobacz w eksploratorze",
        "txShare": "Udostępnij transakcję",
        "txRepeat": "Powtórz transakcję",
        "view": "Zobacz w Tonviewer",
        "share": {
            "address": "Adres TON",
            "transaction": "Transakcja TON"
        }
    },
    "hardwareWallet": {
        "ledger": "Ledger",
        "title": "Połącz Ledger",
        "description": "Twój portfel sprzętowy Ledger",
        "installationIOS": "Odblokuj Ledger, połącz go ze smartfonem przez Bluetooth i zezwól Tonhub na dostęp.",
        "installationAndroid": "Odblokuj Ledger, połącz go ze smartfonem przez Bluetooth lub kabel USB i zezwól Tonhub na dostęp.",
        "installationGuide": "Jak połączyć Ledger z TON",
        "connectionDescriptionAndroid": "Połącz Ledger przez USB lub Bluetooth",
        "connectionDescriptionIOS": "Połącz Ledger przez Bluetooth",
        "connectionHIDDescription_1": "1. Włącz Ledger i odblokuj go",
        "connectionHIDDescription_2": "2. Naciśnij „Kontynuuj”",
        "openTheAppDescription": "Otwórz aplikację TON na urządzeniu Ledger",
        "unlockLedgerDescription": "Odblokuj Ledger",
        "chooseAccountDescription": "Wybierz konto, którego chcesz używać",
        "bluetoothScanDescription_1": "1. Włącz Ledger i odblokuj go",
        "bluetoothScanDescription_2": "2. Upewnij się, że Bluetooth jest włączony",
        "bluetoothScanDescription_3": "3. Naciśnij „Skanuj”, aby wyszukać dostępne urządzenia, i wybierz właściwy Ledger Nano X",
        "bluetoothScanDescription_3_and": "3. Naciśnij „Skanuj”, aby wyszukać dostępne urządzenia (potrzebujemy dostępu do lokalizacji urządzenia i zgody na wyszukiwanie urządzeń w pobliżu)",
        "bluetoothScanDescription_4_and": "4. Następnie wybierz właściwy Ledger Nano X",
        "openAppVerifyAddress": "Sprawdź adres wybranego konta, a po wyświetleniu prośby zweryfikuj go w aplikacji TON na urządzeniu Ledger",
        "devices": "Twoje urządzenia",
        "connection": "Połączenie",
        "actions": {
            "connect": "Połącz Ledger",
            "selectAccount": "Wybierz konto",
            "account": "Konto nr {{account}}",
            "loadAddress": "Zweryfikuj adres",
            "connectHid": "Połącz Ledger przez USB",
            "connectBluetooth": "Połącz Ledger przez Bluetooth",
            "scanBluetooth": "Skanuj ponownie",
            "confirmOnLedger": "Zweryfikuj na urządzeniu Ledger",
            "sending": "Oczekiwanie na transakcję",
            "sent": "Wysłano transakcję",
            "mainAddress": "Adres główny",
            "givePermissions": "Przyznaj uprawnienia"
        },
        "confirm": {
            "add": "Czy na pewno chcesz dodać tę aplikację?",
            "remove": "Czy na pewno chcesz usunąć tę aplikację?"
        },
        "errors": {
            "bleTitle": "Błąd Bluetooth",
            "noDevice": "Nie znaleziono urządzenia",
            "appNotOpen": "Aplikacja TON nie jest otwarta na urządzeniu Ledger",
            "openApp": "Otwórz aplikację TON na urządzeniu Ledger",
            "turnOnBluetooth": "Włącz Bluetooth i spróbuj ponownie",
            "lostConnection": "Utracono połączenie z Ledger",
            "transactionNotFound": "Nie znaleziono transakcji",
            "transactionRejected": "Odrzucono transakcję",
            "transferFailed": "Przelew nie powiódł się",
            "permissions": "Zezwól na dostęp do Bluetooth i lokalizacji",
            "unknown": "Nieznany błąd",
            "reboot": "Uruchom urządzenie ponownie i spróbuj jeszcze raz",
            "turnOnLocation": "Włącz usługi lokalizacji i spróbuj ponownie. Są potrzebne do wyszukiwania urządzeń w pobliżu",
            "locationServicesUnauthorized": "Brak uprawnień do usług lokalizacji",
            "bluetoothScanFailed": "Skanowanie Bluetooth nie powiodło się",
            "unsafeTransfer": "Zezwól na podpisywanie w ciemno w aplikacji TON Ledger",
            "userCanceled": "Odrzucono na urządzeniu Ledger",
            "updateApp": "Zaktualizuj aplikację TON do najnowszej wersji w Ledger Live",
            "permissionsIos": "Zezwól na dostęp do Bluetooth"
        },
        "moreAbout": "Więcej o Ledger",
        "verifyAddress": {
            "title": "Potwierdź adres na urządzeniu Ledger",
            "message": "Zweryfikuj na urządzeniu Ledger adres: {{address}}",
            "action": "Zweryfikuj",
            "invalidAddressTitle": "Nieprawidłowy adres",
            "invalidAddressMessage": "Adres jest nieprawidłowy. Sprawdź go i spróbuj ponownie",
            "failed": "Nie udało się zweryfikować adresu",
            "failedMessage": "Połącz ponownie Ledger i spróbuj jeszcze raz",
            "verifying": "Potwierdź na urządzeniu Ledger",
            "validAddressTitle": "Ten adres jest prawidłowy"
        }
    },
    "devTools": {
        "webView": {
            "domainKey": "Klucz domeny",
            "createDomainKey": "Utwórz klucz domeny",
            "exists": "Istnieje",
            "missing": "Brak klucza domeny",
            "mainButtonApi": "API przycisku głównego",
            "statusBarApi": "API paska stanu",
            "toasterApi": "API powiadomień chwilowych",
            "queryApi": "API zapytań"
        },
        "logs": {
            "empty": "Brak błędów do wysłania",
            "result": "Wysłano: {{sent}}, niepowodzenia: {{failed}}",
            "confirmClear": "Czy na pewno chcesz usunąć wszystkie zapisane błędy?",
            "clear": "Wyczyść wszystkie błędy",
            "cleared": "Wyczyszczono wszystkie błędy",
            "title": "Dzienniki błędów",
            "stored": "Zapisane błędy",
            "sending": "Wysyłanie… ({{sent}}/{{total}})",
            "sendAll": "Wyślij wszystkie błędy",
            "refresh": "Odśwież",
            "recent": "Ostatnie błędy"
        },
        "storage": {
            "kind": "Typ magazynu",
            "ref": "Odwołanie do magazynu",
            "key": "Klucz magazynu",
            "biometrics": "Stan biometrii",
            "unset": "Nie ustawiono",
            "passcode": "Stan kodu urządzenia",
            "check": "Sprawdź ponownie stan magazynu kluczy",
            "local": "Pamięć lokalna WebView",
            "openHolders": "Aby sprawdzić stan, najpierw otwórz konto Holders",
            "object": "Obiekt LocalStorage",
            "readWrite": "Odczyt/zapis LocalStorage",
            "size": "Rozmiar LocalStorage",
            "count": "Liczba kluczy",
            "noKeys": "Brak kluczy"
        },
        "unavailable": "Niedostępne",
        "available": "Dostępne",
        "copyPrivateKeyTitle": "Skopiuj klucz prywatny do schowka",
        "copyPrivateKeyWarning": "UWAGA! Kopiowanie klucza prywatnego do schowka nie jest bezpieczne. Kontynuujesz na własne ryzyko. Używaj tej opcji wyłącznie do eksportu do portfela Phantom.",
        "copySolanaKey": "Skopiuj klucz prywatny Solana",
        "clearCache": "Wyczyść pamięć podręczną i zresetuj",
        "storageStatus": "Stan magazynu",
        "screenProtector": "Ochrona ekranu",
        "enabled": "Włączone",
        "disabled": "Wyłączone",
        "refetchCards": "Pobierz karty ponownie",
        "refetchStatus": "Pobierz stan ponownie",
        "devWebView": "WebView dla programistów",
        "exportWallets": "🔐 Eksport portfeli przez PGP",
        "importWallets": "📥 Import portfeli przez PGP",
        "openLedgerSignData": "Otwórz LedgerSignData",
        "storeCode": "Kod sklepu",
        "countryCode": "Kod kraju",
        "holdersChat": "Czat AI Holders",
        "greeting": "Cześć, co słychać?",
        "flags": {
            "endpoint": "Punkt końcowy Whales Connect",
            "resetTo": "Przywrócić {{endpoint}}?",
            "flag": "Flaga: {{key}}",
            "restart": "Uruchom ponownie aplikację, aby zastosować zmianę.",
            "reset": "Resetuj",
            "defaultValue": "{{value}} (domyślnie)",
            "prompt": "Domyślnie: {{endpoint}}. Pozostaw pole puste, aby przywrócić wartość domyślną."
        },
        "ledger": {
            "notConnected": "Nie połączono",
            "title": "Podpisz dane aplikacji za pomocą Ledger",
            "dataCell": "Komórka danych (Base64)",
            "extCell": "Komórka rozszerzenia (Base64)",
            "request": "Żądanie",
            "signature": "Podpis",
            "cell": "Komórka",
            "timestamp": "Znacznik czasu"
        },
        "pgp": {
            "noWallet": "Nie wybrano portfela",
            "enterKey": "Wpisz klucz publiczny PGP odbiorcy",
            "invalidKey": "Nieprawidłowy format klucza publicznego PGP",
            "encrypted": "Zaszyfrowano!",
            "encryptFailed": "Nie udało się zaszyfrować portfela",
            "exportTitle": "Eksport PGP",
            "exportHint": "Zaszyfruj frazę odzyskiwania bieżącego portfela za pomocą PGP. Wpisz klucz publiczny odbiorcy, aby utworzyć zaszyfrowaną kopię zapasową.",
            "wallet": "Portfel do eksportu",
            "recipientKey": "Klucz publiczny PGP odbiorcy",
            "encrypting": "Szyfrowanie…",
            "encrypt": "🔐 Zaszyfruj",
            "message": "Zaszyfrowana wiadomość",
            "sendHint": "Dotknij, aby skopiować. Wyślij zaszyfrowaną wiadomość do odbiorcy.",
            "loadFailed": "Nie udało się wczytać pary kluczy PGP",
            "created": "Utworzono parę kluczy PGP!",
            "createFailed": "Nie udało się wygenerować pary kluczy PGP",
            "paste": "Wklej zaszyfrowaną wiadomość",
            "missingKeys": "Brak pary kluczy. Wczytaj ją lub utwórz nową.",
            "invalidMessage": "Nieprawidłowy format wiadomości zaszyfrowanej PGP",
            "walletMissing": "W odszyfrowanych danych nie znaleziono portfela",
            "invalidPhrase": "Nieprawidłowa fraza odzyskiwania w zaszyfrowanych danych",
            "alreadyExists": "Obie wersje portfela już istnieją",
            "imported": "Zaimportowano portfel „{{name}}”",
            "decryptFailed": "Nie udało się odszyfrować wiadomości. Upewnij się, że zaszyfrowano ją Twoim kluczem publicznym.",
            "importTitle": "Import PGP",
            "importHint": "Zaimportuj portfel z kopii zapasowej zaszyfrowanej PGP. Udostępnij nadawcy swój klucz publiczny, a następnie wklej poniżej zaszyfrowaną wiadomość.",
            "publicKey": "Twój klucz publiczny",
            "noKeypair": "Nie masz jeszcze pary kluczy PGP. Utwórz ją, aby otrzymywać zaszyfrowane kopie zapasowe portfeli.",
            "creating": "Tworzenie…",
            "create": "🔐 Utwórz parę kluczy PGP",
            "unlockHint": "Twoja para kluczy PGP jest bezpiecznie przechowywana. Odblokuj ją, aby zobaczyć klucz publiczny.",
            "unlock": "🔓 Odblokuj parę kluczy PGP",
            "share": "Udostępnij ten klucz nadawcy, aby mógł zaszyfrować dla Ciebie kopię zapasową.",
            "copyPublic": "📋 Kopiuj klucz publiczny",
            "pasteHint": "Wklej otrzymaną zaszyfrowaną wiadomość.",
            "importing": "Importowanie…",
            "importWallet": "📥 Importuj portfel",
            "complete": "✅ Import zakończony"
        },
        "switchNetwork": "Sieć",
        "switchNetworkAlertTitle": "Przełączanie na sieć {{network}}",
        "switchNetworkAlertMessage": "Czy na pewno chcesz zmienić sieć?",
        "switchNetworkAlertAction": "Przełącz",
        "copySeed": "Kopiuj frazę odzyskiwania",
        "copySeedAlertTitle": "Kopiowanie frazy odzyskiwania złożonej z 24 słów do schowka",
        "copySeedAlertMessage": "UWAGA! Kopiowanie frazy odzyskiwania złożonej z 24 słów do schowka nie jest bezpieczne. Kontynuujesz na własne ryzyko.",
        "copySeedAlertAction": "Kopiuj",
        "holdersOfflineApp": "Aplikacja Holders offline"
    },
    "wallets": {
        "choose_versions": "Wybierz portfele do dodania",
        "noVersionTitle": "Wybierz wersję",
        "noVersionDescription": "Nie wybrano wersji portfela",
        "switchToAlertTitle": "Przełączanie na {{wallet}}",
        "switchToAlertMessage": "Czy na pewno chcesz zmienić portfel?",
        "switchToAlertAction": "Przełącz",
        "addNewTitle": "Dodaj portfel",
        "addNewAlertTitle": "Dodawanie nowego portfela",
        "addNewAlertMessage": "Czy na pewno chcesz dodać nowy portfel?",
        "addNewAlertAction": "Dodaj",
        "alreadyExistsAlertTitle": "Portfel już istnieje",
        "alreadyExistsAlertMessage": "Portfel o tym adresie już istnieje",
        "settings": {
            "changeAvatar": "Zmień awatar",
            "selectAvatarTitle": "Obraz",
            "selectColorTitle": "Kolor tła"
        }
    },
    "webView": {
        "errorWithCode": "Błąd {{code}}: {{error}}",
        "checkInternetAndReload": "Sprawdź połączenie z internetem i spróbuj odświeżyć stronę",
        "contactSupportOrTryToReload": "Skontaktuj się z pomocą techniczną lub spróbuj odświeżyć stronę",
        "contactSupport": "Skontaktuj się z pomocą techniczną"
    },
    "appAuth": {
        "description": "Aby kontynuować logowanie do aplikacji"
    },
    "screenCapture": {
        "title": "Ładny zrzut ekranu, ale to niebezpieczne",
        "description": "Zdecydowanie odradzamy przechowywanie niezaszyfrowanych kopii cyfrowych frazy odzyskiwania. Dotyczy to również zapisywania jej na komputerze lub na koncie online oraz robienia zrzutów ekranu.",
        "action": "OK, podejmuję ryzyko"
    },
    "onboarding": {
        "avatar": "Tutaj możesz zmienić awatar i nazwę portfela",
        "wallet": "Tutaj możesz dodać nowy portfel lub przełączać się między portfelami",
        "price": "Tutaj możesz zmienić walutę główną"
    },
    "newAddressFormat": {
        "title": "Format adresu",
        "fragmentTitle": "Nowy typ adresu",
        "learnMore": "Więcej o nowych adresach",
        "shortDescription": "Aktualizacja adresów zwiększy bezpieczeństwo i stabilność sieci TON. Wszystkie aktywa wysłane na stary adres nadal będą trafiać do Twojego portfela.",
        "description_0_0": "Niedawno TON ",
        "description_0_link": "ogłosił tę aktualizację",
        "description_0_1": " adresów i poprosił wszystkie portfele o jej obsługę.",
        "title_1": "Dlaczego?",
        "description_1": "Aktualizacja pozwala programistom odróżniać adresy portfeli od adresów kontraktów i unikać błędów przy wysyłaniu transakcji.",
        "title_2": "Co trzeba zrobić?",
        "description_2": "Naciśnij przycisk na poprzednim ekranie i pozwól nam wyświetlać wszystkie adresy w aplikacji w nowym formacie. W ustawieniach możesz przywrócić stary format.",
        "title_3": "Co ze starym adresem?",
        "description_3": "Wszystkie GRAM, tokeny, NFT i inne aktywa wysłane na stary adres nadal będą trafiać do Twojego portfela.",
        "description_4": "Szczegóły techniczne aktualizacji znajdziesz na",
        "action": "Użyj {{format}}",
        "oldAddress": "Stary adres",
        "newAddress": "Nowy adres",
        "bannerTitle": "Zaktualizuj adres",
        "bannerDescription": "Z EQ na UQ"
    },
    "changelly": {
        "title": "Changelly to platforma błyskawicznej wymiany kryptowalut, która nie przechowuje Twoich środków",
        "description": "Za chwilę skorzystasz z usługi Changelly obsługiwanej przez niezależny podmiot niepowiązany z Tonhub.\nAby kontynuować, zaakceptuj warunki korzystania i politykę prywatności",
        "dontShowTitle": "Nie pokazuj ponownie dla Changelly",
        "bannerTitle": "Wpłaty USDC",
        "bannerDescription": "Dostępne sieci: Tron, Solana, Ethereum i Polygon!",
        "tonhubBannerTitle": "Changelly w Tonhub!",
        "tonhubBannerDescription": "Wpłać z innych sieci blockchain",
        "minimumAmount": "Minimalna kwota: {{amount}}",
        "maximumAmount": "Maksymalna kwota: {{amount}}"
    },
    "order": {
        "enterAmount": "Wpisz kwotę przelewu",
        "give": "Wysyłasz",
        "get": "Otrzymasz",
        "exchangeRate": "Kurs wymiany",
        "networkServiceFee": "Opłata za sieć i usługę",
        "serviceFee": "Opłata za usługę",
        "poweredBy": "Technologia:",
        "continue": "Kontynuuj",
        "sendToDeposit": "Wyślij {{currency}} na adres wpłaty",
        "waitingTransfer": "Oczekiwanie na przelew…",
        "amount": "Kwota",
        "address": "Adres",
        "network": "Sieć",
        "youSend": "Wysyłasz",
        "wallet": "Portfel",
        "youGet": "Otrzymasz",
        "closeOrder": "Zamknij zlecenie",
        "deposit": "Wpłać",
        "underReview": "Weryfikacja",
        "reviewDescription": "Changelly weryfikuje Twój przelew. Poczekaj i nie wysyłaj środków ponownie.",
        "waitingForTransfer": "Oczekiwanie na przelew",
        "chooseCrypto": "Wybierz kryptowalutę",
        "chooseAsset": "Wybierz aktywo, które chcesz otrzymać:",
        "orderCloseTitle": "Czy na pewno chcesz zamknąć to zlecenie?",
        "orderCloseDescription": "Po zamknięciu zlecenia wszystkie środki już wysłane na podany adres przepadną bezpowrotnie. Nie będzie można ich odzyskać.\n\nW razie problemów lub pytań skontaktuj się z naszym zespołem pomocy technicznej.",
        "orderCloseConfirm": "Tak, zgadzam się na zamknięcie zlecenia",
        "contactSupport": "Skontaktuj się z pomocą techniczną",
        "info": {
            "title": {
                "pending": "Wpłata w drodze",
                "success": "Wpłata zakończona pomyślnie",
                "failure": "Wpłata nie powiodła się"
            },
            "description": {
                "pending": "Płatność otrzymana. Doładowanie potrwa od 5 minut do 10 godzin.",
                "success": "Kryptowaluta jest na Twoim koncie",
                "failure": "Płatność nie powiodła się. Skontaktuj się z pomocą techniczną."
            },
            "notifications": {
                "amountCopiedSuccess": "Skopiowano kwotę",
                "payAddressCopiedSuccess": "Skopiowano adres",
                "orderClosedSuccess": "Zamknięto zlecenie"
            },
            "status": {
                "pending": "W drodze",
                "success": "Płatność zakończona pomyślnie",
                "failure": "Płatność nie powiodła się"
            }
        }
    },
    "w5": {
        "banner": {
            "title": "Dodaj portfel W5",
            "description": "Przelewy USDT bez płacenia za gaz w GRAM"
        },
        "update": {
            "title": "Zaktualizuj portfel do W5",
            "subtitle_1": "Przelewy USDT bez płacenia za gaz w GRAM",
            "description_1": "Nie potrzebujesz już GRAM, aby wysyłać USDT. Opłaty za transakcje możesz pokryć z salda tokenów.",
            "subtitle_2": "Oszczędzaj na opłatach",
            "description_2": "W5 pozwala wykonać 60 razy więcej operacji w jednej transakcji i znacznie zaoszczędzić na opłatach.",
            "subtitle_3": "Twoja fraza odzyskiwania pozostaje bez zmian",
            "description_3": "Portfele V4 i W5 mają tę samą frazę odzyskiwania. Możesz w każdej chwili zmienić wersję, wybierając odpowiedni adres u góry ekranu głównego.",
            "switch_button": "Przełącz na W5"
        },
        "gaslessInfo": "Przy wysyłaniu tego tokena nie potrzebujesz GRAM do opłacenia gazu. Opłata zostanie pobrana bezpośrednio z salda tokenów."
    },
    "browser": {
        "suggestions": {
            "tonviewer": "Eksplorator TON od Tonviewer: analiza łańcucha bloków",
            "stonFi": "STON.fi — zdecentralizowana giełda AMM w sieci TON",
            "domains": "Kup domeny .ton",
            "cryptoBlog": "Blog Crypto Penetration 🔩",
            "getgems": "Getgems — rynek NFT w sieci TON"
        },
        "listings": {
            "categories": {
                "other": "Inne",
                "exchange": "Giełdy",
                "defi": "DeFi",
                "nft": "NFT",
                "games": "Gry",
                "social": "Społecznościowe",
                "utils": "Narzędzia",
                "services": "Usługi"
            },
            "title": "Dla Ciebie"
        },
        "refresh": "Wczytaj ponownie",
        "back": "Wstecz",
        "forward": "Dalej",
        "share": "Udostępnij",
        "search": {
            "placeholder": "Szukaj",
            "invalidUrl": "Nieprawidłowy adres URL",
            "urlNotReachable": "Adres URL jest niedostępny",
            "suggestions": {
                "web": "Szukaj w {{engine}}",
                "ddg": "DuckDuckGo",
                "google": "Google"
            }
        },
        "alertModal": {
            "message": "Za chwilę otworzysz aplikację internetową innego dostawcy. Nie odpowiadamy za treści ani bezpieczeństwo aplikacji innych dostawców.",
            "action": "Otwórz"
        }
    },
    "swap": {
        "title": "DeDust.io — zdecentralizowana giełda AMM w sieci The Open Network",
        "description": "Za chwilę skorzystasz z usługi DeDust.io obsługiwanej przez niezależny podmiot niepowiązany z Tonhub.\nAby kontynuować, zaakceptuj warunki korzystania i politykę prywatności",
        "termsAndPrivacy": "Znam i akceptuję ",
        "dontShowTitle": "Nie pokazuj ponownie dla DeDust.io"
    },
    "mandatoryAuth": {
        "title": "Sprawdź kopię zapasową",
        "description": "Włącz weryfikację przy otwieraniu portfela. Pomoże to chronić dane Twojej karty bankowej.",
        "alert": "Zapisz 24 tajne słowa z sekcji „Bezpieczeństwo” w ustawieniach portfela. Pomogą Ci odzyskać dostęp w razie utraty telefonu lub zapomnienia PIN-u.",
        "confirmDescription": "Mam zapisane 24 tajne słowa portfela i przechowuję je w bezpiecznym miejscu",
        "action": "Włącz",
        "settingsDescription": "Aplikacja wyświetla produkty bankowe, dlatego musi prosić o uwierzytelnienie. Dane poufne pozostaną ukryte, dopóki nie włączysz uwierzytelniania"
    },
    "update": {
        "callToAction": "Zaktualizuj Tonhub",
        "forceTitle": "Wymagana aktualizacja",
        "forceDescription": "Ta wersja Tonhub nie jest już obsługiwana. Zaktualizuj aplikację, aby kontynuować.",
        "forceSupport": "Skontaktuj się z pomocą techniczną"
    },
    "savings": {
        "ton": "Konto oszczędnościowe GRAM",
        "usdt": "Konto oszczędnościowe USDT",
        "general": "Konto oszczędnościowe {{symbol}}"
    },
    "spending": {
        "ton": "Konto płatnicze GRAM",
        "usdt": "Konto płatnicze USDT",
        "general": "Konto płatnicze {{symbol}}"
    },
    "solana": {
        "instructions": {
            "createAssociatedTokenAccount": "Utwórz ATA",
            "unknown": "Nieznana instrukcja",
            "systemTransfer": "Transfer SOL",
            "createAccount": "Utwórz konto",
            "tokenTransfer": "Transfer tokenów",
            "depositCard": "Wpłata na konto",
            "closeCard": "Zamknij kartę",
            "updateCardLimits": "Zaktualizuj limity karty",
            "executeWithdrawal": "Zrealizuj wypłatę",
            "cancelWithdrawal": "Anuluj wypłatę",
            "allocateWithdrawals": "Przydziel wypłaty",
            "deleteCard": "Usuń kartę",
            "updateCardStateV2": "Zaktualizuj stan karty",
            "createRoot": "Utwórz korzeń",
            "issueCard": "Wydaj kartę",
            "refund": "Zwrot środków",
            "syncCardBalance": "Synchronizuj saldo karty",
            "updateCardState": "Zaktualizuj stan karty",
            "withdrawFromTreasure": "Wypłać ze skarbca",
            "addToWhitelist": "Dodaj do listy dozwolonych",
            "removeFromWhitelist": "Usuń z listy dozwolonych",
            "resetWhitelist": "Zresetuj listę dozwolonych",
            "changeController": "Zmień kontroler",
            "changeGracefulPeriod": "Zmień okres karencji",
            "assignNewTreasureAuthority": "Wyznacz nowego zarządcę skarbca",
            "setSupportAuthority": "Wyznacz osobę odpowiedzialną za wsparcie",
            "setWithdrawalConfig": "Skonfiguruj wypłaty",
            "fixIncorrectDeposit": "Popraw błędną wpłatę",
            "instruction-12": "Przelew"
        },
        "banner": {
            "title": "Solana jest już dostępna",
            "description": "Odbieraj, przechowuj i wysyłaj SOL oraz USDC"
        }
    },
    "iban": {
        "banner": {
            "title": "Wpłaty przez IBAN",
            "description": "Uzyskaj wcześniejszy dostęp"
        }
    },
    "walletRequests": {
        "title": "Ktoś chce Ci wysłać środki. Potwierdź, że to Twój adres",
        "description": "Jeśli właściciel adresu korzysta z Tonhub, możesz poprosić go o potwierdzenie, że adres jest prawidłowy i należy do niego",
        "request": "Poproś o potwierdzenie",
        "confirmed": "Adres potwierdzony!",
        "declined": "Odrzucono prośbę",
        "expired": "Żądanie wygasło",
        "pending": "Oczekiwanie na potwierdzenie…"
    },
    "aiChat": {
        "title": "Asystent AI",
        "sessionId": "Sesja",
        "connecting": "Łączenie…",
        "noConnection": "Brak połączenia",
        "welcomeTitle": "Witaj na czacie AI!",
        "welcomeSubtitle": "Zapytaj o wydatki lub poproś o poradę",
        "placeholder": "Napisz wiadomość…",
        "characterCount": "{{count}}/1000",
        "recoveringRequest": "Przywracanie żądania…",
        "clearHistory": "Wyczyść historię",
        "reconnect": "Połącz ponownie",
        "messageTooLong": "Wiadomość jest za długa. Limit to 1000 znaków.",
        "notConnected": "Brak połączenia z serwerem czatu",
        "loadingProfile": "Wczytywanie profilu…",
        "profileNotAvailable": "Profil niedostępny. Sprawdź konto Holders.",
        "errors": {
            "certificateError": "Weryfikacja certyfikatu nie powiodła się. Sprawdź konfigurację SSL serwera.",
            "connectionError": "Błąd połączenia WebSocket",
            "sessionNotFound": "Nie znaleziono sesji",
            "invalidUserId": "Nieprawidłowy format identyfikatora użytkownika"
        },
        "initMessage": {
            "holdersTx": "Powiedz mi więcej o tej transakcji: {{tx}}"
        },
        "banner": {
            "title": "Inteligentne finanse",
            "description": "Poznaj lepsze sposoby analizowania wydatków"
        },
        "tx": {
            "transaction": "Transakcja: {{type}}",
            "categories": {
                "any": "Dowolny",
                "culture": "Kultura",
                "entertainment": "Rozrywka",
                "finance": "Finanse",
                "groceries": "Artykuły spożywcze",
                "health_and_beauty": "Zdrowie i uroda",
                "home_and_utilities": "Dom i media",
                "professional_services": "Usługi specjalistyczne",
                "public_administrations": "Administracja publiczna",
                "restaurants": "Restauracje",
                "shopping": "Zakupy",
                "software": "Oprogramowanie",
                "transport": "Transport",
                "travel": "Podróże",
                "withdrawal": "Wypłata",
                "purchase": "Zakup",
                "general": "Ogólne",
                "purchase_reversal": "Zwroty środków",
                "deposit": "Wpłata",
                "other": "System"
            }
        }
    }
};

export default schema;
