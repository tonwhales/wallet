import type { DraftSchema } from "./drafts";

const schema: DraftSchema = {
    "lang": "zh-Hant",
    "common": {
        "testnetOnly": "{{service}} 僅在測試網可用",
        "mainnetOnly": "{{service}} 僅在主網可用",
        "and": "和",
        "accept": "接受",
        "start": "開始",
        "continue": "繼續",
        "continueAnyway": "仍要繼續",
        "back": "返回",
        "logout": "登出",
        "logoutFrom": "登出 {{name}}",
        "cancel": "取消",
        "balance": "餘額",
        "totalBalance": "總餘額",
        "walletAddress": "錢包地址",
        "recipientAddress": "收款地址",
        "recipient": "收款人",
        "copy": "複製",
        "copiedAlert": "已複製到剪貼簿",
        "copied": "已複製",
        "share": "分享",
        "send": "傳送",
        "yes": "是",
        "no": "否",
        "amount": "金額",
        "today": "今天",
        "yesterday": "昨天",
        "comment": "備註",
        "products": "產品",
        "confirm": "確認",
        "soon": "即將到來",
        "in": "剩餘",
        "max": "最大值",
        "close": "關閉",
        "delete": "刪除",
        "apply": "套用",
        "domainOrAddress": "錢包地址或域名",
        "domainOrAddressOrContact": "地址、域名或姓名",
        "domain": "域名",
        "search": "搜尋",
        "termsOfService": "服務條款",
        "privacyPolicy": "隱私權政策",
        "apy": "APY",
        "tx": "交易",
        "add": "新增",
        "connect": "連線",
        "gotIt": "知道了",
        "error": "錯誤",
        "wallet": "錢包",
        "wallets": "錢包列表",
        "cards": "卡片",
        "later": "稍後",
        "select": "選擇",
        "show": "顯示",
        "hide": "隱藏",
        "showAll": "顯示全部",
        "hideAll": "全部隱藏",
        "done": "完成",
        "mainWallet": "主錢包",
        "walletName": "錢包名稱",
        "from": "從",
        "to": "至",
        "transaction": "交易",
        "somethingWentWrong": "出了點問題",
        "checkInternetConnection": "請檢查網路連線",
        "reload": "重新載入",
        "errorOccurred": "發生錯誤：{{error}}",
        "recent": "最近使用",
        "ok": "確定",
        "attention": "注意",
        "save": "儲存",
        "assets": "資產",
        "message": "訊息",
        "messages": "訊息",
        "airdrop": "空投",
        "myWallets": "我的錢包",
        "showMore": "顯示更多",
        "balances": "各資產餘額",
        "loading": "載入中…",
        "notFound": "找不到結果",
        "unverified": "未驗證",
        "addressBook": "通訊錄",
        "gasless": "以代幣付費",
        "address": "地址",
        "poolAddress": "質押池地址",
        "currencyChanged": "已更改貨幣",
        "required": "必填",
        "operation": "操作",
        "description": "說明",
        "openSettings": "開啟設定",
        "exchanges": "交易平台",
        "directDepositAddress": "直接儲值地址",
        "goBackTo": "返回 {{name}}",
        "viewIn": "在 {{name}} 中查看",
        "moreAbout": "了解 {{name}}"
    },
    "syncStatus": {
        "connecting": "連線中…",
        "updating": "更新中…",
        "online": "已連線"
    },
    "home": {
        "home": "首頁",
        "history": "歷史記錄",
        "browser": "瀏覽器",
        "settings": "設定"
    },
    "settings": {
        "version": "版本 {{version}}",
        "title": "更多",
        "backupKeys": "備份錢包",
        "holdersAccounts": "消費帳戶",
        "migrateOldWallets": "遷移舊錢包",
        "termsOfService": "服務條款",
        "privacyPolicy": "隱私權政策",
        "developerTools": "開發者工具",
        "spamFilter": "垃圾訊息過濾",
        "primaryCurrency": "主要貨幣",
        "experimental": "實驗性功能",
        "support": {
            "title": "客服支援",
            "telegram": "Telegram",
            "form": "客服表單",
            "holders": "銀行卡和帳戶",
            "tonhub": "Tonhub"
        },
        "telegram": "訂閱我們的 Telegram 頻道",
        "rateApp": "為 App 評分",
        "deleteAccount": "刪除帳戶",
        "theme": "主題",
        "searchEngine": "搜尋引擎",
        "deleteWallet": "刪除錢包",
        "deleteWalletWithName": "刪除錢包「{{name}}」",
        "disconnectWallet": "中斷錢包連線",
        "disconnectWalletWithName": "中斷與錢包「{{name}}」的連線",
        "language": "語言"
    },
    "walletImportSelector": {
        "description": "輸入助記詞或安全地連接 Ledger",
        "title": "匯入錢包",
        "seed": "輸入助記詞"
    },
    "ledgerOnboarding": {
        "title": "安全設定",
        "description": "連接 Ledger 前，我們會另建一個錢包，以完成安全設定。",
        "button": "建立錢包"
    },
    "theme": {
        "title": "主題",
        "light": "淺色",
        "dark": "深色",
        "system": "跟隨系統"
    },
    "wallet": {
        "sync": "正在下載錢包資料…",
        "balanceTitle": "Gram 餘額",
        "owner": "所有者",
        "mainAccount": "主帳戶",
        "actions": {
            "receive": "收款",
            "send": "傳送",
            "buy": "買入",
            "swap": "兌換",
            "deposit": "儲值",
            "payments": "付款",
            "scan": "掃描"
        },
        "empty": {
            "message": "目前沒有交易",
            "receive": "接收 GRAM",
            "description": "進行第一筆交易"
        },
        "pendingTransactions": "待處理的交易"
    },
    "transactions": {
        "title": "交易",
        "history": "歷史記錄",
        "filter": {
            "holders": "卡片",
            "ton": "錢包交易",
            "any": "全部",
            "type": "類型",
            "accounts": "消費"
        }
    },
    "tx": {
        "sending": "傳送中…",
        "sent": "已傳送",
        "received": "已收到",
        "bounced": "已退回",
        "tokenTransfer": "代幣轉帳",
        "airdrop": "空投",
        "tokenMint": "鑄造代幣",
        "failed": "失敗",
        "timeout": "已逾時",
        "batch": "批量交易"
    },
    "txPreview": {
        "sendAgain": "再次傳送",
        "blockchainFee": "網路費",
        "blockchainFeeDescription": "這筆費用也稱為 GAS，是成功處理鏈上交易所必需的。GAS 的金額取決於驗證者將交易打包進區塊所需的工作量。"
    },
    "receive": {
        "title": "收款",
        "subtitleTon": "此地址僅限透過 TON 網路接收 Gram 和代幣，否則您可能會損失資金。",
        "subtitleSolana": "此地址僅限透過 Solana 網路接收 SOL 和 SPL 代幣，否則您可能會損失資金。",
        "share": {
            "title": "我的 Tonhub 地址",
            "button": "分享詳情",
            "error": "無法分享地址，請再試一次或聯絡客服"
        },
        "holdersJettonWarning": "請僅向此地址轉入 {{symbol}}。如果傳送其他代幣，您將失去這些代幣。",
        "assets": "代幣和帳戶",
        "fromExchange": "從交易平台儲值",
        "fromAnotherWallet": "從其他錢包儲值",
        "otherCoins": "其他代幣",
        "deposit": "儲值至"
    },
    "transfer": {
        "title": "傳送",
        "titleAction": "操作",
        "confirm": "確定要繼續嗎？",
        "error": {
            "invalidAddress": "地址無效",
            "invalidAddressMessage": "請核對收款地址",
            "invalidAmount": "金額無效",
            "invalidDomain": "域名無效",
            "invalidDomainString": "長度須為 4 至 126 個字元。僅可使用拉丁字母（a-z）、數字（0-9）與連字號（-），開頭和結尾不得使用連字號。",
            "sendingToYourself": "不能向自己轉帳",
            "zeroCoins": "傳送數量不能為零",
            "zeroCoinsAlert": "您正在嘗試傳送零枚代幣",
            "notEnoughCoins": "餘額不足",
            "addressIsForTestnet": "這是測試網地址",
            "addressCantReceive": "此地址無法收款",
            "addressIsNotActive": "此錢包目前沒有交易記錄",
            "addressIsNotActiveDescription": "這表示此錢包地址尚未發起過交易",
            "invalidTransaction": "交易無效",
            "invalidTransactionMessage": "請核對交易詳情",
            "memoRequired": "請填寫備註或標籤，以免損失資金",
            "holdersMemoRequired": "備註/MEMO",
            "memoChange": "將備註或標籤改為「{{memo}}」",
            "statusUnknown": "交易狀態不明。請在重試前查看錢包交易紀錄，以免重複付款。",
            "gaslessFailed": "交易傳送失敗",
            "gaslessFailedMessage": "請再試一次或聯絡客服",
            "gaslessFailedEstimate": "無法估算費用，請稍後再試一次或聯絡客服",
            "gaslessCooldown": "每隔幾分鐘才能用代幣支付一次 Gas 費。請稍候，或改用 GRAM 支付交易費。",
            "gaslessCooldownTitle": "請等待幾分鐘再發起下一筆交易",
            "gaslessCooldownWait": "我願意等",
            "gaslessCooldownPayTon": "用 GRAM 支付 Gas 費",
            "gaslessNotEnoughFunds": "資金不足",
            "gaslessNotEnoughFundsMessage": "若以代幣支付手續費，轉帳金額加上手續費將超過餘額。請試著降低轉帳金額或聯絡客服。",
            "gaslessTryLater": "請稍後再試一次",
            "gaslessTryLaterMessage": "您可以稍後再試一次或聯絡客服",
            "gaslessNotEnoughCoins": "傳送需支付 {{fee}} 手續費，還差 {{missing}}",
            "notEnoughJettons": "{{symbol}} 不足",
            "jettonChange": "收款人僅支援接收 {{symbol}}。請更換收款人或轉帳幣種。",
            "ledgerErrorConnectionTitle": "Ledger 未連接",
            "ledgerErrorConnectionMessage": "請連接 Ledger 後再試一次",
            "notEnoughGasTitle": "GRAM 不足以支付 Gas 費",
            "notEnoughGasMessage": "請向錢包儲值 GRAM（至少還需 {{diff}} GRAM），然後再試一次"
        },
        "changeJetton": "切換到 {{symbol}}",
        "sendAll": "最大值",
        "scanQR": "掃描 QR 碼",
        "sendTo": "傳送至",
        "fee": "鏈上手續費：{{fee}}",
        "feeEmpty": "費用將在稍後計算",
        "feeTitle": "鏈上手續費",
        "feeTotalTitle": "鏈上手續費總額",
        "purpose": "交易用途",
        "comment": "訊息（選填）",
        "commentDescription": "鏈上所有人都能看到這則訊息",
        "commentRequired": "傳送前請核對備註或標籤",
        "commentLabel": "訊息",
        "checkComment": "傳送前請核對",
        "confirmTitle": "確認交易",
        "confirmManyTitle": "確認 {{count}} 筆交易",
        "unknown": "未知操作",
        "moreDetails": "更多詳情",
        "gasFee": "Gas 費",
        "contact": "您的聯絡人",
        "firstTime": "首次傳送",
        "requestsToSign": "{{app}} 請求您簽名",
        "smartContract": "智慧合約操作",
        "txsSummary": "合計",
        "txsTotal": "總金額",
        "gasDetails": "Gas 詳情",
        "jettonGas": "傳送代幣所需的 Gas",
        "unusualJettonsGas": "Gas 費高於平時",
        "unusualJettonsGasTitle": "傳送代幣的手續費為 {{amount}} GRAM",
        "unusualJettonsGasMessage": "代幣交易的手續費（Gas）高於平時",
        "addressNotActive": "此錢包沒有轉出記錄",
        "wrongJettonTitle": "代幣錯誤",
        "wrongJettonMessage": "您正在嘗試傳送未持有的代幣",
        "notEnoughJettonsTitle": "代幣不足",
        "notEnoughJettonsMessage": "傳送數量超過您持有的代幣數量",
        "aboutFees": "關於手續費",
        "aboutFeesDescription": "鏈上交易手續費取決於網路壅塞程度、交易大小、Gas 價格和區塊鏈設定等因素。需要處理的交易越多，或交易（訊息或備註）越大，手續費就越高。",
        "gaslessTransferSwitch": "用 {{symbol}} 支付 Gas 費",
        "solana": {
            "error": {
                "title": "Solana 交易錯誤",
                "networkRequestFailed": "網路錯誤，請稍後再試一次或聯絡客服",
                "connectionTimeout": "連線逾時，請稍後再試或聯絡客服",
                "connectionRefused": "連線遭拒，請稍後再試或聯絡客服",
                "connectionReset": "連線已重設，請稍後再試或聯絡客服",
                "insufficientLamports": "SOL 餘額不足",
                "insufficientLamportsWithAmount": "SOL 餘額不足，還需 {{amount}}",
                "insufficientTokenFunds": "代幣餘額不足",
                "rateLimited": "目前請求較多，請稍後再試一次或聯絡客服",
                "signingFailed": "交易簽名失敗",
                "insufficientFundsForRentTitle": "餘額低於最低要求",
                "insufficientFundsForRent": "SOL 不足，無法向 {{address}} 傳送。預計最低餘額：{{amount}}",
                "blockhashExpired": "交易已過期，請再試一次",
                "accountNotFound": "找不到收款帳戶",
                "accountNotInitialized": "收款帳戶尚未在鏈上初始化",
                "insufficientFundsForFee": "SOL 不足以支付交易費",
                "customProgramError": "程序錯誤（代碼：{{code}}）",
                "transactionTooLarge": "交易過大",
                "duplicateTransaction": "此交易已處理完畢",
                "simulationFailed": "交易模擬失敗",
                "unknownError": "發生不明錯誤"
            }
        }
    },
    "auth": {
        "phoneVerify": "驗證手機號碼",
        "phoneNumber": "手機號碼",
        "phoneTitle": "您的號碼",
        "phoneSubtitle": "我們將傳送驗證碼，\n以驗證您的手機號碼。",
        "codeTitle": "輸入驗證碼",
        "codeSubtitle": "驗證碼已傳送至 ",
        "codeHint": "驗證碼",
        "title": "登入 {{name}}",
        "message": "要求連結您的錢包帳戶 {{wallet}}",
        "hint": "不會將任何資金轉給此 App，也不會授予它動用您代幣的權限。",
        "action": "允許",
        "expired": "此身分驗證請求已過期",
        "failed": "身分驗證失敗",
        "completed": "此身分驗證請求已完成",
        "authorized": "授權請求已獲批准",
        "authorizedDescription": "現在可以返回 App 了。",
        "noExtensions": "目前沒有擴充功能",
        "noApps": "尚未連結任何 App",
        "name": "已連結的 App",
        "yourWallet": "您的錢包",
        "revoke": {
            "title": "確定要撤銷存取權限嗎？",
            "message": "這會解除錢包與 App 的連結。您隨時可以嘗試重新連結。",
            "action": "撤銷"
        },
        "apps": {
            "title": "受信任的 App",
            "delete": {
                "title": "刪除此擴充功能？",
                "message": "這會解除錢包與擴充功能的連結。您隨時可以嘗試重新連結。"
            },
            "description": "您授權的 App 和擴充功能會顯示在這裡。您隨時可以撤銷其存取權限。",
            "installExtension": "安裝並開啟此 App 的擴充功能",
            "moreWallets": "更多錢包（{{count}}）",
            "connectionSecureDescription": "不會將任何資金轉給此 App，也不會授予它動用您代幣的權限",
            "invalidManifest": "App 資訊清單錯誤",
            "invalidManifestDescription": "此 App 無法連結您的錢包。請聯絡該 App 的客服團隊。",
            "authorized": "{{name}} 已連結您的錢包"
        },
        "consent": "點選「繼續」即表示您接受我們的"
    },
    "install": {
        "title": "連線要求",
        "message": "<strong>{{name}}</strong> 想連結您的帳戶",
        "action": "安裝"
    },
    "sign": {
        "title": "簽名要求",
        "message": "要求簽署訊息",
        "hint": "不會向此應用程式轉帳，也不會授予它存取您代幣的權限。",
        "action": "簽名",
        "binary": "含二進位酬載的訊息",
        "binaryData": "二進位資料",
        "cellSchema": "Cell 結構",
        "cellData": "Cell 資料"
    },
    "migrate": {
        "title": "遷移舊錢包",
        "subtitle": "如果您使用的是舊版錢包，可以自動轉移舊地址中的全部資金。",
        "inProgress": "正在遷移舊錢包…",
        "transfer": "正在從 {{address}} 轉出代幣",
        "check": "正在檢查地址 {{address}}",
        "keyStoreTitle": "切換到新的安全保護方式",
        "keyStoreSubtitle": "為了持續保障金鑰安全，我們更新了保護金鑰的方式。請授權我們將金鑰移到新的安全儲存空間。",
        "failed": "遷移失敗"
    },
    "qr": {
        "title": "請將相機對準 QR 碼",
        "requestingPermission": "正在請求相機權限…",
        "noPermission": "允許取用相機以掃描 QR 碼",
        "requestPermission": "開啟設定",
        "failedToReadFromImage": "無法辨識圖片中的 QR 碼",
        "galleryPermissionTitle": "需要權限",
        "galleryPermissionMessage": "請允許 App 存取相簿，才能掃描照片裡的 QR 碼"
    },
    "products": {
        "addNew": "新增產品",
        "tonConnect": {
            "errors": {
                "connection": "連線錯誤",
                "invalidKey": "dApp 金鑰無效",
                "invalidSession": "會話無效",
                "invalidTestnetFlag": "網路無效",
                "alreadyCompleted": "請求已完成",
                "unknown": "未知錯誤，請再試一次或聯絡客服"
            },
            "successAuth": "已連線"
        },
        "savings": "儲蓄",
        "accounts": "代幣",
        "services": "擴充功能",
        "oldWallets": {
            "title": "舊錢包",
            "subtitle": "點選遷移舊錢包"
        },
        "transactionRequest": {
            "title": "已收到交易請求",
            "subtitle": "點選查看請求",
            "groupTitle": "交易請求",
            "wrongNetwork": "網路不正確",
            "wrongFrom": "傳送方不正確",
            "invalidFrom": "傳送方地址無效",
            "noConnection": "App 尚未連線",
            "expired": "請求已過期",
            "invalidRequest": "請求無效",
            "failedToReport": "交易已送出，但 Tonhub 未能通知 App。",
            "failedToReportCanceled": "Tonhub 未能將結果通知 App。"
        },
        "signatureRequest": {
            "title": "已收到簽名請求",
            "subtitle": "點選查看請求"
        },
        "staking": {
            "stakedUsde": "已質押的 USDe",
            "earnings": "收益",
            "title": "Gram（原 TON）質押",
            "usdeTitle": "USDe 質押",
            "balance": "質押餘額",
            "subtitle": {
                "join": "使用 {{tokenName}}，收益率最高可達 {{apy}}%",
                "joined": "收益率最高可達 {{apy}}%",
                "rewards": "預估利息",
                "apy": "存款 APY 約為 13.3",
                "devPromo": "增加您的測試幣"
            },
            "pools": {
                "title": "質押池",
                "active": "活躍",
                "best": "最佳",
                "alternatives": "備選",
                "private": "私人質押池",
                "restrictedTitle": "質押池存取受限",
                "restrictedMessage": "此質押池僅限 Whales Club 會員使用",
                "viewClub": "查看 Whales Club",
                "nominators": "提名人",
                "nominatorsDescription": "面向所有人",
                "club": "俱樂部",
                "clubDescription": "僅限 Whales Club 會員",
                "team": "團隊",
                "teamDescription": "面向 Ton Whales 團隊成員和排名前 15 的 Whales Club 會員",
                "joinClub": "加入",
                "joinTeam": "加入",
                "clubBanner": "加入我們的俱樂部",
                "clubBannerLearnMore": "了解我們的俱樂部",
                "clubBannerDescription": "面向我們的 Whales Club 會員",
                "teamBanner": "加入我們的團隊",
                "teamBannerLearnMore": "了解我們的團隊",
                "teamBannerDescription": "面向我們的團隊以及排名前 15 的 Whales Club 會員",
                "epnPartners": "ePN 合作夥伴",
                "epnPartnersDescription": "加入超過 200,000 名網站管理員的行列",
                "moreAboutEPN": "詳情",
                "lockups": "鎖倉池",
                "lockupsDescription": "在 TON 上鎖倉金額較大的使用者可獲得額外收益",
                "tonkeeper": "Tonkeeper",
                "tonkeeperDescription": "簡單易用的 TON 行動錢包",
                "liquid": "流動性質押",
                "liquidDescription": "質押 GRAM，換取 wsTON 代幣",
                "rateTitle": "兌換率",
                "liquidUsde": "USDe 流動性質押",
                "liquidUsdeDescription": "質押 USDe，換取 tsUSDe 代幣",
                "ethenaPoints": "取得更多獎勵",
                "ethenaPointsDescription": "完成驗證以提高質押獎勵"
            },
            "transfer": {
                "stakingWarning": "您可以隨時開始新的質押或追加任意金額。請注意，最低金額為 {{minAmount}}",
                "depositStakeTitle": "質押",
                "depositStakeConfirmTitle": "確認質押",
                "withdrawStakeTitle": "提取申請",
                "withdrawStakeConfirmTitle": "確認提取",
                "topUpTitle": "追加資金",
                "topUpConfirmTitle": "確認追加資金",
                "notEnoughStaked": "質押的代幣數量不足",
                "confirmWithdraw": "申請提取",
                "confirmWithdrawReady": "立即提取",
                "restrictedTitle": "此質押池僅限特定使用者使用",
                "restrictedMessage": "如果您的錢包地址不在許可名單中，資金將不會參與質押，而是保留在池內餘額中，等待提取。",
                "notEnoughCoinsFee": "錢包中的 GRAM 不足以支付手續費。請注意，主餘額必須超過 {{amount}} GRAM，質押餘額不計入其中。",
                "notEnoughCoins": "錢包餘額不足，無法追加質押資金",
                "ledgerSignText": "質押：{{action}}"
            },
            "nextCycle": "下一週期",
            "cycleNote": "所有交易將在週期結束後生效",
            "cycleNoteWithdraw": "您的申請將在週期結束後執行。屆時需要再次確認提取。",
            "buttonTitle": "質押",
            "balanceTitle": "質押餘額",
            "actions": {
                "deposit": "存入",
                "top_up": "追加資金",
                "withdraw": "提取",
                "calc": "計算",
                "swap": "即時兌換"
            },
            "join": {
                "title": "成為 TON 驗證者",
                "message": "質押有益於整個 TON 生態系統。您可以幫助維護網路安全，同時獲得獎勵。",
                "buttonTitle": "開始賺取收益",
                "moreAbout": "了解 Ton Whales 質押池",
                "earn": "收益率最高可達",
                "onYourTons": "（質押 GRAM）",
                "apy": "13.3%",
                "yearly": "年化收益率",
                "cycle": "每 36 小時獲得一次質押獎勵",
                "ownership": "您質押的 GRAM 仍歸您所有",
                "withdraw": "可隨時提取或追加資金",
                "successTitle": "已質押 {{amount}} GRAM",
                "successEtimation": "預計年收益為 {{amount}} GRAM （${{price}}）。",
                "successNote": "您質押的 GRAM 將在下一週期開始時生效。"
            },
            "pool": {
                "balance": "質押總額",
                "members": "提名人",
                "profitability": "收益率"
            },
            "empty": {
                "message": "目前沒有交易"
            },
            "pending": "待處理",
            "withdrawStatus": {
                "pending": "提取待處理",
                "ready": "可以提取",
                "withdrawNow": "點選立即提取"
            },
            "depositStatus": {
                "pending": "存入待處理"
            },
            "withdraw": "提取",
            "sync": "正在下載質押資料…",
            "unstake": {
                "title": "確定要申請提取嗎？",
                "message": "請注意，申請提取時，所有待處理的存款也會一併退回。"
            },
            "unstakeLiquid": {
                "title": "提取您的 wsTON",
                "message": "您可以在週期結束後直接提取資金，也可以立即將 wsTON 兌換為 GRAM。兌換平台： "
            },
            "unstakeLiquidUsde": {
                "title": "提取您的 tsUSDe",
                "message": "鎖定期結束後（首次申請解除質押的 7 天後），您可以直接提取資金，也可以立即將 tsUSDe 兌換為 USDe。兌換平台： "
            },
            "learnMore": "詳情",
            "moreInfo": "更多資訊",
            "calc": {
                "yearly": "年度獎勵",
                "monthly": "每月獎勵",
                "daily": "每日獎勵",
                "note": "計算時已計入所有費用",
                "text": "收益計算器",
                "yearlyTopUp": "追加資金後的收益",
                "yearlyTotal": "全年獎勵總額",
                "yearlyCurrent": "目前收益（按年計算）",
                "topUpTitle": "您的年度獎勵",
                "goToTopUp": "前往追加資金"
            },
            "info": {
                "rate": "最高可達 13.3%",
                "rateTitle": "年化收益率",
                "frequency": "每 36 小時",
                "frequencyTitle": "獎勵發放頻率",
                "minDeposit": "最低存入金額",
                "poolFee": "3.3%",
                "poolFeeTitle": "質押池手續費",
                "depositFee": "存入手續費",
                "withdrawFee": "提取手續費",
                "withdrawRequestFee": "申請提取手續費",
                "withdrawCompleteFee": "申請完成提取的手續費",
                "depositFeeDescription": "存入 GRAM 的手續費。未使用的部分將退回您的錢包。",
                "withdrawFeeDescription": "為支付提取操作費用需要轉入的 GRAM 金額。未使用的部分將退回您的錢包餘額。",
                "withdrawCompleteDescription": "為支付完成提取所需的操作費用而轉入的 GRAM 金額。未使用的部分將退回您的錢包餘額。",
                "blockchainFee": "鏈上手續費",
                "cooldownTitle": "簡化期",
                "cooldownActive": "進行中",
                "cooldownInactive": "未生效",
                "cooldownDescription": "在此期間，所有交易均立即生效",
                "cooldownAlert": "每個質押週期開始時都會進入簡化期。在此期間，提取和追加資金均可即時完成，無需等到週期結束。提取時無需傳送第二筆交易，因此手續費減半。如果兩個質押池均處於簡化期，您可以在兩者之間轉移資金，而不會損失本週期的收益。",
                "lockedAlert": "質押週期內，提取和存入操作均處於待處理狀態。所有交易將在週期結束後生效。"
            },
            "minAmountWarning": "最低金額為 {{minAmount}} GRAM",
            "tryAgainLater": "請稍後再試一次",
            "banner": {
                "estimatedEarnings": "您的預計年收益將減少 {{amount}} GRAM ({{price}})",
                "estimatedEarningsDev": "您的預計年收益將減少",
                "message": "確定要解除質押嗎？"
            },
            "activePools": "活躍質押池",
            "analytics": {
                "operations": "操作",
                "operationsDescription": "追加和提取資金",
                "analyticsTitle": "資料分析",
                "analyticsSubtitle": "總收益",
                "labels": {
                    "week": "1 週",
                    "month": "1 個月",
                    "year": "1 年",
                    "allTime": "全部"
                }
            }
        },
        "holders": {
            "title": "銀行帳戶",
            "loadingLongerTitle": "連線發生問題",
            "loadingLonger": "請檢查網路連線並重新載入頁面。若問題仍未解決，請聯絡客服。",
            "accounts": {
                "title": "支出",
                "prepaidTitle": "預付卡",
                "account": "帳戶",
                "basicAccount": "消費帳戶",
                "proAccount": "專業帳戶",
                "noCards": "目前沒有卡片",
                "prepaidCard": "Tonhub 預付卡 *{{lastFourDigits}}",
                "prepaidCardDescription": "適合日常使用、可重複儲值的卡片",
                "hiddenCards": "已隱藏的卡片",
                "hiddenAccounts": "已隱藏的帳戶",
                "primaryName": "主帳戶",
                "paymentName": "消費帳戶 {{accountIndex}}",
                "vestingName": "信託帳戶 {{accountIndex}}",
                "vestingPrimaryName": "信託帳戶",
                "topUp": "為帳戶儲值",
                "addNew": "新增帳戶",
                "network": "{{networkName}} 網路"
            },
            "physicalCard": {
                "supportMessage": "您好，我想咨詢 Holders 實體卡的配送情況。"
            },
            "pageTitles": {
                "general": "Tonhub 卡",
                "card": "Tonhub 卡",
                "cardDetails": "卡片詳情",
                "cardCredentials": "卡片詳情",
                "cardLimits": "卡號 {{cardNumber}} 的限額",
                "cardLimitsDefault": "卡片限額",
                "cardDeposit": "儲值 GRAM",
                "transfer": "轉帳",
                "cardSmartContract": "卡片智慧合約",
                "setUpCard": "設定卡片",
                "pin": "更改 PIN 碼"
            },
            "card": {
                "card": "卡片",
                "cards": "Holders 卡",
                "title": "Tonhub 卡 {{cardNumber}}",
                "defaultSubtitle": "隨時隨地刷卡使用 USDT 或 GRAM 付款",
                "defaultTitle": "Tonhub 卡",
                "eurSubtitle": "Tonhub EUR",
                "type": {
                    "physical": "實體卡",
                    "virtual": "虛擬卡"
                },
                "notifications": {
                    "type": {
                        "card_ready": "卡片已啟用",
                        "deposit": "卡片儲值",
                        "charge": "付款",
                        "charge_failed": "付款",
                        "limits_change": {
                            "pending": "正在更改限額",
                            "completed": "限額已更改"
                        },
                        "card_withdraw": "轉入錢包",
                        "contract_closed": "合約已關閉",
                        "card_block": "卡片已鎖定",
                        "card_freeze": "卡片已凍結",
                        "card_unfreeze": "卡片已解凍",
                        "card_paid": "發行銀行卡"
                    },
                    "category": {
                        "deposit": "儲值",
                        "card_withdraw": "轉帳",
                        "charge": "消費",
                        "charge_failed": "消費",
                        "other": "其他"
                    },
                    "status": {
                        "charge_failed": {
                            "limit": {
                                "onetime": "失敗（超出單筆限額）",
                                "daily": "失敗（超出每日限額）",
                                "monthly": "失敗（超出每月限額）"
                            },
                            "failed": "失敗"
                        },
                        "completed": "已完成"
                    }
                }
            },
            "confirm": {
                "title": "確定要關閉此頁面嗎？",
                "message": "此操作將放棄您的所有更改"
            },
            "enroll": {
                "poweredBy": "以 TON 為基礎，由 Holders 提供支援",
                "description_1": "只有您能管理該智慧合約",
                "description_2": "只有您能動用自己的資金",
                "description_3": "資金真正屬於您",
                "moreInfo": "深入瞭解 Holders",
                "buttonSub": "身分驗證（KYC）和發卡約需 5 分鐘",
                "failed": {
                    "title": "授權失敗",
                    "noAppData": "缺少 App 資料",
                    "noDomainKey": "缺少域名金鑰",
                    "createDomainKey": "建立域名金鑰時",
                    "fetchToken": "取得令牌時",
                    "createSignature": "生成簽名時"
                },
                "ledger": {
                    "confirmTitle": "使用 Ledger 繼續",
                    "confirmMessage": "簽署授權並確認錢包地址"
                }
            },
            "otpBanner": {
                "title": "新的付款請求",
                "accept": "接受",
                "decline": "拒絕",
                "expired": "已過期"
            },
            "banner": {
                "fewMore": "只差幾步即可完成",
                "ready": "驗證完成！您的卡已可使用。",
                "readyAction": "立即取得",
                "emailAction": "驗證郵箱",
                "kycAction": "驗證身分",
                "failedAction": "驗證失敗",
                "dogsTitle": "現已支援 DOGS",
                "dogsSubtitle": "輕鬆使用 DOGS 為卡片儲值"
            },
            "dogsbanner": {
                "subtitle": "使用 DOGS 定制卡片，在全球付款並享受更多功能。",
                "action": "定制您的卡片"
            },
            "transaction": {
                "type": {
                    "cardReady": "卡片已啟用",
                    "accountReady": "帳戶已啟用",
                    "deposit": "帳戶儲值",
                    "prepaidTopUp": "預付卡儲值",
                    "payment": "付款",
                    "decline": "已拒絕",
                    "refund": "退款",
                    "limitsChanging": "正在更改限額",
                    "limitsChanged": "限額已更改",
                    "cardWithdraw": "轉入錢包",
                    "contractClosed": "合約已關閉",
                    "cardBlock": "卡片已鎖定",
                    "cardFreeze": "卡片已凍結",
                    "cardUnfreeze": "卡片已解凍",
                    "cardPaid": "發行銀行卡",
                    "unknown": "未知"
                },
                "rejectReason": {
                    "approve": "不適用",
                    "generic": "似乎出了點問題。請再試一次，如果問題仍然存在，請聯絡客服。",
                    "fraud_or_ban": "似乎出了點問題。請再試一次，如果問題仍然存在，請聯絡客服。",
                    "not_able_to_trace_back_to_original_transaction": "似乎出了點問題。請再試一次，如果問題仍然存在，請聯絡客服。",
                    "do_not_honour": "無法為此特約商店處理該操作",
                    "card_not_effective": "交易遭拒，因為您的卡已鎖定。請在行動應用程式中解鎖卡片或聯絡客服後再繼續。",
                    "expired_card": "您的卡已過期，請在行動應用程式中申請新卡。",
                    "incorrect_pin": "您的 PIN 碼可能有誤。請核對後再試一次。如果問題仍然存在，請聯絡客服。",
                    "cvc2_or_cvv2_incorrect": "CVV 不正確。請核對卡背面的三位安全碼後再試一次。",
                    "incorrect_expiry_date": "您輸入的有效期不正確。請在卡片或行動應用程式中核對有效期後再試一次。",
                    "invalid_card_number": "您輸入的卡號不正確。請在卡片或行動應用程式中核對卡號後再試一次。",
                    "blocked_merchant_country_code": "您的卡無法在這個國家使用。",
                    "insufficient_funds": "帳戶餘額不足，無法完成此交易。請儲值後再試一次。",
                    "exceeds_contactless_payments_daily_limit": "交易因超出每日消費限額而被拒絕。請聯絡客服或明天再試一次。",
                    "exceeds_contactless_payments_monthly_limit": "交易因超出每月消費限額而被拒絕。請聯絡客服或稍後再試一次。",
                    "exceeds_contactless_payments_transaction_limit": "交易因超出單筆金額上限而被拒絕。請聯絡客服。",
                    "exceeds_contactless_payments_weekly_limit": "交易因超出每週消費限額而被拒絕。請聯絡客服或稍後再試一次。",
                    "exceeds_daily_overall_limit": "交易因超出此卡的每日消費限額而被拒絕。請聯絡客服或明天再試一次。",
                    "exceeds_internet_purchase_payments_daily_limit": "交易因超出每日線上交易限額而被拒絕。請聯絡客服或明天再試一次。",
                    "exceeds_internet_purchase_payments_monthly_limit": "交易因超出每月線上交易限額而被拒絕。請聯絡客服或稍後再試一次。",
                    "exceeds_internet_purchase_payments_transaction_limit": "交易因超出單筆金額上限而被拒絕。請聯絡客服。",
                    "exceeds_internet_purchase_payments_weekly_limit": "交易因超出每週線上交易限額而被拒絕。請聯絡客服或稍後再試一次。",
                    "exceeds_monthly_overall_limit": "交易因超出此卡的每月消費限額而被拒絕。請聯絡客服或稍後再試一次。",
                    "exceeds_purchases_daily_limit": "交易因超出此卡的每日消費限額而被拒絕。請聯絡客服或明天再試一次。",
                    "exceeds_purchases_monthly_limit": "交易因超出此卡的每月消費限額而被拒絕。請聯絡客服或稍後再試一次。",
                    "exceeds_purchases_transaction_limit": "交易因超出單筆金額上限而被拒絕。請聯絡客服。",
                    "exceeds_purchases_weekly_limit": "交易因超出此卡的每週消費限額而被拒絕。請聯絡客服或稍後再試一次。",
                    "exceeds_settlement_risk_limit": "交易金額超過單筆上限，交易已遭拒絕。請聯絡客服尋求協助。",
                    "exceeds_weekly_overall_limit": "交易因超出此卡的每週消費限額而被拒絕。請聯絡客服或稍後再試一次。",
                    "exceeds_withdrawal_amount_limit": "交易因超出此卡的提款限額而被拒絕。請聯絡客服。",
                    "exceeds_withdrawal_maximum_limit": "交易因超出此卡的提款限額而被拒絕。請聯絡客服。",
                    "exceeds_withdrawal_minimum_limit": "交易金額有誤",
                    "exceeds_withdrawals_daily_limit": "交易因超出此卡的每日提款限額而被拒絕。請聯絡客服或明天再試一次。",
                    "exceeds_withdrawals_monthly_limit": "交易因超出此卡的每月提款限額而被拒絕。請聯絡客服或稍後再試一次。",
                    "exceeds_withdrawals_transaction_limit": "交易金額超過此卡的提款限額，交易已遭拒絕。請聯絡客服或明天再試。",
                    "exceeds_withdrawals_weekly_limit": "交易因超出此卡的每週提款限額而被拒絕。請聯絡客服或稍後再試一次。",
                    "transaction_not_permitted_to_card_holder": "不支援此類交易，請聯絡特約商店。",
                    "blocked_merchant_category_code": "無法為此特約商店處理該操作",
                    "blocked_merchant_id": "無法為此特約商店處理該操作",
                    "blocked_merchant_name": "無法為此特約商店處理該操作",
                    "blocked_terminal_id": "似乎出了點問題。請再試一次，如果問題仍然存在，請聯絡客服。",
                    "no_card_record": "似乎出了點問題。請再試一次，如果問題仍然存在，請聯絡客服。",
                    "suspected_fraud": "似乎出了點問題。請再試一次，如果問題仍然存在，請聯絡客服。",
                    "token_not_effective": "似乎出了點問題。請再試一次，如果問題仍然存在，請聯絡客服。",
                    "client_system_malfunction": "似乎出了點問題。請再試一次，如果問題仍然存在，請聯絡客服。",
                    "system_malfunction": "似乎出了點問題。請再試一次，如果問題仍然存在，請聯絡客服。",
                    "contactless_payments_switched_off": "交易遭拒，因為這張卡已關閉感應付款功能。請聯絡客服。",
                    "internet_purchase_payments_switched_off": "交易遭拒，因為您的卡已關閉線上購物功能。請聯絡客服。",
                    "withdrawals_switched_off": "交易遭拒，因為您的卡已關閉提領現金功能。請聯絡客服。",
                    "purchases_switched_off": "交易遭拒，因為您的卡已關閉消費功能。請聯絡客服。",
                    "advice_acknowledged_no_financial_liability_accepted": "無法為此特約商店處理該操作",
                    "merchant_without_3ds": "無法為此特約商店處理該操作"
                },
                "to": {
                    "single": "至",
                    "prepaidCard": "轉入預付卡",
                    "wallet": "轉入錢包",
                    "account": "轉入帳戶"
                },
                "from": {
                    "single": "從",
                    "prepaidCard": "從預付卡轉出",
                    "wallet": "從錢包轉出",
                    "account": "從帳戶轉出"
                },
                "category": {
                    "transfers": "提領",
                    "purchase": "消費",
                    "cash": "提領現金",
                    "other": "其他",
                    "deposit": "儲值"
                },
                "status": {
                    "failed": "失敗",
                    "overOnetimeFailed": "失敗（超出單筆限額）",
                    "overDailyFailed": "失敗（超出每日限額）",
                    "overMonthlyFailed": "失敗（超出每月限額）",
                    "complete": "已完成"
                },
                "statsBlock": {
                    "title": "交易",
                    "description": "{{month}}的支出",
                    "spent": "已支出",
                    "in": "{{month}}期間"
                },
                "list": {
                    "emptyText": "目前沒有交易"
                },
                "single": {
                    "report": "回報問題"
                },
                "pendingPopover": {
                    "title": "待處理的交易",
                    "cancelButtonText": "查看交易詳情",
                    "text": "正在進行鏈上驗證，可能需要幾分鐘。"
                }
            },
            "noDirectDeposit": {
                "warningTitle": "不支援直接儲值",
                "alertTitle": "我們更新了合約",
                "alertDescription": "請建立新帳戶，並將所有資金和卡片轉入新帳戶。新帳戶更安全，且支援直接儲值。",
                "buttonTitle": "建立新帳戶"
            },
            "dogsInvite": {
                "title": "開始使用您的 DOGS 卡",
                "subtitle": "您可以在這裡申辦 DOGS 卡，直接用 DOGS 儲值。設定快速，儲值方便，一次搞定。"
            }
        }
    },
    "welcome": {
        "title": "Tonhub",
        "titleDev": "Ton Sandbox 錢包",
        "subtitle": "簡單安全的 TON 錢包",
        "subtitleDev": "開發者錢包",
        "createWallet": "建立新錢包",
        "importWallet": "我已有錢包",
        "slogan": "全新的 Tonhub",
        "sloganDev": "這裡是 Ton Sandbox",
        "slide_1": {
            "title": "安全防護",
            "subtitle": "可靠的智慧合約，配合密碼使用 Touch ID 或 Face ID，所有交易均在去中心化區塊鏈上完成。"
        },
        "slide_2": {
            "title": "還有一張很酷的加密貨幣卡",
            "subtitle": "立即申辦卡片，幾分鐘內即可完成內部轉帳和購物。\n盡享獨一無二的 Tonhub 卡體驗"
        },
        "slide_3": {
            "title": "快速",
            "subtitle": "得益於 TON 獨特的架構，交易只需幾秒鐘即可完成。"
        }
    },
    "legal": {
        "title": "法律條款",
        "subtitle": "我已閱讀並接受",
        "create": "建立備份",
        "createSubtitle": "請妥善保管助記詞，切勿與任何人分享。若裝置遺失，這是您重新存取錢包的唯一方式。",
        "privacyPolicy": "隱私權政策",
        "termsOfService": "服務條款"
    },
    "create": {
        "addNew": "建立新錢包",
        "inProgress": "建立中…",
        "backupTitle": "您的助記詞",
        "backupSubtitle": "請按原順序寫下這 24 個單字，存放在隱秘的地方。",
        "okSaved": "我已儲存",
        "copy": "複製到剪貼簿"
    },
    "import": {
        "title": "輸入助記詞",
        "subtitle": "請輸入建立錢包時記下的 24 個助記詞，以復原錢包存取權限。",
        "fullSeedPlaceholder": "輸入 24 個助記詞",
        "fullSeedPaste": "也可以貼上完整的助記詞，用空格分隔各單字"
    },
    "secure": {
        "title": "保護您的錢包",
        "titleUnprotected": "您的裝置未受保護",
        "subtitle": "您可以使用生物辨識，幫助確保只有您本人能授權轉帳。",
        "subtitleUnprotected": "強烈建議您啟用裝置密碼，以保護您的資產。",
        "subtitleNoBiometrics": "強烈建議您在裝置上啟用生物辨識，以保護您的資產。生物辨識有助於確保只有您本人能授權轉帳。",
        "messageNoBiometrics": "強烈建議您在裝置上啟用生物辨識，以保護您的資產。",
        "protectFaceID": "啟用 Face ID",
        "protectTouchID": "啟用 Touch ID",
        "protectBiometrics": "啟用生物辨識",
        "protectPasscode": "啟用裝置密碼",
        "upgradeTitle": "需要升級",
        "upgradeMessage": "請允許 App 存取錢包金鑰以完成升級。升級期間不會移轉任何資金。請確認您已備份金鑰。",
        "allowUpgrade": "允許升級",
        "backup": "備份助記詞",
        "onLaterTitle": "稍後設定",
        "onLaterMessage": "您可以稍後在設定中開啟保護",
        "onLaterButton": "稍後設定",
        "onBiometricsError": "生物辨識驗證出錯",
        "lockAppWithAuth": "登入 App 時驗證身分",
        "methodPasscode": "密碼",
        "passcodeSetupDescription": "設定 PIN 碼有助於防止他人擅自存取您的錢包"
    },
    "backup": {
        "title": "您的助記詞",
        "subtitle": "請按以下順序寫下這 24 個單字，存放在隱秘、安全的地方。"
    },
    "backupIntro": {
        "title": "備份您的錢包",
        "subtitle": "確定已儲存好您的 24 個助記詞嗎？",
        "saved": "是的，已儲存",
        "goToBackup": "還沒有，去備份"
    },
    "errors": {
        "incorrectWords": {
            "title": "助記詞有誤",
            "message": "您輸入的助記詞有誤，請仔細核對後再試一次。"
        },
        "secureStorageError": {
            "title": "安全儲存出錯",
            "message": "無法儲存資料。"
        },
        "title": "出錯了",
        "invalidNumber": "數字無效。請檢查輸入內容後再試一次。",
        "codeTooManyAttempts": "嘗試次數過多，請在 15 分鐘後再試一次。",
        "codeInvalid": "驗證碼無效，請核對後再試一次。",
        "unknown": "發生不明錯誤，暫時無法確定原因。請嘗試關閉後重新開啟。"
    },
    "confirm": {
        "logout": {
            "title": "確定要中斷錢包與此應用程式的連線，並從應用程式中刪除您的所有資料嗎？",
            "selectedWalletMessage": "只會從此裝置移除這個錢包。中斷連線前，請確認已備份此錢包的助記詞。",
            "message": "此裝置上的所有帳戶都將被刪除。繼續前，請確認您已備份 24 個助記詞。"
        },
        "changeCurrency": "將主要貨幣更改為 {{currency}}"
    },
    "neocrypto": {
        "buttonTitle": "買入",
        "alert": {
            "title": "付款流程",
            "message": "填寫必填欄位 -> 選擇加密貨幣，填入錢包地址和購買金額 -> 前往結帳 -> 正確填寫帳單資訊。我們的合作夥伴會安全地處理您的信用卡付款 -> 完成購買。無需註冊帳戶！"
        },
        "title": "使用信用卡以 USD、EUR 或 RUB 購買 GRAM",
        "description": "您將跳轉到 Neocrypto。支付相關服務由 Neocrypto 提供，該平台獨立營運，歸第三方所有。\n\n使用服務前，請先閱讀並同意 Neocrypto 的服務條款。",
        "doNotShow": "使用 Neocrypto 時不再顯示",
        "termsAndPrivacy": "我已閱讀並同意 ",
        "confirm": {
            "title": "確定要關閉此表單嗎？",
            "message": "此操作將放棄您的所有更改"
        }
    },
    "known": {
        "deposit": "存入",
        "depositOk": "存款已受理",
        "withdraw": "申請提取 {{coins}} GRAM",
        "withdrawAll": "申請提取全部代幣",
        "withdrawLiquid": "提取",
        "withdrawCompleted": "提取已完成",
        "withdrawRequested": "已申請提取",
        "upgrade": "將代碼升級至 {{hash}}",
        "upgradeOk": "升級完成",
        "cashback": "Tokenback",
        "tokenSent": "代幣已傳送",
        "tokenReceived": "已收到代幣",
        "holders": {
            "topUpTitle": "儲值金額",
            "accountTopUp": "儲值 {{amount}} GRAM",
            "accountJettonTopUp": "帳戶儲值",
            "limitsChange": "更改限額",
            "limitsTitle": "限額",
            "limitsOneTime": "每筆",
            "limitsDaily": "每天",
            "limitsMonthly": "每月",
            "accountLimitsChange": "更改限額"
        }
    },
    "jetton": {
        "token": "代幣",
        "productButtonTitle": "代幣",
        "productButtonSubtitle": "{{jettonName}} 和其他 {{count}} 種代幣",
        "hidden": "已隱藏的代幣",
        "liquidPoolDescriptionDedust": "DeDust DEX 上 {{name0}}/{{name1}} 的流動性",
        "liquidPoolDescriptionStonFi": "STON.fi DEX 上 {{name0}}/{{name1}} 的流動性",
        "emptyBalance": "餘額為零",
        "jettonsNotFound": "找不到代幣"
    },
    "connections": {
        "extensions": "擴充功能",
        "connections": "連線"
    },
    "accounts": {
        "active": "已啟用",
        "noActive": "沒有已啟用的帳戶",
        "disabled": "已隱藏",
        "alertActive": "啟用 {{symbol}}",
        "alertDisabled": "隱藏 {{symbol}}",
        "description": "長按首頁上的帳戶按鈕，或在此選單中點選該帳戶，即可在首頁顯示或隱藏這個帳戶。",
        "noAccounts": "您還沒有帳戶"
    },
    "spamFilter": {
        "minAmount": "最低 GRAM 金額",
        "dontShowComments": "不顯示垃圾交易的備註",
        "minAmountDescription": "金額低於 {{amount}} GRAM 的交易將自動標記為垃圾訊息",
        "applyConfig": "套用所選的垃圾訊息過濾設定",
        "denyList": "手動過濾垃圾訊息",
        "denyListEmpty": "目前沒有已封鎖的地址",
        "unblockConfirm": "解除地址封鎖",
        "blockConfirm": "將地址標記為垃圾訊息來源",
        "description": "如需手動封鎖地址，請開啟交易或地址的選單，選擇「將地址標記為垃圾訊息來源」。"
    },
    "security": {
        "title": "安全",
        "passcodeSettings": {
            "setupTitle": "設定 PIN 碼",
            "confirmTitle": "確認 PIN 碼",
            "changeTitle": "更改 PIN 碼",
            "resetTitle": "重設 PIN 碼",
            "resetDescription": "如果忘記 PIN 碼，可以輸入建立錢包時記下的 24 個助記詞來重設。",
            "resetAction": "重設",
            "error": "PIN 碼不正確",
            "tryAgain": "再試一次",
            "success": "PIN 碼已設定",
            "enterNew": "建立 PIN 碼",
            "confirmNew": "確認新 PIN 碼",
            "enterCurrent": "輸入 PIN 碼",
            "enterPrevious": "輸入目前 PIN 碼",
            "enterNewDescription": "設定 PIN 碼能在您使用 App 時提供額外保護",
            "changeLength": "使用 {{length}} 位 PIN 碼",
            "forgotPasscode": "忘記 PIN 碼？",
            "logoutAndReset": "登出並清除此裝置的所有錢包資料"
        },
        "auth": {
            "biometricsPermissionCheck": {
                "title": "需要權限",
                "message": "請允許 App 使用生物辨識來驗證您的身分",
                "openSettings": "開啟設定",
                "authenticate": "使用密碼驗證"
            },
            "biometricsSetupAgain": {
                "title": "偵測到新的生物辨識資訊",
                "message": "請在安全設定中重新設定生物辨識",
                "setup": "設定",
                "authenticate": "使用密碼繼續"
            },
            "biometricsReenable": {
                "title": "重新啟用生物辨識？",
                "message": "裝置的生物辨識資訊已更改，因此生物辨識驗證已關閉。您現在可以重新啟用。",
                "enable": "啟用",
                "notNow": "暫不"
            },
            "biometricsCooldown": {
                "title": "生物辨識暫時不可用",
                "message": "請稍後再試一次，或鎖定裝置後使用裝置密碼解鎖，以啟用生物辨識。"
            },
            "biometricsCorrupted": {
                "title": "生物辨識不可用，也未設定 PIN 碼",
                "message": "點選「復原」前，請先確認您有 24 個助記詞。點選後，您將登出，裝置上的錢包資料也會被清除。請使用這些助記詞復原錢包。",
                "messageLogout": "點選「登出」將從此裝置移除所有錢包。請先確認您能復原所有錢包。",
                "logout": "登出",
                "restore": "復原"
            },
            "canceled": {
                "title": "已取消",
                "message": "身分驗證已取消，請再試一次"
            }
        }
    },
    "report": {
        "title": "檢舉",
        "scam": "詐騙",
        "bug": "程序錯誤",
        "spam": "垃圾訊息",
        "offense": "冒犯性內容",
        "posted": "已送出檢舉",
        "error": "無法送出檢舉",
        "message": "留言（必填）",
        "reason": "檢舉原因"
    },
    "review": {
        "title": "評論擴充功能",
        "rating": "評分",
        "review": "評論（選填）",
        "heading": "標題",
        "error": "發布評論時發生錯誤",
        "posted": "感謝您的反饋！",
        "postedDescription": "您的評論將在審核後發布"
    },
    "deleteAccount": {
        "title": "確定要刪除您的帳戶嗎？",
        "action": "刪除帳戶和所有資料",
        "logOutAndDelete": "登出並刪除所有資料",
        "description": "此裝置上的所有資料和目前選取的錢包都將被刪除，您的區塊鏈帳戶也將被刪除。\n您必須將所有 GRAM 轉至其他錢包。繼續前，請確認帳戶餘額超過 {{amount}} GRAM，以便完成交易。",
        "complete": "帳戶已刪除",
        "error": {
            "hasNfts": "您的錢包中還有 NFT。若要刪除帳戶，請先將這些 NFT 傳送到其他錢包。",
            "fetchingNfts": "無法確定錢包中是否有 NFT。如需刪除帳戶，請先確認錢包中沒有 NFT。",
            "hasUSDTBalanceTitle": "您的錢包中還有 USDT 餘額",
            "hasUSDTBalanceMessage": "如需刪除帳戶，請將您的 USDT 傳送到其他錢包。"
        },
        "confirm": {
            "selectedWalletTitle": "確定要刪除所選的錢包嗎？",
            "selectedWalletMessage": "只會從應用程式中刪除這個錢包。此錢包中的所有 GRAM 將轉至您指定的地址。\n繼續前，請仔細核對收款地址。此交易將收取標準區塊鏈手續費。",
            "title": "確定要從此應用程式中刪除您的帳戶和所有資料嗎？",
            "message": "您的帳戶和所有資料將從此應用程式中刪除，您的所有 GRAM 將轉至您指定的錢包地址。\n繼續前，請仔細核對收款地址。此交易將收取標準區塊鏈手續費。"
        },
        "checkRecipient": "核對收款人",
        "checkRecipientDescription": "如需停用帳戶，您必須將所有資金轉入其他錢包（收款地址）。繼續前請仔細核對地址。"
    },
    "logout": {
        "title": "確定要登出 {{name}} 嗎？",
        "logoutDescription": "您將無法再存取該錢包。已儲存好助記詞嗎？"
    },
    "contacts": {
        "title": "聯絡人",
        "contact": "聯絡人",
        "unknown": "未知",
        "contacts": "我的聯絡人",
        "name": "名",
        "lastName": "姓",
        "company": "公司",
        "add": "新增聯絡人",
        "edit": "編輯",
        "save": "儲存",
        "notes": "備註",
        "alert": {
            "name": "姓名有誤",
            "nameDescription": "聯絡人姓名不能為空，且不得超過 126 個字元",
            "notes": "欄位有誤",
            "notesDescription": "聯絡人各欄位不得超過 280 個字元"
        },
        "delete": "刪除聯絡人",
        "empty": "目前沒有聯絡人",
        "description": "長按交易或地址、點選「新增聯絡人」按鈕（如有），或從下方的近期交易選擇地址，即可加入通訊錄。",
        "contactAddress": "聯絡人地址",
        "search": "姓名或錢包地址",
        "new": "新聯絡人"
    },
    "currency": {
        "USD": "美元",
        "EUR": "歐元",
        "RUB": "俄羅斯盧布",
        "GBP": "英鎊",
        "CHF": "瑞士法郎",
        "CNY": "人民幣",
        "KRW": "韓元",
        "IDR": "印尼盾",
        "INR": "印度盧比",
        "JPY": "日元"
    },
    "txActions": {
        "addressShare": "分享地址",
        "addressContact": "將地址新增到通訊錄",
        "addressContactEdit": "編輯聯絡人",
        "addressMarkSpam": "將地址標記為垃圾訊息來源",
        "viewInExplorer": "在區塊瀏覽器中查看",
        "txShare": "分享交易",
        "txRepeat": "重複此交易",
        "view": "在 Tonviewer 中查看",
        "share": {
            "address": "TON 地址",
            "transaction": "TON 交易"
        }
    },
    "hardwareWallet": {
        "ledger": "Ledger",
        "title": "連接 Ledger",
        "description": "您的 Ledger 硬體錢包",
        "installationIOS": "解鎖 Ledger，透過 Bluetooth（藍牙）連接手機，並允許 Tonhub 存取。",
        "installationAndroid": "解鎖 Ledger，透過 Bluetooth（藍牙）或 USB 傳輸線連接手機，並允許 Tonhub 存取。",
        "installationGuide": "Ledger 連接 TON 指南",
        "connectionDescriptionAndroid": "透過 USB 或 Bluetooth（藍牙）連接 Ledger",
        "connectionDescriptionIOS": "透過 Bluetooth（藍牙）連接 Ledger",
        "connectionHIDDescription_1": "1. 開啟並解鎖 Ledger",
        "connectionHIDDescription_2": "2. 點選「繼續」",
        "openTheAppDescription": "在 Ledger 上開啟 TON App",
        "unlockLedgerDescription": "解鎖 Ledger",
        "chooseAccountDescription": "選擇要使用的帳戶",
        "bluetoothScanDescription_1": "1. 開啟並解鎖 Ledger",
        "bluetoothScanDescription_2": "2. 請確保已開啟 Bluetooth（藍牙）",
        "bluetoothScanDescription_3": "3. 點選「掃描」搜尋可用裝置，然後選擇相應的 Ledger Nano X",
        "bluetoothScanDescription_3_and": "3. 點選「掃描」搜尋可用裝置（需要存取裝置位置資料，並獲得搜尋附近裝置的權限）",
        "bluetoothScanDescription_4_and": "4. 然後選擇相應的 Ledger Nano X",
        "openAppVerifyAddress": "請核對所選帳戶的地址，再依照提示在 Ledger 的 TON App 中驗證地址。",
        "devices": "您的裝置",
        "connection": "連線",
        "actions": {
            "connect": "連接 Ledger",
            "selectAccount": "選擇帳戶",
            "account": "帳戶 #{{account}}",
            "loadAddress": "驗證地址",
            "connectHid": "透過 USB 連接 Ledger",
            "connectBluetooth": "透過 Bluetooth（藍牙）連接 Ledger",
            "scanBluetooth": "重新掃描",
            "confirmOnLedger": "在 Ledger 上驗證",
            "sending": "等待交易",
            "sent": "交易已傳送",
            "mainAddress": "主地址",
            "givePermissions": "授予權限"
        },
        "confirm": {
            "add": "確定要新增此 App 嗎？",
            "remove": "確定要移除此 App 嗎？"
        },
        "errors": {
            "bleTitle": "Bluetooth（藍牙）錯誤",
            "noDevice": "找不到裝置",
            "appNotOpen": "Ledger 上未開啟 TON App",
            "openApp": "請在 Ledger 上開啟 TON App",
            "turnOnBluetooth": "請開啟 Bluetooth（藍牙）後再試一次",
            "lostConnection": "與 Ledger 的連線已中斷",
            "transactionNotFound": "找不到交易",
            "transactionRejected": "交易已被拒絕",
            "transferFailed": "轉帳失敗",
            "permissions": "請允許存取 Bluetooth（藍牙）和位置資訊",
            "unknown": "未知錯誤",
            "reboot": "請重新啟動裝置後再試一次",
            "turnOnLocation": "請開啟定位服務後再試一次。掃描附近裝置需要使用定位服務。",
            "locationServicesUnauthorized": "未授予定位權限",
            "bluetoothScanFailed": "Bluetooth（藍牙）掃描失敗",
            "unsafeTransfer": "請在 TON Ledger 應用程式中允許盲簽",
            "userCanceled": "已在 Ledger 上拒絕",
            "updateApp": "請在 Ledger Live 將 TON App 更新至最新版本",
            "permissionsIos": "請允許存取 Bluetooth（藍牙）"
        },
        "moreAbout": "進一步了解 Ledger",
        "verifyAddress": {
            "title": "在 Ledger 上確認地址",
            "message": "請在 Ledger 裝置上核對地址：{{address}}",
            "action": "驗證",
            "invalidAddressTitle": "地址無效",
            "invalidAddressMessage": "此地址無效，請核對地址後再試一次",
            "failed": "驗證地址失敗",
            "failedMessage": "請重新連接 Ledger 後再試一次",
            "verifying": "在 Ledger 上確認",
            "validAddressTitle": "地址有效"
        }
    },
    "devTools": {
        "webView": {
            "domainKey": "域名金鑰",
            "createDomainKey": "建立域名金鑰",
            "exists": "已存在",
            "missing": "缺少域名金鑰",
            "mainButtonApi": "主按鈕 API",
            "statusBarApi": "狀態欄 API",
            "toasterApi": "提示通知 API",
            "queryApi": "查詢 API"
        },
        "logs": {
            "empty": "沒有可傳送的錯誤記錄",
            "result": "已傳送：{{sent}}，失敗：{{failed}}",
            "confirmClear": "確定要刪除所有已儲存的錯誤記錄嗎？",
            "clear": "清空所有錯誤記錄",
            "cleared": "所有錯誤記錄已清空",
            "title": "錯誤記錄",
            "stored": "已儲存的錯誤",
            "sending": "正在傳送…（{{sent}}/{{total}}）",
            "sendAll": "傳送所有錯誤記錄",
            "refresh": "刷新",
            "recent": "最近的錯誤"
        },
        "storage": {
            "kind": "儲存類型",
            "ref": "儲存引用",
            "key": "儲存鍵",
            "biometrics": "生物辨識狀態",
            "unset": "未設定",
            "passcode": "密碼狀態",
            "check": "重新檢查金鑰儲存狀態",
            "local": "WebView 本機儲存",
            "openHolders": "請先開啟 Holders 帳戶以查看狀態",
            "object": "LocalStorage 對象",
            "readWrite": "LocalStorage 讀寫",
            "size": "LocalStorage 大小",
            "count": "鍵的數量",
            "noKeys": "沒有鍵"
        },
        "unavailable": "不可用",
        "available": "可用",
        "copyPrivateKeyTitle": "將私鑰複製到剪貼簿",
        "copyPrivateKeyWarning": "警告！將私鑰複製到剪貼簿並不安全。繼續操作須自行承擔風險。請僅在匯出到 Phantom 錢包時使用此功能。",
        "copySolanaKey": "複製 Solana 私鑰",
        "clearCache": "清除緩存並重設",
        "storageStatus": "儲存狀態",
        "screenProtector": "螢幕保護",
        "enabled": "已啟用",
        "disabled": "已停用",
        "refetchCards": "重新取得卡片",
        "refetchStatus": "重新取得狀態",
        "devWebView": "開發用 WebView",
        "exportWallets": "🔐 用 PGP 匯出錢包",
        "importWallets": "📥 用 PGP 匯入錢包",
        "openLedgerSignData": "開啟 LedgerSignData",
        "storeCode": "商店代碼",
        "countryCode": "國家或地區代碼",
        "holdersChat": "Holders AI 聊天",
        "greeting": "你好，最近怎麼樣？",
        "flags": {
            "endpoint": "Whales Connect 端點",
            "resetTo": "重設為 {{endpoint}}？",
            "flag": "功能開關：{{key}}",
            "restart": "重新啟動 App 後變更才會生效。",
            "reset": "重設",
            "defaultValue": "{{value}}（預設）",
            "prompt": "預設值：{{endpoint}}。留空可復原預設值。"
        },
        "ledger": {
            "notConnected": "未連線",
            "title": "用 Ledger 簽署 App 資料",
            "dataCell": "資料 Cell（Base64）",
            "extCell": "擴展 Cell（Base64）",
            "request": "請求",
            "signature": "簽名",
            "cell": "Cell",
            "timestamp": "時間戳"
        },
        "pgp": {
            "noWallet": "未選擇錢包",
            "enterKey": "請輸入接收方的 PGP 公鑰",
            "invalidKey": "PGP 公鑰格式無效",
            "encrypted": "加密成功！",
            "encryptFailed": "錢包加密失敗",
            "exportTitle": "PGP 匯出",
            "exportHint": "使用 PGP 加密目前錢包的助記詞。請輸入接收方的公鑰以建立加密備份。",
            "wallet": "要匯出的錢包",
            "recipientKey": "接收方的 PGP 公鑰",
            "encrypting": "正在加密…",
            "encrypt": "🔐 加密",
            "message": "加密訊息",
            "sendHint": "點選複製。請將這則加密訊息傳送給接收方。",
            "loadFailed": "無法載入 PGP 金鑰對",
            "created": "已建立 PGP 金鑰對！",
            "createFailed": "生成 PGP 金鑰對失敗",
            "paste": "請貼上加密訊息",
            "missingKeys": "沒有可用的金鑰對。請載入或建立一對金鑰。",
            "invalidMessage": "PGP 加密訊息格式無效",
            "walletMissing": "解密後的資料中找不到錢包",
            "invalidPhrase": "加密資料中的助記詞無效",
            "alreadyExists": "兩個版本的錢包均已存在",
            "imported": "錢包「{{name}}」已成功匯入",
            "decryptFailed": "訊息解密失敗。請確認傳送方使用了您的公鑰加密訊息。",
            "importTitle": "PGP 匯入",
            "importHint": "從 PGP 加密備份匯入錢包。請先將公鑰分享給傳送方，再將收到的加密訊息貼到下方。",
            "publicKey": "您的公鑰",
            "noKeypair": "您還沒有 PGP 金鑰對。請建立一對金鑰，以接收加密的錢包備份。",
            "creating": "正在建立…",
            "create": "🔐 建立 PGP 金鑰對",
            "unlockHint": "您的 PGP 金鑰對已安全儲存。解鎖後即可查看公鑰。",
            "unlock": "🔓 解鎖 PGP 金鑰對",
            "share": "請將此公鑰分享給傳送方，以便對方為您加密備份。",
            "copyPublic": "📋 複製公鑰",
            "pasteHint": "貼上您收到的加密訊息。",
            "importing": "正在匯入…",
            "importWallet": "📥 匯入錢包",
            "complete": "✅ 匯入完成"
        },
        "switchNetwork": "網路",
        "switchNetworkAlertTitle": "正在切換到 {{network}} 網路",
        "switchNetworkAlertMessage": "確定要切換網路嗎？",
        "switchNetworkAlertAction": "切換",
        "copySeed": "複製助記詞",
        "copySeedAlertTitle": "將 24 個助記詞複製到剪貼簿",
        "copySeedAlertMessage": "警告！將 24 個助記詞複製到剪貼簿並不安全。繼續操作須自行承擔風險。",
        "copySeedAlertAction": "複製",
        "holdersOfflineApp": "Holders 離線 App"
    },
    "wallets": {
        "choose_versions": "選擇要新增的錢包",
        "noVersionTitle": "選擇版本",
        "noVersionDescription": "未選擇錢包版本",
        "switchToAlertTitle": "正在切換到 {{wallet}}",
        "switchToAlertMessage": "確定要切換錢包嗎？",
        "switchToAlertAction": "切換",
        "addNewTitle": "新增錢包",
        "addNewAlertTitle": "正在新增錢包",
        "addNewAlertMessage": "確定要新增錢包嗎？",
        "addNewAlertAction": "新增",
        "alreadyExistsAlertTitle": "錢包已存在",
        "alreadyExistsAlertMessage": "此地址的錢包已存在",
        "settings": {
            "changeAvatar": "更換頭像",
            "selectAvatarTitle": "圖片",
            "selectColorTitle": "背景顏色"
        }
    },
    "webView": {
        "errorWithCode": "錯誤 {{code}}：{{error}}",
        "checkInternetAndReload": "請檢查網路連線，然後嘗試重新載入頁面",
        "contactSupportOrTryToReload": "請聯絡客服或嘗試重新載入頁面",
        "contactSupport": "聯絡客服"
    },
    "appAuth": {
        "description": "以繼續登入 App"
    },
    "screenCapture": {
        "title": "螢幕截圖很棒，但這麼做並不安全",
        "description": "不建議保留未加密的助記詞數位副本，包括將助記詞儲存在電腦或線上帳戶，或擷取螢幕畫面。",
        "action": "我了解並願意承擔風險"
    },
    "onboarding": {
        "avatar": "您可以在這裡更改錢包頭像和名稱",
        "wallet": "您可以在這裡新增錢包或切換錢包",
        "price": "您可以在這裡更改主要貨幣"
    },
    "newAddressFormat": {
        "title": "地址格式",
        "fragmentTitle": "新地址類型",
        "learnMore": "了解新地址",
        "shortDescription": "地址更新將使 TON 區塊鏈更安全、更穩定。傳送至舊地址的所有資產仍會轉入您的錢包。",
        "description_0_0": "最近，TON ",
        "description_0_link": "公布了此次地址更新",
        "description_0_1": " 並請所有錢包支援新格式。",
        "title_1": "為什麼要更新？",
        "description_1": "此次更新可幫助開發者區分錢包地址和合約地址，避免在傳送交易時出錯。",
        "title_2": "您需要做什麼？",
        "description_2": "點選上一頁的按鈕，授權我們在 App 中以新格式顯示所有地址。您可以在設定中切換回舊格式。",
        "title_3": "舊地址會怎樣？",
        "description_3": "傳送至舊地址的所有 GRAM、代幣、NFT 和其他資產仍會轉入您的錢包。",
        "description_4": "要了解升級的技術細節，請參閱",
        "action": "使用 {{format}}",
        "oldAddress": "舊地址",
        "newAddress": "新地址",
        "bannerTitle": "更新您的地址",
        "bannerDescription": "從 EQ 改為 UQ"
    },
    "changelly": {
        "title": "Changelly 是非託管式的即時加密貨幣兌換平台",
        "description": "您即將使用 Changelly 的服務，該服務由與 Tonhub 無關聯的獨立第三方營運。\n您必須同意使用條款和隱私權政策才能繼續。",
        "dontShowTitle": "使用 Changelly 時不再顯示",
        "bannerTitle": "儲值 USDC",
        "bannerDescription": "現已支援 Tron、Solana、Ethereum 和 Polygon！",
        "tonhubBannerTitle": "Tonhub 已接入 Changelly！",
        "tonhubBannerDescription": "從其他區塊鏈儲值",
        "minimumAmount": "最低金額：{{amount}}",
        "maximumAmount": "最高金額：{{amount}}"
    },
    "order": {
        "enterAmount": "輸入轉帳金額",
        "give": "支付",
        "get": "獲得",
        "exchangeRate": "兌換率",
        "networkServiceFee": "網路費和服務費",
        "serviceFee": "服務費",
        "poweredBy": "技術支援：",
        "continue": "繼續",
        "sendToDeposit": "將 {{currency}} 傳送到儲值地址",
        "waitingTransfer": "等待轉帳…",
        "amount": "金額",
        "address": "地址",
        "network": "網路",
        "youSend": "您傳送",
        "wallet": "錢包",
        "youGet": "您收到",
        "closeOrder": "關閉訂單",
        "deposit": "儲值",
        "underReview": "審核中",
        "reviewDescription": "Changelly 正在審核你的轉帳。請耐心等候，切勿重複轉帳。",
        "waitingForTransfer": "等待轉帳",
        "chooseCrypto": "選擇加密貨幣",
        "chooseAsset": "選擇您想收到的資產：",
        "orderCloseTitle": "確定要關閉此訂單嗎？",
        "orderCloseDescription": "訂單關閉後，所有已傳送至指定地址的資金都將永久遺失，無法復原。\n\n如遇問題或有疑問，請聯絡我們的客服團隊。",
        "orderCloseConfirm": "是的，我同意關閉訂單",
        "contactSupport": "聯絡客服",
        "info": {
            "title": {
                "pending": "儲值處理中",
                "success": "儲值成功",
                "failure": "儲值失敗"
            },
            "description": {
                "pending": "已收到付款。儲值入帳需要 5 分鐘至 10 小時。",
                "success": "加密貨幣已到帳",
                "failure": "付款失敗。請聯絡客服。"
            },
            "notifications": {
                "amountCopiedSuccess": "金額已複製",
                "payAddressCopiedSuccess": "地址已複製",
                "orderClosedSuccess": "訂單已關閉"
            },
            "status": {
                "pending": "轉帳中",
                "success": "付款成功",
                "failure": "付款失敗"
            }
        }
    },
    "w5": {
        "banner": {
            "title": "新增 W5 錢包",
            "description": "轉帳 USDT 無需用 GRAM 支付 Gas 費"
        },
        "update": {
            "title": "將錢包升級到 W5",
            "subtitle_1": "轉帳 USDT 無需用 GRAM 支付 Gas 費",
            "description_1": "傳送 USDT 不再需要 GRAM。交易費可以從您的代幣餘額中扣除。",
            "subtitle_2": "節省手續費",
            "description_2": "W5 可將單筆交易的操作次數提高到原來的 60 倍，大幅節省手續費。",
            "subtitle_3": "您的助記詞不會改變",
            "description_3": "V4 和 W5 錢包使用相同的助記詞。您隨時可以在首頁頂部選擇相應地址來切換版本。",
            "switch_button": "切換到 W5"
        },
        "gaslessInfo": "傳送此代幣時無需用 GRAM 支付 Gas 費，費用將直接從您的代幣餘額中扣除。"
    },
    "browser": {
        "suggestions": {
            "tonviewer": "Tonviewer 的 TON 區塊瀏覽器：鏈上分析",
            "stonFi": "STON.fi — TON 區塊鏈上的 AMM 去中心化交易所",
            "domains": "購買 .ton 域名",
            "cryptoBlog": "Crypto Penetration 博客 🔩",
            "getgems": "Getgems — TON NFT 市場"
        },
        "listings": {
            "categories": {
                "other": "其他",
                "exchange": "交易平台",
                "defi": "DeFi",
                "nft": "NFT",
                "games": "遊戲",
                "social": "社交",
                "utils": "實用工具",
                "services": "服務"
            },
            "title": "為您推薦"
        },
        "refresh": "重新載入",
        "back": "後退",
        "forward": "前進",
        "share": "分享",
        "search": {
            "placeholder": "搜尋",
            "invalidUrl": "網址無效",
            "urlNotReachable": "無法存取此網址",
            "suggestions": {
                "web": "在 {{engine}} 中搜尋",
                "ddg": "DuckDuckGo",
                "google": "Google"
            }
        },
        "alertModal": {
            "message": "您即將開啟第三方網頁應用程式。我們不對第三方應用程式的內容或安全性負責。",
            "action": "開啟"
        }
    },
    "swap": {
        "title": "DeDust.io — The Open Network 上的 AMM 去中心化交易所",
        "description": "您即將使用 DeDust.io 的服務，該服務由與 Tonhub 無關聯的獨立第三方營運。\n您必須同意使用條款和隱私權政策才能繼續。",
        "termsAndPrivacy": "我已閱讀並同意 ",
        "dontShowTitle": "使用 DeDust.io 時不再顯示"
    },
    "mandatoryAuth": {
        "title": "檢查備份",
        "description": "開啟錢包時驗證身分，有助於保護您的銀行卡資料。",
        "alert": "請記下錢包設定中「安全」一欄的 24 個助記詞。若您遺失手機或忘記 PIN 碼，這些助記詞有助於您重新取得錢包的存取權。",
        "confirmDescription": "我已寫下錢包的 24 個助記詞並存放在安全的地方",
        "action": "啟用",
        "settingsDescription": "由於 App 會顯示銀行產品，因此必須驗證身分。在您啟用身分驗證之前，敏感資料會保持隱藏。"
    },
    "update": {
        "callToAction": "更新 Tonhub",
        "forceTitle": "需要更新",
        "forceDescription": "此版本的 Tonhub 已停止支援，請更新 App 後繼續。",
        "forceSupport": "聯絡客服"
    },
    "savings": {
        "ton": "GRAM 儲蓄帳戶",
        "usdt": "USDT 儲蓄帳戶",
        "general": "{{symbol}} 儲蓄帳戶"
    },
    "spending": {
        "ton": "GRAM 消費帳戶",
        "usdt": "USDT 消費帳戶",
        "general": "{{symbol}} 消費帳戶"
    },
    "solana": {
        "instructions": {
            "createAssociatedTokenAccount": "建立 ATA",
            "unknown": "未知指令",
            "systemTransfer": "轉帳 SOL",
            "createAccount": "建立帳戶",
            "tokenTransfer": "代幣轉帳",
            "depositCard": "帳戶存款",
            "closeCard": "註銷卡片",
            "updateCardLimits": "更新卡片限額",
            "executeWithdrawal": "執行提領",
            "cancelWithdrawal": "取消提領",
            "allocateWithdrawals": "分配提領申請",
            "deleteCard": "刪除卡片",
            "updateCardStateV2": "更新卡片狀態",
            "createRoot": "建立根節點",
            "issueCard": "發卡",
            "refund": "退款",
            "syncCardBalance": "同步卡片餘額",
            "updateCardState": "更新卡片狀態",
            "withdrawFromTreasure": "從金庫提領",
            "addToWhitelist": "加入白名單",
            "removeFromWhitelist": "從白名單移除",
            "resetWhitelist": "重設白名單",
            "changeController": "更換控制器",
            "changeGracefulPeriod": "變更寬限期",
            "assignNewTreasureAuthority": "指定新的金庫管理員",
            "setSupportAuthority": "指定客服負責人",
            "setWithdrawalConfig": "設定提領參數",
            "fixIncorrectDeposit": "更正錯誤存款",
            "instruction-12": "轉帳"
        },
        "banner": {
            "title": "現已支援 Solana",
            "description": "接收、儲存和傳送 SOL 與 USDC"
        }
    },
    "iban": {
        "banner": {
            "title": "透過 IBAN 儲值",
            "description": "申請搶先體驗"
        }
    },
    "walletRequests": {
        "title": "有人想向您轉帳。請確認這是您的地址。",
        "description": "如果地址所有者使用 Tonhub，您可以請對方覈實地址是否正確且歸其所有。",
        "request": "請求確認",
        "confirmed": "地址已確認！",
        "declined": "請求已被拒絕",
        "expired": "請求已過期",
        "pending": "等待確認…"
    },
    "aiChat": {
        "title": "AI 助手",
        "sessionId": "會話",
        "connecting": "連線中…",
        "noConnection": "未連線",
        "welcomeTitle": "歡迎使用 AI 聊天！",
        "welcomeSubtitle": "詢問支出情況或尋求建議",
        "placeholder": "輸入訊息…",
        "characterCount": "{{count}}/1000",
        "recoveringRequest": "正在復原請求…",
        "clearHistory": "清空歷史記錄",
        "reconnect": "重新連線",
        "messageTooLong": "訊息過長，最多允許 1000 個字元。",
        "notConnected": "未連線至聊天伺服器",
        "loadingProfile": "正在載入個人資料…",
        "profileNotAvailable": "無法取得個人資料，請檢查您的 Holders 帳戶。",
        "errors": {
            "certificateError": "證書驗證失敗，請檢查伺服器的 SSL 配置。",
            "connectionError": "WebSocket 連線錯誤",
            "sessionNotFound": "找不到會話",
            "invalidUserId": "使用者 ID 格式無效"
        },
        "initMessage": {
            "holdersTx": "請詳細介紹這筆交易：{{tx}}"
        },
        "banner": {
            "title": "智慧理財",
            "description": "更智慧地了解您的支出"
        },
        "tx": {
            "transaction": "{{type}}交易",
            "categories": {
                "any": "不限",
                "culture": "文化",
                "entertainment": "娛樂",
                "finance": "金融",
                "groceries": "食品雜貨",
                "health_and_beauty": "健康與美容",
                "home_and_utilities": "家居與水電燃氣",
                "professional_services": "專業服務",
                "public_administrations": "政府部門",
                "restaurants": "餐飲",
                "shopping": "購物",
                "software": "軟體",
                "transport": "交通",
                "travel": "旅行",
                "withdrawal": "提領",
                "purchase": "消費",
                "general": "一般",
                "purchase_reversal": "退款",
                "deposit": "存款",
                "other": "系統"
            }
        }
    }
};

export default schema;
