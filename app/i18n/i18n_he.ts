import type { DraftSchema } from "./drafts";

const schema: DraftSchema = {
    "lang": "he",
    "common": {
        "testnetOnly": "{{service}} זמין רק ברשת הבדיקה",
        "mainnetOnly": "{{service}} זמין רק ברשת הראשית",
        "and": "וגם",
        "accept": "אישור",
        "start": "התחלה",
        "continue": "המשך",
        "continueAnyway": "המשך בכל זאת",
        "back": "חזרה",
        "logout": "יציאה מהחשבון",
        "logoutFrom": "יציאה מ־{{name}}",
        "cancel": "ביטול",
        "balance": "יתרה",
        "totalBalance": "יתרה כוללת",
        "walletAddress": "כתובת הארנק",
        "recipientAddress": "כתובת הנמען",
        "recipient": "נמען",
        "copy": "העתקה",
        "copiedAlert": "הועתק ללוח",
        "copied": "הועתק",
        "share": "שיתוף",
        "send": "שליחה",
        "yes": "כן",
        "no": "לא",
        "amount": "סכום",
        "today": "היום",
        "yesterday": "אתמול",
        "comment": "הערה",
        "products": "מוצרים",
        "confirm": "אישור",
        "soon": "בקרוב",
        "in": "בעוד",
        "max": "מקסימום",
        "close": "סגירה",
        "delete": "מחיקה",
        "apply": "החלה",
        "domainOrAddress": "כתובת ארנק או דומיין",
        "domainOrAddressOrContact": "כתובת, דומיין או שם",
        "domain": "דומיין",
        "search": "חיפוש",
        "termsOfService": "תנאי השימוש",
        "privacyPolicy": "מדיניות הפרטיות",
        "apy": "APY",
        "tx": "עסקה",
        "add": "הוספה",
        "connect": "חיבור",
        "gotIt": "הבנתי",
        "error": "שגיאה",
        "wallet": "ארנק",
        "wallets": "ארנקים",
        "cards": "כרטיסים",
        "later": "אחר כך",
        "select": "בחירה",
        "show": "הצגה",
        "hide": "הסתרה",
        "showAll": "הצגת הכול",
        "hideAll": "הסתרת הכול",
        "done": "סיום",
        "mainWallet": "ארנק ראשי",
        "walletName": "שם הארנק",
        "from": "מאת",
        "to": "אל",
        "transaction": "עסקה",
        "somethingWentWrong": "משהו השתבש",
        "checkInternetConnection": "נא לבדוק את החיבור לאינטרנט",
        "reload": "טעינה מחדש",
        "errorOccurred": "אירעה שגיאה: {{error}}",
        "recent": "אחרונים",
        "ok": "אישור",
        "attention": "לתשומת ליבך",
        "save": "שמירה",
        "assets": "נכסים",
        "message": "הודעה",
        "messages": "הודעות",
        "airdrop": "איירדרופ",
        "myWallets": "הארנקים שלי",
        "showMore": "הצגת עוד",
        "balances": "יתרות",
        "loading": "בטעינה…",
        "notFound": "לא נמצא",
        "unverified": "לא מאומת",
        "addressBook": "ספר כתובות",
        "gasless": "תשלום העמלה בטוקן",
        "address": "כתובת",
        "poolAddress": "כתובת המאגר",
        "currencyChanged": "המטבע הוחלף",
        "required": "חובה",
        "operation": "פעולה",
        "description": "תיאור",
        "openSettings": "פתיחת ההגדרות",
        "exchanges": "בורסות",
        "directDepositAddress": "כתובת להפקדה ישירה",
        "goBackTo": "חזרה ל־{{name}}",
        "viewIn": "הצגה ב־{{name}}",
        "moreAbout": "מידע נוסף על {{name}}"
    },
    "syncStatus": {
        "connecting": "מתחבר",
        "updating": "מתעדכן",
        "online": "מחובר"
    },
    "home": {
        "home": "בית",
        "history": "היסטוריה",
        "browser": "דפדפן",
        "settings": "הגדרות"
    },
    "settings": {
        "version": "גרסה {{version}}",
        "title": "עוד",
        "backupKeys": "גיבוי הארנק",
        "holdersAccounts": "חשבונות תשלומים",
        "migrateOldWallets": "העברת ארנקים ישנים",
        "termsOfService": "תנאי השימוש",
        "privacyPolicy": "מדיניות הפרטיות",
        "developerTools": "כלים למפתחים",
        "spamFilter": "מסנן ספאם",
        "primaryCurrency": "מטבע ראשי",
        "experimental": "ניסיוני",
        "support": {
            "title": "תמיכה",
            "telegram": "Telegram",
            "form": "טופס פנייה לתמיכה",
            "holders": "כרטיס בנק וחשבונות",
            "tonhub": "Tonhub"
        },
        "telegram": "הצטרפות לערוץ Telegram שלנו",
        "rateApp": "דירוג האפליקציה",
        "deleteAccount": "מחיקת החשבון",
        "theme": "ערכת נושא",
        "searchEngine": "מנוע חיפוש",
        "deleteWallet": "מחיקת הארנק",
        "deleteWalletWithName": "מחיקת הארנק ״{{name}}״",
        "disconnectWallet": "ניתוק הארנק",
        "disconnectWalletWithName": "ניתוק הארנק ״{{name}}״",
        "language": "שפה"
    },
    "walletImportSelector": {
        "description": "יש להזין את מילות השחזור או לחבר את Ledger באופן מאובטח",
        "title": "ייבוא ארנק",
        "seed": "הזנת מילות השחזור"
    },
    "ledgerOnboarding": {
        "title": "הגדרת אבטחה",
        "description": "לפני חיבור Ledger ניצור ארנק נוסף להשלמת הגדרות האבטחה",
        "button": "יצירת ארנק"
    },
    "theme": {
        "title": "ערכת נושא",
        "light": "בהיר",
        "dark": "כהה",
        "system": "לפי המערכת"
    },
    "wallet": {
        "sync": "נתוני הארנק בהורדה",
        "balanceTitle": "יתרת Gram",
        "owner": "בעלים",
        "mainAccount": "חשבון ראשי",
        "actions": {
            "receive": "קבלה",
            "send": "שליחה",
            "buy": "קנייה",
            "swap": "החלפה",
            "deposit": "הפקדה",
            "payments": "תשלומים",
            "scan": "סריקה"
        },
        "empty": {
            "message": "עדיין אין עסקאות",
            "receive": "קבלת GRAM",
            "description": "ביצוע העסקה הראשונה שלך"
        },
        "pendingTransactions": "עסקאות בהמתנה"
    },
    "transactions": {
        "title": "עסקאות",
        "history": "היסטוריה",
        "filter": {
            "holders": "כרטיסים",
            "ton": "עסקאות בארנק",
            "any": "הכול",
            "type": "סוג",
            "accounts": "הוצאות"
        }
    },
    "tx": {
        "sending": "בשליחה",
        "sent": "נשלח",
        "received": "התקבל",
        "bounced": "הוחזר לשולח",
        "tokenTransfer": "העברת טוקנים",
        "airdrop": "איירדרופ",
        "tokenMint": "הנפקת טוקנים",
        "failed": "נכשל",
        "timeout": "תם זמן ההמתנה",
        "batch": "אצווה"
    },
    "txPreview": {
        "sendAgain": "שליחה חוזרת",
        "blockchainFee": "עמלת רשת",
        "blockchainFeeDescription": "עמלה זו נקראת גם GAS והיא נדרשת לעיבוד מוצלח של העסקה בבלוקצ׳יין. גובה עמלת ה־GAS תלוי בכמות העבודה שנדרשת מהמאמתים כדי לכלול את העסקה בבלוק."
    },
    "receive": {
        "title": "קבלה",
        "subtitleTon": "לכתובת הזו יש לשלוח רק Gram וטוקנים ברשת TON. אחרת הכספים עלולים ללכת לאיבוד.",
        "subtitleSolana": "לכתובת הזו יש לשלוח רק SOL וטוקנים מסוג SPL ברשת Solana. אחרת הכספים עלולים ללכת לאיבוד.",
        "share": {
            "title": "הכתובת שלי ב־Tonhub",
            "button": "שיתוף פרטים",
            "error": "שיתוף הכתובת נכשל. אפשר לנסות שוב או לפנות לתמיכה"
        },
        "holdersJettonWarning": "יש להעביר לכתובת הזו רק {{symbol}}. כל טוקן אחר שיישלח אליה יאבד.",
        "assets": "טוקנים וחשבונות",
        "fromExchange": "הפקדה מבורסה",
        "fromAnotherWallet": "הפקדה מארנק אחר",
        "otherCoins": "טוקנים אחרים",
        "deposit": "הפקדה אל"
    },
    "transfer": {
        "title": "שליחה",
        "titleAction": "פעולה",
        "confirm": "האם ברצונך באמת להמשיך?",
        "error": {
            "invalidAddress": "כתובת לא תקינה",
            "invalidAddressMessage": "נא לבדוק את כתובת הנמען",
            "invalidAmount": "סכום לא תקין",
            "invalidDomain": "דומיין לא תקין",
            "invalidDomainString": "יש להזין בין 4 ל־126 תווים. מותר להשתמש באותיות לטיניות (a-z), בספרות (0-9) ובמקף (-). אין להתחיל או לסיים במקף.",
            "sendingToYourself": "אי אפשר לשלוח מטבעות לעצמך",
            "zeroCoins": "אי אפשר לשלוח אפס מטבעות",
            "zeroCoinsAlert": "מספר המטבעות לשליחה הוא אפס",
            "notEnoughCoins": "אין לך מספיק כסף ביתרה",
            "addressIsForTestnet": "הכתובת שייכת לרשת הבדיקה",
            "addressCantReceive": "אי אפשר לקבל מטבעות בכתובת זו",
            "addressIsNotActive": "אין היסטוריה לארנק הזה",
            "addressIsNotActiveDescription": "כלומר, לא בוצעו עסקאות מכתובת הארנק הזו",
            "invalidTransaction": "עסקה לא תקינה",
            "invalidTransactionMessage": "נא לבדוק את פרטי העסקה",
            "memoRequired": "כדי לא לאבד כספים, יש להוסיף תזכיר או תג",
            "holdersMemoRequired": "הערה/MEMO",
            "memoChange": "שינוי התזכיר או התג ל־״{{memo}}״",
            "statusUnknown": "מצב העסקה אינו ידוע. כדי להימנע מתשלום כפול, יש לבדוק את היסטוריית הארנק לפני ניסיון נוסף.",
            "gaslessFailed": "שליחת העסקה נכשלה",
            "gaslessFailedMessage": "אפשר לנסות שוב או לפנות לתמיכה",
            "gaslessFailedEstimate": "הערכת העמלות נכשלה. אפשר לנסות שוב מאוחר יותר או לפנות לתמיכה",
            "gaslessCooldown": "אפשר לשלם את עמלת הגז בטוקן רק פעם בכמה דקות. יש להמתין או לשלם את עמלת העסקה ב־GRAM.",
            "gaslessCooldownTitle": "יש להמתין כמה דקות לפני העסקה הבאה",
            "gaslessCooldownWait": "אמתין",
            "gaslessCooldownPayTon": "תשלום גז ב־GRAM",
            "gaslessNotEnoughFunds": "אין מספיק כסף",
            "gaslessNotEnoughFundsMessage": "סכום ההעברה ללא תשלום גז נפרד, כולל העמלה, גבוה מהיתרה שלך. אפשר לשלוח פחות או לפנות לתמיכה",
            "gaslessTryLater": "נא לנסות שוב מאוחר יותר",
            "gaslessTryLaterMessage": "אפשר לנסות שוב מאוחר יותר או לפנות לתמיכה",
            "gaslessNotEnoughCoins": "עמלות נדרשות לשליחה: ⁦{{fee}}⁩, חסר: ⁦{{missing}}⁩",
            "notEnoughJettons": "אין מספיק {{symbol}}",
            "jettonChange": "הנמען מקבל רק {{symbol}}. יש לבחור נמען אחר או לשנות את מטבע ההעברה",
            "ledgerErrorConnectionTitle": "Ledger לא מחובר",
            "ledgerErrorConnectionMessage": "יש לחבר את Ledger ולנסות שוב",
            "notEnoughGasTitle": "אין מספיק GRAM לעמלת הגז",
            "notEnoughGasMessage": "יש להוסיף GRAM לארנק (נדרשים לפחות עוד ⁦{{diff}} GRAM⁩) ולנסות שוב"
        },
        "changeJetton": "מעבר ל־{{symbol}}",
        "sendAll": "מקסימום",
        "scanQR": "סריקת קוד QR",
        "sendTo": "שליחה אל",
        "fee": "עמלת בלוקצ׳יין: ⁦{{fee}}⁩",
        "feeEmpty": "העמלות יחושבו בהמשך",
        "feeTitle": "עמלות בלוקצ׳יין",
        "feeTotalTitle": "סך עמלות הבלוקצ׳יין",
        "purpose": "מטרת העסקה",
        "comment": "הודעה (לא חובה)",
        "commentDescription": "ההודעה תהיה גלויה לכולם בבלוקצ׳יין",
        "commentRequired": "לפני השליחה יש לבדוק את התזכיר או התג",
        "commentLabel": "הודעה",
        "checkComment": "בדיקה לפני שליחה",
        "confirmTitle": "אישור העסקה",
        "confirmManyTitle": "אישור {{count}} עסקאות",
        "unknown": "פעולה לא מוכרת",
        "moreDetails": "פרטים נוספים",
        "gasFee": "עמלת גז",
        "contact": "איש קשר שלך",
        "firstTime": "שליחה ראשונה",
        "requestsToSign": "בקשת חתימה מאת {{app}}",
        "smartContract": "פעולת חוזה חכם",
        "txsSummary": "סה״כ",
        "txsTotal": "סכום כולל",
        "gasDetails": "פרטי הגז",
        "jettonGas": "גז לשליחת טוקנים",
        "unusualJettonsGas": "עלות הגז גבוהה מהרגיל",
        "unusualJettonsGasTitle": "העמלה לשליחת טוקנים היא ⁦{{amount}} GRAM⁩",
        "unusualJettonsGasMessage": "עמלת העסקה בטוקנים (גז) גבוהה מהרגיל",
        "addressNotActive": "עדיין לא נשלחו עסקאות מהארנק הזה",
        "wrongJettonTitle": "טוקן שגוי",
        "wrongJettonMessage": "הטוקן שבחרת לשלוח אינו ברשותך",
        "notEnoughJettonsTitle": "אין מספיק טוקנים",
        "notEnoughJettonsMessage": "כמות הטוקנים לשליחה גדולה מהכמות שברשותך",
        "aboutFees": "על העמלות",
        "aboutFeesDescription": "עמלות העסקאות בבלוקצ׳יין תלויות בין השאר בעומס ברשת, בגודל העסקה, במחיר הגז ובהגדרות הבלוקצ׳יין. ככל שהביקוש לעיבוד עסקאות גדל או שהעסקה גדולה יותר (הודעה או הערה), העמלות עולות.",
        "gaslessTransferSwitch": "תשלום עמלת גז ב־{{symbol}}",
        "solana": {
            "error": {
                "title": "שגיאה בעסקת Solana",
                "networkRequestFailed": "שגיאת רשת. אפשר לנסות שוב מאוחר יותר או לפנות לתמיכה",
                "connectionTimeout": "תם זמן ההמתנה לחיבור. אפשר לנסות שוב מאוחר יותר או לפנות לתמיכה",
                "connectionRefused": "החיבור נדחה. אפשר לנסות שוב מאוחר יותר או לפנות לתמיכה",
                "connectionReset": "החיבור אופס. אפשר לנסות שוב מאוחר יותר או לפנות לתמיכה",
                "insufficientLamports": "אין מספיק SOL",
                "insufficientLamportsWithAmount": "אין מספיק SOL, חסר עוד ⁦{{amount}}⁩",
                "insufficientTokenFunds": "אין מספיק טוקנים",
                "rateLimited": "יש כרגע עומס רב. אפשר לנסות שוב מאוחר יותר או לפנות לתמיכה",
                "signingFailed": "חתימת העסקה נכשלה",
                "insufficientFundsForRentTitle": "היתרה נמוכה מהמינימום",
                "insufficientFundsForRent": "אין מספיק SOL לשליחה ל־⁦{{address}}⁩. יתרה מזערית משוערת: ⁦{{amount}}⁩",
                "blockhashExpired": "תוקף העסקה פג. נא לנסות שוב",
                "accountNotFound": "חשבון הנמען לא נמצא",
                "accountNotInitialized": "חשבון הנמען עדיין לא אותחל בבלוקצ׳יין",
                "insufficientFundsForFee": "אין מספיק SOL לעמלת העסקה",
                "customProgramError": "שגיאה בתוכנית (קוד: {{code}})",
                "transactionTooLarge": "העסקה גדולה מדי",
                "duplicateTransaction": "העסקה כבר עובדה",
                "simulationFailed": "הדמיית העסקה נכשלה",
                "unknownError": "אירעה שגיאה לא ידועה"
            }
        }
    },
    "auth": {
        "phoneVerify": "אימות מספר הטלפון",
        "phoneNumber": "מספר טלפון",
        "phoneTitle": "המספר שלך",
        "phoneSubtitle": "נשלח קוד אימות כדי לאמת\nאת המספר שלך.",
        "codeTitle": "הזנת קוד",
        "codeSubtitle": "שלחנו קוד אימות אל ",
        "codeHint": "קוד",
        "title": "כניסה ל־{{name}}",
        "message": "מבקש להתחבר לחשבון {{wallet}} בארנק שלך",
        "hint": "לא יועברו כספים לאפליקציה ולא תינתן לה גישה למטבעות שלך.",
        "action": "מתן הרשאה",
        "expired": "תוקף בקשת האימות פג",
        "failed": "האימות נכשל",
        "completed": "בקשת האימות כבר הושלמה",
        "authorized": "בקשת ההרשאה אושרה",
        "authorizedDescription": "אפשר לחזור עכשיו לאפליקציה.",
        "noExtensions": "עדיין אין הרחבות",
        "noApps": "עדיין אין אפליקציות מחוברות",
        "name": "אפליקציות מחוברות",
        "yourWallet": "הארנק שלך",
        "revoke": {
            "title": "האם ברצונך באמת לבטל את הרשאת הגישה?",
            "message": "הקישור בין הארנק לאפליקציה ינותק, אבל תמיד אפשר לנסות להתחבר שוב.",
            "action": "ביטול הרשאה"
        },
        "apps": {
            "title": "אפליקציות מהימנות",
            "delete": {
                "title": "למחוק את ההרחבה?",
                "message": "הקישור בין הארנק להרחבה ינותק, אבל תמיד אפשר לנסות להתחבר שוב."
            },
            "description": "כאן יופיעו אפליקציות והרחבות שקיבלו ממך הרשאה. אפשר לבטל את הגישה של כל אחת מהן בכל עת.",
            "installExtension": "יש להתקין ולפתוח את ההרחבה לאפליקציה הזו",
            "moreWallets": "ארנקים נוספים ({{count}})",
            "connectionSecureDescription": "לא יועברו כספים לאפליקציה ולא תינתן לה גישה למטבעות שלך.",
            "invalidManifest": "שגיאה בקובץ המניפסט של האפליקציה",
            "invalidManifestDescription": "האפליקציה לא הצליחה להתחבר לארנק שלך. יש לפנות לתמיכה שלה.",
            "authorized": "החיבור של {{name}} לארנק שלך הצליח"
        },
        "consent": "לחיצה על ״המשך״ מהווה הסכמה למסמכים שלנו:"
    },
    "install": {
        "title": "בקשת חיבור",
        "message": "בקשת חיבור לחשבון שלך מאת <strong>{{name}}</strong>",
        "action": "התקנה"
    },
    "sign": {
        "title": "בקשת חתימה",
        "message": "התבקשה חתימה על הודעה",
        "hint": "לא יועברו כספים לאפליקציה ולא תינתן לה גישה למטבעות שלך.",
        "action": "חתימה",
        "binary": "הודעה עם תוכן בינארי",
        "binaryData": "נתונים בינאריים",
        "cellSchema": "מבנה התא",
        "cellData": "נתוני התא"
    },
    "migrate": {
        "title": "העברת ארנקים ישנים",
        "subtitle": "אם השתמשת בארנקים מיושנים, אפשר להעביר אוטומטית את כל הכספים מהכתובות הישנות שלך.",
        "inProgress": "הארנקים הישנים בהעברה…",
        "transfer": "העברת מטבעות מ־⁦{{address}}⁩",
        "check": "בדיקת הכתובת ⁦{{address}}⁩",
        "keyStoreTitle": "מעבר לשיטת אבטחה חדשה",
        "keyStoreSubtitle": "כדי לשמור על אבטחת המפתחות שלך בכל עת, עדכנו את שיטת ההגנה עליהם. נדרשת הסכמתך להעברת המפתחות לאחסון מאובטח חדש.",
        "failed": "ההעברה נכשלה"
    },
    "qr": {
        "title": "יש לכוון את המצלמה לקוד QR",
        "requestingPermission": "נשלחת בקשת גישה למצלמה…",
        "noPermission": "לסריקת קודי QR יש לאפשר גישה למצלמה",
        "requestPermission": "פתיחת ההגדרות",
        "failedToReadFromImage": "קריאת קוד QR מהתמונה נכשלה",
        "galleryPermissionTitle": "נדרשת הרשאה",
        "galleryPermissionMessage": "לסריקת קודי QR מתמונות נדרשת לאפליקציה גישה לגלריה"
    },
    "products": {
        "addNew": "הוספת מוצר חדש",
        "tonConnect": {
            "errors": {
                "connection": "שגיאת חיבור",
                "invalidKey": "מפתח dApp לא תקין",
                "invalidSession": "הפעלה לא תקינה",
                "invalidTestnetFlag": "רשת לא תקינה",
                "alreadyCompleted": "הבקשה כבר הושלמה",
                "unknown": "אירעה שגיאה לא ידועה. אפשר לנסות שוב או לפנות לתמיכה"
            },
            "successAuth": "מחובר"
        },
        "savings": "חסכונות",
        "accounts": "טוקנים",
        "services": "הרחבות",
        "oldWallets": {
            "title": "ארנקים ישנים",
            "subtitle": "יש ללחוץ להעברת ארנקים ישנים"
        },
        "transactionRequest": {
            "title": "התקבלה בקשת עסקה",
            "subtitle": "לחיצה להצגת הבקשה",
            "groupTitle": "בקשות לעסקאות",
            "wrongNetwork": "רשת שגויה",
            "wrongFrom": "שולח שגוי",
            "invalidFrom": "כתובת השולח לא תקינה",
            "noConnection": "האפליקציה לא מחוברת",
            "expired": "תוקף הבקשה פג",
            "invalidRequest": "בקשה לא תקינה",
            "failedToReport": "העסקה נשלחה, אבל Tonhub לא הצליח לדווח על כך לאפליקציה.",
            "failedToReportCanceled": "Tonhub לא הצליח לדווח לאפליקציה על התוצאה."
        },
        "signatureRequest": {
            "title": "התקבלה בקשת חתימה",
            "subtitle": "לחיצה להצגת הבקשה"
        },
        "staking": {
            "stakedUsde": "USDe בסטייקינג",
            "earnings": "הכנסות",
            "title": "סטייקינג של Gram (לשעבר TON)",
            "usdeTitle": "סטייקינג של USDe",
            "balance": "יתרה בסטייקינג",
            "subtitle": {
                "join": "תשואה של עד ⁦{{apy}}%⁩ עם {{tokenName}}",
                "joined": "תשואה של עד ⁦{{apy}}%⁩",
                "rewards": "ריבית משוערת",
                "apy": "תשואה שנתית על ההפקדה (APY): ⁦~13.3⁩",
                "devPromo": "הכפלת מטבעות הבדיקה שלך"
            },
            "pools": {
                "title": "מאגרי סטייקינג",
                "active": "פעיל",
                "best": "הטוב ביותר",
                "alternatives": "חלופה",
                "private": "מאגרים פרטיים",
                "restrictedTitle": "הגישה למאגר מוגבלת",
                "restrictedMessage": "מאגר הסטייקינג הזה זמין רק לחברי Whales Club",
                "viewClub": "הצגת Whales Club",
                "nominators": "ממנים",
                "nominatorsDescription": "לכולם",
                "club": "מועדון",
                "clubDescription": "לחברי Whales Club",
                "team": "צוות",
                "teamDescription": "לצוות Ton Whales ול־15 החברים המובילים של Whales Club",
                "joinClub": "הצטרפות",
                "joinTeam": "הצטרפות",
                "clubBanner": "הצטרפות למועדון שלנו",
                "clubBannerLearnMore": "על המועדון שלנו",
                "clubBannerDescription": "לחברי Whales Club",
                "teamBanner": "הצטרפות לצוות שלנו",
                "teamBannerLearnMore": "על הצוות שלנו",
                "teamBannerDescription": "לצוות שלנו ול־15 החברים המובילים של Whales Club",
                "epnPartners": "שותפי ePN",
                "epnPartnersDescription": "הצטרפו ליותר מ־200,000 מנהלי אתרים",
                "moreAboutEPN": "מידע",
                "lockups": "מאגר נעילות",
                "lockupsDescription": "מאפשר לבעלי סכומים גדולים שנעולים ב־TON להרוויח הכנסה נוספת",
                "tonkeeper": "Tonkeeper",
                "tonkeeperDescription": "ארנק נוח לנייד ברשת TON",
                "liquid": "סטייקינג נזיל",
                "liquidDescription": "מפקידים GRAM לסטייקינג ומקבלים בתמורה טוקני wsTON",
                "rateTitle": "שער חליפין",
                "liquidUsde": "סטייקינג נזיל של USDe",
                "liquidUsdeDescription": "מפקידים USDe לסטייקינג ומקבלים בתמורה טוקני tsUSDe",
                "ethenaPoints": "קבלת יותר תגמולים",
                "ethenaPointsDescription": "להגדלת תגמולי הסטייקינג יש להשלים את האימות"
            },
            "transfer": {
                "stakingWarning": "אפשר להתחיל סטייקינג חדש או להגדיל את הסכום הקיים בכל עת ובכל סכום. יש לשים לב לסכום המינימלי: ⁦{{minAmount}}⁩",
                "depositStakeTitle": "סטייקינג",
                "depositStakeConfirmTitle": "אישור סטייקינג",
                "withdrawStakeTitle": "בקשת משיכה",
                "withdrawStakeConfirmTitle": "אישור משיכה",
                "topUpTitle": "טעינה",
                "topUpConfirmTitle": "אישור טעינה",
                "notEnoughStaked": "אין לך מספיק מטבעות בסטייקינג",
                "confirmWithdraw": "הגשת בקשת משיכה",
                "confirmWithdrawReady": "משיכה עכשיו",
                "restrictedTitle": "הגישה למאגר הסטייקינג הזה מוגבלת",
                "restrictedMessage": "אם כתובת הארנק שלך אינה ברשימת המורשים, הכספים לא ישתתפו בסטייקינג ויישארו ביתרת המאגר עד למשיכה",
                "notEnoughCoinsFee": "אין בארנק מספיק GRAM לתשלום העמלה. היתרה הראשית שלך צריכה להיות גבוהה מ־⁦{{amount}} GRAM⁩. יתרת הסטייקינג לא נכללת בחישוב.",
                "notEnoughCoins": "אין מספיק כסף בארנק להגדלת יתרת הסטייקינג",
                "ledgerSignText": "סטייקינג: {{action}}"
            },
            "nextCycle": "המחזור הבא",
            "cycleNote": "כל העסקאות נכנסות לתוקף בסיום המחזור",
            "cycleNoteWithdraw": "הבקשה תבוצע בסיום המחזור. יהיה צורך לאשר שוב את המשיכה.",
            "buttonTitle": "הפקדה לסטייקינג",
            "balanceTitle": "יתרה בסטייקינג",
            "actions": {
                "deposit": "הפקדה",
                "top_up": "טעינה",
                "withdraw": "משיכה",
                "calc": "חישוב",
                "swap": "החלפה מיידית"
            },
            "join": {
                "title": "הצטרפות כמאמת ברשת TON",
                "message": "סטייקינג מועיל לכל המערכת של TON. אפשר לסייע באבטחת הרשת ולקבל על כך תגמולים",
                "buttonTitle": "התחלת צבירת רווחים",
                "moreAbout": "מידע נוסף על מאגר הסטייקינג של Ton Whales",
                "earn": "תשואה של עד",
                "onYourTons": "על ה־GRAM שלך",
                "apy": "13.3%",
                "yearly": "APY",
                "cycle": "תגמולי סטייקינג כל 36 שעות",
                "ownership": "ה־GRAM שבסטייקינג נשאר בבעלותך",
                "withdraw": "משיכה וטעינה בכל עת",
                "successTitle": "⁦{{amount}} GRAM⁩ הועברו לסטייקינג",
                "successEtimation": "ההכנסה השנתית המשוערת שלך היא ⁦{{amount}} GRAM (${{price}})⁩.",
                "successNote": "ה־GRAM שהפקדת לסטייקינג יופעל בתחילת המחזור הבא."
            },
            "pool": {
                "balance": "סך ההפקדות בסטייקינג",
                "members": "ממנים",
                "profitability": "תשואה"
            },
            "empty": {
                "message": "עדיין אין עסקאות"
            },
            "pending": "בהמתנה",
            "withdrawStatus": {
                "pending": "משיכה בהמתנה",
                "ready": "מוכן למשיכה",
                "withdrawNow": "לחיצה למשיכה עכשיו"
            },
            "depositStatus": {
                "pending": "הפקדה בהמתנה"
            },
            "withdraw": "משיכה",
            "sync": "נתוני הסטייקינג בהורדה",
            "unstake": {
                "title": "האם ברצונך באמת להגיש בקשת משיכה?",
                "message": "שימו לב: הגשת בקשת משיכה תחזיר גם את כל ההפקדות שבהמתנה."
            },
            "unstakeLiquid": {
                "title": "משיכת wsTON",
                "message": "אפשר למשוך ישירות בסיום המחזור או להחליף מיד wsTON ל־GRAM דרך "
            },
            "unstakeLiquidUsde": {
                "title": "משיכת tsUSDe",
                "message": "אפשר למשוך את הכספים מיד בתום תקופת הנעילה (7 ימים אחרי הבקשה הראשונה לביטול הסטייקינג) או להמיר מיד tsUSDe ל־USDe דרך "
            },
            "learnMore": "מידע",
            "moreInfo": "מידע נוסף",
            "calc": {
                "yearly": "תגמולים שנתיים",
                "monthly": "תגמולים חודשיים",
                "daily": "תגמולים יומיים",
                "note": "החישוב כולל את כל העמלות",
                "text": "מחשבון רווחים",
                "yearlyTopUp": "רווח לאחר טעינה",
                "yearlyTotal": "סך התגמולים בשנה",
                "yearlyCurrent": "רווח נוכחי (לשנה)",
                "topUpTitle": "התגמולים השנתיים שלך",
                "goToTopUp": "מעבר לטעינה"
            },
            "info": {
                "rate": "עד ⁦13.3%⁩",
                "rateTitle": "APY",
                "frequency": "כל 36 שעות",
                "frequencyTitle": "תדירות התגמולים",
                "minDeposit": "הפקדה מינימלית",
                "poolFee": "3.3%",
                "poolFeeTitle": "עמלת מאגר",
                "depositFee": "עמלת הפקדה",
                "withdrawFee": "עמלת משיכה",
                "withdrawRequestFee": "עמלה על בקשת משיכה",
                "withdrawCompleteFee": "עמלה על בקשה להשלמת משיכה",
                "depositFeeDescription": "עמלת הפקדת GRAM. הסכום שלא נוצל יוחזר לארנק שלך.",
                "withdrawFeeDescription": "כמות ה־GRAM שיש להעביר לכיסוי עמלות המשיכה. הסכום שלא ינוצל יוחזר ליתרת הארנק",
                "withdrawCompleteDescription": "כמות ה־GRAM שיש להעביר לכיסוי העמלות להשלמת המשיכה. הסכום שלא ינוצל יוחזר ליתרת הארנק",
                "blockchainFee": "עמלת בלוקצ׳יין",
                "cooldownTitle": "תקופה בהליך מקוצר",
                "cooldownActive": "פעיל",
                "cooldownInactive": "לא פעיל",
                "cooldownDescription": "בתקופה זו כל העסקאות נכנסות לתוקף מיד",
                "cooldownAlert": "בתחילת כל מחזור סטייקינג יש תקופה בהליך מקוצר. אפשר למשוך ולטעון מיד בלי להמתין לסוף המחזור. אין צורך בעסקה שנייה למשיכה, ולכן עמלת המשיכה יורדת בחצי. אם התקופה הזו פעילה בשני המאגרים, אפשר להעביר ביניהם כספים בלי לאבד את רווחי המחזור.",
                "lockedAlert": "במהלך מחזור הסטייקינג המשיכות וההפקדות בהמתנה. כל העסקאות נכנסות לתוקף בסיום המחזור"
            },
            "minAmountWarning": "הסכום המינימלי הוא ⁦{{minAmount}} GRAM⁩",
            "tryAgainLater": "נא לנסות שוב מאוחר יותר",
            "banner": {
                "estimatedEarnings": "ההכנסה השנתית המשוערת שלך תרד ב־⁦{{amount}} GRAM ({{price}})⁩",
                "estimatedEarningsDev": "ההכנסה השנתית המשוערת שלך תרד",
                "message": "האם ברצונך באמת להפסיק את הסטייקינג?"
            },
            "activePools": "מאגרים פעילים",
            "analytics": {
                "operations": "פעולות",
                "operationsDescription": "טעינה ומשיכה",
                "analyticsTitle": "ניתוח נתונים",
                "analyticsSubtitle": "רווח כולל",
                "labels": {
                    "week": "1 שב׳",
                    "month": "1 חו׳",
                    "year": "1 ש׳",
                    "allTime": "הכול"
                }
            }
        },
        "holders": {
            "title": "חשבון בנק",
            "loadingLongerTitle": "בעיות חיבור",
            "loadingLonger": "יש לבדוק את החיבור לאינטרנט ולטעון מחדש את הדף. אם הבעיה נמשכת, יש לפנות לתמיכה",
            "accounts": {
                "title": "הוצאות",
                "prepaidTitle": "כרטיסים נטענים",
                "account": "חשבון",
                "basicAccount": "חשבון תשלומים",
                "proAccount": "חשבון Pro",
                "noCards": "אין כרטיסים",
                "prepaidCard": "כרטיס נטען של Tonhub ⁦*{{lastFourDigits}}⁩",
                "prepaidCardDescription": "כרטיס נטען לשימוש יומיומי",
                "hiddenCards": "כרטיסים מוסתרים",
                "hiddenAccounts": "חשבונות מוסתרים",
                "primaryName": "חשבון ראשי",
                "paymentName": "חשבון תשלומים {{accountIndex}}",
                "vestingName": "חשבון נאמנות {{accountIndex}}",
                "vestingPrimaryName": "חשבון נאמנות",
                "topUp": "טעינת החשבון",
                "addNew": "הוספת חשבון חדש",
                "network": "רשת {{networkName}}"
            },
            "physicalCard": {
                "supportMessage": "שלום, יש לי שאלה לגבי משלוח כרטיס Holders הפיזי שלי."
            },
            "pageTitles": {
                "general": "כרטיסי Tonhub",
                "card": "כרטיס Tonhub",
                "cardDetails": "פרטי הכרטיס",
                "cardCredentials": "פרטי הכרטיס",
                "cardLimits": "מגבלות כרטיס ⁦{{cardNumber}}⁩",
                "cardLimitsDefault": "מגבלות הכרטיס",
                "cardDeposit": "טעינת GRAM",
                "transfer": "העברה",
                "cardSmartContract": "החוזה החכם של הכרטיס",
                "setUpCard": "הגדרת הכרטיס",
                "pin": "שינוי קוד PIN של הכרטיס"
            },
            "card": {
                "card": "כרטיס",
                "cards": "כרטיסי Holders",
                "title": "כרטיס Tonhub ⁦{{cardNumber}}⁩",
                "defaultSubtitle": "אפשר לשלם בכרטיס בכל מקום ב־USDT או ב־GRAM",
                "defaultTitle": "כרטיס Tonhub",
                "eurSubtitle": "Tonhub EUR",
                "type": {
                    "physical": "כרטיס פיזי",
                    "virtual": "וירטואלי"
                },
                "notifications": {
                    "type": {
                        "card_ready": "הכרטיס הופעל",
                        "deposit": "טעינת כרטיס",
                        "charge": "תשלום",
                        "charge_failed": "תשלום",
                        "limits_change": {
                            "pending": "המגבלות בעדכון",
                            "completed": "המגבלות עודכנו"
                        },
                        "card_withdraw": "העברה לארנק",
                        "contract_closed": "החוזה נסגר",
                        "card_block": "הכרטיס נחסם",
                        "card_freeze": "הכרטיס הוקפא",
                        "card_unfreeze": "הקפאת הכרטיס בוטלה",
                        "card_paid": "הנפקת כרטיס בנקאי"
                    },
                    "category": {
                        "deposit": "טעינה",
                        "card_withdraw": "העברה",
                        "charge": "רכישות",
                        "charge_failed": "רכישות",
                        "other": "אחר"
                    },
                    "status": {
                        "charge_failed": {
                            "limit": {
                                "onetime": "נכשל (חריגה מהמגבלה לעסקה)",
                                "daily": "נכשל (חריגה מהמגבלה היומית)",
                                "monthly": "נכשל (חריגה מהמגבלה החודשית)"
                            },
                            "failed": "נכשל"
                        },
                        "completed": "הושלם"
                    }
                }
            },
            "confirm": {
                "title": "האם ברצונך באמת לסגור את המסך הזה?",
                "message": "פעולה זו תבטל את כל השינויים שלך"
            },
            "enroll": {
                "poweredBy": "מבוסס על TON, בטכנולוגיה של Holders",
                "description_1": "ניהול החוזה החכם בידיך בלבד",
                "description_2": "רק לך יש גישה לכספים שלך",
                "description_3": "הכסף שלך באמת שייך לך",
                "moreInfo": "מידע נוסף על Holders",
                "buttonSub": "אימות זהות (KYC) והנפקת כרטיס אורכים כ־5 דקות",
                "failed": {
                    "title": "האישור נכשל",
                    "noAppData": "אין נתוני אפליקציה",
                    "noDomainKey": "אין מפתח דומיין",
                    "createDomainKey": "במהלך יצירת מפתח הדומיין",
                    "fetchToken": "בעת קבלת הטוקן",
                    "createSignature": "בעת יצירת החתימה"
                },
                "ledger": {
                    "confirmTitle": "המשך עם Ledger",
                    "confirmMessage": "חתימה על ההרשאה ואישור כתובת הארנק"
                }
            },
            "otpBanner": {
                "title": "בקשת תשלום חדשה",
                "accept": "אישור",
                "decline": "דחייה",
                "expired": "פג התוקף"
            },
            "banner": {
                "fewMore": "נותרו רק עוד כמה שלבים",
                "ready": "האימות הושלם! הכרטיס שלך מוכן!",
                "readyAction": "קבלה עכשיו",
                "emailAction": "אימות כתובת האימייל",
                "kycAction": "אימות הזהות שלך",
                "failedAction": "האימות נכשל",
                "dogsTitle": "עכשיו יש תמיכה ב־DOGS",
                "dogsSubtitle": "טעינה קלה של הכרטיס עם DOGS"
            },
            "dogsbanner": {
                "subtitle": "התאימו את הכרטיס עם DOGS ושלמו ברחבי העולם עם תכונות נוספות.",
                "action": "התאמה אישית של הכרטיס"
            },
            "transaction": {
                "type": {
                    "cardReady": "הכרטיס הופעל",
                    "accountReady": "החשבון הופעל",
                    "deposit": "טעינת חשבון",
                    "prepaidTopUp": "טעינת כרטיס נטען",
                    "payment": "תשלום",
                    "decline": "דחיית תשלום",
                    "refund": "החזר כספי",
                    "limitsChanging": "המגבלות בעדכון",
                    "limitsChanged": "המגבלות עודכנו",
                    "cardWithdraw": "העברה לארנק",
                    "contractClosed": "החוזה נסגר",
                    "cardBlock": "הכרטיס נחסם",
                    "cardFreeze": "הכרטיס הוקפא",
                    "cardUnfreeze": "הקפאת הכרטיס בוטלה",
                    "cardPaid": "הנפקת כרטיס בנקאי",
                    "unknown": "לא ידוע"
                },
                "rejectReason": {
                    "approve": "לא זמין",
                    "generic": "נראה שיש בעיה. נא לנסות שוב. אם השגיאה חוזרת, יש לפנות לשירות הלקוחות",
                    "fraud_or_ban": "נראה שיש בעיה. נא לנסות שוב. אם השגיאה חוזרת, יש לפנות לשירות הלקוחות",
                    "not_able_to_trace_back_to_original_transaction": "נראה שיש בעיה. נא לנסות שוב. אם השגיאה חוזרת, יש לפנות לשירות הלקוחות",
                    "do_not_honour": "לא ניתן לבצע את הפעולה עבור בית העסק הזה",
                    "card_not_effective": "העסקה נדחתה כי הכרטיס חסום כרגע. כדי להמשיך יש להסיר את החסימה באפליקציה לנייד או לפנות לשירות הלקוחות",
                    "expired_card": "תוקף הכרטיס פג. יש להזמין כרטיס חדש באפליקציה לנייד",
                    "incorrect_pin": "נראה שיש בעיה בקוד PIN של הכרטיס. יש לבדוק את הפרטים ולנסות שוב. אם הבעיה נמשכת, יש לפנות לשירות הלקוחות",
                    "cvc2_or_cvv2_incorrect": "קוד CVV שגוי. יש לבדוק את הקוד בן שלוש הספרות בגב הכרטיס ולנסות שוב",
                    "incorrect_expiry_date": "תאריך התפוגה שהוזן שגוי. יש לבדוק את התאריך על הכרטיס או באפליקציה לנייד ולנסות שוב",
                    "invalid_card_number": "מספר הכרטיס שהוזן שגוי. יש לבדוק את המספר על הכרטיס או באפליקציה לנייד ולנסות שוב",
                    "blocked_merchant_country_code": "לא ניתן לבצע עסקאות בכרטיס הזה במדינה זו",
                    "insufficient_funds": "אין בחשבון מספיק כסף להשלמת העסקה. יש לטעון את החשבון ולנסות שוב",
                    "exceeds_contactless_payments_daily_limit": "העסקה נדחתה עקב חריגה מהמגבלה היומית להוצאות. יש לפנות לשירות הלקוחות או לנסות שוב מחר",
                    "exceeds_contactless_payments_monthly_limit": "העסקה נדחתה עקב חריגה מהמגבלה החודשית להוצאות. יש לפנות לשירות הלקוחות או לנסות שוב מאוחר יותר",
                    "exceeds_contactless_payments_transaction_limit": "העסקה נדחתה כי הסכום חורג מהמותר לעסקה אחת. יש לפנות לשירות הלקוחות",
                    "exceeds_contactless_payments_weekly_limit": "העסקה נדחתה עקב חריגה מהמגבלה השבועית להוצאות. יש לפנות לשירות הלקוחות או לנסות שוב מאוחר יותר",
                    "exceeds_daily_overall_limit": "העסקה נדחתה עקב חריגה מהמגבלה היומית להוצאות בכרטיס. יש לפנות לשירות הלקוחות או לנסות שוב מחר",
                    "exceeds_internet_purchase_payments_daily_limit": "העסקה נדחתה עקב חריגה מהמגבלה היומית לעסקאות באינטרנט. יש לפנות לשירות הלקוחות או לנסות שוב מחר",
                    "exceeds_internet_purchase_payments_monthly_limit": "העסקה נדחתה עקב חריגה מהמגבלה החודשית לעסקאות באינטרנט. יש לפנות לשירות הלקוחות או לנסות שוב מאוחר יותר",
                    "exceeds_internet_purchase_payments_transaction_limit": "העסקה נדחתה כי הסכום חורג מהמותר לעסקה אחת. יש לפנות לשירות הלקוחות",
                    "exceeds_internet_purchase_payments_weekly_limit": "העסקה נדחתה עקב חריגה מהמגבלה השבועית לעסקאות באינטרנט. יש לפנות לשירות הלקוחות או לנסות שוב מאוחר יותר",
                    "exceeds_monthly_overall_limit": "העסקה נדחתה עקב חריגה מהמגבלה החודשית להוצאות בכרטיס. יש לפנות לשירות הלקוחות או לנסות שוב מאוחר יותר",
                    "exceeds_purchases_daily_limit": "העסקה נדחתה עקב חריגה מהמגבלה היומית להוצאות בכרטיס. יש לפנות לשירות הלקוחות או לנסות שוב מחר",
                    "exceeds_purchases_monthly_limit": "העסקה נדחתה עקב חריגה מהמגבלה החודשית להוצאות בכרטיס. יש לפנות לשירות הלקוחות או לנסות שוב מאוחר יותר",
                    "exceeds_purchases_transaction_limit": "העסקה נדחתה כי הסכום חורג מהמותר לעסקה אחת. יש לפנות לשירות הלקוחות",
                    "exceeds_purchases_weekly_limit": "העסקה נדחתה עקב חריגה מהמגבלה השבועית להוצאות בכרטיס. יש לפנות לשירות הלקוחות או לנסות שוב מאוחר יותר",
                    "exceeds_settlement_risk_limit": "העסקה נדחתה כי סכומה חורג מהסכום המרבי לעסקה. לקבלת עזרה יש לפנות לתמיכה.",
                    "exceeds_weekly_overall_limit": "העסקה נדחתה עקב חריגה מהמגבלה השבועית להוצאות בכרטיס. יש לפנות לשירות הלקוחות או לנסות שוב מאוחר יותר",
                    "exceeds_withdrawal_amount_limit": "העסקה נדחתה עקב חריגה מהמגבלה למשיכת מזומן בכרטיס. יש לפנות לשירות הלקוחות",
                    "exceeds_withdrawal_maximum_limit": "העסקה נדחתה עקב חריגה מהמגבלה למשיכת מזומן בכרטיס. יש לפנות לשירות הלקוחות",
                    "exceeds_withdrawal_minimum_limit": "סכום העסקה שגוי",
                    "exceeds_withdrawals_daily_limit": "העסקה נדחתה עקב חריגה מהמגבלה היומית למשיכת מזומן בכרטיס. יש לפנות לשירות הלקוחות או לנסות שוב מחר",
                    "exceeds_withdrawals_monthly_limit": "העסקה נדחתה עקב חריגה מהמגבלה החודשית למשיכת מזומן בכרטיס. יש לפנות לשירות הלקוחות או לנסות שוב מאוחר יותר",
                    "exceeds_withdrawals_transaction_limit": "העסקה נדחתה עקב חריגה ממגבלת משיכת המזומן בכרטיס. אפשר לפנות לתמיכה או לנסות שוב מחר.",
                    "exceeds_withdrawals_weekly_limit": "העסקה נדחתה עקב חריגה מהמגבלה השבועית למשיכת מזומן בכרטיס. יש לפנות לשירות הלקוחות או לנסות שוב מאוחר יותר",
                    "transaction_not_permitted_to_card_holder": "סוג העסקה אינו נתמך. יש לפנות לבית העסק",
                    "blocked_merchant_category_code": "לא ניתן לבצע את הפעולה עבור בית העסק הזה",
                    "blocked_merchant_id": "לא ניתן לבצע את הפעולה עבור בית העסק הזה",
                    "blocked_merchant_name": "לא ניתן לבצע את הפעולה עבור בית העסק הזה",
                    "blocked_terminal_id": "נראה שיש בעיה. נא לנסות שוב. אם השגיאה חוזרת, יש לפנות לשירות הלקוחות",
                    "no_card_record": "נראה שיש בעיה. נא לנסות שוב. אם השגיאה חוזרת, יש לפנות לשירות הלקוחות",
                    "suspected_fraud": "נראה שיש בעיה. נא לנסות שוב. אם השגיאה חוזרת, יש לפנות לשירות הלקוחות",
                    "token_not_effective": "נראה שיש בעיה. נא לנסות שוב. אם השגיאה חוזרת, יש לפנות לשירות הלקוחות",
                    "client_system_malfunction": "נראה שיש בעיה. נא לנסות שוב. אם השגיאה חוזרת, יש לפנות לשירות הלקוחות",
                    "system_malfunction": "נראה שיש בעיה. נא לנסות שוב. אם השגיאה חוזרת, יש לפנות לשירות הלקוחות",
                    "contactless_payments_switched_off": "העסקה נדחתה כי האפשרות לבצע תשלומים ללא מגע בכרטיס מושבתת כרגע. יש לפנות לשירות הלקוחות",
                    "internet_purchase_payments_switched_off": "העסקה נדחתה כי האפשרות לבצע רכישות באינטרנט בכרטיס מושבתת כרגע. יש לפנות לשירות הלקוחות",
                    "withdrawals_switched_off": "העסקה נדחתה כי האפשרות לבצע משיכות מזומן בכרטיס מושבתת כרגע. יש לפנות לשירות הלקוחות",
                    "purchases_switched_off": "העסקה נדחתה כי האפשרות לבצע רכישות בכרטיס מושבתת כרגע. יש לפנות לשירות הלקוחות",
                    "advice_acknowledged_no_financial_liability_accepted": "לא ניתן לבצע את הפעולה עבור בית העסק הזה",
                    "merchant_without_3ds": "לא ניתן לבצע את הפעולה עבור בית העסק הזה"
                },
                "to": {
                    "single": "אל",
                    "prepaidCard": "לכרטיס נטען",
                    "wallet": "לארנק",
                    "account": "לחשבון"
                },
                "from": {
                    "single": "מאת",
                    "prepaidCard": "מכרטיס נטען",
                    "wallet": "מהארנק",
                    "account": "מהחשבון"
                },
                "category": {
                    "transfers": "משיכות",
                    "purchase": "רכישה",
                    "cash": "משיכות מזומן",
                    "other": "אחר",
                    "deposit": "טעינות"
                },
                "status": {
                    "failed": "נכשל",
                    "overOnetimeFailed": "נכשל (חריגה מהמגבלה לעסקה)",
                    "overDailyFailed": "נכשל (חריגה מהמגבלה היומית)",
                    "overMonthlyFailed": "נכשל (חריגה מהמגבלה החודשית)",
                    "complete": "השלמה"
                },
                "statsBlock": {
                    "title": "עסקאות",
                    "description": "הוצאות ב־{{month}}",
                    "spent": "סך ההוצאות",
                    "in": "ב־{{month}}"
                },
                "list": {
                    "emptyText": "עדיין אין עסקאות"
                },
                "single": {
                    "report": "דיווח על בעיה"
                },
                "pendingPopover": {
                    "title": "עסקה בהמתנה",
                    "cancelButtonText": "הצגת פרטי העסקה",
                    "text": "האימות בבלוקצ׳יין מתבצע כעת ועשוי להימשך כמה דקות"
                }
            },
            "noDirectDeposit": {
                "warningTitle": "אין תמיכה בהפקדה ישירה",
                "alertTitle": "עדכנו את החוזה",
                "alertDescription": "יש ליצור חשבון חדש ולהעביר אליו את כל הכספים והכרטיסים שלך. הוא בטוח יותר ותומך בהפקדות ישירות",
                "buttonTitle": "יצירת חשבון חדש"
            },
            "dogsInvite": {
                "title": "מתחילים עם כרטיס DOGS",
                "subtitle": "כאן אפשר לפתוח כרטיס DOGS ולטעון אותו ישירות ב־DOGS. הגדרה מהירה וטעינה קלה במקום אחד."
            }
        }
    },
    "welcome": {
        "title": "Tonhub",
        "titleDev": "ארנק Ton Sandbox",
        "subtitle": "ארנק TON פשוט ומאובטח",
        "subtitleDev": "ארנק למפתחים",
        "createWallet": "יצירת ארנק חדש",
        "importWallet": "כבר יש לי ארנק",
        "slogan": "זהו Tonhub החדש",
        "sloganDev": "זהו Ton Sandbox",
        "slide_1": {
            "title": "מוגן",
            "subtitle": "חוזה חכם אמין, Touch ID או Face ID עם קוד גישה וכל העסקאות בבלוקצ׳יין מבוזר"
        },
        "slide_2": {
            "title": "עם כרטיס קריפטו מדליק",
            "subtitle": "הזמינו כרטיס עכשיו. העברות פנימיות וקניות תוך דקות.\nהכול עם הכרטיס הייחודי של Tonhub"
        },
        "slide_3": {
            "title": "מהיר",
            "subtitle": "הודות לארכיטקטורה הייחודית של TON העסקאות מתבצעות בתוך שניות"
        }
    },
    "legal": {
        "title": "מידע משפטי",
        "subtitle": "קראתי ואני מסכים לתנאים הבאים:",
        "create": "יצירת גיבוי",
        "createSubtitle": "חשוב לשמור את מילות השחזור במקום בטוח ולא לשתף אותן עם איש. אם המכשיר יאבד, זו הדרך היחידה לגשת לארנק שלך.",
        "privacyPolicy": "מדיניות הפרטיות",
        "termsOfService": "תנאי השימוש"
    },
    "create": {
        "addNew": "יצירת ארנק חדש",
        "inProgress": "בתהליך יצירה…",
        "backupTitle": "מילות השחזור שלך",
        "backupSubtitle": "יש לרשום את 24 המילים האלה בדיוק באותו סדר ולשמור אותן במקום סודי",
        "okSaved": "בסדר, שמרתי",
        "copy": "העתקה ללוח"
    },
    "import": {
        "title": "הזנת מילות השחזור",
        "subtitle": "כדי לשחזר את הגישה לארנק יש להזין את 24 המילים הסודיות שרשמת בעת יצירת הארנק",
        "fullSeedPlaceholder": "הזנת 24 המילים הסודיות",
        "fullSeedPaste": "או להדביק את כל מילות השחזור עם רווח בין המילים"
    },
    "secure": {
        "title": "הגנה על הארנק שלך",
        "titleUnprotected": "המכשיר שלך אינו מוגן",
        "subtitle": "אימות ביומטרי יכול לעזור לוודא שרק באפשרותך לאשר העברות.",
        "subtitleUnprotected": "להגנה על הנכסים שלך מומלץ מאוד להפעיל קוד גישה במכשיר.",
        "subtitleNoBiometrics": "להגנה על הנכסים שלך מומלץ מאוד להפעיל אימות ביומטרי במכשיר. אימות ביומטרי יכול לעזור לוודא שרק באפשרותך לאשר העברות.",
        "messageNoBiometrics": "להגנה על הנכסים שלך מומלץ מאוד להפעיל אימות ביומטרי במכשיר.",
        "protectFaceID": "הפעלת Face ID",
        "protectTouchID": "הפעלת Touch ID",
        "protectBiometrics": "הפעלת אימות ביומטרי",
        "protectPasscode": "הפעלת קוד גישה למכשיר",
        "upgradeTitle": "נדרש שדרוג",
        "upgradeMessage": "לצורך השדרוג יש לאפשר לאפליקציה גישה למפתחות הארנק. במהלך השדרוג לא יועברו כספים. חשוב לוודא שגיבית את המפתחות.",
        "allowUpgrade": "אישור שדרוג",
        "backup": "גיבוי המילים הסודיות",
        "onLaterTitle": "הגדרה בהמשך",
        "onLaterMessage": "אפשר להגדיר הגנה מאוחר יותר בהגדרות",
        "onLaterButton": "הגדרה בהמשך",
        "onBiometricsError": "שגיאה באימות ביומטרי",
        "lockAppWithAuth": "אימות בכניסה לאפליקציה",
        "methodPasscode": "קוד גישה למכשיר",
        "passcodeSetupDescription": "קוד PIN מסייע להגן על הארנק מפני גישה לא מורשית"
    },
    "backup": {
        "title": "מילות השחזור שלך",
        "subtitle": "יש לרשום את 24 המילים לפי הסדר שלמטה ולשמור אותן במקום סודי ובטוח."
    },
    "backupIntro": {
        "title": "גיבוי הארנק שלך",
        "subtitle": "האם וידאת שכל 24 המילים הסודיות שלך באמת נשמרו?",
        "saved": "כן, שמרתי אותן",
        "goToBackup": "לא, מעבר לגיבוי"
    },
    "errors": {
        "incorrectWords": {
            "title": "מילים שגויות",
            "message": "המילים הסודיות שהזנת שגויות. יש לבדוק אותן היטב ולנסות שוב."
        },
        "secureStorageError": {
            "title": "שגיאה באחסון המאובטח",
            "message": "לצערנו לא ניתן לשמור את הנתונים."
        },
        "title": "אופס",
        "invalidNumber": "זה לא מספר תקין. יש לבדוק את הערך שהוזן ולנסות שוב.",
        "codeTooManyAttempts": "יותר מדי ניסיונות. אפשר לנסות שוב בעוד 15 דקות.",
        "codeInvalid": "הקוד שהוזן שגוי. יש לבדוק אותו ולנסות שוב.",
        "unknown": "אופס, שגיאה לא מוכרת. אין לי מושג מה קרה. אולי אפשר לנסות לכבות ולהדליק מחדש?"
    },
    "confirm": {
        "logout": {
            "title": "האם ברצונך באמת לנתק את הארנק מהאפליקציה הזו ולמחוק ממנה את כל הנתונים שלך?",
            "selectedWalletMessage": "רק הארנק הזה יוסר מהמכשיר הזה. לפני הניתוק יש לוודא ששמרת את מילות השחזור שלו.",
            "message": "כל החשבונות יימחקו מהמכשיר הזה. לפני ההמשך יש לוודא שיש לך גיבוי של 24 המילים הסודיות שלך."
        },
        "changeCurrency": "החלפת המטבע הראשי ל־{{currency}}"
    },
    "neocrypto": {
        "buttonTitle": "קנייה",
        "alert": {
            "title": "איך התשלום עובד",
            "message": "יש למלא את שדות החובה ⁦->⁩ לבחור מטבע קריפטו ולציין את כתובת הארנק ואת סכום הקנייה ⁦->⁩ להמשיך לתשלום ⁦->⁩ להזין את פרטי החיוב במדויק. השותפים שלנו מעבדים את התשלום בכרטיס האשראי באופן מאובטח ⁦->⁩ להשלים את הקנייה. אין צורך בחשבון!"
        },
        "title": "קניית GRAM בכרטיס אשראי במטבע USD, EUR או RUB",
        "description": "כעת נעבור אל Neocrypto. שירותי התשלום ניתנים על ידי Neocrypto, פלטפורמה נפרדת בבעלות צד שלישי.\n\nלפני השימוש בשירותי Neocrypto יש לקרוא ולאשר את תנאי השימוש שלה",
        "doNotShow": "לא להציג שוב עבור Neocrypto",
        "termsAndPrivacy": "קראתי ואני מסכים לתנאים הבאים: ",
        "confirm": {
            "title": "האם ברצונך באמת לסגור את הטופס הזה?",
            "message": "פעולה זו תבטל את כל השינויים שלך"
        }
    },
    "known": {
        "deposit": "הפקדה",
        "depositOk": "ההפקדה התקבלה",
        "withdraw": "בקשת משיכה של ⁦{{coins}} GRAM⁩",
        "withdrawAll": "בקשה למשיכת כל המטבעות",
        "withdrawLiquid": "משיכה",
        "withdrawCompleted": "המשיכה הושלמה",
        "withdrawRequested": "הוגשה בקשת משיכה",
        "upgrade": "שדרוג הקוד ל־⁦{{hash}}⁩",
        "upgradeOk": "השדרוג הושלם",
        "cashback": "Tokenback",
        "tokenSent": "הטוקן נשלח",
        "tokenReceived": "הטוקן התקבל",
        "holders": {
            "topUpTitle": "סכום הטעינה",
            "accountTopUp": "טעינה של ⁦{{amount}} GRAM⁩",
            "accountJettonTopUp": "טעינת חשבון",
            "limitsChange": "שינוי מגבלות",
            "limitsTitle": "מגבלות",
            "limitsOneTime": "לעסקה",
            "limitsDaily": "יומי",
            "limitsMonthly": "חודשי",
            "accountLimitsChange": "שינוי מגבלות"
        }
    },
    "jetton": {
        "token": "טוקן",
        "productButtonTitle": "טוקנים",
        "productButtonSubtitle": "{{jettonName}} ועוד {{count}}",
        "hidden": "טוקנים מוסתרים",
        "liquidPoolDescriptionDedust": "נזילות עבור ⁦{{name0}}/{{name1}}⁩ בבורסת DeDust DEX",
        "liquidPoolDescriptionStonFi": "נזילות עבור ⁦{{name0}}/{{name1}}⁩ בבורסת STON.fi DEX",
        "emptyBalance": "יתרה אפסית",
        "jettonsNotFound": "לא נמצאו טוקנים"
    },
    "connections": {
        "extensions": "הרחבות",
        "connections": "חיבורים"
    },
    "accounts": {
        "active": "פעיל",
        "noActive": "אין חשבונות פעילים",
        "disabled": "מוסתר",
        "alertActive": "סימון {{symbol}} כפעיל",
        "alertDisabled": "הסתרת {{symbol}}",
        "description": "לשינוי מצב החשבון יש ללחוץ לחיצה ארוכה על כפתור החשבון במסך הבית או להקיש עליו בתפריט הזה. החשבון יתווסף למסך הבית או יוסתר ממנו.",
        "noAccounts": "עדיין אין לך חשבונות"
    },
    "spamFilter": {
        "minAmount": "כמות מינימלית של GRAM",
        "dontShowComments": "הסתרת הערות בעסקאות ספאם",
        "minAmountDescription": "עסקאות בסכום נמוך מ־⁦{{amount}} GRAM⁩ יסומנו אוטומטית כספאם",
        "applyConfig": "החלת הגדרות סינון הספאם שנבחרו",
        "denyList": "סינון ספאם ידני",
        "denyListEmpty": "אין כתובות חסומות",
        "unblockConfirm": "ביטול חסימת הכתובת",
        "blockConfirm": "סימון הכתובת כספאם",
        "description": "לחסימה ידנית של כתובת יש לפתוח את תפריט העסקה או הכתובת ולבחור באפשרות ״סימון הכתובת כספאם״."
    },
    "security": {
        "title": "אבטחה",
        "passcodeSettings": {
            "setupTitle": "הגדרת קוד PIN",
            "confirmTitle": "אישור קוד PIN",
            "changeTitle": "שינוי קוד PIN",
            "resetTitle": "איפוס קוד PIN",
            "resetDescription": "אם שכחת את קוד ה־PIN, אפשר לאפס אותו באמצעות הזנת 24 המילים הסודיות שרשמת בעת יצירת הארנק.",
            "resetAction": "איפוס",
            "error": "קוד PIN שגוי",
            "tryAgain": "ניסיון נוסף",
            "success": "קוד PIN הוגדר בהצלחה",
            "enterNew": "יצירת קוד PIN",
            "confirmNew": "אישור קוד PIN חדש",
            "enterCurrent": "הזנת קוד PIN",
            "enterPrevious": "הזנת קוד PIN נוכחי",
            "enterNewDescription": "הגדרת קוד PIN מוסיפה שכבת אבטחה לשימוש באפליקציה",
            "changeLength": "שימוש בקוד PIN בן {{length}} ספרות",
            "forgotPasscode": "שכחת את קוד ה־PIN?",
            "logoutAndReset": "יציאה מהחשבון ומחיקת כל נתוני הארנק מהמכשיר"
        },
        "auth": {
            "biometricsPermissionCheck": {
                "title": "נדרשת הרשאה",
                "message": "יש לאפשר לאפליקציה להשתמש בביומטריה לצורך אימות",
                "openSettings": "פתיחת ההגדרות",
                "authenticate": "אימות בקוד הגישה למכשיר"
            },
            "biometricsSetupAgain": {
                "title": "זוהו נתונים ביומטריים חדשים",
                "message": "יש להגדיר מחדש אימות ביומטרי בהגדרות האבטחה",
                "setup": "הגדרה",
                "authenticate": "המשך עם קוד הגישה למכשיר"
            },
            "biometricsReenable": {
                "title": "להפעיל שוב אימות ביומטרי?",
                "message": "הנתונים הביומטריים במכשיר השתנו ולכן האימות הביומטרי הושבת. אפשר להפעיל אותו שוב עכשיו.",
                "enable": "הפעלה",
                "notNow": "לא עכשיו"
            },
            "biometricsCooldown": {
                "title": "המתנה לפני אימות ביומטרי נוסף",
                "message": "אפשר לנסות שוב מאוחר יותר או לנעול את המכשיר ולפתוח אותו בקוד הגישה כדי להפעיל אימות ביומטרי"
            },
            "biometricsCorrupted": {
                "title": "אימות ביומטרי אינו זמין ולא הוגדר קוד PIN",
                "message": "לפני הלחיצה על „שחזור” יש לוודא שכל 24 המילים הסודיות ברשותך. לחיצה על „שחזור” תנתק אותך מהחשבון ותמחק את נתוני הארנק מהמכשיר הזה. יש להשתמש במילים האלה לשחזור הארנק.",
                "messageLogout": "לחיצה על „יציאה מהחשבון” תמחק את כל הארנקים מהמכשיר הזה. יש לוודא מראש שבאפשרותך לשחזר את כולם.",
                "logout": "יציאה מהחשבון",
                "restore": "שחזור"
            },
            "canceled": {
                "title": "בוטל",
                "message": "האימות בוטל. נא לנסות שוב"
            }
        }
    },
    "report": {
        "title": "דיווח",
        "scam": "הונאה",
        "bug": "תקלה",
        "spam": "ספאם",
        "offense": "תוכן פוגעני",
        "posted": "הדיווח שלך נשלח",
        "error": "שגיאה בשליחת הדיווח",
        "message": "הודעה (חובה)",
        "reason": "סיבת הדיווח"
    },
    "review": {
        "title": "כתיבת ביקורת על ההרחבה",
        "rating": "דירוג",
        "review": "ביקורת (לא חובה)",
        "heading": "כותרת",
        "error": "שגיאה בפרסום הביקורת",
        "posted": "תודה על המשוב!",
        "postedDescription": "הביקורת שלך תפורסם לאחר בדיקה"
    },
    "deleteAccount": {
        "title": "האם ברצונך באמת למחוק את החשבון שלך?",
        "action": "מחיקת החשבון וכל הנתונים",
        "logOutAndDelete": "יציאה מהחשבון ומחיקת כל הנתונים",
        "description": "כל הנתונים והארנק שנבחר יימחקו מהמכשיר הזה. גם חשבון הבלוקצ׳יין שלך יימחק.\nיש להעביר את כל מטבעות ה־GRAM שלך לארנק אחר. לפני ההמשך יש לוודא שיש בחשבון יותר מ־⁦{{amount}} GRAM⁩ להשלמת העסקה.",
        "complete": "החשבון נמחק",
        "error": {
            "hasNfts": "יש בארנק שלך נכסי NFT. כדי למחוק את החשבון יש לשלוח אותם לארנק אחר.",
            "fetchingNfts": "לא הצלחנו לבדוק אם יש בארנק נכסי NFT. כדי למחוק את החשבון יש לוודא שאין בו נכסי NFT.",
            "hasUSDTBalanceTitle": "יש לך יתרת USDT בארנק",
            "hasUSDTBalanceMessage": "כדי למחוק את החשבון יש לשלוח את ה־USDT שלך לארנק אחר."
        },
        "confirm": {
            "selectedWalletTitle": "למחוק את הארנק שנבחר?",
            "selectedWalletMessage": "רק הארנק הזה יימחק מהאפליקציה. כל מטבעות ה־GRAM שבו יועברו לכתובת שציינת.\nלפני ההמשך יש לבדוק היטב את כתובת הנמען. על העסקה תיגבה עמלת הבלוקצ׳יין הרגילה.",
            "title": "האם ברצונך באמת למחוק את החשבון ואת כל הנתונים מהאפליקציה הזו?",
            "message": "החשבון וכל הנתונים יימחקו מהאפליקציה הזו וכל מטבעות ה־GRAM שלך יועברו לכתובת הארנק שציינת.\nלפני ההמשך יש לבדוק היטב את כתובת הנמען. על העסקה תיגבה עמלת הבלוקצ׳יין הרגילה."
        },
        "checkRecipient": "בדיקת הנמען",
        "checkRecipientDescription": "כדי להפוך את החשבון ללא פעיל יש להעביר את כל הכספים לארנק אחר (כתובת הנמען). חשוב לבדוק היטב את הכתובת לפני שממשיכים"
    },
    "logout": {
        "title": "האם ברצונך באמת לצאת מ־{{name}}?",
        "logoutDescription": "הגישה לארנק תיחסם. שמרת את מילות השחזור שלך?"
    },
    "contacts": {
        "title": "אנשי קשר",
        "contact": "איש קשר",
        "unknown": "לא ידוע",
        "contacts": "אנשי הקשר שלי",
        "name": "שם",
        "lastName": "שם משפחה",
        "company": "חברה",
        "add": "הוספת איש קשר",
        "edit": "עריכה",
        "save": "שמירה",
        "notes": "הערות",
        "alert": {
            "name": "שם לא תקין",
            "nameDescription": "שם איש הקשר לא יכול להיות ריק או ארוך מ־126 תווים",
            "notes": "שדה לא תקין",
            "notesDescription": "כל שדה של איש קשר מוגבל ל־280 תווים"
        },
        "delete": "מחיקת איש קשר",
        "empty": "עדיין אין אנשי קשר",
        "description": "כדי להוסיף כתובת לאנשי הקשר אפשר ללחוץ לחיצה ארוכה על עסקה או כתובת, להקיש על ״הוספת איש קשר״ כשהכפתור זמין או לבחור כתובת מהעסקאות האחרונות שלמטה.",
        "contactAddress": "כתובת איש הקשר",
        "search": "שם או כתובת ארנק",
        "new": "איש קשר חדש"
    },
    "currency": {
        "USD": "דולר אמריקאי",
        "EUR": "אירו",
        "RUB": "רובל רוסי",
        "GBP": "לירה שטרלינג",
        "CHF": "פרנק שווייצרי",
        "CNY": "יואן סיני",
        "KRW": "וון דרום קוריאני",
        "IDR": "רופיה אינדונזית",
        "INR": "רופי הודי",
        "JPY": "ין יפני"
    },
    "txActions": {
        "addressShare": "שיתוף כתובת",
        "addressContact": "הוספת כתובת לאנשי קשר",
        "addressContactEdit": "עריכת איש קשר",
        "addressMarkSpam": "סימון הכתובת כספאם",
        "viewInExplorer": "הצגה בסייר הבלוקצ׳יין",
        "txShare": "שיתוף עסקה",
        "txRepeat": "חזרה על העסקה",
        "view": "הצגה ב־Tonviewer",
        "share": {
            "address": "כתובת TON",
            "transaction": "עסקת TON"
        }
    },
    "hardwareWallet": {
        "ledger": "Ledger",
        "title": "חיבור Ledger",
        "description": "ארנק החומרה שלך מסוג Ledger",
        "installationIOS": "יש לפתוח את הנעילה של Ledger, לחבר אותו לטלפון באמצעות Bluetooth ולאפשר גישה ל־Tonhub.",
        "installationAndroid": "יש לפתוח את הנעילה של Ledger, לחבר אותו לטלפון באמצעות Bluetooth או כבל USB ולאפשר גישה ל־Tonhub.",
        "installationGuide": "מדריך לחיבור Ledger ל־TON",
        "connectionDescriptionAndroid": "חיבור Ledger באמצעות USB או Bluetooth",
        "connectionDescriptionIOS": "חיבור Ledger באמצעות Bluetooth",
        "connectionHIDDescription_1": "1. יש להפעיל את Ledger ולפתוח את הנעילה",
        "connectionHIDDescription_2": "2. יש ללחוץ על ״המשך״",
        "openTheAppDescription": "יש לפתוח את אפליקציית TON במכשיר Ledger",
        "unlockLedgerDescription": "יש לפתוח את הנעילה של Ledger",
        "chooseAccountDescription": "יש לבחור את החשבון הרצוי",
        "bluetoothScanDescription_1": "1. יש להפעיל את Ledger ולפתוח את הנעילה",
        "bluetoothScanDescription_2": "2. יש לוודא ש־Bluetooth מופעל",
        "bluetoothScanDescription_3": "3. יש ללחוץ על ״סריקה״ כדי לחפש מכשירים זמינים ולבחור במכשיר Ledger Nano X המתאים",
        "bluetoothScanDescription_3_and": "3. יש ללחוץ על ״סריקה״ לחיפוש מכשירים זמינים (נצטרך גישה לנתוני המיקום של המכשיר והרשאה לחיפוש מכשירים בקרבת מקום)",
        "bluetoothScanDescription_4_and": "4. לאחר מכן יש לבחור במכשיר Ledger Nano X המתאים",
        "openAppVerifyAddress": "יש לבדוק את כתובת החשבון שבחרת ולאמת אותה באפליקציית TON במכשיר Ledger כשתופיע בקשה",
        "devices": "המכשירים שלך",
        "connection": "חיבור",
        "actions": {
            "connect": "חיבור Ledger",
            "selectAccount": "בחירת חשבון",
            "account": "חשבון מס׳ {{account}}",
            "loadAddress": "אימות כתובת",
            "connectHid": "חיבור Ledger באמצעות USB",
            "connectBluetooth": "חיבור Ledger באמצעות Bluetooth",
            "scanBluetooth": "סריקה חוזרת",
            "confirmOnLedger": "אימות במכשיר Ledger",
            "sending": "בהמתנה לעסקה",
            "sent": "העסקה נשלחה",
            "mainAddress": "כתובת ראשית",
            "givePermissions": "מתן הרשאות"
        },
        "confirm": {
            "add": "האם ברצונך באמת להוסיף את האפליקציה הזו?",
            "remove": "האם ברצונך באמת להסיר את האפליקציה הזו?"
        },
        "errors": {
            "bleTitle": "שגיאת Bluetooth",
            "noDevice": "לא נמצא מכשיר",
            "appNotOpen": "אפליקציית TON לא פתוחה במכשיר Ledger",
            "openApp": "יש לפתוח את אפליקציית TON במכשיר Ledger",
            "turnOnBluetooth": "יש להפעיל Bluetooth ולנסות שוב",
            "lostConnection": "החיבור ל־Ledger נותק",
            "transactionNotFound": "העסקה לא נמצאה",
            "transactionRejected": "העסקה נדחתה",
            "transferFailed": "ההעברה נכשלה",
            "permissions": "יש לאפשר גישה ל־Bluetooth ולמיקום",
            "unknown": "שגיאה לא ידועה",
            "reboot": "יש להפעיל מחדש את המכשיר ולנסות שוב",
            "turnOnLocation": "יש להפעיל שירותי מיקום ולנסות שוב. הם נחוצים לאיתור מכשירים בקרבת מקום",
            "locationServicesUnauthorized": "אין הרשאה לשירותי מיקום",
            "bluetoothScanFailed": "סריקת Bluetooth נכשלה",
            "unsafeTransfer": "יש לאפשר חתימה עיוורת באפליקציית TON Ledger",
            "userCanceled": "נדחה במכשיר Ledger",
            "updateApp": "יש לעדכן את אפליקציית TON לגרסה האחרונה דרך Ledger Live",
            "permissionsIos": "יש לאפשר גישה ל־Bluetooth"
        },
        "moreAbout": "מידע נוסף על Ledger",
        "verifyAddress": {
            "title": "אישור הכתובת במכשיר Ledger",
            "message": "יש לאמת במכשיר Ledger את הכתובת: ⁦{{address}}⁩",
            "action": "אימות",
            "invalidAddressTitle": "כתובת לא תקינה",
            "invalidAddressMessage": "הכתובת לא תקינה. יש לבדוק אותה ולנסות שוב",
            "failed": "אימות הכתובת נכשל",
            "failedMessage": "יש לחבר מחדש את Ledger ולנסות שוב",
            "verifying": "אישור במכשיר Ledger",
            "validAddressTitle": "הכתובת תקינה"
        }
    },
    "devTools": {
        "webView": {
            "domainKey": "מפתח דומיין",
            "createDomainKey": "יצירת מפתח דומיין",
            "exists": "קיים",
            "missing": "אין מפתח דומיין",
            "mainButtonApi": "API לכפתור הראשי",
            "statusBarApi": "API לשורת המצב",
            "toasterApi": "API להודעות זמניות",
            "queryApi": "API לשאילתות"
        },
        "logs": {
            "empty": "אין שגיאות לשליחה",
            "result": "נשלחו: {{sent}}, נכשלו: {{failed}}",
            "confirmClear": "האם ברצונך באמת למחוק את כל השגיאות שנשמרו?",
            "clear": "ניקוי כל השגיאות",
            "cleared": "כל השגיאות נוקו",
            "title": "יומני שגיאות",
            "stored": "שגיאות שמורות",
            "sending": "בשליחה… (⁦{{sent}}/{{total}}⁩)",
            "sendAll": "שליחת כל השגיאות",
            "refresh": "רענון",
            "recent": "שגיאות אחרונות"
        },
        "storage": {
            "kind": "סוג אחסון",
            "ref": "הפניה לאחסון",
            "key": "מפתח אחסון",
            "biometrics": "מצב האימות הביומטרי",
            "unset": "לא הוגדר",
            "passcode": "מצב קוד הגישה למכשיר",
            "check": "בדיקה חוזרת של מצב אחסון המפתחות",
            "local": "אחסון מקומי של WebView",
            "openHolders": "לבדיקת המצב יש לפתוח תחילה חשבון Holders",
            "object": "אובייקט LocalStorage",
            "readWrite": "קריאה וכתיבה ב־LocalStorage",
            "size": "גודל LocalStorage",
            "count": "מספר מפתחות",
            "noKeys": "אין מפתחות"
        },
        "unavailable": "לא זמין",
        "available": "זמין",
        "copyPrivateKeyTitle": "העתקת המפתח הפרטי ללוח",
        "copyPrivateKeyWarning": "אזהרה! העתקת המפתח הפרטי ללוח אינה בטוחה. המשך הפעולה הוא באחריותך בלבד. יש להשתמש באפשרות הזו רק לייצוא לארנק Phantom.",
        "copySolanaKey": "העתקת המפתח הפרטי של Solana",
        "clearCache": "ניקוי מטמון ואיפוס",
        "storageStatus": "מצב האחסון",
        "screenProtector": "הגנת מסך",
        "enabled": "מופעל",
        "disabled": "מושבת",
        "refetchCards": "אחזור חוזר של הכרטיסים",
        "refetchStatus": "אחזור חוזר של המצב",
        "devWebView": "WebView למפתחים",
        "exportWallets": "🔐 ייצוא ארנקים עם PGP",
        "importWallets": "📥 ייבוא ארנקים עם PGP",
        "openLedgerSignData": "פתיחת LedgerSignData",
        "storeCode": "קוד חנות",
        "countryCode": "קוד מדינה",
        "holdersChat": "צ׳אט בינה מלאכותית של Holders",
        "greeting": "שלום, מה שלומך?",
        "flags": {
            "endpoint": "נקודת קצה של Whales Connect",
            "resetTo": "לאפס ל־{{endpoint}}?",
            "flag": "דגל: {{key}}",
            "restart": "כדי להחיל את השינוי יש להפעיל את האפליקציה מחדש.",
            "reset": "איפוס",
            "defaultValue": "{{value}} (ברירת מחדל)",
            "prompt": "ברירת מחדל: {{endpoint}}. לשחזור ברירת המחדל יש להשאיר ריק."
        },
        "ledger": {
            "notConnected": "לא מחובר",
            "title": "חתימה על נתוני האפליקציה באמצעות Ledger",
            "dataCell": "תא נתונים (Base64)",
            "extCell": "תא הרחבה (Base64)",
            "request": "בקשה",
            "signature": "חתימה",
            "cell": "תא",
            "timestamp": "חותמת זמן"
        },
        "pgp": {
            "noWallet": "לא נבחר ארנק",
            "enterKey": "יש להזין את מפתח ה־PGP הציבורי של הנמען",
            "invalidKey": "תבנית לא תקינה של מפתח PGP ציבורי",
            "encrypted": "ההצפנה הצליחה!",
            "encryptFailed": "הצפנת הארנק נכשלה",
            "exportTitle": "ייצוא באמצעות PGP",
            "exportHint": "אפשר להצפין את מילות השחזור של הארנק הנוכחי באמצעות PGP. ליצירת גיבוי מוצפן יש להזין את המפתח הציבורי של הנמען.",
            "wallet": "ארנק לייצוא",
            "recipientKey": "מפתח PGP ציבורי של הנמען",
            "encrypting": "מתבצעת הצפנה…",
            "encrypt": "🔐 הצפנה",
            "message": "הודעה מוצפנת",
            "sendHint": "יש להקיש להעתקה ולשלוח את ההודעה המוצפנת לנמען.",
            "loadFailed": "טעינת צמד מפתחות PGP נכשלה",
            "created": "נוצר צמד מפתחות PGP!",
            "createFailed": "יצירת צמד מפתחות PGP נכשלה",
            "paste": "יש להדביק את ההודעה המוצפנת",
            "missingKeys": "אין צמד מפתחות זמין. יש לטעון צמד או ליצור צמד חדש.",
            "invalidMessage": "תבנית שגויה של הודעה מוצפנת ב־PGP",
            "walletMissing": "לא נמצא ארנק בנתונים שפוענחו",
            "invalidPhrase": "מילות השחזור בנתונים המוצפנים אינן תקינות",
            "alreadyExists": "שתי גרסאות הארנק כבר קיימות",
            "imported": "הארנק ״{{name}}״ יובא בהצלחה",
            "decryptFailed": "פענוח ההודעה נכשל. יש לוודא שההודעה הוצפנה במפתח הציבורי שלך.",
            "importTitle": "ייבוא באמצעות PGP",
            "importHint": "ייבוא ארנק מגיבוי מוצפן ב־PGP. יש לשתף את המפתח הציבורי שלך עם השולח ואז להדביק את ההודעה המוצפנת למטה.",
            "publicKey": "המפתח הציבורי שלך",
            "noKeypair": "עדיין אין לך צמד מפתחות PGP. יש ליצור צמד לקבלת גיבויים מוצפנים של ארנקים.",
            "creating": "בתהליך יצירה…",
            "create": "🔐 יצירת צמד מפתחות PGP",
            "unlockHint": "צמד מפתחות ה־PGP שלך שמור באופן מאובטח. יש לפתוח את הנעילה להצגת המפתח הציבורי.",
            "unlock": "🔓 פתיחת הנעילה של צמד מפתחות PGP",
            "share": "יש לשתף את המפתח הזה עם השולח כדי שיוכל להצפין עבורך את הגיבוי.",
            "copyPublic": "📋 העתקת מפתח ציבורי",
            "pasteHint": "יש להדביק את ההודעה המוצפנת שקיבלת.",
            "importing": "מתבצע ייבוא…",
            "importWallet": "📥 ייבוא ארנק",
            "complete": "✅ הייבוא הושלם"
        },
        "switchNetwork": "רשת",
        "switchNetworkAlertTitle": "מעבר לרשת {{network}}",
        "switchNetworkAlertMessage": "האם ברצונך באמת לעבור לרשת אחרת?",
        "switchNetworkAlertAction": "מעבר",
        "copySeed": "העתקת מילות השחזור",
        "copySeedAlertTitle": "העתקת 24 מילות השחזור ללוח",
        "copySeedAlertMessage": "אזהרה! העתקת 24 מילות השחזור ללוח אינה בטוחה. המשך הפעולה הוא באחריותך בלבד.",
        "copySeedAlertAction": "העתקה",
        "holdersOfflineApp": "אפליקציית Holders לשימוש לא מקוון"
    },
    "wallets": {
        "choose_versions": "בחירת ארנקים להוספה",
        "noVersionTitle": "בחירת גרסה",
        "noVersionDescription": "לא נבחרה גרסת ארנק",
        "switchToAlertTitle": "מעבר ל־{{wallet}}",
        "switchToAlertMessage": "האם ברצונך באמת לעבור לארנק אחר?",
        "switchToAlertAction": "מעבר",
        "addNewTitle": "הוספת ארנק",
        "addNewAlertTitle": "הוספת ארנק חדש",
        "addNewAlertMessage": "האם ברצונך באמת להוסיף ארנק חדש?",
        "addNewAlertAction": "הוספה",
        "alreadyExistsAlertTitle": "הארנק כבר קיים",
        "alreadyExistsAlertMessage": "כבר קיים ארנק עם הכתובת הזו",
        "settings": {
            "changeAvatar": "שינוי תמונת הפרופיל",
            "selectAvatarTitle": "תמונה",
            "selectColorTitle": "צבע רקע"
        }
    },
    "webView": {
        "errorWithCode": "שגיאה {{code}}: {{error}}",
        "checkInternetAndReload": "יש לבדוק את החיבור לאינטרנט ולנסות לטעון מחדש את הדף",
        "contactSupportOrTryToReload": "אפשר לפנות לתמיכה או לנסות לטעון מחדש את הדף",
        "contactSupport": "פנייה לתמיכה"
    },
    "appAuth": {
        "description": "להמשך הכניסה לאפליקציה"
    },
    "screenCapture": {
        "title": "איזה צילום מסך יפה, אבל זה לא בטוח",
        "description": "מומלץ מאוד שלא לשמור עותק דיגיטלי לא מוצפן של מילות השחזור. זה כולל שמירה במחשב או בחשבון מקוון וכן צילום מסך.",
        "action": "בסדר, הסיכון מקובל עליי"
    },
    "onboarding": {
        "avatar": "כאן אפשר לשנות את תמונת הפרופיל ואת שם הארנק",
        "wallet": "כאן אפשר להוסיף ארנק חדש או לעבור בין הארנקים שלך",
        "price": "כאן אפשר לשנות את המטבע הראשי"
    },
    "newAddressFormat": {
        "title": "תבנית הכתובת",
        "fragmentTitle": "סוג כתובת חדש",
        "learnMore": "מידע נוסף על הכתובות החדשות",
        "shortDescription": "עדכון הכתובות ישפר את האבטחה והיציבות של הבלוקצ׳יין של TON. כל הנכסים שיישלחו לכתובת הישנה ימשיכו להגיע לארנק שלך.",
        "description_0_0": "לאחרונה TON ",
        "description_0_link": "הכריזה על העדכון הזה",
        "description_0_1": " לכתובות וביקשה מכל הארנקים לתמוך בו.",
        "title_1": "למה?",
        "description_1": "העדכון מאפשר למפתחים להבחין בין כתובות ארנקים לכתובות חוזים ולמנוע שגיאות בשליחת עסקאות.",
        "title_2": "מה צריך לעשות?",
        "description_2": "יש ללחוץ על הכפתור במסך הקודם ולאפשר לנו להציג את כל הכתובות באפליקציה בתבנית החדשה. אפשר לחזור לתבנית הישנה בהגדרות.",
        "title_3": "מה יקרה לכתובת הישנה?",
        "description_3": "כל ה־GRAM, הטוקנים, נכסי ה־NFT ושאר הנכסים שיישלחו לכתובת הישנה ימשיכו להגיע לארנק שלך.",
        "description_4": "פרטים טכניים על השדרוג זמינים כאן:",
        "action": "שימוש ב־{{format}}",
        "oldAddress": "כתובת ישנה",
        "newAddress": "כתובת חדשה",
        "bannerTitle": "עדכון הכתובת שלך",
        "bannerDescription": "מ־EQ ל־UQ"
    },
    "changelly": {
        "title": "Changelly הוא שירות מיידי להחלפת מטבעות קריפטו שאינו מחזיק בכספים שלך",
        "description": "השירות של Changelly שעומד להיפתח מופעל בידי גורם עצמאי שאינו קשור ל־Tonhub.\nכדי להמשיך יש להסכים לתנאי השימוש ולמדיניות הפרטיות",
        "dontShowTitle": "לא להציג שוב עבור Changelly",
        "bannerTitle": "הפקדות USDC",
        "bannerDescription": "הרשתות Tron, Solana, Ethereum ו־Polygon זמינות!",
        "tonhubBannerTitle": "Changelly ב־Tonhub!",
        "tonhubBannerDescription": "הפקדה מרשתות בלוקצ׳יין אחרות",
        "minimumAmount": "סכום מינימלי: ⁦{{amount}}⁩",
        "maximumAmount": "סכום מקסימלי: ⁦{{amount}}⁩"
    },
    "order": {
        "enterAmount": "הזנת סכום להעברה",
        "give": "לתשלום",
        "get": "לקבלה",
        "exchangeRate": "שער חליפין",
        "networkServiceFee": "עמלת רשת ושירות",
        "serviceFee": "עמלת שירות",
        "poweredBy": "מופעל על ידי",
        "continue": "המשך",
        "sendToDeposit": "יש לשלוח {{currency}} לכתובת ההפקדה",
        "waitingTransfer": "בהמתנה להעברה…",
        "amount": "סכום",
        "address": "כתובת",
        "network": "רשת",
        "youSend": "סכום לשליחה",
        "wallet": "ארנק",
        "youGet": "סכום לקבלה",
        "closeOrder": "סגירת ההזמנה",
        "deposit": "הפקדה",
        "underReview": "בבדיקה",
        "reviewDescription": "ההעברה שלך נבדקת על ידי Changelly. יש להמתין ולא לשלוח כספים שוב.",
        "waitingForTransfer": "בהמתנה להעברה",
        "chooseCrypto": "בחירת מטבע קריפטו",
        "chooseAsset": "יש לבחור את הנכס שברצונך לקבל:",
        "orderCloseTitle": "האם ברצונך באמת לסגור את ההזמנה הזו?",
        "orderCloseDescription": "עם סגירת ההזמנה, כל הכספים שכבר נשלחו לכתובת שסופקה יאבדו לצמיתות ולא יהיה אפשר לשחזר אותם.\n\nבכל בעיה או שאלה אפשר לפנות לצוות התמיכה שלנו.",
        "orderCloseConfirm": "כן, סגירת ההזמנה מקובלת עליי",
        "contactSupport": "פנייה לתמיכה",
        "info": {
            "title": {
                "pending": "ההפקדה בדרך",
                "success": "ההפקדה הצליחה",
                "failure": "ההפקדה נכשלה"
            },
            "description": {
                "pending": "התשלום התקבל. טעינת היתרה תימשך בין 5 דקות ל־10 שעות.",
                "success": "הקריפטו בחשבון שלך",
                "failure": "התשלום נכשל. יש לפנות לתמיכה."
            },
            "notifications": {
                "amountCopiedSuccess": "הסכום הועתק",
                "payAddressCopiedSuccess": "הכתובת הועתקה",
                "orderClosedSuccess": "ההזמנה נסגרה בהצלחה"
            },
            "status": {
                "pending": "בדרך",
                "success": "התשלום הצליח",
                "failure": "התשלום נכשל"
            }
        }
    },
    "w5": {
        "banner": {
            "title": "הוספת ארנק W5",
            "description": "העברת USDT בלי לשלם עמלת גז ב־GRAM"
        },
        "update": {
            "title": "שדרוג הארנק ל־W5",
            "subtitle_1": "העברת USDT בלי לשלם עמלת גז ב־GRAM",
            "description_1": "כבר אין צורך ב־GRAM כדי לשלוח USDT. אפשר לשלם את עמלות העסקה מיתרת הטוקנים שלך.",
            "subtitle_2": "חיסכון בעמלות",
            "description_2": "עם W5 אפשר להגדיל פי 60 את מספר הפעולות בעסקה אחת ולחסוך משמעותית בעמלות.",
            "subtitle_3": "מילות השחזור שלך לא השתנו",
            "description_3": "לארנקים V4 ו־W5 אותן מילות שחזור. אפשר לעבור בין הגרסאות בכל עת בבחירת הכתובת הרצויה בראש מסך הבית.",
            "switch_button": "מעבר ל־W5"
        },
        "gaslessInfo": "בשליחת הטוקן הזה אין צורך ב־GRAM לתשלום עמלת הגז. העמלה תנוכה ישירות מיתרת הטוקנים שלך."
    },
    "browser": {
        "suggestions": {
            "tonviewer": "סייר TON מבית Tonviewer: ניתוח בלוקצ׳יין",
            "stonFi": "STON.fi — בורסה מבוזרת עם עושה שוק אוטומטי בבלוקצ׳יין TON",
            "domains": "רכישת דומיינים בסיומת ⁦.ton⁩",
            "cryptoBlog": "הבלוג Crypto Penetration 🔩",
            "getgems": "Getgems — שוק NFT ברשת TON"
        },
        "listings": {
            "categories": {
                "other": "אחר",
                "exchange": "בורסות",
                "defi": "DeFi",
                "nft": "NFT",
                "games": "משחקים",
                "social": "חברה",
                "utils": "כלים",
                "services": "שירותים"
            },
            "title": "בשבילך"
        },
        "refresh": "טעינה מחדש",
        "back": "חזרה",
        "forward": "קדימה",
        "share": "שיתוף",
        "search": {
            "placeholder": "חיפוש",
            "invalidUrl": "כתובת URL לא תקינה",
            "urlNotReachable": "לא ניתן לגשת לכתובת URL",
            "suggestions": {
                "web": "חיפוש ב־{{engine}}",
                "ddg": "DuckDuckGo",
                "google": "Google"
            }
        },
        "alertModal": {
            "message": "עומדת להיפתח אפליקציית אינטרנט של צד שלישי. איננו אחראים לתוכן או לאבטחה של אפליקציות צד שלישי.",
            "action": "פתיחה"
        }
    },
    "swap": {
        "title": "DeDust.io — בורסה מבוזרת עם עושה שוק אוטומטי ברשת The Open Network",
        "description": "השירות של DeDust.io שעומד להיפתח מופעל בידי גורם עצמאי שאינו קשור ל־Tonhub.\nכדי להמשיך יש להסכים לתנאי השימוש ולמדיניות הפרטיות",
        "termsAndPrivacy": "קראתי ואני מסכים לתנאים הבאים: ",
        "dontShowTitle": "לא להציג שוב עבור DeDust.io"
    },
    "mandatoryAuth": {
        "title": "בדיקת הגיבוי שלך",
        "description": "יש להפעיל אימות בפתיחת הארנק. כך ניתן לסייע בהגנה על פרטי כרטיס הבנק שלך.",
        "alert": "יש לרשום את 24 המילים הסודיות שבסעיף ״אבטחה״ בהגדרות הארנק. הן יעזרו לשחזר את הגישה במקרה של אובדן הטלפון או שכחת קוד ה־PIN.",
        "confirmDescription": "רשמתי את 24 המילים הסודיות של הארנק ושמרתי אותן במקום בטוח",
        "action": "הפעלה",
        "settingsDescription": "האפליקציה מציגה מוצרים בנקאיים ולכן נדרשת בקשת אימות. נתונים רגישים יוסתרו עד להפעלת האימות"
    },
    "update": {
        "callToAction": "עדכון Tonhub",
        "forceTitle": "נדרש עדכון",
        "forceDescription": "גרסה זו של Tonhub אינה נתמכת עוד. כדי להמשיך יש לעדכן את האפליקציה.",
        "forceSupport": "פנייה לתמיכה"
    },
    "savings": {
        "ton": "חשבון חיסכון ב־GRAM",
        "usdt": "חשבון חיסכון ב־USDT",
        "general": "חשבון חיסכון ב־{{symbol}}"
    },
    "spending": {
        "ton": "חשבון תשלומים ב־GRAM",
        "usdt": "חשבון תשלומים ב־USDT",
        "general": "חשבון תשלומים ב־{{symbol}}"
    },
    "solana": {
        "instructions": {
            "createAssociatedTokenAccount": "יצירת ATA",
            "unknown": "הוראה לא מוכרת",
            "systemTransfer": "העברת SOL",
            "createAccount": "יצירת חשבון",
            "tokenTransfer": "העברת טוקנים",
            "depositCard": "הפקדה לחשבון",
            "closeCard": "סגירת כרטיס",
            "updateCardLimits": "עדכון מגבלות הכרטיס",
            "executeWithdrawal": "ביצוע משיכה",
            "cancelWithdrawal": "ביטול משיכה",
            "allocateWithdrawals": "הקצאת משיכות",
            "deleteCard": "מחיקת כרטיס",
            "updateCardStateV2": "עדכון מצב הכרטיס",
            "createRoot": "יצירת שורש",
            "issueCard": "הנפקת כרטיס",
            "refund": "החזר כספי",
            "syncCardBalance": "סנכרון יתרת הכרטיס",
            "updateCardState": "עדכון מצב הכרטיס",
            "withdrawFromTreasure": "משיכה מהכספת",
            "addToWhitelist": "הוספה לרשימת המורשים",
            "removeFromWhitelist": "הסרה מרשימת המורשים",
            "resetWhitelist": "איפוס רשימת המורשים",
            "changeController": "החלפת בקר",
            "changeGracefulPeriod": "שינוי תקופת החסד",
            "assignNewTreasureAuthority": "מינוי אחראי חדש לכספת",
            "setSupportAuthority": "הגדרת אחראי התמיכה",
            "setWithdrawalConfig": "הגדרת אפשרויות משיכה",
            "fixIncorrectDeposit": "תיקון הפקדה שגויה",
            "instruction-12": "העברה"
        },
        "banner": {
            "title": "Solana זמינה עכשיו",
            "description": "קבלה, שמירה ושליחה של SOL ו־USDC"
        }
    },
    "iban": {
        "banner": {
            "title": "הפקדות באמצעות IBAN",
            "description": "קבלת גישה מוקדמת"
        }
    },
    "walletRequests": {
        "title": "מישהו רוצה לשלוח לך כסף. יש לאשר שזו הכתובת שלך",
        "description": "אם בעל הכתובת משתמש ב־Tonhub, אפשר לבקש ממנו לוודא שהכתובת נכונה ושייכת לו",
        "request": "בקשת אישור",
        "confirmed": "הכתובת אושרה!",
        "declined": "הבקשה נדחתה",
        "expired": "תוקף הבקשה פג",
        "pending": "בהמתנה לאישור…"
    },
    "aiChat": {
        "title": "עוזר בינה מלאכותית",
        "sessionId": "הפעלה",
        "connecting": "מתחבר…",
        "noConnection": "אין חיבור",
        "welcomeTitle": "ברוכים הבאים לצ׳אט עם בינה מלאכותית!",
        "welcomeSubtitle": "אפשר לשאול על ההוצאות שלך או לבקש עצה",
        "placeholder": "כתיבת הודעה…",
        "characterCount": "⁦{{count}}/1000⁩",
        "recoveringRequest": "הבקשה בשחזור…",
        "clearHistory": "ניקוי ההיסטוריה",
        "reconnect": "חיבור מחדש",
        "messageTooLong": "ההודעה ארוכה מדי. אפשר להזין עד 1000 תווים.",
        "notConnected": "אין חיבור לשרת הצ׳אט",
        "loadingProfile": "הפרופיל בטעינה…",
        "profileNotAvailable": "הפרופיל אינו זמין. יש לבדוק את חשבון Holders שלך.",
        "errors": {
            "certificateError": "אימות האישור נכשל. יש לבדוק את הגדרות SSL בשרת.",
            "connectionError": "שגיאת חיבור WebSocket",
            "sessionNotFound": "ההפעלה לא נמצאה",
            "invalidUserId": "תבנית מזהה משתמש לא תקינה"
        },
        "initMessage": {
            "holdersTx": "אפשר לקבל עוד פרטים על העסקה הזו: {{tx}}"
        },
        "banner": {
            "title": "ניהול כספים חכם",
            "description": "דרכים חכמות יותר להבין את ההוצאות שלך"
        },
        "tx": {
            "transaction": "עסקה מסוג {{type}}",
            "categories": {
                "any": "הכול",
                "culture": "תרבות",
                "entertainment": "בידור",
                "finance": "פיננסים",
                "groceries": "מצרכי מזון",
                "health_and_beauty": "בריאות וטיפוח",
                "home_and_utilities": "בית וחשבונות שוטפים",
                "professional_services": "שירותים מקצועיים",
                "public_administrations": "רשויות ציבוריות",
                "restaurants": "מסעדות",
                "shopping": "קניות",
                "software": "תוכנה",
                "transport": "תחבורה",
                "travel": "נסיעות",
                "withdrawal": "משיכה",
                "purchase": "רכישה",
                "general": "כללי",
                "purchase_reversal": "החזרים כספיים",
                "deposit": "הפקדה",
                "other": "מערכת"
            }
        }
    }
};

export default schema;
