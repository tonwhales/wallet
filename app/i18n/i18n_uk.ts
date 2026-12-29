import { LocalizationSchema, PrepareSchema } from "./schema";

const schema: PrepareSchema<LocalizationSchema, "" | "_plural"> = {
    "lang": "uk",
    "common": {
        "testnetOnly": "{{service}} доступний лише в тестовій мережі",
        "mainnetOnly": "{{service}} доступний лише в основній мережі",
        "and": "і",
        "accept": "Прийняти",
        "start": "Почати",
        "continue": "Продовжити",
        "continueAnyway": "Продовжити все одно",
        "back": "Назад",
        "logout": "Вийти",
        "logoutFrom": "Вийти з {{name}}",
        "cancel": "Скасувати",
        "balance": "Баланс",
        "totalBalance": "Загальний баланс",
        "walletAddress": "Адреса гаманця",
        "recipientAddress": "Адреса отримувача",
        "recipient": "Отримувач",
        "copy": "Копіювати",
        "copiedAlert": "Скопійовано в буфер обміну",
        "copied": "Скопійовано",
        "share": "Поділитися",
        "send": "Надіслати",
        "yes": "Так",
        "no": "Ні",
        "amount": "Сума",
        "today": "Сьогодні",
        "yesterday": "Вчора",
        "comment": "Коментар",
        "products": "Продукти",
        "confirm": "Підтвердити",
        "soon": "скоро",
        "in": "через",
        "max": "Макс",
        "close": "Закрити",
        "delete": "Видалити",
        "apply": "Застосувати",
        "domainOrAddress": "Адреса гаманця або домен",
        "domainOrAddressOrContact": "Адреса, домен або ім'я",
        "domain": "Домен",
        "search": "Пошук",
        "termsOfService": "Умови\u00A0обслуговування",
        "privacyPolicy": "Політика\u00A0конфіденційності",
        "apy": "APY",
        "tx": "Транзакція",
        "add": "Додати",
        "connect": "Підключити",
        "gotIt": "Зрозуміло",
        "error": "Помилка",
        "wallet": "Гаманець",
        "wallets": "Гаманці",
        "cards": "Картки",
        "later": "Пізніше",
        "select": "Вибрати",
        "show": "Показати",
        "hide": "Сховати",
        "showAll": "Показати все",
        "hideAll": "Сховати все",
        "done": "Готово",
        "mainWallet": "Основний гаманець",
        "walletName": "Назва гаманця",
        "from": "Від",
        "to": "До",
        "transaction": "Транзакція",
        "somethingWentWrong": "Щось пішло не так",
        "checkInternetConnection": "Перевірте підключення до інтернету",
        "reload": "Перезавантажити",
        "errorOccurred": "Виникла помилка: {{error}}",
        "recent": "Останні",
        "ok": "OK",
        "attention": "Увага",
        "save": "Зберегти",
        "assets": "Активи",
        "message": "Повідомлення",
        "messages": "Повідомлення",
        "airdrop": "Airdrop",
        "myWallets": "Мої гаманці",
        "showMore": "Показати більше",
        "balances": "Баланс",
        "loading": "Завантаження...",
        "notFound": "Не знайдено",
        "unverified": "Неперевірено",
        "addressBook": "Адресна книга",
        "gasless": "Без газу",
        "address": "Адреса",
        "poolAddress": "Адреса пулу",
        "currencyChanged": "Валюта змінена",
        "required": "обов'язково",
        "operation": "Операція",
        "description": "Опис",
        "openSettings": "Відкрити налаштування",
        "exchanges": "Біржі",
        "directDepositAddress": "Адреса прямого поповнення",
        "goBackTo": "Назад до {{name}}",
        "viewIn": "Переглянути в {{name}}",
        "moreAbout": "Більше про {{name}}"
    },
    "syncStatus": {
        "connecting": "Підключення",
        "updating": "Оновлення",
        "online": "Підключено"
    },
    "home": {
        "home": "Головна",
        "history": "Історія",
        "browser": "Браузер",
        "settings": "Налаштування"
    },
    "settings": {
        "version": "Версія {{version}}",
        "title": "Більше",
        "backupKeys": "Створити резервну копію гаманця",
        "holdersAccounts": "Рахунки для витрат",
        "migrateOldWallets": "Міграція старих гаманців",
        "termsOfService": "Умови обслуговування",
        "privacyPolicy": "Політика конфіденційності",
        "developerTools": "Інструменти розробника",
        "spamFilter": "Фільтр спаму",
        "primaryCurrency": "Основна валюта",
        "experimental": "Експериментальний",
        "support": {
            "title": "Підтримка",
            "telegram": "Telegram",
            "form": "Форма підтримки",
            "holders": "Банківська картка та рахунки",
            "tonhub": "Tonhub"
        },
        "telegram": "Підпишіться на наш Telegram",
        "rateApp": "Оцінити додаток",
        "deleteAccount": "Видалити акаунт",
        "theme": "Тема",
        "searchEngine": "Пошукова система",
        "deleteWallet": "Видалити гаманець",
        "deleteWalletWithName": "Видалити гаманець \"{{name}}\"",
        "disconnectWallet": "Відключити гаманець",
        "disconnectWalletWithName": "Відключити гаманець \"{{name}}\"",
        "language": "Мова"
    },
    "walletImportSelector": {
        "description": "Введіть фразу для відновлення або безпечно підключіть Ledger",
        "title": "Додавання гаманця",
        "seed": "Ввести секретні слова"
    },
    "ledgerOnboarding": {
        "title": "Налаштування безпеки",
        "description": "Перед підключенням Ledger ми створимо додатковий гаманець, щоб завершити налаштування безпеки",
        "button": "Створити гаманець"
    },
    "theme": {
        "title": "Тема",
        "light": "Світла",
        "dark": "Темна",
        "system": "Системна"
    },
    "wallet": {
        "sync": "Завантаження даних гаманця",
        "balanceTitle": "Баланс Gram",
        "owner": "Власник",
        "mainAccount": "Основний рахунок",
        "actions": {
            "receive": "Отримати",
            "send": "Надіслати",
            "buy": "Купити",
            "swap": "Обміняти",
            "deposit": "Депозит",
            "payments": "Платежі",
            "scan": "Сканувати"
        },
        "empty": {
            "message": "У вас немає транзакцій",
            "receive": "Отримати GRAM",
            "description": "Здійсніть свою першу транзакцію"
        },
        "pendingTransactions": "Очікувані транзакції"
    },
    "transactions": {
        "title": "Транзакції",
        "history": "Історія",
        "filter": {
            "holders": "Картки",
            "ton": "Транзакції гаманця",
            "any": "Усі",
            "type": "Тип",
            "accounts": "Витрати"
        }
    },
    "tx": {
        "sending": "Надсилання",
        "sent": "Надіслано",
        "received": "Отримано",
        "bounced": "Повернено",
        "tokenTransfer": "Переказ токенів",
        "airdrop": "Airdrop",
        "tokenMint": "Мінт токена",
        "failed": "Не вдалося",
        "timeout": "Час вийшов",
        "batch": "Пакет"
    },
    "txPreview": {
        "sendAgain": "Надіслати знову",
        "blockchainFee": "Комісія мережі",
        "blockchainFeeDescription": "Ця комісія також називається GAS. Вона необхідна для успішної обробки транзакції в блокчейні. Розмір GAS залежить від обсягу роботи, яку мають виконати валідатори для включення транзакції в блок."
    },
    "receive": {
        "title": "Отримати",
        "subtitleTon": "Надсилайте лише Gram та токени в мережі TON на цю адресу, інакше ви можете втратити свої кошти.",
        "subtitleSolana": "Надсилайте лише SOL та SPL-токени в мережі Solana на цю адресу, інакше ви можете втратити свої кошти.",
        "share": {
            "title": "Моя адреса Tonhub",
            "button": "Поділитися реквізитами",
            "error": "Не вдалося поділитися адресою, спробуйте ще раз або зверніться до підтримки"
        },
        "holdersJettonWarning": "Надсилайте на цю адресу тільки {{symbol}}. Якщо ви надішлете інший токен, ви його втратите.",
        "assets": "Токени та рахунки",
        "fromExchange": "Поповнити з біржі",
        "fromAnotherWallet": "Поповнити з іншого гаманця",
        "otherCoins": "Інші токени",
        "deposit": "Поповнити"
    },
    "transfer": {
        "title": "Надіслати",
        "titleAction": "Дія",
        "confirm": "Ви впевнені, що хочете продовжити?",
        "error": {
            "invalidAddress": "Неправильна адреса",
            "invalidAddressMessage": "Будь ласка, перевірте адресу отримувача",
            "invalidAmount": "Неправильна сума",
            "invalidDomain": "Неправильний домен",
            "invalidDomainString": "Мінімум 4 символи, максимум 126 символів. Допускаються латинські літери (a-z), цифри (0-9) та дефіс (-). Дефіс не може бути на початку або в кінці.",
            "sendingToYourself": "Ви не можете надіслати монети самому собі",
            "zeroCoins": "На жаль, ви не можете надіслати 0",
            "zeroCoinsAlert": "Ви намагаєтеся надіслати 0",
            "notEnoughCoins": "У вас недостатньо коштів на балансі",
            "addressIsForTestnet": "Ця адреса для тестової мережі",
            "addressCantReceive": "Ця адреса не може отримувати монети",
            "addressIsNotActive": "Історія гаманця відсутня",
            "addressIsNotActiveDescription": "Це означає, що з цієї адреси гаманця не було здійснено жодних транзакцій",
            "invalidTransaction": "Неправильна транзакція",
            "invalidTransactionMessage": "Будь ласка, перевірте деталі транзакції",
            "memoRequired": "Додайте MEMO/тег, щоб уникнути втрати коштів",
            "holdersMemoRequired": "Коментар/MEMO",
            "memoChange": "Змініть MEMO/тег на \"{{memo}}\"",
            "statusUnknown": "Статус переказу невідомий. Перед повторним надсиланням перевірте історію гаманця, щоб не сплатити двічі.",
            "gaslessFailed": "Не вдалося надіслати транзакцію",
            "gaslessFailedMessage": "Будь ласка, спробуйте ще раз або зверніться до підтримки",
            "gaslessFailedEstimate": "Не вдалося оцінити комісію, спробуйте пізніше або зверніться до підтримки",
            "gaslessCooldown": "Ви можете сплачувати комісію за газ у валюті токена лише раз на кілька хвилин. Будь ласка, зачекайте або сплатіть комісію за транзакцію в GRAM.",
            "gaslessCooldownTitle": "Зачекайте кілька хвилин перед наступною транзакцією",
            "gaslessCooldownWait": "Я зачекаю",
            "gaslessCooldownPayTon": "Сплатити газ у GRAM",
            "gaslessNotEnoughFunds": "Недостатньо коштів",
            "gaslessNotEnoughFundsMessage": "Сума безгазової передачі з комісією перевищує ваш баланс, спробуйте надіслати меншу суму або зверніться до підтримки",
            "gaslessTryLater": "Спробуйте пізніше",
            "gaslessTryLaterMessage": "Ви можете спробувати пізніше або звернутися до підтримки",
            "gaslessNotEnoughCoins": "Комісія за надсилання — {{fee}}. Бракує {{missing}}",
            "notEnoughJettons": "Недостатньо {{symbol}}",
            "jettonChange": "Отримувач підтримує лише перекази {{symbol}}, будь ласка, змініть отримувача або валюту переказу",
            "ledgerErrorConnectionTitle": "Ledger не підключений",
            "ledgerErrorConnectionMessage": "Будь ласка, підключіть Ledger та повторіть спробу",
            "notEnoughGasTitle": "Недостатньо GRAM для оплати комісії за газ",
            "notEnoughGasMessage": "Будь ласка, поповніть гаманець у GRAM (потрібно ще щонайменше {{diff}} GRAM) і спробуйте ще раз"
        },
        "changeJetton": "Переключитися на {{symbol}}",
        "sendAll": "Макс",
        "scanQR": "сканувати QR-код",
        "sendTo": "Надіслати до",
        "fee": "Комісія мережі: {{fee}}",
        "feeEmpty": "Комісії будуть розраховані пізніше",
        "feeTitle": "Комісії мережі",
        "feeTotalTitle": "Загальні комісії мережі",
        "purpose": "Мета транзакції",
        "comment": "Повідомлення (необов'язково)",
        "commentDescription": "Повідомлення буде видно всім у блокчейні",
        "commentRequired": "Перевірте MEMO/тег перед надсиланням",
        "commentLabel": "Повідомлення",
        "checkComment": "Перевірте перед надсиланням",
        "confirmTitle": "Підтвердити транзакцію",
        "confirmManyTitle": "Підтвердити транзакції ({{count}})",
        "unknown": "Невідома операція",
        "moreDetails": "Більше деталей",
        "gasFee": "Комісія за газ",
        "contact": "Ваш контакт",
        "firstTime": "Надсилання вперше",
        "requestsToSign": "{{app}} запитує підпис",
        "smartContract": "Операція смарт-контракту",
        "txsSummary": "Загалом",
        "txsTotal": "Загальна сума",
        "gasDetails": "Деталі газу",
        "jettonGas": "Газ для надсилання токенів",
        "unusualJettonsGas": "Комісія за газ вища за звичайну",
        "unusualJettonsGasTitle": "Комісія за надсилання токенів становить {{amount}} GRAM",
        "unusualJettonsGasMessage": "Комісія за транзакцію токенів (Газ) вища за звичайну",
        "addressNotActive": "Цей гаманець не мав вихідних транзакцій",
        "wrongJettonTitle": "Неправильний токен",
        "wrongJettonMessage": "Ви намагаєтеся надіслати токен, якого у вас немає",
        "notEnoughJettonsTitle": "Недостатньо токенів",
        "notEnoughJettonsMessage": "Ви намагаєтеся надіслати більше токенів, ніж у вас є",
        "aboutFees": "Про комісії",
        "aboutFeesDescription": "Комісії за транзакції в блокчейні залежать від кількох факторів, таких як завантаженість мережі, розмір транзакції, ціна газу та параметри конфігурації блокчейну. Чим вищий попит на обробку транзакцій у блокчейні або чим більший розмір транзакції (повідомлення/коментар), тим вищі будуть комісії.",
        "gaslessTransferSwitch": "Сплатити комісію за газ у {{symbol}}",
        "solana": {
            "error": {
                "title": "Помилка транзакції Solana",
                "networkRequestFailed": "Помилка мережі, спробуйте пізніше або зверніться до підтримки",
                "connectionTimeout": "Час очікування з\'єднання вичерпано, спробуйте пізніше або зверніться до підтримки",
                "connectionRefused": "З\'єднання відхилено, спробуйте пізніше або зверніться до підтримки",
                "connectionReset": "З\'єднання скинуто, спробуйте пізніше або зверніться до підтримки",
                "insufficientLamports": "Недостатньо SOL",
                "insufficientLamportsWithAmount": "Недостатньо SOL, потрібно ще {{amount}}",
                "insufficientTokenFunds": "Недостатньо токенів",
                "rateLimited": "Спостерігається високе навантаження, спробуйте пізніше або зверніться до підтримки",
                "signingFailed": "Помилка підпису транзакції",
                "insufficientFundsForRentTitle": "Баланс нижчий за мінімальний",
                "insufficientFundsForRent": "Недостатньо SOL для надсилання на адресу {{address}}. Орієнтовний мінімальний баланс: {{amount}}",
                "blockhashExpired": "Транзакція застаріла, спробуйте знову",
                "accountNotFound": "Акаунт отримувача не знайдено",
                "accountNotInitialized": "Акаунт отримувача ще не активовано в мережі",
                "insufficientFundsForFee": "Недостатньо SOL для оплати комісії",
                "customProgramError": "Помилка програми (код: {{code}})",
                "transactionTooLarge": "Транзакція занадто велика",
                "duplicateTransaction": "Цю транзакцію вже було оброблено",
                "simulationFailed": "Симуляція транзакції не пройшла",
                "unknownError": "Сталася невідома помилка"
            }
        }
    },
    "auth": {
        "phoneVerify": "Підтвердити телефон",
        "phoneNumber": "Номер телефону",
        "phoneTitle": "Ваш номер",
        "phoneSubtitle": "Ми надішлемо код підтвердження для перевірки\nвашого номера.",
        "codeTitle": "Введіть код",
        "codeSubtitle": "Ми надіслали код підтвердження на ",
        "codeHint": "Код",
        "title": "Увійти в {{name}}",
        "message": "запитує підключення до вашого гаманця {{wallet}}",
        "hint": "Додаток не отримає ані коштів, ані доступу до ваших монет.",
        "action": "Дозволити",
        "expired": "Строк дії цього запиту на автентифікацію вже минув",
        "failed": "Аутентифікація не вдалася",
        "completed": "Цей запит на аутентифікацію вже завершено",
        "authorized": "Запит на авторизацію схвалено",
        "authorizedDescription": "Тепер ви можете повернутися до додатка.",
        "noExtensions": "Ще немає розширень",
        "noApps": "Ще немає підключених додатків",
        "name": "Підключені додатки",
        "yourWallet": "Ваш гаманець",
        "revoke": {
            "title": "Ви впевнені, що хочете відкликати доступ?",
            "message": "Це знищить зв'язок між вашим гаманцем і додатком, але ви завжди можете спробувати підключитися знову.",
            "action": "Відкликати"
        },
        "apps": {
            "title": "Довірені додатки",
            "delete": {
                "title": "Видалити це розширення?",
                "message": "Це знищить зв'язок між вашим гаманцем і розширенням, але ви завжди можете спробувати підключитися знову."
            },
            "description": "Тут будуть відображатися додатки або розширення, які ви авторизували. Ви можете будь-коли скасувати доступ для будь-якого додатка чи розширення.",
            "installExtension": "Встановіть і відкрийте розширення для цього додатка",
            "moreWallets": "Більше гаманців ({{count}})",
            "connectionSecureDescription": "Додаток не отримає ані коштів, ані доступу до ваших монет",
            "invalidManifest": "Помилка маніфесту додатка",
            "invalidManifestDescription": "Цей додаток не зміг підключитися до вашого гаманця. Будь ласка, зверніться до служби підтримки цього додатка.",
            "authorized": "{{name}} успішно підключено до вашого гаманця"
        },
        "consent": "Натискаючи «Продовжити», ви приймаєте наші"
    },
    "install": {
        "title": "Запит на підключення",
        "message": "<strong>{{name}}</strong> хоче підключитися до вашого акаунту",
        "action": "Встановити"
    },
    "sign": {
        "title": "Запит на підпис",
        "message": "Запит на підпис повідомлення",
        "hint": "Жодні кошти не будуть передані до додатку і доступ до ваших монет не буде надано.",
        "action": "Підписати",
        "binary": "Бінарне повідомлення",
        "binaryData": "Бінарні дані",
        "cellSchema": "Схема комірки",
        "cellData": "Дані комірки"
    },
    "migrate": {
        "title": "Міграція старих гаманців",
        "subtitle": "Якщо ви використовували застарілі гаманці, ви можете автоматично перемістити всі кошти зі своїх старих адрес.",
        "inProgress": "Міграція старих гаманців...",
        "transfer": "Переміщення монет з {{address}}",
        "check": "Перевірка адреси {{address}}",
        "keyStoreTitle": "Перехід до нового методу безпеки",
        "keyStoreSubtitle": "Ми хочемо, щоб ваші ключі завжди були в безпеці, тому ми оновили спосіб їх захисту. Нам потрібен ваш дозвіл на перенесення ваших ключів до нового безпечного сховища.",
        "failed": "Міграція не вдалася"
    },
    "qr": {
        "title": "Наведіть камеру на QR-код",
        "requestingPermission": "Запит дозволу на використання камери...",
        "noPermission": "Дозвольте доступ до камери для сканування QR-кодів",
        "requestPermission": "Відкрити налаштування",
        "failedToReadFromImage": "Не вдалося прочитати QR-код із зображення",
        "galleryPermissionTitle": "Потрібен дозвіл",
        "galleryPermissionMessage": "Для сканування QR-кодів із ваших фотографій додатку потрібен доступ до галереї"
    },
    "products": {
        "addNew": "Додати продукт",
        "tonConnect": {
            "errors": {
                "connection": "Помилка з'єднання",
                "invalidKey": "Недійсний ключ dApp",
                "invalidSession": "Недійсна сесія",
                "invalidTestnetFlag": "Недійсна мережа",
                "alreadyCompleted": "Запит вже виконано",
                "unknown": "Невідома помилка, спробуйте ще раз або зверніться до підтримки"
            },
            "successAuth": "Підключено"
        },
        "savings": "Заощадження",
        "accounts": "Токени",
        "services": "Розширення",
        "oldWallets": {
            "title": "Старі гаманці",
            "subtitle": "Натисніть, щоб мігрувати старі гаманці"
        },
        "transactionRequest": {
            "title": "Запит транзакції",
            "subtitle": "Натисніть, щоб переглянути запит",
            "groupTitle": "Запити транзакцій",
            "wrongNetwork": "Неправильна мережа",
            "wrongFrom": "Неправильний відправник",
            "invalidFrom": "Недійсна адреса відправника",
            "noConnection": "Додаток не підключено",
            "expired": "Строк дії запиту минув",
            "invalidRequest": "Недійсний запит",
            "failedToReport": "Транзакція відправлена, але не вдалося повідомити додаток",
            "failedToReportCanceled": "Tonhub не вдалося повідомити додатку про результат."
        },
        "signatureRequest": {
            "title": "Запит підпису",
            "subtitle": "Натисніть, щоб переглянути запит"
        },
        "staking": {
            "stakedUsde": "USDe у стейкінгу",
            "earnings": "Доходи",
            "title": "Стейкінг Gram (раніше TON)",
            "usdeTitle": "Стейкінг USDe",
            "balance": "Баланс стейкінгу",
            "subtitle": {
                "join": "Заробляйте до {{apy}}% на ваших {{tokenName}}",
                "joined": "Заробляйте до {{apy}}%",
                "rewards": "Оцінений відсоток",
                "apy": "~13.3 APY від внеску",
                "devPromo": "Помножте свої тестові монети"
            },
            "pools": {
                "title": "Пули стейкінгу",
                "active": "Активні",
                "best": "Найкращі",
                "alternatives": "Альтернативні",
                "private": "Приватні пули",
                "restrictedTitle": "Пул обмежений",
                "restrictedMessage": "Цей пул стейкінгу доступний лише для членів Whales Club",
                "viewClub": "Переглянути Whales Club",
                "nominators": "Номінатори",
                "nominatorsDescription": "Для всіх",
                "club": "Клуб",
                "clubDescription": "Для членів Whales Club",
                "team": "Команда",
                "teamDescription": "Для членів команди Ton Whales та ТОП 15 членів Whales Club",
                "joinClub": "Приєднатися",
                "joinTeam": "Приєднатися",
                "clubBanner": "Приєднуйтесь до нашого Клубу",
                "clubBannerLearnMore": "Дізнатися про наш клуб",
                "clubBannerDescription": "Для наших членів Whales Club",
                "teamBanner": "Приєднуйтесь до нашої Команди",
                "teamBannerLearnMore": "Дізнатися про нашу команду",
                "teamBannerDescription": "Для нашої команди та ТОП 15 членів Whales Club",
                "epnPartners": "ePN Партнери",
                "epnPartnersDescription": "Приєднуйтесь до понад 200 000 вебмайстрів",
                "moreAboutEPN": "Інформація",
                "lockups": "Пул Lockups",
                "lockupsDescription": "Дозволяє власникам великих заблокованих сум у TON отримувати додатковий дохід",
                "tonkeeper": "Tonkeeper",
                "tonkeeperDescription": "Зручний мобільний гаманець на TON",
                "liquid": "Ліквідний стейкінг",
                "liquidDescription": "Надішліть GRAM на стейкінг і отримайте wsTON токени натомість",
                "rateTitle": "Обмінний курс",
                "liquidUsde": "Ліквідний стейкінг USDe",
                "liquidUsdeDescription": "Надішліть USDe на стейкінг і отримайте tsUSDe токени натомість",
                "ethenaPoints": "Отримати більше винагород",
                "ethenaPointsDescription": "Завершіть верифікацію, щоб збільшити свої винагороди за стейкінг",
            },
            "transfer": {
                "stakingWarning": "Ви завжди можете внести нову ставку або збільшити існуючу на будь-яку суму. Зверніть увагу, що мінімальна сума становить: {{minAmount}}",
                "depositStakeTitle": "Стейкінг",
                "depositStakeConfirmTitle": "Підтвердити стейкінг",
                "withdrawStakeTitle": "Запит на зняття",
                "withdrawStakeConfirmTitle": "Підтвердити зняття",
                "topUpTitle": "Поповнення",
                "topUpConfirmTitle": "Підтвердити поповнення",
                "notEnoughStaked": "У вас недостатньо монет на балансі стейкінгу",
                "confirmWithdraw": "Запит на зняття",
                "confirmWithdrawReady": "Зняти зараз",
                "restrictedTitle": "Доступ до цього пулу стейкінгу обмежено",
                "restrictedMessage": "Якщо адреси вашого гаманця немає в списку дозволених, ваші кошти не братимуть участі у стейкінгу, але залишаться на балансі пулу до зняття",
                "notEnoughCoinsFee": "На балансі вашого гаманця недостатньо GRAM для оплати комісії. Зверніть увагу, що на основному балансі, а не на балансі стейкінгу, потрібно мати понад {{amount}} GRAM.",
                "notEnoughCoins": "На балансі вашого гаманця недостатньо коштів для поповнення балансу стейкінгу",
                "ledgerSignText": "Стейкінг: {{action}}"
            },
            "nextCycle": "Наступний цикл",
            "cycleNote": "Усі транзакції набувають чинності після завершення циклу",
            "cycleNoteWithdraw": "Ваш запит буде виконано після завершення циклу. Зняття потрібно буде підтвердити ще раз.",
            "buttonTitle": "Внести в стейкінг",
            "balanceTitle": "Баланс стейкінгу",
            "actions": {
                "deposit": "Депозит",
                "top_up": "Поповнення",
                "withdraw": "Зняття",
                "calc": "Розрахувати",
                "swap": "Миттєвий обмін"
            },
            "join": {
                "title": "Станьте валідатором TON",
                "message": "Стейкінг — це суспільне благо для екосистеми TON. Ви можете допомогти захистити мережу й отримати за це винагороди",
                "buttonTitle": "Почати заробляти",
                "moreAbout": "Детальніше про пул стейкінгу Ton Whales",
                "earn": "Заробляйте до",
                "onYourTons": "на ваших GRAM",
                "apy": "13,3%",
                "yearly": "APY",
                "cycle": "Отримуйте винагороди за стейкінг кожні 36 годин",
                "ownership": "GRAM у стейкінгу залишаються вашими",
                "withdraw": "Знімайте та поповнюйте в будь-який час",
                "successTitle": "Відправлено у стейкінг {{amount}} GRAM",
                "successEtimation": "Ваші орієнтовні річні заробітки становлять {{amount}}\u00A0GRAM\u00A0(${{price}}).",
                "successNote": "Ваші GRAM у стейкінгу будуть активовані на початку наступного циклу."
            },
            "pool": {
                "balance": "Загальна сума в стейкінгу",
                "members": "Номінатори",
                "profitability": "Прибутковість"
            },
            "empty": {
                "message": "У вас немає транзакцій"
            },
            "pending": "в очікуванні",
            "withdrawStatus": {
                "pending": "Виведення в очікуванні",
                "ready": "Виведення готове",
                "withdrawNow": "Натисніть, щоб вивести зараз"
            },
            "depositStatus": {
                "pending": "Депозит в очікуванні"
            },
            "withdraw": "Вивести",
            "sync": "Завантаження даних стейкінгу",
            "unstake": {
                "title": "Ви впевнені, що хочете запросити виведення?",
                "message": "Зверніть увагу, що в разі запиту на виведення всі депозити, які ще очікують на зарахування, також буде повернуто."
            },
            "unstakeLiquid": {
                "title": "Виведіть ваш wsTON",
                "message": "Ви можете вивести кошти безпосередньо після закінчення циклу або миттєво обміняти wsTON на GRAM на "
            },
            "unstakeLiquidUsde": {
                "title": "Виведіть ваш tsUSDe",
                "message": "Ви можете вивести кошти безпосередньо після закінчення періоду блокування (7 днів після першого запиту на виведення) або миттєво обміняти tsUSDe на USDe на "
            },
            "learnMore": "Інформація",
            "moreInfo": "Більше інформації",
            "calc": {
                "yearly": "Річні винагороди",
                "monthly": "Місячні винагороди",
                "daily": "Щоденні винагороди",
                "note": "Розраховано з урахуванням всіх комісій",
                "text": "Калькулятор заробітку",
                "yearlyTopUp": "Прибуток після поповнення",
                "yearlyTotal": "Загальні винагороди за рік",
                "yearlyCurrent": "Поточний прибуток (за рік)",
                "topUpTitle": "Ваші річні винагороди",
                "goToTopUp": "Перейти до поповнення"
            },
            "info": {
                "rate": "до 13,3%",
                "rateTitle": "APY",
                "frequency": "Кожні 36 годин",
                "frequencyTitle": "Частота винагород",
                "minDeposit": "Мінімальний депозит",
                "poolFee": "3,3%",
                "poolFeeTitle": "Комісія пулу",
                "depositFee": "Комісія за депозит",
                "withdrawFee": "Комісія за виведення",
                "withdrawRequestFee": "Комісія за запит на виведення",
                "withdrawCompleteFee": "Комісія за запит на завершення виведення",
                "depositFeeDescription": "Комісія за внесення GRAM. Невикористаний залишок повернеться в гаманець.",
                "withdrawFeeDescription": "Сума переказу в GRAM для покриття комісій за дії під час виведення коштів. Невикористану суму буде повернуто на баланс вашого гаманця",
                "withdrawCompleteDescription": "Сума переказу в GRAM для покриття комісій за дії під час завершення виведення коштів. Невикористану суму буде повернуто на баланс вашого гаманця",
                "blockchainFee": "Комісія блокчейну",
                "cooldownTitle": "Спрощений період",
                "cooldownActive": "Активний",
                "cooldownInactive": "Неактивний",
                "cooldownDescription": "Всі транзакції набувають чинності миттєво протягом цього періоду",
                "cooldownAlert": "На початку кожного циклу стейкінгу активний Спрощений період. Протягом цього періоду вам не потрібно чекати закінчення циклу для виведення або поповнення - це відбувається миттєво, і вам не потрібно надсилати другу транзакцію для виведення, що зменшує комісію за виведення вдвічі. Ви можете переводити кошти з одного пулу в інший без втрати прибутку за цикл, якщо Спрощений період активний в обох пулах",
                "lockedAlert": "Поки триває цикл стейкінгу, виведення та депозити очікують на виконання. Всі транзакції набувають чинності після закінчення циклу"
            },
            "minAmountWarning": "Мінімальна сума {{minAmount}} GRAM",
            "tryAgainLater": "Будь ласка, спробуйте пізніше",
            "banner": {
                "estimatedEarnings": "Ваші очікувані річні заробітки зменшаться на {{amount}}\u00A0GRAM\u00A0({{price}})",
                "estimatedEarningsDev": "Ваші очікувані річні заробітки зменшаться",
                "message": "Ви впевнені щодо виведення?"
            },
            "activePools": "Активні пули",
            "analytics": {
                "operations": "Операції",
                "operationsDescription": "Поповнення та зняття",
                "analyticsTitle": "Аналітика",
                "analyticsSubtitle": "Загальний прибуток",
                "labels": {
                    "week": "1Т",
                    "month": "1М",
                    "year": "1Р",
                    "allTime": "Всі"
                }
            }
        },
        holders: {
            title: 'Банківський рахунок',
            loadingLongerTitle: 'Проблеми з підключенням',
            loadingLonger: 'Перевірте підключення до інтернету та перезавантажте сторінку. Якщо проблема не зникає, зверніться до служби підтримки',
            accounts: {
                title: 'Витрати',
                prepaidTitle: 'Передплачені картки',
                account: 'Рахунок',
                basicAccount: 'Рахунок для витрат',
                proAccount: 'Рахунок Pro',
                noCards: 'Немає карток',
                prepaidCard: 'Tonhub Prepaid *{{lastFourDigits}}',
                prepaidCardDescription: 'Поповнювана картка для щоденного використання',
                hiddenCards: 'Приховані картки',
                hiddenAccounts: 'Приховані рахунки',
                primaryName: 'Основний рахунок',
                paymentName: 'Платіжний рахунок {{accountIndex}}',
                vestingName: 'Трастовий рахунок {{accountIndex}}',
                vestingPrimaryName: 'Трастовий рахунок',
                topUp: 'Поповнити рахунок',
                addNew: 'Додати рахунок',
                network: 'Мережа {{networkName}}',
            },
            "physicalCard": {
                "supportMessage": "Вітаю, у мене питання щодо доставки моєї фізичної картки Holders.",
            },
            "pageTitles": {
                "general": "Tonhub Карти",
                "card": "Tonhub Картка",
                "cardDetails": "Деталі картки",
                "cardCredentials": "Деталі картки",
                "cardLimits": "{{cardNumber}} Ліміти картки",
                "cardLimitsDefault": "Ліміти картки",
                "cardDeposit": "Поповнити GRAM",
                "transfer": "Переказ",
                "cardSmartContract": "Смарт-контракт картки",
                "setUpCard": "Налаштувати картку",
                "pin": "Змінити PIN"
            },
            "card": {
                "card": "Картка",
                "cards": "Картки Holders",
                "title": "Tonhub картка {{cardNumber}}",
                "defaultSubtitle": "Платіть USDT або GRAM скрізь за допомогою картки",
                "defaultTitle": "Tonhub картка",
                "eurSubtitle": "Tonhub EUR",
                "type": {
                    "physical": "Фізична картка",
                    "virtual": "Віртуальна"
                },
                "notifications": {
                    "type": {
                        "card_ready": "Картка активована",
                        "deposit": "Поповнення картки",
                        "charge": "Платіж",
                        "charge_failed": "Платіж",
                        "limits_change": {
                            "pending": "Зміна лімітів",
                            "completed": "Ліміти змінено"
                        },
                        "card_withdraw": "Переказ на гаманець",
                        "contract_closed": "Контракт закрито",
                        "card_block": "Картка заблокована",
                        "card_freeze": "Картка заморожена",
                        "card_unfreeze": "Картка розморожена",
                        "card_paid": "Випуск банківської картки"
                    },
                    "category": {
                        "deposit": "Поповнення",
                        "card_withdraw": "Переказ",
                        "charge": "Покупки",
                        "charge_failed": "Покупки",
                        "other": "Інше"
                    },
                    "status": {
                        "charge_failed": {
                            "limit": {
                                "onetime": "Не вдалося (перевищено ліміт на одну транзакцію)",
                                "daily": "Не вдалося (перевищено денний ліміт)",
                                "monthly": "Не вдалося (перевищено місячний ліміт)"
                            },
                            "failed": "Не вдалося"
                        },
                        "completed": "Завершено"
                    }
                }
            },
            "confirm": {
                "title": "Ви впевнені, що хочете закрити цей екран?",
                "message": "Ця дія скасує всі ваші зміни"
            },
            "enroll": {
                "poweredBy": "На основі TON, підтримується Holders",
                "description_1": "Тільки ви керуєте смарт-контрактом",
                "description_2": "Ніхто, крім вас, не має доступу до ваших коштів",
                "description_3": "Ви дійсно володієте своїми грошима",
                "moreInfo": "Детальніше про Holders",
                "buttonSub": "KYC та випуск картки займають ~5 хвилин",
                "failed": {
                    "title": "Не вдалося авторизуватися",
                    "noAppData": "Немає даних додатка",
                    "noDomainKey": "Немає ключа домену",
                    "createDomainKey": "Під час створення ключа домену",
                    "fetchToken": "Під час отримання токена",
                    "createSignature": "Під час створення підпису"
                },
                "ledger": {
                    "confirmTitle": "Продовжити з Ledger",
                    "confirmMessage": "Підпишіть авторизацію та підтвердіть адресу гаманця"
                }
            },
            "otpBanner": {
                "title": "Новий запит на оплату",
                "accept": "Прийняти",
                "decline": "Відхилити",
                "expired": "Закінчився"
            },
            "banner": {
                "fewMore": "Залишилося всього кілька кроків",
                "ready": "Верифікація завершена! Ваша картка готова!",
                "readyAction": "Отримати зараз",
                "emailAction": "Підтвердіть пошту",
                "kycAction": "Пройдіть верифікацію",
                "failedAction": "Верифікація не вдалася",
                "dogsTitle": "Тепер підтримується DOGS",
                "dogsSubtitle": "Легко поповнити картку за допомогою DOGS",
            },
            "dogsbanner": {
                "subtitle": "Кастомізуйте картку з DOGS та платіть по всьому світу з додатковими можливостями.",
                "action": "Кастомізувати картку",
            },
            "transaction": {
                "type": {
                    "cardReady": "Картка активована",
                    "accountReady": "Рахунок активовано",
                    "deposit": "Поповнення рахунку",
                    "prepaidTopUp": "Поповнення передплаченої картки",
                    "payment": "Платіж",
                    "decline": "Відхилено",
                    "refund": "Повернення коштів",
                    "limitsChanging": "Зміна лімітів",
                    "limitsChanged": "Ліміти змінено",
                    "cardWithdraw": "Переказ на гаманець",
                    "contractClosed": "Контракт закрито",
                    "cardBlock": "Картку заблоковано",
                    "cardFreeze": "Картку заморожено",
                    "cardUnfreeze": "Картку розморожено",
                    "cardPaid": "Випуск банківської картки",
                    "unknown": "Невідомо"
                },
                "rejectReason": {
                    "approve": "н/д",
                    "generic": "Виникла проблема. Будь ласка, спробуйте ще раз. Якщо помилка залишається, зверніться до служби підтримки для допомоги",
                    "fraud_or_ban": "Виникла проблема. Будь ласка, спробуйте ще раз. Якщо помилка залишається, зверніться до служби підтримки для допомоги",
                    "not_able_to_trace_back_to_original_transaction": "Виникла проблема. Будь ласка, спробуйте ще раз. Якщо помилка залишається, зверніться до служби підтримки для допомоги",
                    "do_not_honour": "Ми не можемо виконати операцію для цього продавця",
                    "card_not_effective": "Транзакцію відхилено, оскільки ваша картка наразі заблокована. Щоб продовжити, розблокуйте картку через мобільний додаток або зверніться до служби підтримки для допомоги",
                    "expired_card": "Термін дії вашої картки закінчився. Будь ласка, замовте нову через мобільний додаток",
                    "incorrect_pin": "Схоже, виникла проблема з вашим PIN-кодом. Будь ласка, перевірте дані та спробуйте ще раз. Якщо проблема залишається, зверніться до служби підтримки для допомоги",
                    "cvc2_or_cvv2_incorrect": "CVV неправильний. Будь ласка, перевірте тризначний код на звороті вашої картки та спробуйте ще раз",
                    "incorrect_expiry_date": "Дата закінчення терміну дії, яку ви ввели, неправильна. Будь ласка, перевірте дату закінчення терміну дії на вашій картці або в мобільному додатку та спробуйте ще раз",
                    "invalid_card_number": "Номер картки, який ви ввели, неправильний. Будь ласка, перевірте номер на вашій картці або в мобільному додатку та спробуйте ще раз",
                    "blocked_merchant_country_code": "Ваша картка не може бути використана для транзакцій у цій країні",
                    "insufficient_funds": "У вас недостатньо коштів на рахунку для завершення цієї транзакції. Будь ласка, поповніть рахунок і спробуйте ще раз",
                    "exceeds_contactless_payments_daily_limit": "Транзакцію відхилено, оскільки вона перевищує ваш денний ліміт витрат. Будь ласка, зверніться до служби підтримки для допомоги або спробуйте ще раз завтра",
                    "exceeds_contactless_payments_monthly_limit": "Транзакцію відхилено, оскільки вона перевищує ваш місячний ліміт витрат. Будь ласка, зверніться до служби підтримки для допомоги або спробуйте ще раз пізніше",
                    "exceeds_contactless_payments_transaction_limit": "Транзакцію відхилено, оскільки вона перевищує максимальну суму транзакції. Будь ласка, зверніться до служби підтримки для допомоги",
                    "exceeds_contactless_payments_weekly_limit": "Транзакцію відхилено, оскільки вона перевищує ваш тижневий ліміт витрат. Будь ласка, зверніться до служби підтримки для допомоги або спробуйте ще раз пізніше",
                    "exceeds_daily_overall_limit": "Транзакцію відхилено, оскільки вона перевищує ваш денний ліміт витрат на картці. Будь ласка, зверніться до служби підтримки для допомоги або спробуйте ще раз завтра",
                    "exceeds_internet_purchase_payments_daily_limit": "Транзакцію відхилено, оскільки вона перевищує ваш денний ліміт для інтернет-транзакцій. Будь ласка, зверніться до служби підтримки для допомоги або спробуйте ще раз завтра",
                    "exceeds_internet_purchase_payments_monthly_limit": "Транзакцію відхилено, оскільки вона перевищує ваш місячний ліміт для інтернет-транзакцій. Будь ласка, зверніться до служби підтримки для допомоги або спробуйте ще раз пізніше",
                    "exceeds_internet_purchase_payments_transaction_limit": "Транзакцію відхилено, оскільки вона перевищує максимальну суму транзакції. Будь ласка, зверніться до служби підтримки для допомоги",
                    "exceeds_internet_purchase_payments_weekly_limit": "Транзакцію відхилено, оскільки вона перевищує ваш тижневий ліміт для інтернет-транзакцій. Будь ласка, зверніться до служби підтримки для допомоги або спробуйте ще раз пізніше",
                    "exceeds_monthly_overall_limit": "Транзакцію відхилено, оскільки вона перевищує ваш місячний ліміт витрат на картці. Будь ласка, зверніться до служби підтримки для допомоги або спробуйте ще раз пізніше",
                    "exceeds_purchases_daily_limit": "Транзакцію відхилено, оскільки вона перевищує ваш денний ліміт витрат на картці. Будь ласка, зверніться до служби підтримки для допомоги або спробуйте ще раз завтра",
                    "exceeds_purchases_monthly_limit": "Транзакцію відхилено, оскільки вона перевищує ваш місячний ліміт витрат на картці. Будь ласка, зверніться до служби підтримки для допомоги або спробуйте ще раз пізніше",
                    "exceeds_purchases_transaction_limit": "Транзакцію відхилено, оскільки вона перевищує максимальну суму транзакції. Будь ласка, зверніться до служби підтримки для допомоги",
                    "exceeds_purchases_weekly_limit": "Транзакцію відхилено, оскільки вона перевищує ваш тижневий ліміт витрат на картці. Будь ласка, зверніться до служби підтримки для допомоги або спробуйте ще раз пізніше",
                    "exceeds_settlement_risk_limit": "Транзакцію відхилено, оскільки вона перевищує максимальну суму транзакції. Будь ласка, зверніться до служби підтримки для допомоги",
                    "exceeds_weekly_overall_limit": "Транзакцію відхилено, оскільки вона перевищує ваш тижневий ліміт витрат на картці. Будь ласка, зверніться до служби підтримки для допомоги або спробуйте ще раз пізніше",
                    "exceeds_withdrawal_amount_limit": "Транзакцію відхилено, оскільки вона перевищує ліміт зняття готівки на картці. Будь ласка, зверніться до служби підтримки для допомоги",
                    "exceeds_withdrawal_maximum_limit": "Транзакцію відхилено, оскільки вона перевищує ліміт зняття готівки на картці. Будь ласка, зверніться до служби підтримки для допомоги",
                    "exceeds_withdrawal_minimum_limit": "Сума транзакції неправильна",
                    "exceeds_withdrawals_daily_limit": "Транзакцію відхилено, оскільки вона перевищує денний ліміт зняття готівки на картці. Будь ласка, зверніться до служби підтримки для допомоги або спробуйте завтра",
                    "exceeds_withdrawals_monthly_limit": "Транзакцію відхилено, оскільки вона перевищує місячний ліміт зняття готівки на картці. Будь ласка, зверніться до служби підтримки для допомоги або спробуйте пізніше",
                    "exceeds_withdrawals_transaction_limit": "Транзакцію відхилено, оскільки вона перевищує ліміт зняття готівки на картці. Будь ласка, зверніться до служби підтримки для допомоги або спробуйте завтра",
                    "exceeds_withdrawals_weekly_limit": "Транзакцію відхилено, оскільки вона перевищує тижневий ліміт зняття готівки на картці. Будь ласка, зверніться до служби підтримки для допомоги або спробуйте пізніше",
                    "transaction_not_permitted_to_card_holder": "Тип транзакції не підтримується. Будь ласка, зверніться до продавця",
                    "blocked_merchant_category_code": "Ми не можемо виконати операцію для цього продавця",
                    "blocked_merchant_id": "Ми не можемо виконати операцію для цього продавця",
                    "blocked_merchant_name": "Ми не можемо виконати операцію для цього продавця",
                    "blocked_terminal_id": "Виникла проблема. Будь ласка, спробуйте ще раз. Якщо помилка залишається, зверніться до служби підтримки для допомоги",
                    "no_card_record": "Виникла проблема. Будь ласка, спробуйте ще раз. Якщо помилка залишається, зверніться до служби підтримки для допомоги",
                    "suspected_fraud": "Виникла проблема. Будь ласка, спробуйте ще раз. Якщо помилка залишається, зверніться до служби підтримки для допомоги",
                    "token_not_effective": "Виникла проблема. Будь ласка, спробуйте ще раз. Якщо помилка залишається, зверніться до служби підтримки для допомоги",
                    "client_system_malfunction": "Виникла проблема. Будь ласка, спробуйте ще раз. Якщо помилка залишається, зверніться до служби підтримки для допомоги",
                    "system_malfunction": "Виникла проблема. Будь ласка, спробуйте ще раз. Якщо помилка залишається, зверніться до служби підтримки для допомоги",
                    "contactless_payments_switched_off": "Транзакцію відхилено, оскільки безконтактні платежі наразі вимкнені на вашій картці. Будь ласка, зверніться до служби підтримки для допомоги",
                    "internet_purchase_payments_switched_off": "Транзакцію відхилено, оскільки інтернет-покупки наразі вимкнені на вашій картці. Будь ласка, зверніться до служби підтримки для допомоги",
                    "withdrawals_switched_off": "Транзакцію відхилено, оскільки зняття готівки наразі вимкнено на вашій картці. Будь ласка, зверніться до служби підтримки для допомоги",
                    "purchases_switched_off": "Транзакцію відхилено, оскільки покупки наразі вимкнені на вашій картці. Будь ласка, зверніться до служби підтримки для допомоги",
                    "advice_acknowledged_no_financial_liability_accepted": "Ми не можемо виконати операцію для цього продавця",
                    "merchant_without_3ds": "Ми не можемо виконати операцію для цього продавця"
                },
                "to": {
                    "single": "До",
                    "prepaidCard": "На передплачену картку",
                    "wallet": "На гаманець",
                    "account": "На рахунок"
                },
                "from": {
                    "single": "Від",
                    "prepaidCard": "З передплаченої картки",
                    "wallet": "З гаманця",
                    "account": "З рахунку"
                },
                "category": {
                    "transfers": "Виведення коштів",
                    "purchase": "Покупка",
                    "cash": "Зняття готівки",
                    "other": "Інше",
                    "deposit": "Поповнення"
                },
                "status": {
                    "failed": "Не вдалося",
                    "overOnetimeFailed": "Не вдалося (перевищено ліміт на одну транзакцію)",
                    "overDailyFailed": "Не вдалося (перевищено денний ліміт)",
                    "overMonthlyFailed": "Не вдалося (перевищено місячний ліміт)",
                    "complete": "Завершено"
                },
                "statsBlock": {
                    "title": "Транзакції",
                    "description": "Витрати у {{month}}",
                    "spent": "Витрачено",
                    "in": "у {{month}}"
                },
                "list": {
                    "emptyText": "Транзакцій ще немає"
                },
                "single": {
                    "report": "Повідомити про проблему"
                },
                "pendingPopover": {
                    "title": "Очікувана транзакція",
                    "cancelButtonText": "Показати деталі транзакції",
                    "text": "Зараз триває перевірка транзакції в блокчейні. Це може зайняти кілька хвилин"
                }
            },
            "noDirectDeposit": {
                "warningTitle": "Прямий депозит не підтримується",
                "alertTitle": "Ми оновили контракт",
                "alertDescription": "Будь ласка, створіть новий рахунок і переведіть на нього всі ваші кошти та картки. Новий рахунок безпечніший і підтримує прямі депозити",
                "buttonTitle": "Створити новий рахунок"
            },
            "dogsInvite": {
                "title": "Почніть з вашої картки DOGS",
                "subtitle": "Ви можете відкрити свою картку DOGS тут і поповнити її безпосередньо за допомогою DOGS. Швидке налаштування, просте поповнення — все в одному місці."
            }
        }
    },
    "welcome": {
        "title": "Tonhub",
        "titleDev": "Ton Sandbox Wallet",
        "subtitle": "Простий та безпечний гаманець TON",
        "subtitleDev": "Гаманець для розробників",
        "createWallet": "Отримати новий гаманець",
        "importWallet": "У мене вже є гаманець",
        "slogan": "Це новий Tonhub",
        "sloganDev": "Це Ton Sandbox",
        "slide_1": {
            "title": "Захищений",
            "subtitle": "Надійний смарт-контракт, Touch/Face ID з паролем та всі транзакції на децентралізованому блокчейні"
        },
        "slide_2": {
            "title": "З крутою криптокартою",
            "subtitle": "Замовте карту зараз. Внутрішні перекази та покупки за хвилини.\nВсе це унікальна карта Tonhub"
        },
        "slide_3": {
            "title": "Швидкий",
            "subtitle": "Завдяки унікальній архітектурі TON, транзакції відбуваються за секунди"
        }
    },
    "legal": {
        "title": "Юридичні",
        "subtitle": "Я прочитав і приймаю такі документи:",
        "create": "Створити резервну копію",
        "createSubtitle": "Зберігайте свою фразу для відновлення в безпеці та нікому її не повідомляйте. Це єдиний спосіб отримати доступ до вашого гаманця в разі втрати пристрою.",
        "privacyPolicy": "Політика конфіденційності",
        "termsOfService": "Умови використання"
    },
    "create": {
        "addNew": "Створити новий гаманець",
        "inProgress": "Створення...",
        "backupTitle": "Ваша фраза для відновлення",
        "backupSubtitle": "Запишіть ці 24 слова в точному порядку та збережіть їх у секретному місці",
        "okSaved": "Добре, я зберіг це",
        "copy": "Скопіювати в буфер обміну"
    },
    "import": {
        "title": "Введіть фразу для відновлення",
        "subtitle": "Будь ласка, відновіть доступ до вашого гаманця, ввівши 24 секретні слова, які ви записали під час створення гаманця",
        "fullSeedPlaceholder": "Введіть 24 секретні слова",
        "fullSeedPaste": "Або ви можете вставити повну фразу для відновлення, розділивши слова пробілами"
    },
    "secure": {
        "title": "Захистіть свій гаманець",
        "titleUnprotected": "Ваш пристрій не захищений",
        "subtitle": "Біометрія допоможе вам бути впевненими, що лише ви можете підтверджувати перекази.",
        "subtitleUnprotected": "Наполегливо рекомендується увімкнути пароль на вашому пристрої для захисту ваших активів.",
        "subtitleNoBiometrics": "Щоб захистити кошти, наполегливо рекомендуємо ввімкнути біометрію на пристрої. Біометрія допоможе вам бути впевненими, що лише ви можете підтверджувати перекази.",
        "messageNoBiometrics": "Наполегливо рекомендується увімкнути біометрію на вашому пристрої для захисту ваших активів.",
        "protectFaceID": "Увімкнути Face ID",
        "protectTouchID": "Увімкнути Touch ID",
        "protectBiometrics": "Увімкнути біометрію",
        "protectPasscode": "Увімкнути пароль пристрою",
        "upgradeTitle": "Потрібне оновлення",
        "upgradeMessage": "Будь ласка, дозвольте додатку доступ до ключів гаманця для оновлення. Під час цього оновлення кошти не будуть переведені. Будь ласка, переконайтеся, що ви зробили резервну копію своїх ключів.",
        "allowUpgrade": "Дозволити оновлення",
        "backup": "Зробити резервну копію секретних слів",
        "onLaterTitle": "Налаштувати пізніше",
        "onLaterMessage": "Ви можете налаштувати захист пізніше в налаштуваннях",
        "onLaterButton": "Налаштувати пізніше",
        "onBiometricsError": "Помилка аутентифікації за допомогою біометрії",
        "lockAppWithAuth": "Аутентифікуватися при вході в додаток",
        "methodPasscode": "пароль",
        "passcodeSetupDescription": "PIN-код допомагає захистити ваш гаманець від несанкціонованого доступу"
    },
    "backup": {
        "title": "Ваша фраза для відновлення",
        "subtitle": "Запишіть ці 24 слова в порядку, наведеному нижче, і збережіть їх у секретному, безпечному місці."
    },
    "backupIntro": {
        "title": "Зробіть резервну копію вашого гаманця",
        "subtitle": "Ви впевнені, що зберегли свої 24 секретні слова?",
        "saved": "Так, я зберіг їх",
        "goToBackup": "Ні, перейти до резервного копіювання"
    },
    "errors": {
        "incorrectWords": {
            "title": "Неправильні слова",
            "message": "Ви ввели неправильні секретні слова. Будь ласка, перевірте свій ввід і спробуйте ще раз."
        },
        "secureStorageError": {
            "title": "Помилка безпечного зберігання",
            "message": "На жаль, ми не можемо зберегти дані."
        },
        "title": "Упс",
        "invalidNumber": "Ні, це не справжній номер. Будь ласка, перевірте свій ввід і спробуйте ще раз.",
        "codeTooManyAttempts": "Ви спробували занадто багато разів, будь ласка, спробуйте ще раз через 15 хвилин.",
        "codeInvalid": "Ні, введений код недійсний. Перевірте код і спробуйте ще раз.",
        "unknown": "Вау, це невідома помилка. Я буквально не знаю, що відбувається. Можете спробувати вимкнути та ввімкнути?"
    },
    "confirm": {
        "logout": {
            "title": "Ви впевнені, що хочете відключити свій гаманець від цього додатку та видалити всі ваші дані з додатку?",
            "selectedWalletMessage": "З цього пристрою буде видалено лише цей гаманець. Перед відключенням переконайтеся, що зберегли його фразу для відновлення.",
            "message": "Ця дія призведе до видалення всіх облікових записів з цього пристрою. Переконайтеся, що ви зробили резервну копію своїх 24 секретних слів перед продовженням."
        },
        "changeCurrency": "Змінити основну валюту на {{currency}}"
    },
    "neocrypto": {
        "buttonTitle": "купити",
        "alert": {
            "title": "Як працює оформлення замовлення",
            "message": "Заповніть необхідні поля -> Виберіть криптовалюту та вкажіть адресу гаманця і суму для покупки -> Перейдіть до оформлення замовлення -> Введіть свої платіжні дані правильно. Оплата кредитною карткою безпечно обробляється нашими партнерами -> Завершіть покупку. Обліковий запис не потрібен!"
        },
        "title": "Купуйте GRAM за допомогою кредитної картки за USD, EUR та RUB",
        "description": "Ви будете перенаправлені на Neocrypto. Послуги, пов'язані з платежами, надає Neocrypto — окрема платформа, що належить третій стороні.\n\nБудь ласка, прочитайте Умови обслуговування Neocrypto та погодьтеся з ними перед використанням послуг платформи",
        "doNotShow": "Більше не показувати для Neocrypto",
        "termsAndPrivacy": "Я прочитав ці документи й погоджуюся з ними: ",
        "confirm": {
            "title": "Ви впевнені, що хочете закрити цю форму?",
            "message": "Ця дія скасує всі ваші зміни"
        }
    },
    "known": {
        "deposit": "Депозит",
        "depositOk": "Депозит прийнято",
        "withdraw": "Запит на виведення {{coins}} GRAM",
        "withdrawAll": "Запит на виведення всіх монет",
        "withdrawLiquid": "Вивести",
        "withdrawCompleted": "Виведення завершено",
        "withdrawRequested": "Запит на виведення",
        "upgrade": "Оновити код до {{hash}}",
        "upgradeOk": "Оновлення завершено",
        "cashback": "Токенбек",
        "tokenSent": "Токен відправлено",
        "tokenReceived": "Токен отримано",
        "holders": {
            "topUpTitle": "Сума поповнення",
            "accountTopUp": "Поповнення рахунку на {{amount}} GRAM",
            "accountJettonTopUp": "Поповнення рахунку",
            "limitsChange": "Зміна лімітів",
            "limitsTitle": "Ліміти",
            "limitsOneTime": "За транзакцію",
            "limitsDaily": "Щоденно",
            "limitsMonthly": "Щомісяця",
            "accountLimitsChange": "Зміна лімітів"
        }
    },
    "jetton": {
        "token": "токен",
        "productButtonTitle": "Токени",
        "productButtonSubtitle": "{{jettonName}} та {{count}} інших",
        "hidden": "Приховані токени",
        "liquidPoolDescriptionDedust": "Ліквідність для {{name0}}/{{name1}} на DeDust DEX",
        "liquidPoolDescriptionStonFi": "Ліквідність для {{name0}}/{{name1}} на STON.fi DEX",
        "emptyBalance": "Порожній баланс",
        "jettonsNotFound": "Токени не знайдено"
    },
    "connections": {
        "extensions": "Розширення",
        "connections": "З'єднання"
    },
    "accounts": {
        "active": "Активний",
        "noActive": "Немає активних рахунків",
        "disabled": "Приховано",
        "alertActive": "Позначити {{symbol}} активним",
        "alertDisabled": "Позначити {{symbol}} прихованим",
        "description": "Щоб змінити статус рахунку, довго натисніть кнопку рахунку на головному екрані або натисніть у цьому меню. Рахунок буде додано на головний екран або приховано.",
        "noAccounts": "У вас ще немає рахунків"
    },
    "spamFilter": {
        "minAmount": "Мінімальна сума GRAM",
        "dontShowComments": "Не показувати коментарі до спам-транзакцій",
        "minAmountDescription": "Транзакції, сума яких менша за {{amount}} GRAM, автоматично позначатимуться як спам",
        "applyConfig": "Застосувати вибрані налаштування фільтра спаму",
        "denyList": "Ручний фільтр спаму",
        "denyListEmpty": "Немає заблокованих адрес",
        "unblockConfirm": "Розблокувати адресу",
        "blockConfirm": "Позначити адресу як спам",
        "description": "Ви можете легко додати адресу до списку вручну заблокованих адрес, якщо натиснете на будь-яку транзакцію або адресу та виберете опцію \"Позначити адресу як спам\" у спливаючому меню"
    },
    "security": {
        "title": "Безпека",
        "passcodeSettings": {
            "setupTitle": "Налаштування PIN-коду",
            "confirmTitle": "Підтвердження PIN-коду",
            "changeTitle": "Зміна PIN-коду",
            "resetTitle": "Скидання PIN-коду",
            "resetDescription": "Якщо ви забули свій PIN-код, ви можете скинути його, ввівши 24 секретні слова, які ви записали під час створення гаманця.",
            "resetAction": "Скинути",
            "error": "Неправильний PIN-код",
            "tryAgain": "Спробуйте ще раз",
            "success": "PIN-код успішно встановлено",
            "enterNew": "Створити PIN-код",
            "confirmNew": "Підтвердити новий PIN-код",
            "enterCurrent": "Введіть свій PIN-код",
            "enterPrevious": "Введіть поточний PIN-код",
            "enterNewDescription": "Встановлення PIN-коду забезпечує додатковий рівень безпеки під час використання програми",
            "changeLength": "Використовуйте {{length}}-значний PIN-код",
            "forgotPasscode": "Забули PIN-код?",
            "logoutAndReset": "Вийти та видалити всі локальні дані гаманця"
        },
        "auth": {
            "biometricsPermissionCheck": {
                "title": "Потрібен дозвіл",
                "message": "Будь ласка, дозвольте додатку доступ до біометрії для автентифікації",
                "openSettings": "Відкрити налаштування",
                "authenticate": "Аутентифікація за допомогою пароля"
            },
            "biometricsSetupAgain": {
                "title": "Виявлено нову біометрію",
                "message": "Будь ласка, налаштуйте біометрію знову в налаштуваннях безпеки",
                "setup": "Налаштувати",
                "authenticate": "Продовжити з паролем"
            },
            "biometricsReenable": {
                "title": "Увімкнути біометрію знову?",
                "message": "Біометрія на пристрої змінилася, тому біометричну автентифікацію вимкнено. Ви можете увімкнути її знову зараз.",
                "enable": "Увімкнути",
                "notNow": "Не зараз"
            },
            "biometricsCooldown": {
                "title": "Тайм-аут біометрії",
                "message": "Будь ласка, спробуйте пізніше або заблокуйте свій пристрій і розблокуйте його знову за допомогою пароля пристрою, щоб увімкнути біометрію"
            },
            "biometricsCorrupted": {
                "title": "Біометрія недоступна, а PIN-код не встановлено",
                "message": "Перш ніж натиснути «Відновити», переконайтеся, що у вас є 24 секретні слова. Після натискання «Відновити» ви вийдете з облікового запису, а локальні дані гаманця буде видалено. Відновіть гаманець за допомогою цих слів.",
                "messageLogout": "Натискання «Вийти» видалить усі гаманці з цього пристрою. Спершу переконайтеся, що зможете їх відновити.",
                "logout": "Вийти",
                "restore": "Відновити"
            },
            "canceled": {
                "title": "Скасовано",
                "message": "Аутентифікацію скасовано, будь ласка, спробуйте ще раз"
            }
        }
    },
    "report": {
        "title": "Скарга",
        "scam": "шахрайство",
        "bug": "помилка",
        "spam": "спам",
        "offense": "образливий контент",
        "posted": "Вашу скаргу надіслано",
        "error": "Помилка під час надсилання скарги",
        "message": "Повідомлення (обов'язково)",
        "reason": "Причина скарги"
    },
    "review": {
        "title": "Залишити відгук про розширення",
        "rating": "рейтинг",
        "review": "Відгук (необов'язково)",
        "heading": "Заголовок",
        "error": "Помилка при публікації відгуку",
        "posted": "Дякуємо за ваш відгук!",
        "postedDescription": "Ваш відгук буде опубліковано після модерації"
    },
    "deleteAccount": {
        "title": "Ви впевнені, що хочете видалити обліковий запис?",
        "action": "Видалити обліковий запис і всі дані",
        "logOutAndDelete": "Вийти і видалити всі дані",
        "description": "Ця дія видалить всі дані та вибраний гаманець із цього пристрою, а також ваш обліковий запис у блокчейні.\nВам потрібно перевести всі свої монети GRAM на інший гаманець. Перед продовженням переконайтеся, що у вас на рахунку більше ніж {{amount}} GRAM для завершення транзакції",
        "complete": "Видалення облікового запису завершено",
        "error": {
            "hasNfts": "У вашому гаманці є NFT. Щоб видалити обліковий запис, будь ласка, надішліть їх на інший гаманець.",
            "fetchingNfts": "Не вдалося визначити, чи є NFT у гаманці. Щоб видалити обліковий запис, переконайтеся, що у ньому немає NFT.",
            "hasUSDTBalanceTitle": "У вас є баланс USDT у вашому гаманці",
            "hasUSDTBalanceMessage": "Щоб видалити обліковий запис, будь ласка, надішліть свої USDT на інший гаманець."
        },
        "confirm": {
            "selectedWalletTitle": "Видалити вибраний гаманець?",
            "selectedWalletMessage": "Із застосунку буде видалено лише цей гаманець. Усі GRAM з нього буде переказано на вказану адресу.\nБудь ласка, уважно перевірте адресу одержувача перед продовженням. Стандартна блокчейн-комісія стягується за цю транзакцію.",
            "title": "Ви впевнені, що хочете видалити свій обліковий запис і всі дані з цього додатку?",
            "message": "Ця дія видалить ваш обліковий запис і всі дані з цього додатку та переведе всі ваші GRAM монети на вказану вами адресу гаманця.\nБудь ласка, уважно перевірте адресу одержувача перед продовженням. Стандартна блокчейн-комісія стягується за цю транзакцію."
        },
        "checkRecipient": "Перевірити одержувача",
        "checkRecipientDescription": "Щоб зробити ваш обліковий запис неактивним, ви повинні перевести всі кошти на інший гаманець (адреса одержувача). Будь ласка, уважно перевірте адресу перед продовженням"
    },
    "logout": {
        "title": "Ви впевнені, що хочете вийти з {{name}}?",
        "logoutDescription": "Доступ до гаманця буде відключено. Ви зберегли свою фразу для відновлення?"
    },
    "contacts": {
        "title": "Контакти",
        "contact": "Контакт",
        "unknown": "Невідомий",
        "contacts": "Мої контакти",
        "name": "Ім'я",
        "lastName": "Прізвище",
        "company": "Компанія",
        "add": "Додати контакт",
        "edit": "Редагувати",
        "save": "Зберегти",
        "notes": "Примітки",
        "alert": {
            "name": "Некоректне ім'я",
            "nameDescription": "Ім'я контакту не може бути порожнім або довшим за 126 символів",
            "notes": "Некоректне поле",
            "notesDescription": "Поля контакту не можуть бути довшими за 280 символів"
        },
        "delete": "Видалити контакт",
        "empty": "Контактів ще немає",
        "description": "Щоб додати адресу до контактів, натисніть і утримуйте транзакцію або адресу, скористайтеся кнопкою «Додати контакт», якщо вона доступна, або виберіть адресу з останніх транзакцій нижче.",
        "contactAddress": "Адреса контакту",
        "search": "Ім'я або адреса гаманця",
        "new": "Новий контакт"
    },
    "currency": {
        "USD": "Долар США",
        "EUR": "Євро",
        "RUB": "Російський рубль",
        "GBP": "Британські фунти",
        "CHF": "Швейцарський франк",
        "CNY": "Китайський юань",
        "KRW": "Південнокорейська вона",
        "IDR": "Індонезійська рупія",
        "INR": "Індійська рупія",
        "JPY": "Японська єна"
    },
    "txActions": {
        "addressShare": "Поділитися адресою",
        "addressContact": "Додати адресу до контактів",
        "addressContactEdit": "Редагувати контакт",
        "addressMarkSpam": "Позначити адресу як спам",
        "viewInExplorer": "Переглянути в експлорері",
        "txShare": "Поділитися транзакцією",
        "txRepeat": "Повторити транзакцію",
        "view": "Переглянути в Tonviewer",
        "share": {
            "address": "Адреса TON",
            "transaction": "Транзакція TON"
        }
    },
    "hardwareWallet": {
        "ledger": "Ledger",
        "title": "Підключити Ledger",
        "description": "Ваш апаратний гаманець Ledger",
        "installationIOS": "Розблокуйте Ledger, підключіть його до смартфона через Bluetooth і надайте доступ Tonhub.",
        "installationAndroid": "Розблокуйте Ledger, підключіть його до смартфона через Bluetooth або USB-кабель і надайте доступ Tonhub.",
        "installationGuide": "Посібник з підключення TON Ledger",
        "connectionDescriptionAndroid": "Підключіть ваш Ledger через USB або Bluetooth",
        "connectionDescriptionIOS": "Підключіть ваш Ledger через Bluetooth",
        "connectionHIDDescription_1": "1. Увімкніть ваш Ledger і розблокуйте його",
        "connectionHIDDescription_2": "2. Натисніть \"Продовжити\"",
        "openTheAppDescription": "Відкрийте додаток TON на вашому Ledger",
        "unlockLedgerDescription": "Розблокуйте ваш Ledger",
        "chooseAccountDescription": "Виберіть обліковий запис, який хочете використовувати",
        "bluetoothScanDescription_1": "1. Увімкніть ваш Ledger і розблокуйте його",
        "bluetoothScanDescription_2": "2. Переконайтеся, що Bluetooth увімкнено",
        "bluetoothScanDescription_3": "3. Натисніть \"Сканувати\", щоб знайти доступні пристрої, і виберіть відповідний Ledger Nano X",
        "bluetoothScanDescription_3_and": "3. Натисніть \"Сканувати\", щоб знайти доступні пристрої (нам потрібен доступ до даних про місцезнаходження пристрою та дозвіл на пошук найближчих пристроїв)",
        "bluetoothScanDescription_4_and": "4. Потім виберіть відповідний Ledger Nano X",
        "openAppVerifyAddress": "Перевірте адресу облікового запису, який ви вибрали, а потім підтвердіть адресу за допомогою додатка Ledger Ton, коли буде запропоновано",
        "devices": "Ваші пристрої",
        "connection": "Підключення",
        "actions": {
            "connect": "Підключити Ledger",
            "selectAccount": "Вибрати обліковий запис",
            "account": "Обліковий запис #{{account}}",
            "loadAddress": "Перевірити адресу",
            "connectHid": "Підключити Ledger через USB",
            "connectBluetooth": "Підключити Ledger через Bluetooth",
            "scanBluetooth": "Сканувати знову",
            "confirmOnLedger": "Підтвердити на Ledger",
            "sending": "Очікування транзакції",
            "sent": "Транзакція відправлена",
            "mainAddress": "Основна адреса",
            "givePermissions": "Надати дозволи"
        },
        "confirm": {
            "add": "Ви впевнені, що хочете додати цей додаток?",
            "remove": "Ви впевнені, що хочете видалити цей додаток?"
        },
        "errors": {
            "bleTitle": "Помилка Bluetooth",
            "noDevice": "Пристрій не знайдено",
            "appNotOpen": "Додаток TON не відкрито на Ledger",
            "openApp": "Відкрийте додаток TON на вашому Ledger",
            "turnOnBluetooth": "Будь ласка, увімкніть Bluetooth і спробуйте знову",
            "lostConnection": "Втрачено з'єднання з Ledger",
            "transactionNotFound": "Транзакція не знайдена",
            "transactionRejected": "Транзакція відхилена",
            "transferFailed": "Переказ не вдався",
            "permissions": "Будь ласка, надайте доступ до Bluetooth і місцезнаходження",
            "unknown": "Невідома помилка",
            "reboot": "Будь ласка, перезавантажте ваш пристрій і спробуйте знову",
            "turnOnLocation": "Будь ласка, увімкніть служби місцезнаходження і спробуйте знову, це необхідно для сканування найближчих пристроїв",
            "locationServicesUnauthorized": "Немає дозволу на доступ до геолокації",
            "bluetoothScanFailed": "Сканування Bluetooth не вдалося",
            "unsafeTransfer": "Будь ласка, дозвольте blind sign у додатку TON Ledger",
            "userCanceled": "Відхилено на Ledger",
            "updateApp": "Будь ласка, оновіть додаток TON у Ledger Live до актуальної версії",
            "permissionsIos": "Будь ласка, дозвольте доступ до Bluetooth"
        },
        "moreAbout": "Детальніше про Ledger",
        "verifyAddress": {
            "title": "Підтвердіть адресу на Ledger",
            "message": "Будь ласка, підтвердіть адресу: {{address}} на вашому пристрої Ledger",
            "action": "Підтвердити",
            "invalidAddressTitle": "Неправильна адреса",
            "invalidAddressMessage": "Ця адреса недійсна. Будь ласка, перевірте адресу та спробуйте ще раз",
            "failed": "Не вдалося підтвердити адресу",
            "failedMessage": "Будь ласка, перепідключіть Ledger і спробуйте ще раз",
            "verifying": "Підтвердження на Ledger",
            "validAddressTitle": "Ця адреса дійсна"
        }
    },
    "devTools": {
        "webView": {
            "domainKey": "Ключ домену",
            "createDomainKey": "Створити ключ домену",
            "exists": "Є",
            "missing": "Немає ключа домену",
            "mainButtonApi": "API головної кнопки",
            "statusBarApi": "API рядка стану",
            "toasterApi": "API спливних сповіщень",
            "queryApi": "API запитів",
        },
        "logs": {
            "empty": "Немає помилок для надсилання",
            "result": "Надіслано: {{sent}}, не вдалося: {{failed}}",
            "confirmClear": "Ви впевнені, що хочете видалити всі збережені помилки?",
            "clear": "Видалити всі помилки",
            "cleared": "Усі помилки видалено",
            "title": "Журнал помилок",
            "stored": "Збережені помилки",
            "sending": "Надсилання… ({{sent}}/{{total}})",
            "sendAll": "Надіслати всі помилки",
            "refresh": "Оновити",
            "recent": "Останні помилки",
        },
        "storage": {
            "kind": "Тип сховища",
            "ref": "Посилання на сховище",
            "key": "Ключ сховища",
            "biometrics": "Стан біометрії",
            "unset": "Не задано",
            "passcode": "Стан PIN-коду",
            "check": "Перевірити сховище ключів ще раз",
            "local": "Локальне сховище WebView",
            "openHolders": "Для перевірки спочатку відкрийте рахунок Holders",
            "object": "Об’єкт LocalStorage",
            "readWrite": "Читання й запис у LocalStorage",
            "size": "Розмір LocalStorage",
            "count": "Кількість ключів",
            "noKeys": "Немає ключів",
        },
        "unavailable": "Недоступно",
        "available": "Доступно",
        "copyPrivateKeyTitle": "Копіювання приватного ключа в буфер обміну",
        "copyPrivateKeyWarning": "Увага! Копіювати приватний ключ у буфер обміну небезпечно. Ви дієте на власний ризик. Використовуйте цю функцію лише для експорту в гаманець Phantom.",
        "copySolanaKey": "Скопіювати приватний ключ Solana",
        "clearCache": "Очистити кеш і скинути налаштування",
        "storageStatus": "Стан сховища",
        "screenProtector": "Захист екрана",
        "enabled": "Увімкнено",
        "disabled": "Вимкнено",
        "refetchCards": "Завантажити картки повторно",
        "refetchStatus": "Оновити статус",
        "devWebView": "WebView для розробки",
        "exportWallets": "🔐 Експорт гаманців PGP",
        "importWallets": "📥 Імпорт гаманців PGP",
        "openLedgerSignData": "Відкрити LedgerSignData",
        "storeCode": "Код магазину",
        "countryCode": "Код країни",
        "holdersChat": "Чат зі ШІ Holders",
        "greeting": "Привіт, як справи?",
        "flags": {
            "endpoint": "Адреса сервера Whales Connect",
            "resetTo": "Відновити адресу {{endpoint}}?",
            "flag": "Прапорець: {{key}}",
            "restart": "Перезапустіть застосунок, щоб застосувати зміну.",
            "reset": "Скинути",
            "defaultValue": "{{value}} (за замовчуванням)",
            "prompt": "За замовчуванням: {{endpoint}}. Залиште поле порожнім, щоб відновити цю адресу.",
        },
        "ledger": {
            "notConnected": "Немає з’єднання",
            "title": "Підпис даних застосунку через Ledger",
            "dataCell": "Комірка даних (Base64)",
            "extCell": "Комірка розширення (Base64)",
            "request": "Запитати",
            "signature": "Підпис",
            "cell": "Комірка",
            "timestamp": "Позначка часу",
        },
        "pgp": {
            "noWallet": "Гаманець не вибрано",
            "enterKey": "Введіть відкритий PGP-ключ отримувача",
            "invalidKey": "Неправильний формат відкритого PGP-ключа",
            "encrypted": "Дані зашифровано",
            "encryptFailed": "Не вдалося зашифрувати гаманець",
            "exportTitle": "Експорт через PGP",
            "exportHint": "Зашифруйте фразу для відновлення поточного гаманця за допомогою PGP. Введіть відкритий ключ отримувача, щоб створити зашифровану резервну копію.",
            "wallet": "Гаманець для експорту",
            "recipientKey": "Відкритий PGP-ключ отримувача",
            "encrypting": "Шифрування…",
            "encrypt": "🔐 Зашифрувати",
            "message": "Зашифроване повідомлення",
            "sendHint": "Натисніть, щоб скопіювати. Надішліть зашифроване повідомлення отримувачу.",
            "loadFailed": "Не вдалося завантажити пару PGP-ключів",
            "created": "Пару PGP-ключів створено",
            "createFailed": "Не вдалося створити пару PGP-ключів",
            "paste": "Вставте зашифроване повідомлення",
            "missingKeys": "Немає пари ключів. Завантажте або створіть її.",
            "invalidMessage": "Неправильний формат зашифрованого PGP-повідомлення",
            "walletMissing": "У розшифрованих даних немає гаманця",
            "invalidPhrase": "У зашифрованих даних неправильна фраза для відновлення",
            "alreadyExists": "Обидві версії гаманця вже є",
            "imported": "Гаманець «{{name}}» успішно імпортовано",
            "decryptFailed": "Не вдалося розшифрувати повідомлення. Переконайтеся, що його зашифровано вашим відкритим ключем.",
            "importTitle": "Імпорт через PGP",
            "importHint": "Імпортуйте гаманець із резервної копії, зашифрованої за допомогою PGP. Передайте відправнику свій відкритий ключ і вставте зашифроване повідомлення нижче.",
            "publicKey": "Ваш відкритий ключ",
            "noKeypair": "У вас ще немає пари PGP-ключів. Створіть її, щоб отримувати зашифровані резервні копії гаманця.",
            "creating": "Створення…",
            "create": "🔐 Створити пару PGP-ключів",
            "unlockHint": "Пара PGP-ключів зберігається в захищеному сховищі. Розблокуйте її, щоб побачити відкритий ключ.",
            "unlock": "🔓 Розблокувати ключі PGP",
            "share": "Передайте цей ключ відправнику, щоб він міг зашифрувати для вас резервну копію.",
            "copyPublic": "📋 Скопіювати відкритий ключ",
            "pasteHint": "Вставте отримане зашифроване повідомлення.",
            "importing": "Імпорт…",
            "importWallet": "📥 Імпортувати гаманець",
            "complete": "✅ Імпорт завершено",
        },
        "switchNetwork": "Мережа",
        "switchNetworkAlertTitle": "Перемикання на мережу {{network}}",
        "switchNetworkAlertMessage": "Ви впевнені, що хочете перемкнути мережі?",
        "switchNetworkAlertAction": "Перемкнути",
        "copySeed": "Скопіювати фразу для відновлення",
        "copySeedAlertTitle": "Копіювання фрази для відновлення з 24 слів у буфер обміну",
        "copySeedAlertMessage": "УВАГА! Копіювати фразу для відновлення з 24 слів у буфер обміну небезпечно. Продовжуйте на власний ризик.",
        "copySeedAlertAction": "Скопіювати",
        "holdersOfflineApp": "Додаток Holders Offline"
    },
    "wallets": {
        "choose_versions": "Виберіть гаманці для додавання",
        "noVersionTitle": "Виберіть версію",
        "noVersionDescription": "Не вибрана жодна версія гаманця",
        "switchToAlertTitle": "Перемикання на {{wallet}}",
        "switchToAlertMessage": "Ви впевнені, що хочете переключити гаманці?",
        "switchToAlertAction": "Перемкнути",
        "addNewTitle": "Додати гаманець",
        "addNewAlertTitle": "Додавання нового гаманця",
        "addNewAlertMessage": "Ви впевнені, що хочете додати новий гаманець?",
        "addNewAlertAction": "Додати",
        "alreadyExistsAlertTitle": "Гаманець вже існує",
        "alreadyExistsAlertMessage": "Гаманець з цією адресою вже існує",
        "settings": {
            "changeAvatar": "Змінити аватар",
            "selectAvatarTitle": "Зображення",
            "selectColorTitle": "Колір фону"
        }
    },
    "webView": {
        "errorWithCode": "Помилка {{code}}: {{error}}",
        "checkInternetAndReload": "Будь ласка, перевірте інтернет-з'єднання і спробуйте перезавантажити сторінку",
        "contactSupportOrTryToReload": "Зверніться до підтримки або спробуйте перезавантажити сторінку",
        "contactSupport": "Зверніться до підтримки"
    },
    "appAuth": {
        "description": "Щоб продовжити вхід в додаток"
    },
    "screenCapture": {
        "title": "Вау, крутий скріншот, але це небезпечно",
        "description": "Не рекомендується зберігати незашифровані цифрові копії вашої фрази для відновлення. Приклади включають збереження копій на комп'ютері, в онлайн-акаунтах або шляхом створення скріншотів",
        "action": "Добре, я беру на себе ризик"
    },
    "onboarding": {
        "avatar": "Тут ви можете змінити аватар та ім’я свого гаманця",
        "wallet": "Тут ви можете додати новий гаманець або перемикатися між своїми гаманцями",
        "price": "Тут ви можете змінити основну валюту"
    },
    "newAddressFormat": {
        "title": "Формат адреси",
        "fragmentTitle": "Новий тип адрес",
        "learnMore": "Детальніше про нові адреси",
        "shortDescription": "Оновлення адрес зробить блокчейн TON ще більш безпечним і стабільним. Всі активи, відправлені на вашу стару адресу, продовжать надходити на ваш гаманець.",
        "description_0_0": "Нещодавно TON ",
        "description_0_link": "оголосив про це оновлення",
        "description_0_1": " адрес і попросив всі гаманці підтримати його.",
        "title_1": "Чому?",
        "description_1": "Оновлення дозволяє розробникам розрізняти адреси гаманців і контрактів та уникати помилок при відправленні транзакцій.",
        "title_2": "Що вам потрібно зробити?",
        "description_2": "Натисніть кнопку на попередньому екрані та дозвольте нам відображати всі адреси в додатку в новому форматі. Ви зможете повернутися до старого формату в налаштуваннях.",
        "title_3": "Що станеться зі старою адресою?",
        "description_3": "Всі GRAM, токени, NFT та інші активи, відправлені на вашу стару адресу, продовжать надходити на ваш гаманець.",
        "description_4": "Технічні деталі оновлення можна знайти на",
        "action": "Використовувати {{format}}",
        "oldAddress": "Стара адреса",
        "newAddress": "Нова адреса",
        "bannerTitle": "Оновіть вашу адресу",
        "bannerDescription": "З EQ на UQ"
    },
    "changelly": {
        "title": "Changelly - некастодіальний, миттєвий обмінник криптовалют",
        "description": "Ви збираєтесь використовувати сервіс Changelly, яким керує незалежна сторона, не пов'язана з Tonhub.\nДля продовження вам необхідно погодитися з Умовами використання та Політикою конфіденційності",
        "dontShowTitle": "Більше не показувати для Changelly",
        "bannerTitle": "Депозити USDC",
        "bannerDescription": "Доступні Tron, Solana, Ethereum, Polygon!",
        "tonhubBannerTitle": "Changelly в Tonhub!",
        "tonhubBannerDescription": "Поповнюйте з інших блокчейнів",
        "minimumAmount": "Мінімальна сума: {{amount}}",
        "maximumAmount": "Максимальна сума: {{amount}}",
    },
    "order": {
        "enterAmount": "Введіть суму переказу",
        "give": "Надсилаєте",
        "get": "Отримуєте",
        "exchangeRate": "Курс обміну",
        "networkServiceFee": "Комісія мережі та сервісу",
        "serviceFee": "Комісія сервісу",
        "poweredBy": "За підтримки",
        "continue": "Продовжити",
        "sendToDeposit": "Надішліть {{currency}} на адресу для поповнення",
        "waitingTransfer": "Очікування переказу...",
        "amount": "Сума",
        "address": "Адреса",
        "network": "Мережа",
        "youSend": "Ви надсилаєте",
        "wallet": "Гаманець",
        "youGet": "Ви отримуєте",
        "closeOrder": "Закрити замовлення",
        "deposit": "Депозит",
        "underReview": "На перевірці",
        "reviewDescription": "Changelly перевіряє ваш переказ. Дочекайтеся результату й не надсилайте кошти повторно.",
        "waitingForTransfer": "Очікування переказу",
        "chooseCrypto": "Оберіть криптовалюту",
        "chooseAsset": "Оберіть актив, який хочете отримати:",
        "orderCloseTitle": "Ви впевнені, що хочете закрити це замовлення?",
        "orderCloseDescription": "Після закриття замовлення будь-які кошти, вже надіслані на вказану адресу, будуть безповоротно втрачені і не можуть бути відновлені.\n\nЯкщо у вас виникли проблеми або питання, будь ласка, зверніться до нашої служби підтримки.",
        "orderCloseConfirm": "Так, я погоджуюся закрити замовлення",
        "contactSupport": "Зв'язатися з підтримкою",
        "info": {
            "title": {
                "pending": "Поповнення в процесі",
                "success": "Поповнення успішне",
                "failure": "Поповнення не вдалося"
            },
            "description": {
                "pending": "Ваш платіж отримано! Поповнення триватиме від 5 хвилин до 10 годин.",
                "success": "Криптовалюта на вашому рахунку",
                "failure": "Платіж не вдався. Будь ласка, зверніться до підтримки"
            },
            "notifications": {
                "amountCopiedSuccess": "Сума успішно скопійована",
                "payAddressCopiedSuccess": "Адреса успішно скопійована",
                "orderClosedSuccess": "Замовлення успішно закрито"
            },
            "status": {
                "pending": "В процесі",
                "success": "Платіж успішний",
                "failure": "Платіж не вдався"
            },
        },
    },
    "w5": {
        "banner": {
            "title": "Додати гаманець W5",
            "description": "Перекази USDT без газу"
        },
        "update": {
            "title": "Оновити гаманець до W5",
            "subtitle_1": "Перекази USDT без газу",
            "description_1": "Вам більше не потрібен GRAM для відправки USDT. Комісії за транзакції можуть бути покриті з вашого балансу токенів.",
            "subtitle_2": "Економія на комісіях",
            "description_2": "W5 дозволяє збільшити кількість операцій в одній транзакції в 60 разів і значно заощадити на комісіях.",
            "subtitle_3": "Ваша фраза для відновлення не змінюється",
            "description_3": "Гаманці V4 і W5 мають однакову фразу для відновлення. Ви завжди можете перемикатися між версіями, вибравши потрібну адресу вгорі головного екрана.",
            "switch_button": "Переключитися на W5"
        },
        "gaslessInfo": "GRAM не потрібен для оплати комісії за газ при відправці цього токена. Комісія буде списана безпосередньо з вашого балансу токенів."
    },
    "browser": {
        "suggestions": {
            "tonviewer": "Tonviewer — оглядач і аналітика блокчейну TON",
            "stonFi": "STON.fi — децентралізована біржа з AMM у мережі TON",
            "domains": "Купити домени .ton",
            "cryptoBlog": "Блог Crypto Penetration 🔩",
            "getgems": "Getgems — маркетплейс NFT у мережі TON",
        },
        "listings": {
            "categories": {
                "other": "Інше",
                "exchange": "Біржі",
                "defi": "DeFi",
                "nft": "NFT",
                "games": "Ігри",
                "social": "Соціальні",
                "utils": "Утиліти",
                "services": "Послуги"
            },
            "title": "Для вас"
        },
        "refresh": "Перезавантажити",
        "back": "Назад",
        "forward": "Вперед",
        "share": "Поділитися",
        "search": {
            "placeholder": "Пошук",
            "invalidUrl": "Недійсна URL",
            "urlNotReachable": "URL недоступна",
            "suggestions": {
                "web": "Пошук в {{engine}}",
                "ddg": "DuckDuckGo",
                "google": "Google"
            }
        },
        "alertModal": {
            "message": "Ви збираєтеся відкрити сторонній вебдодаток. Ми не несемо відповідальності за вміст або безпеку сторонніх додатків.",
            "action": "Відкрити"
        }
    },
    "swap": {
        "title": "DeDust.io — AMM DEX на The Open Network",
        "description": "Ви збираєтеся використовувати сервіс DeDust.io, яким керує незалежна сторона, не пов'язана з Tonhub.\nВи повинні погодитися з Умовами використання та Політикою конфіденційності, щоб продовжити",
        "termsAndPrivacy": "Я прочитав ці документи й погоджуюся з ними: ",
        "dontShowTitle": "Більше не показувати для DeDust.io"
    },
    "mandatoryAuth": {
        "title": "Перевірте вашу резервну копію",
        "description": "Увімкніть перевірку при відкритті гаманця. Це допоможе зберегти дані вашої банківської картки в безпеці.",
        "alert": "Запишіть 24 секретні слова в розділі Безпека налаштувань вашого гаманця. Це допоможе вам відновити доступ, якщо ви втратите телефон або забудете пін-код.",
        "confirmDescription": "Я записав 24 секретні слова мого гаманця і зберіг їх у безпечному місці",
        "action": "Увімкнути",
        "settingsDescription": "Запит на аутентифікацію потрібен, оскільки додаток відображає банківські продукти. Чутливі дані будуть приховані, доки ви не увімкнете аутентифікацію"
    },
    "update": {
        "callToAction": "Оновити Tonhub",
        "forceTitle": "Потрібне оновлення",
        "forceDescription": "Ця версія Tonhub більше не підтримується. Оновіть застосунок, щоб продовжити.",
        "forceSupport": "Написати у підтримку"
    },
    "savings": {
        "ton": "Ощадний рахунок у GRAM",
        "usdt": "Ощадний рахунок у USDT",
        "general": "Ощадний рахунок у {{symbol}}"
    },
    "spending": {
        "ton": "Рахунок витрат GRAM",
        "usdt": "Рахунок витрат USDT",
        "general": "Рахунок витрат {{symbol}}"
    },
    "solana": {
        "instructions": {
            "createAssociatedTokenAccount": "Створити ATA",
            "unknown": "Невідома інструкція",
            "systemTransfer": "Переказ SOL",
            "createAccount": "Створення облікового запису",
            "tokenTransfer": "Переказ токена",
            "depositCard": "Поповнення рахунку",
            "closeCard": "Закрити картку",
            "updateCardLimits": "Оновити ліміти картки",
            "executeWithdrawal": "Виконати виведення",
            "cancelWithdrawal": "Скасувати виведення",
            "allocateWithdrawals": "Виділити виведення",
            "deleteCard": "Видалити картку",
            "updateCardStateV2": "Оновити стан картки",
            "createRoot": "Створити root",
            "issueCard": "Випустити картку",
            "refund": "Повернення",
            "syncCardBalance": "Синхронізувати баланс картки",
            "updateCardState": "Оновити стан картки",
            "withdrawFromTreasure": "Вивести зі сховища",
            "addToWhitelist": "Додати до білого списку",
            "removeFromWhitelist": "Видалити з білого списку",
            "resetWhitelist": "Скинути білий список",
            "changeController": "Змінити контролер",
            "changeGracefulPeriod": "Змінити пільговий період",
            "assignNewTreasureAuthority": "Призначити нового власника сховища",
            "setSupportAuthority": "Призначити уповноваженого з підтримки",
            "setWithdrawalConfig": "Встановити конфігурацію виведення",
            "fixIncorrectDeposit": "Виправити помилковий депозит",
            "instruction-12": "Переказ"
        },
        "banner": {
            "title": "Тепер доступні Solana та USDC",
            "description": "Отримайте, зберігайте та відправляйте SOL та USDC"
        }
    },
    "iban": {
        "banner": {
            "title": "Поповнення через IBAN",
            "description": "Отримайте ранній доступ"
        }
    },
    "walletRequests": {
        "title": "Хтось хоче надіслати вам кошти. Підтвердьте, що це ваша адреса",
        "description": "Якщо власник цієї адреси використовує Tonhub, ви можете попросити його підтвердити, що адреса правильна й належить йому",
        "request": "Запит на підтвердження",
        "confirmed": "Адреса підтверджена!",
        "declined": "Запит відхилено",
        "expired": "Термін дії запиту минув",
        "pending": "Очікування підтвердження...",
    },
    "aiChat": {
        "title": "ШІ-асистент",
        "sessionId": "Сесія",
        "connecting": "Підключення...",
        "noConnection": "Немає з'єднання",
        "welcomeTitle": "Ласкаво просимо до чату зі ШІ!",
        "welcomeSubtitle": "Запитайте про ваші витрати або попросіть поради",
        "placeholder": "Напишіть повідомлення...",
        "characterCount": "{{count}}/1000",
        "recoveringRequest": "Відновлюємо запит...",
        "clearHistory": "Очистити історію",
        "reconnect": "Перепідключитися",
        "messageTooLong": "Повідомлення занадто довге. Максимум 1000 символів.",
        "notConnected": "Немає з'єднання з сервером чату",
        "loadingProfile": "Завантаження профілю...",
        "profileNotAvailable": "Профіль недоступний. Перевірте ваш акаунт Holders.",
        "errors": {
            "certificateError": "Помилка перевірки сертифіката. Перевірте SSL-конфігурацію сервера.",
            "connectionError": "Помилка з’єднання через WebSocket",
            "sessionNotFound": "Сесію не знайдено",
            "invalidUserId": "Неправильний формат ID користувача"
        },
        "initMessage": {
            "holdersTx": "Розкажіть мені більше про цю транзакцію: {{tx}}"
        },
        "banner": {
            "title": "Фінанси зі ШІ",
            "description": "Розумніші способи оцінити ваші витрати"
        },
        "tx": {
            "transaction": "Транзакція {{type}}",
            "categories": {
                "any": "Будь-яка категорія",
                "culture": "Культура",
                "entertainment": "Розваги",
                "finance": "Фінанси",
                "groceries": "Продукти",
                "health_and_beauty": "Здоров'я та краса",
                "home_and_utilities": "Дім і комунальні послуги",
                "professional_services": "Професійні послуги",
                "public_administrations": "Державні адміністрації",
                "restaurants": "Ресторани",
                "shopping": "Шопінг",
                "software": "Програмне забезпечення",
                "transport": "Транспорт",
                "travel": "Подорож",
                "withdrawal": "Виведення",
                "purchase": "Покупка",
                "general": "Загальний",
                "purchase_reversal": "Повернення коштів",
                "deposit": "Депозит",
                "other": "Система"
            }
        }
    }
};

export default schema;
