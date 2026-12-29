import type { DraftSchema } from "./drafts";

const schema: DraftSchema = {
    "lang": "zh-Hans",
    "common": {
        "testnetOnly": "{{service}} 仅在测试网可用",
        "mainnetOnly": "{{service}} 仅在主网可用",
        "and": "和",
        "accept": "接受",
        "start": "开始",
        "continue": "继续",
        "continueAnyway": "仍要继续",
        "back": "返回",
        "logout": "退出登录",
        "logoutFrom": "退出 {{name}}",
        "cancel": "取消",
        "balance": "余额",
        "totalBalance": "总余额",
        "walletAddress": "钱包地址",
        "recipientAddress": "收款地址",
        "recipient": "收款人",
        "copy": "复制",
        "copiedAlert": "已复制到剪贴板",
        "copied": "已复制",
        "share": "分享",
        "send": "发送",
        "yes": "是",
        "no": "否",
        "amount": "金额",
        "today": "今天",
        "yesterday": "昨天",
        "comment": "备注",
        "products": "产品",
        "confirm": "确认",
        "soon": "即将开始",
        "in": "还剩",
        "max": "最大值",
        "close": "关闭",
        "delete": "删除",
        "apply": "应用",
        "domainOrAddress": "钱包地址或域名",
        "domainOrAddressOrContact": "地址、域名或姓名",
        "domain": "域名",
        "search": "搜索",
        "termsOfService": "服务条款",
        "privacyPolicy": "隐私政策",
        "apy": "APY",
        "tx": "交易",
        "add": "添加",
        "connect": "连接",
        "gotIt": "知道了",
        "error": "错误",
        "wallet": "钱包",
        "wallets": "钱包列表",
        "cards": "卡片",
        "later": "稍后",
        "select": "选择",
        "show": "显示",
        "hide": "隐藏",
        "showAll": "显示全部",
        "hideAll": "全部隐藏",
        "done": "完成",
        "mainWallet": "主钱包",
        "walletName": "钱包名称",
        "from": "从",
        "to": "至",
        "transaction": "交易",
        "somethingWentWrong": "出了点问题",
        "checkInternetConnection": "请检查网络连接",
        "reload": "重新加载",
        "errorOccurred": "发生错误：{{error}}",
        "recent": "最近使用",
        "ok": "确定",
        "attention": "注意",
        "save": "保存",
        "assets": "资产",
        "message": "消息",
        "messages": "消息",
        "airdrop": "空投",
        "myWallets": "我的钱包",
        "showMore": "显示更多",
        "balances": "各项余额",
        "loading": "加载中…",
        "notFound": "未找到",
        "unverified": "未验证",
        "addressBook": "通讯录",
        "gasless": "代币付费",
        "address": "地址",
        "poolAddress": "质押池地址",
        "currencyChanged": "已更改货币",
        "required": "必填",
        "operation": "操作",
        "description": "说明",
        "openSettings": "打开设置",
        "exchanges": "交易平台",
        "directDepositAddress": "直接充值地址",
        "goBackTo": "返回 {{name}}",
        "viewIn": "在 {{name}} 中查看",
        "moreAbout": "了解 {{name}}"
    },
    "syncStatus": {
        "connecting": "连接中…",
        "updating": "更新中…",
        "online": "已连接"
    },
    "home": {
        "home": "首页",
        "history": "历史记录",
        "browser": "浏览器",
        "settings": "设置"
    },
    "settings": {
        "version": "版本 {{version}}",
        "title": "更多",
        "backupKeys": "备份钱包",
        "holdersAccounts": "消费账户",
        "migrateOldWallets": "迁移旧钱包",
        "termsOfService": "服务条款",
        "privacyPolicy": "隐私政策",
        "developerTools": "开发者工具",
        "spamFilter": "垃圾信息过滤",
        "primaryCurrency": "主要货币",
        "experimental": "实验性功能",
        "support": {
            "title": "支持",
            "telegram": "Telegram",
            "form": "客服表单",
            "holders": "银行卡和账户",
            "tonhub": "Tonhub"
        },
        "telegram": "订阅我们的 Telegram 频道",
        "rateApp": "为应用评分",
        "deleteAccount": "删除账户",
        "theme": "主题",
        "searchEngine": "搜索引擎",
        "deleteWallet": "删除钱包",
        "deleteWalletWithName": "删除钱包“{{name}}”",
        "disconnectWallet": "断开钱包连接",
        "disconnectWalletWithName": "断开钱包“{{name}}”的连接",
        "language": "语言"
    },
    "walletImportSelector": {
        "description": "输入助记词或安全连接 Ledger",
        "title": "导入钱包",
        "seed": "输入助记词"
    },
    "ledgerOnboarding": {
        "title": "安全设置",
        "description": "连接 Ledger 前，我们会另建一个钱包，以完成安全设置。",
        "button": "创建钱包"
    },
    "theme": {
        "title": "主题",
        "light": "浅色",
        "dark": "深色",
        "system": "跟随系统"
    },
    "wallet": {
        "sync": "正在下载钱包数据…",
        "balanceTitle": "Gram 余额",
        "owner": "所有者",
        "mainAccount": "主账户",
        "actions": {
            "receive": "收款",
            "send": "发送",
            "buy": "买入",
            "swap": "兑换",
            "deposit": "充值",
            "payments": "付款",
            "scan": "扫一扫"
        },
        "empty": {
            "message": "暂无交易",
            "receive": "接收 GRAM",
            "description": "发起第一笔交易"
        },
        "pendingTransactions": "待处理的交易"
    },
    "transactions": {
        "title": "交易",
        "history": "历史记录",
        "filter": {
            "holders": "卡片",
            "ton": "钱包交易",
            "any": "全部",
            "type": "类型",
            "accounts": "消费"
        }
    },
    "tx": {
        "sending": "发送中…",
        "sent": "已发送",
        "received": "已收到",
        "bounced": "已退回",
        "tokenTransfer": "代币转账",
        "airdrop": "空投",
        "tokenMint": "铸造代币",
        "failed": "失败",
        "timeout": "已超时",
        "batch": "批量交易"
    },
    "txPreview": {
        "sendAgain": "再次发送",
        "blockchainFee": "网络费",
        "blockchainFeeDescription": "这笔费用也称为 GAS，是成功处理链上交易所必需的。GAS 的金额取决于验证者将交易打包进区块所需的工作量。"
    },
    "receive": {
        "title": "收款",
        "subtitleTon": "此地址仅限通过 TON 网络接收 Gram 和代币，否则您可能会损失资金。",
        "subtitleSolana": "此地址仅限通过 Solana 网络接收 SOL 和 SPL 代币，否则您可能会损失资金。",
        "share": {
            "title": "我的 Tonhub 地址",
            "button": "分享详情",
            "error": "无法分享地址，请重试或联系客服"
        },
        "holdersJettonWarning": "请仅向此地址转入 {{symbol}}。如果发送其他代币，您将失去这些代币。",
        "assets": "代币和账户",
        "fromExchange": "从交易平台充值",
        "fromAnotherWallet": "从其他钱包充值",
        "otherCoins": "其他代币",
        "deposit": "充值至"
    },
    "transfer": {
        "title": "发送",
        "titleAction": "操作",
        "confirm": "确定要继续吗？",
        "error": {
            "invalidAddress": "地址无效",
            "invalidAddressMessage": "请核对收款地址",
            "invalidAmount": "金额无效",
            "invalidDomain": "域名无效",
            "invalidDomainString": "长度须为 4 至 126 个字符。仅可使用拉丁字母（a-z）、数字（0-9）和连字符（-），首尾不得使用连字符。",
            "sendingToYourself": "不能向自己转账",
            "zeroCoins": "发送数量不能为零",
            "zeroCoinsAlert": "您正在尝试发送零枚代币",
            "notEnoughCoins": "余额不足",
            "addressIsForTestnet": "这是测试网地址",
            "addressCantReceive": "此地址无法收款",
            "addressIsNotActive": "此钱包暂无交易记录",
            "addressIsNotActiveDescription": "这表示尚未从该钱包地址发起过交易",
            "invalidTransaction": "交易无效",
            "invalidTransactionMessage": "请核对交易详情",
            "memoRequired": "请填写备注或标签，以免损失资金",
            "holdersMemoRequired": "备注/MEMO",
            "memoChange": "将备注或标签改为“{{memo}}”",
            "statusUnknown": "交易状态未知。请在重试前查看钱包交易记录，以免重复付款。",
            "gaslessFailed": "交易发送失败",
            "gaslessFailedMessage": "请重试或联系客服",
            "gaslessFailedEstimate": "无法估算费用，请稍后重试或联系客服",
            "gaslessCooldown": "每隔几分钟才能用代币支付一次 Gas 费。请稍候，或改用 GRAM 支付交易费。",
            "gaslessCooldownTitle": "请等待几分钟再发起下一笔交易",
            "gaslessCooldownWait": "我愿意等",
            "gaslessCooldownPayTon": "用 GRAM 支付 Gas 费",
            "gaslessNotEnoughFunds": "资金不足",
            "gaslessNotEnoughFundsMessage": "使用代币付费时，转账金额与手续费之和超出了您的余额。请尝试降低转账金额或联系客服。",
            "gaslessTryLater": "请稍后重试",
            "gaslessTryLaterMessage": "您可以稍后重试或联系客服",
            "gaslessNotEnoughCoins": "发送需支付 {{fee}} 手续费，还差 {{missing}}",
            "notEnoughJettons": "{{symbol}} 不足",
            "jettonChange": "收款人仅支持接收 {{symbol}}。请更换收款人或转账币种。",
            "ledgerErrorConnectionTitle": "Ledger 未连接",
            "ledgerErrorConnectionMessage": "请连接 Ledger 后重试",
            "notEnoughGasTitle": "GRAM 不足以支付 Gas 费",
            "notEnoughGasMessage": "请向钱包充值 GRAM（至少还需 {{diff}} GRAM），然后重试"
        },
        "changeJetton": "切换到 {{symbol}}",
        "sendAll": "最大值",
        "scanQR": "扫描二维码",
        "sendTo": "发送至",
        "fee": "链上手续费：{{fee}}",
        "feeEmpty": "费用将在稍后计算",
        "feeTitle": "链上手续费",
        "feeTotalTitle": "链上手续费总额",
        "purpose": "交易用途",
        "comment": "消息（选填）",
        "commentDescription": "链上所有人都能看到这条消息",
        "commentRequired": "发送前请核对备注或标签",
        "commentLabel": "消息",
        "checkComment": "发送前请核对",
        "confirmTitle": "确认交易",
        "confirmManyTitle": "确认 {{count}} 笔交易",
        "unknown": "未知操作",
        "moreDetails": "更多详情",
        "gasFee": "Gas 费",
        "contact": "您的联系人",
        "firstTime": "首次发送",
        "requestsToSign": "{{app}} 请求您签名",
        "smartContract": "智能合约操作",
        "txsSummary": "合计",
        "txsTotal": "总金额",
        "gasDetails": "Gas 详情",
        "jettonGas": "发送代币所需的 Gas",
        "unusualJettonsGas": "Gas 费高于平时",
        "unusualJettonsGasTitle": "发送代币的手续费为 {{amount}} GRAM",
        "unusualJettonsGasMessage": "代币交易的手续费（Gas）高于平时",
        "addressNotActive": "此钱包没有转出记录",
        "wrongJettonTitle": "代币错误",
        "wrongJettonMessage": "您正在尝试发送未持有的代币",
        "notEnoughJettonsTitle": "代币不足",
        "notEnoughJettonsMessage": "发送数量超过您持有的代币数量",
        "aboutFees": "关于手续费",
        "aboutFeesDescription": "链上交易的手续费取决于网络拥堵程度、交易大小、Gas 价格和区块链配置参数等因素。链上交易处理需求越大，或交易（消息或备注）越大，手续费就越高。",
        "gaslessTransferSwitch": "用 {{symbol}} 支付 Gas 费",
        "solana": {
            "error": {
                "title": "Solana 交易错误",
                "networkRequestFailed": "网络错误，请稍后重试或联系客服",
                "connectionTimeout": "连接超时，请稍后重试或联系客服",
                "connectionRefused": "连接被拒绝，请稍后重试或联系客服",
                "connectionReset": "连接已重置，请稍后重试或联系客服",
                "insufficientLamports": "SOL 余额不足",
                "insufficientLamportsWithAmount": "SOL 余额不足，还需 {{amount}}",
                "insufficientTokenFunds": "代币余额不足",
                "rateLimited": "当前请求较多，请稍后重试或联系客服",
                "signingFailed": "交易签名失败",
                "insufficientFundsForRentTitle": "余额低于最低要求",
                "insufficientFundsForRent": "SOL 不足，无法向 {{address}} 发送。预计最低余额：{{amount}}",
                "blockhashExpired": "交易已过期，请重试",
                "accountNotFound": "未找到收款账户",
                "accountNotInitialized": "收款账户尚未在链上初始化",
                "insufficientFundsForFee": "SOL 不足以支付交易费",
                "customProgramError": "程序错误（代码：{{code}}）",
                "transactionTooLarge": "交易过大",
                "duplicateTransaction": "此交易已处理",
                "simulationFailed": "交易模拟失败",
                "unknownError": "发生未知错误"
            }
        }
    },
    "auth": {
        "phoneVerify": "验证手机号",
        "phoneNumber": "手机号",
        "phoneTitle": "您的号码",
        "phoneSubtitle": "我们将发送验证码，\n以验证您的手机号。",
        "codeTitle": "输入验证码",
        "codeSubtitle": "验证码已发送至 ",
        "codeHint": "验证码",
        "title": "登录 {{name}}",
        "message": "请求连接您的钱包账户 {{wallet}}",
        "hint": "不会向此应用转移任何资金，也不会授予其动用您代币的权限。",
        "action": "允许",
        "expired": "此身份验证请求已过期",
        "failed": "身份验证失败",
        "completed": "此身份验证请求已完成",
        "authorized": "授权请求已获批准",
        "authorizedDescription": "现在可以返回应用了。",
        "noExtensions": "暂无扩展程序",
        "noApps": "暂未连接任何应用",
        "name": "已连接的应用",
        "yourWallet": "您的钱包",
        "revoke": {
            "title": "确定要撤销访问权限吗？",
            "message": "这会断开钱包与应用的连接。您随时可以尝试重新连接。",
            "action": "撤销"
        },
        "apps": {
            "title": "受信任的应用",
            "delete": {
                "title": "删除此扩展程序？",
                "message": "这会断开钱包与扩展程序的连接。您随时可以尝试重新连接。"
            },
            "description": "您授权的应用和扩展程序会显示在此处。您随时可以撤销其访问权限。",
            "installExtension": "安装并打开此应用的扩展程序",
            "moreWallets": "更多钱包（{{count}}）",
            "connectionSecureDescription": "不会向此应用转移任何资金，也不会授予其动用您代币的权限",
            "invalidManifest": "应用清单错误",
            "invalidManifestDescription": "此应用无法连接到您的钱包。请联系该应用的客服团队。",
            "authorized": "{{name}} 已连接到您的钱包"
        },
        "consent": "点击“继续”即表示您接受我们的"
    },
    "install": {
        "title": "连接请求",
        "message": "<strong>{{name}}</strong> 想要连接您的账户",
        "action": "安装"
    },
    "sign": {
        "title": "签名请求",
        "message": "请求签署消息",
        "hint": "不会向此应用转账，也不会授予它访问您代币的权限。",
        "action": "签名",
        "binary": "含二进制载荷的消息",
        "binaryData": "二进制数据",
        "cellSchema": "Cell 结构",
        "cellData": "Cell 数据"
    },
    "migrate": {
        "title": "迁移旧钱包",
        "subtitle": "如果您使用的是旧版钱包，可以自动转移旧地址中的全部资金。",
        "inProgress": "正在迁移旧钱包…",
        "transfer": "正在从 {{address}} 转出代币",
        "check": "正在检查地址 {{address}}",
        "keyStoreTitle": "切换到新的安全保护方式",
        "keyStoreSubtitle": "为了持续保障密钥安全，我们更新了密钥保护方式。需要您授权，才能将密钥转移到新的安全存储空间。",
        "failed": "迁移失败"
    },
    "qr": {
        "title": "请将摄像头对准二维码",
        "requestingPermission": "正在请求相机权限…",
        "noPermission": "请允许使用相机以扫描二维码",
        "requestPermission": "打开设置",
        "failedToReadFromImage": "无法识别图片中的二维码",
        "galleryPermissionTitle": "需要权限",
        "galleryPermissionMessage": "如需扫描照片中的二维码，请允许应用访问相册"
    },
    "products": {
        "addNew": "添加新产品",
        "tonConnect": {
            "errors": {
                "connection": "连接错误",
                "invalidKey": "dApp 密钥无效",
                "invalidSession": "会话无效",
                "invalidTestnetFlag": "网络无效",
                "alreadyCompleted": "请求已完成",
                "unknown": "未知错误，请重试或联系客服"
            },
            "successAuth": "已连接"
        },
        "savings": "储蓄",
        "accounts": "代币",
        "services": "扩展程序",
        "oldWallets": {
            "title": "旧钱包",
            "subtitle": "点击迁移旧钱包"
        },
        "transactionRequest": {
            "title": "已收到交易请求",
            "subtitle": "点击查看请求",
            "groupTitle": "交易请求",
            "wrongNetwork": "网络不正确",
            "wrongFrom": "发送方不正确",
            "invalidFrom": "发送方地址无效",
            "noConnection": "应用未连接",
            "expired": "请求已过期",
            "invalidRequest": "请求无效",
            "failedToReport": "交易已发送，但 Tonhub 未能通知应用。",
            "failedToReportCanceled": "Tonhub 未能将结果通知应用。"
        },
        "signatureRequest": {
            "title": "已收到签名请求",
            "subtitle": "点击查看请求"
        },
        "staking": {
            "stakedUsde": "已质押的 USDe",
            "earnings": "收益",
            "title": "Gram（原 TON）质押",
            "usdeTitle": "USDe 质押",
            "balance": "质押余额",
            "subtitle": {
                "join": "使用 {{tokenName}}，收益率最高可达 {{apy}}%",
                "joined": "收益率最高可达 {{apy}}%",
                "rewards": "预计利息",
                "apy": "存款 APY 约为 13.3",
                "devPromo": "增加您的测试币"
            },
            "pools": {
                "title": "质押池",
                "active": "活跃",
                "best": "最佳",
                "alternatives": "备选",
                "private": "私有质押池",
                "restrictedTitle": "质押池访问受限",
                "restrictedMessage": "此质押池仅限 Whales Club 会员使用",
                "viewClub": "查看 Whales Club",
                "nominators": "提名人",
                "nominatorsDescription": "面向所有人",
                "club": "俱乐部",
                "clubDescription": "仅限 Whales Club 会员",
                "team": "团队",
                "teamDescription": "面向 Ton Whales 团队成员和排名前 15 的 Whales Club 会员",
                "joinClub": "加入",
                "joinTeam": "加入",
                "clubBanner": "加入我们的俱乐部",
                "clubBannerLearnMore": "了解我们的俱乐部",
                "clubBannerDescription": "面向我们的 Whales Club 会员",
                "teamBanner": "加入我们的团队",
                "teamBannerLearnMore": "了解我们的团队",
                "teamBannerDescription": "面向我们的团队以及排名前 15 的 Whales Club 会员",
                "epnPartners": "ePN 合作伙伴",
                "epnPartnersDescription": "加入超过 200,000 名网站管理员的行列",
                "moreAboutEPN": "详情",
                "lockups": "锁仓池",
                "lockupsDescription": "在 TON 上锁仓金额较大的用户可获得额外收益",
                "tonkeeper": "Tonkeeper",
                "tonkeeperDescription": "简单易用的 TON 手机钱包",
                "liquid": "流动性质押",
                "liquidDescription": "质押 GRAM，换取 wsTON 代币",
                "rateTitle": "兑换率",
                "liquidUsde": "USDe 流动性质押",
                "liquidUsdeDescription": "质押 USDe，换取 tsUSDe 代币",
                "ethenaPoints": "获取更多奖励",
                "ethenaPointsDescription": "完成验证以提高质押奖励"
            },
            "transfer": {
                "stakingWarning": "您可以随时发起新质押或追加任意金额。请注意，最低金额为 {{minAmount}}",
                "depositStakeTitle": "质押",
                "depositStakeConfirmTitle": "确认质押",
                "withdrawStakeTitle": "提取申请",
                "withdrawStakeConfirmTitle": "确认提取",
                "topUpTitle": "追加资金",
                "topUpConfirmTitle": "确认追加资金",
                "notEnoughStaked": "质押的代币数量不足",
                "confirmWithdraw": "申请提取",
                "confirmWithdrawReady": "立即提取",
                "restrictedTitle": "此质押池仅限特定用户使用",
                "restrictedMessage": "如果您的钱包地址不在许可名单中，资金将不会参与质押，而是保留在池内余额中，等待提取。",
                "notEnoughCoinsFee": "钱包中的 GRAM 不足以支付手续费。请注意，主余额必须超过 {{amount}} GRAM，质押余额不计入其中。",
                "notEnoughCoins": "钱包余额不足，无法追加质押资金",
                "ledgerSignText": "质押：{{action}}"
            },
            "nextCycle": "下一周期",
            "cycleNote": "所有交易将在周期结束后生效",
            "cycleNoteWithdraw": "您的申请将在周期结束后执行。届时需要再次确认提取。",
            "buttonTitle": "质押",
            "balanceTitle": "质押余额",
            "actions": {
                "deposit": "存入",
                "top_up": "追加资金",
                "withdraw": "提取",
                "calc": "计算",
                "swap": "即时兑换"
            },
            "join": {
                "title": "成为 TON 验证者",
                "message": "质押有益于整个 TON 生态系统。您可以帮助维护网络安全，同时获得奖励。",
                "buttonTitle": "开始赚取收益",
                "moreAbout": "了解 Ton Whales 质押池",
                "earn": "收益率最高可达",
                "onYourTons": "（质押 GRAM）",
                "apy": "13.3%",
                "yearly": "年化收益率",
                "cycle": "每 36 小时获得一次质押奖励",
                "ownership": "您质押的 GRAM 仍归您所有",
                "withdraw": "可随时提取或追加资金",
                "successTitle": "已质押 {{amount}} GRAM",
                "successEtimation": "预计年收益为 {{amount}} GRAM （${{price}}）。",
                "successNote": "您质押的 GRAM 将在下一周期开始时生效。"
            },
            "pool": {
                "balance": "质押总额",
                "members": "提名人",
                "profitability": "收益率"
            },
            "empty": {
                "message": "暂无交易"
            },
            "pending": "待处理",
            "withdrawStatus": {
                "pending": "提取待处理",
                "ready": "可以提取",
                "withdrawNow": "点击立即提取"
            },
            "depositStatus": {
                "pending": "存入待处理"
            },
            "withdraw": "提取",
            "sync": "正在下载质押数据…",
            "unstake": {
                "title": "确定要申请提取吗？",
                "message": "请注意，申请提取时，所有待处理的存款也会一并退回。"
            },
            "unstakeLiquid": {
                "title": "提取您的 wsTON",
                "message": "您可以在周期结束后直接提取资金，也可以立即将 wsTON 兑换为 GRAM。兑换平台： "
            },
            "unstakeLiquidUsde": {
                "title": "提取您的 tsUSDe",
                "message": "锁定期结束后（首次申请解除质押的 7 天后），您可以直接提取资金，也可以立即将 tsUSDe 兑换为 USDe。兑换平台： "
            },
            "learnMore": "详情",
            "moreInfo": "更多信息",
            "calc": {
                "yearly": "年度奖励",
                "monthly": "每月奖励",
                "daily": "每日奖励",
                "note": "计算时已计入所有费用",
                "text": "收益计算器",
                "yearlyTopUp": "追加资金后的收益",
                "yearlyTotal": "全年奖励总额",
                "yearlyCurrent": "当前收益（按年计算）",
                "topUpTitle": "您的年度奖励",
                "goToTopUp": "前往追加资金"
            },
            "info": {
                "rate": "最高可达 13.3%",
                "rateTitle": "年化收益率",
                "frequency": "每 36 小时",
                "frequencyTitle": "奖励发放频率",
                "minDeposit": "最低存入金额",
                "poolFee": "3.3%",
                "poolFeeTitle": "质押池手续费",
                "depositFee": "存入手续费",
                "withdrawFee": "提取手续费",
                "withdrawRequestFee": "申请提取手续费",
                "withdrawCompleteFee": "申请完成提取的手续费",
                "depositFeeDescription": "存入 GRAM 的手续费。未使用的部分将退回您的钱包。",
                "withdrawFeeDescription": "为支付提取操作费用需要转入的 GRAM 金额。未使用的部分将退回您的钱包余额。",
                "withdrawCompleteDescription": "为支付完成提取所需的操作费用而转入的 GRAM 金额。未使用的部分将退回您的钱包余额。",
                "blockchainFee": "链上手续费",
                "cooldownTitle": "简化期",
                "cooldownActive": "进行中",
                "cooldownInactive": "未开始",
                "cooldownDescription": "在此期间，所有交易均立即生效",
                "cooldownAlert": "每个质押周期开始时都会进入简化期。在此期间，提取和追加资金均可即时完成，无需等到周期结束。提取时无需发送第二笔交易，因此手续费减半。如果两个质押池均处于简化期，您可以在两者之间转移资金，而不会损失本周期的收益。",
                "lockedAlert": "质押周期内，提取和存入操作均处于待处理状态。所有交易将在周期结束后生效。"
            },
            "minAmountWarning": "最低金额为 {{minAmount}} GRAM",
            "tryAgainLater": "请稍后重试",
            "banner": {
                "estimatedEarnings": "您的预计年收益将减少 {{amount}} GRAM ({{price}})",
                "estimatedEarningsDev": "您的预计年收益将减少",
                "message": "确定要解除质押吗？"
            },
            "activePools": "活跃质押池",
            "analytics": {
                "operations": "操作",
                "operationsDescription": "追加和提取资金",
                "analyticsTitle": "数据分析",
                "analyticsSubtitle": "总收益",
                "labels": {
                    "week": "1 周",
                    "month": "1 个月",
                    "year": "1 年",
                    "allTime": "全部"
                }
            }
        },
        "holders": {
            "title": "银行账户",
            "loadingLongerTitle": "连接出现问题",
            "loadingLonger": "请检查网络连接并重新加载页面。如果问题仍然存在，请联系客服。",
            "accounts": {
                "title": "支出",
                "prepaidTitle": "预付卡",
                "account": "账户",
                "basicAccount": "消费账户",
                "proAccount": "专业账户",
                "noCards": "暂无卡片",
                "prepaidCard": "Tonhub 预付卡 *{{lastFourDigits}}",
                "prepaidCardDescription": "适合日常使用、可反复充值的卡片",
                "hiddenCards": "已隐藏的卡片",
                "hiddenAccounts": "已隐藏的账户",
                "primaryName": "主账户",
                "paymentName": "消费账户 {{accountIndex}}",
                "vestingName": "信托账户 {{accountIndex}}",
                "vestingPrimaryName": "信托账户",
                "topUp": "为账户充值",
                "addNew": "添加新账户",
                "network": "{{networkName}} 网络"
            },
            "physicalCard": {
                "supportMessage": "您好，我想咨询 Holders 实体卡的配送情况。"
            },
            "pageTitles": {
                "general": "Tonhub 卡",
                "card": "Tonhub 卡",
                "cardDetails": "卡片详情",
                "cardCredentials": "卡片详情",
                "cardLimits": "卡号 {{cardNumber}} 的限额",
                "cardLimitsDefault": "卡片限额",
                "cardDeposit": "充值 GRAM",
                "transfer": "转账",
                "cardSmartContract": "卡片智能合约",
                "setUpCard": "设置卡片",
                "pin": "更改 PIN 码"
            },
            "card": {
                "card": "卡片",
                "cards": "Holders 卡",
                "title": "Tonhub 卡 {{cardNumber}}",
                "defaultSubtitle": "随时随地刷卡使用 USDT 或 GRAM 付款",
                "defaultTitle": "Tonhub 卡",
                "eurSubtitle": "Tonhub EUR",
                "type": {
                    "physical": "实体卡",
                    "virtual": "虚拟卡"
                },
                "notifications": {
                    "type": {
                        "card_ready": "卡片已激活",
                        "deposit": "卡片充值",
                        "charge": "付款",
                        "charge_failed": "付款",
                        "limits_change": {
                            "pending": "正在更改限额",
                            "completed": "限额已更改"
                        },
                        "card_withdraw": "转入钱包",
                        "contract_closed": "合约已关闭",
                        "card_block": "卡片已锁定",
                        "card_freeze": "卡片已冻结",
                        "card_unfreeze": "卡片已解冻",
                        "card_paid": "发行银行卡"
                    },
                    "category": {
                        "deposit": "充值",
                        "card_withdraw": "转账",
                        "charge": "消费",
                        "charge_failed": "消费",
                        "other": "其他"
                    },
                    "status": {
                        "charge_failed": {
                            "limit": {
                                "onetime": "失败（超出单笔限额）",
                                "daily": "失败（超出每日限额）",
                                "monthly": "失败（超出每月限额）"
                            },
                            "failed": "失败"
                        },
                        "completed": "已完成"
                    }
                }
            },
            "confirm": {
                "title": "确定要关闭此页面吗？",
                "message": "此操作将放弃您的所有更改"
            },
            "enroll": {
                "poweredBy": "基于 TON，由 Holders 提供支持",
                "description_1": "只有您能管理该智能合约",
                "description_2": "只有您能动用自己的资金",
                "description_3": "资金真正属于您",
                "moreInfo": "进一步了解 Holders",
                "buttonSub": "身份验证（KYC）和发卡约需 5 分钟",
                "failed": {
                    "title": "授权失败",
                    "noAppData": "没有应用数据",
                    "noDomainKey": "缺少域名密钥",
                    "createDomainKey": "创建域名密钥时",
                    "fetchToken": "获取令牌时",
                    "createSignature": "生成签名时"
                },
                "ledger": {
                    "confirmTitle": "使用 Ledger 继续",
                    "confirmMessage": "签署授权并确认钱包地址"
                }
            },
            "otpBanner": {
                "title": "新的付款请求",
                "accept": "接受",
                "decline": "拒绝",
                "expired": "已过期"
            },
            "banner": {
                "fewMore": "只差几步即可完成",
                "ready": "验证完成！您的卡已可使用。",
                "readyAction": "立即获取",
                "emailAction": "验证邮箱",
                "kycAction": "验证身份",
                "failedAction": "验证失败",
                "dogsTitle": "现已支持 DOGS",
                "dogsSubtitle": "轻松使用 DOGS 为卡片充值"
            },
            "dogsbanner": {
                "subtitle": "使用 DOGS 定制卡片，在全球付款并享受更多功能。",
                "action": "定制您的卡片"
            },
            "transaction": {
                "type": {
                    "cardReady": "卡片已激活",
                    "accountReady": "账户已激活",
                    "deposit": "账户充值",
                    "prepaidTopUp": "预付卡充值",
                    "payment": "付款",
                    "decline": "已拒绝",
                    "refund": "退款",
                    "limitsChanging": "正在更改限额",
                    "limitsChanged": "限额已更改",
                    "cardWithdraw": "转入钱包",
                    "contractClosed": "合约已关闭",
                    "cardBlock": "卡片已锁定",
                    "cardFreeze": "卡片已冻结",
                    "cardUnfreeze": "卡片已解冻",
                    "cardPaid": "发行银行卡",
                    "unknown": "未知"
                },
                "rejectReason": {
                    "approve": "不适用",
                    "generic": "似乎出了点问题。请重试，如果问题仍然存在，请联系客服。",
                    "fraud_or_ban": "似乎出了点问题。请重试，如果问题仍然存在，请联系客服。",
                    "not_able_to_trace_back_to_original_transaction": "似乎出了点问题。请重试，如果问题仍然存在，请联系客服。",
                    "do_not_honour": "无法为此商户处理该操作",
                    "card_not_effective": "交易被拒绝，因为您的卡已锁定。请在手机应用中解锁卡片或联系客服后再继续。",
                    "expired_card": "您的卡已过期，请在手机应用中申请新卡。",
                    "incorrect_pin": "您的 PIN 码可能有误。请核对后重试。如果问题仍然存在，请联系客服。",
                    "cvc2_or_cvv2_incorrect": "CVV 不正确。请核对卡背面的三位安全码后重试。",
                    "incorrect_expiry_date": "您输入的有效期不正确。请在卡片或手机应用中核对有效期后重试。",
                    "invalid_card_number": "您输入的卡号不正确。请在卡片或手机应用中核对卡号后重试。",
                    "blocked_merchant_country_code": "您的卡无法在这个国家使用。",
                    "insufficient_funds": "账户余额不足，无法完成此交易。请充值后重试。",
                    "exceeds_contactless_payments_daily_limit": "交易因超出每日消费限额而被拒绝。请联系客服或明天重试。",
                    "exceeds_contactless_payments_monthly_limit": "交易因超出每月消费限额而被拒绝。请联系客服或稍后重试。",
                    "exceeds_contactless_payments_transaction_limit": "交易因超出单笔金额上限而被拒绝。请联系客服。",
                    "exceeds_contactless_payments_weekly_limit": "交易因超出每周消费限额而被拒绝。请联系客服或稍后重试。",
                    "exceeds_daily_overall_limit": "交易因超出此卡的每日消费限额而被拒绝。请联系客服或明天重试。",
                    "exceeds_internet_purchase_payments_daily_limit": "交易因超出每日网上交易限额而被拒绝。请联系客服或明天重试。",
                    "exceeds_internet_purchase_payments_monthly_limit": "交易因超出每月网上交易限额而被拒绝。请联系客服或稍后重试。",
                    "exceeds_internet_purchase_payments_transaction_limit": "交易因超出单笔金额上限而被拒绝。请联系客服。",
                    "exceeds_internet_purchase_payments_weekly_limit": "交易因超出每周网上交易限额而被拒绝。请联系客服或稍后重试。",
                    "exceeds_monthly_overall_limit": "交易因超出此卡的每月消费限额而被拒绝。请联系客服或稍后重试。",
                    "exceeds_purchases_daily_limit": "交易因超出此卡的每日消费限额而被拒绝。请联系客服或明天重试。",
                    "exceeds_purchases_monthly_limit": "交易因超出此卡的每月消费限额而被拒绝。请联系客服或稍后重试。",
                    "exceeds_purchases_transaction_limit": "交易因超出单笔金额上限而被拒绝。请联系客服。",
                    "exceeds_purchases_weekly_limit": "交易因超出此卡的每周消费限额而被拒绝。请联系客服或稍后重试。",
                    "exceeds_settlement_risk_limit": "交易金额超过单笔上限，交易已被拒绝。请联系客服寻求帮助。",
                    "exceeds_weekly_overall_limit": "交易因超出此卡的每周消费限额而被拒绝。请联系客服或稍后重试。",
                    "exceeds_withdrawal_amount_limit": "交易因超出此卡的取现限额而被拒绝。请联系客服。",
                    "exceeds_withdrawal_maximum_limit": "交易因超出此卡的取现限额而被拒绝。请联系客服。",
                    "exceeds_withdrawal_minimum_limit": "交易金额有误",
                    "exceeds_withdrawals_daily_limit": "交易因超出此卡的每日取现限额而被拒绝。请联系客服或明天重试。",
                    "exceeds_withdrawals_monthly_limit": "交易因超出此卡的每月取现限额而被拒绝。请联系客服或稍后重试。",
                    "exceeds_withdrawals_transaction_limit": "交易金额超过该卡的取现限额，交易已被拒绝。请联系客服或明天重试。",
                    "exceeds_withdrawals_weekly_limit": "交易因超出此卡的每周取现限额而被拒绝。请联系客服或稍后重试。",
                    "transaction_not_permitted_to_card_holder": "不支持此类交易，请联系商户。",
                    "blocked_merchant_category_code": "无法为此商户处理该操作",
                    "blocked_merchant_id": "无法为此商户处理该操作",
                    "blocked_merchant_name": "无法为此商户处理该操作",
                    "blocked_terminal_id": "似乎出了点问题。请重试，如果问题仍然存在，请联系客服。",
                    "no_card_record": "似乎出了点问题。请重试，如果问题仍然存在，请联系客服。",
                    "suspected_fraud": "似乎出了点问题。请重试，如果问题仍然存在，请联系客服。",
                    "token_not_effective": "似乎出了点问题。请重试，如果问题仍然存在，请联系客服。",
                    "client_system_malfunction": "似乎出了点问题。请重试，如果问题仍然存在，请联系客服。",
                    "system_malfunction": "似乎出了点问题。请重试，如果问题仍然存在，请联系客服。",
                    "contactless_payments_switched_off": "交易被拒绝，因为您的卡已关闭非接触式支付。请联系客服。",
                    "internet_purchase_payments_switched_off": "交易被拒绝，因为您的卡已关闭网上购物功能。请联系客服。",
                    "withdrawals_switched_off": "交易被拒绝，因为您的卡已关闭取现功能。请联系客服。",
                    "purchases_switched_off": "交易被拒绝，因为您的卡已关闭消费功能。请联系客服。",
                    "advice_acknowledged_no_financial_liability_accepted": "无法为此商户处理该操作",
                    "merchant_without_3ds": "无法为此商户处理该操作"
                },
                "to": {
                    "single": "至",
                    "prepaidCard": "转入预付卡",
                    "wallet": "转入钱包",
                    "account": "转入账户"
                },
                "from": {
                    "single": "从",
                    "prepaidCard": "从预付卡转出",
                    "wallet": "从钱包转出",
                    "account": "从账户转出"
                },
                "category": {
                    "transfers": "提现",
                    "purchase": "消费",
                    "cash": "取现",
                    "other": "其他",
                    "deposit": "充值"
                },
                "status": {
                    "failed": "失败",
                    "overOnetimeFailed": "失败（超出单笔限额）",
                    "overDailyFailed": "失败（超出每日限额）",
                    "overMonthlyFailed": "失败（超出每月限额）",
                    "complete": "已完成"
                },
                "statsBlock": {
                    "title": "交易",
                    "description": "{{month}}的支出",
                    "spent": "已支出",
                    "in": "{{month}}期间"
                },
                "list": {
                    "emptyText": "暂无交易"
                },
                "single": {
                    "report": "报告问题"
                },
                "pendingPopover": {
                    "title": "待处理的交易",
                    "cancelButtonText": "查看交易详情",
                    "text": "正在进行链上验证，可能需要几分钟。"
                }
            },
            "noDirectDeposit": {
                "warningTitle": "不支持直接充值",
                "alertTitle": "我们更新了合约",
                "alertDescription": "请创建新账户，并将所有资金和卡片转入新账户。新账户更安全，且支持直接充值。",
                "buttonTitle": "创建新账户"
            },
            "dogsInvite": {
                "title": "开始使用您的 DOGS 卡",
                "subtitle": "您可以在这里开通 DOGS 卡，直接用 DOGS 充值。快速设置，轻松充值，一处搞定。"
            }
        }
    },
    "welcome": {
        "title": "Tonhub",
        "titleDev": "Ton Sandbox 钱包",
        "subtitle": "简单安全的 TON 钱包",
        "subtitleDev": "开发者钱包",
        "createWallet": "创建新钱包",
        "importWallet": "我已有钱包",
        "slogan": "全新的 Tonhub",
        "sloganDev": "这里是 Ton Sandbox",
        "slide_1": {
            "title": "安全防护",
            "subtitle": "可靠的智能合约，配合密码使用 Touch ID 或 Face ID，所有交易均在去中心化区块链上完成。"
        },
        "slide_2": {
            "title": "还有一张很酷的加密货币卡",
            "subtitle": "立即申领卡片，几分钟内即可完成内部转账和购物。\n尽享独一无二的 Tonhub 卡体验"
        },
        "slide_3": {
            "title": "快速",
            "subtitle": "得益于 TON 独特的架构，交易只需几秒钟即可完成。"
        }
    },
    "legal": {
        "title": "法律条款",
        "subtitle": "我已阅读并接受",
        "create": "创建备份",
        "createSubtitle": "请妥善保管助记词，不要与任何人分享。如果设备丢失，这是您重新访问钱包的唯一方式。",
        "privacyPolicy": "隐私政策",
        "termsOfService": "服务条款"
    },
    "create": {
        "addNew": "创建新钱包",
        "inProgress": "创建中…",
        "backupTitle": "您的助记词",
        "backupSubtitle": "请按原顺序写下这 24 个单词，存放在隐秘的地方。",
        "okSaved": "我已保存",
        "copy": "复制到剪贴板"
    },
    "import": {
        "title": "输入助记词",
        "subtitle": "请输入创建钱包时记下的 24 个助记词，以恢复钱包访问权限。",
        "fullSeedPlaceholder": "输入 24 个助记词",
        "fullSeedPaste": "也可以粘贴完整的助记词，用空格分隔各单词"
    },
    "secure": {
        "title": "保护您的钱包",
        "titleUnprotected": "您的设备未受保护",
        "subtitle": "您可以使用生物识别，帮助确保只有您本人能授权转账。",
        "subtitleUnprotected": "强烈建议您启用设备密码，以保护您的资产。",
        "subtitleNoBiometrics": "强烈建议您在设备上启用生物识别，以保护您的资产。生物识别有助于确保只有您本人能授权转账。",
        "messageNoBiometrics": "强烈建议您在设备上启用生物识别，以保护您的资产。",
        "protectFaceID": "启用 Face ID",
        "protectTouchID": "启用 Touch ID",
        "protectBiometrics": "启用生物识别",
        "protectPasscode": "启用设备密码",
        "upgradeTitle": "需要升级",
        "upgradeMessage": "请允许应用访问钱包密钥以完成升级。升级期间不会转移任何资金。请确保您已备份密钥。",
        "allowUpgrade": "允许升级",
        "backup": "备份助记词",
        "onLaterTitle": "稍后设置",
        "onLaterMessage": "您可以稍后在设置中开启保护",
        "onLaterButton": "稍后设置",
        "onBiometricsError": "生物识别验证出错",
        "lockAppWithAuth": "登录应用时验证身份",
        "methodPasscode": "密码",
        "passcodeSetupDescription": "设置 PIN 码有助于防止他人擅自访问您的钱包"
    },
    "backup": {
        "title": "您的助记词",
        "subtitle": "请按以下顺序写下这 24 个单词，存放在隐秘、安全的地方。"
    },
    "backupIntro": {
        "title": "备份您的钱包",
        "subtitle": "确定已保存好您的 24 个助记词吗？",
        "saved": "是的，已保存",
        "goToBackup": "还没有，去备份"
    },
    "errors": {
        "incorrectWords": {
            "title": "助记词有误",
            "message": "您输入的助记词有误，请仔细核对后重试。"
        },
        "secureStorageError": {
            "title": "安全存储出错",
            "message": "无法保存数据。"
        },
        "title": "出错了",
        "invalidNumber": "数字无效。请检查输入后重试。",
        "codeTooManyAttempts": "尝试次数过多，请在 15 分钟后重试。",
        "codeInvalid": "验证码无效，请核对后重试。",
        "unknown": "发生未知错误，暂时无法确定原因。请尝试关闭后重新打开。"
    },
    "confirm": {
        "logout": {
            "title": "确定要断开钱包与此应用的连接，并从应用中删除您的所有数据吗？",
            "selectedWalletMessage": "只会从此设备移除这个钱包。断开连接前，请确认已备份该钱包的助记词。",
            "message": "此设备上的所有账户都将被删除。继续前，请确保您已备份 24 个助记词。"
        },
        "changeCurrency": "将主要货币更改为 {{currency}}"
    },
    "neocrypto": {
        "buttonTitle": "买入",
        "alert": {
            "title": "付款流程",
            "message": "填写必填项 -> 选择加密货币，填写钱包地址和购买金额 -> 前往结账 -> 正确填写账单信息。我们的合作伙伴会安全处理您的信用卡付款 -> 完成购买。无需注册账户！"
        },
        "title": "使用信用卡以 USD、EUR 或 RUB 购买 GRAM",
        "description": "您将跳转到 Neocrypto。支付相关服务由 Neocrypto 提供，该平台独立运营，归第三方所有。\n\n使用服务前，请先阅读并同意 Neocrypto 的服务条款。",
        "doNotShow": "使用 Neocrypto 时不再显示",
        "termsAndPrivacy": "我已阅读并同意 ",
        "confirm": {
            "title": "确定要关闭此表单吗？",
            "message": "此操作将放弃您的所有更改"
        }
    },
    "known": {
        "deposit": "存入",
        "depositOk": "存款已受理",
        "withdraw": "申请提取 {{coins}} GRAM",
        "withdrawAll": "申请提取全部代币",
        "withdrawLiquid": "提取",
        "withdrawCompleted": "提取已完成",
        "withdrawRequested": "已申请提取",
        "upgrade": "将代码升级至 {{hash}}",
        "upgradeOk": "升级完成",
        "cashback": "Tokenback",
        "tokenSent": "代币已发送",
        "tokenReceived": "已收到代币",
        "holders": {
            "topUpTitle": "充值金额",
            "accountTopUp": "充值 {{amount}} GRAM",
            "accountJettonTopUp": "账户充值",
            "limitsChange": "更改限额",
            "limitsTitle": "限额",
            "limitsOneTime": "每笔",
            "limitsDaily": "每天",
            "limitsMonthly": "每月",
            "accountLimitsChange": "更改限额"
        }
    },
    "jetton": {
        "token": "代币",
        "productButtonTitle": "代币",
        "productButtonSubtitle": "{{jettonName}} 和其他 {{count}} 种代币",
        "hidden": "已隐藏的代币",
        "liquidPoolDescriptionDedust": "DeDust DEX 上 {{name0}}/{{name1}} 的流动性",
        "liquidPoolDescriptionStonFi": "STON.fi DEX 上 {{name0}}/{{name1}} 的流动性",
        "emptyBalance": "余额为零",
        "jettonsNotFound": "未找到代币"
    },
    "connections": {
        "extensions": "扩展程序",
        "connections": "连接"
    },
    "accounts": {
        "active": "已启用",
        "noActive": "没有已启用的账户",
        "disabled": "已隐藏",
        "alertActive": "启用 {{symbol}}",
        "alertDisabled": "隐藏 {{symbol}}",
        "description": "长按首页上的账户按钮，或在此菜单中点按该账户，即可在首页显示或隐藏此账户。",
        "noAccounts": "您还没有账户"
    },
    "spamFilter": {
        "minAmount": "最低 GRAM 金额",
        "dontShowComments": "不显示垃圾交易的备注",
        "minAmountDescription": "金额低于 {{amount}} GRAM 的交易将自动标记为垃圾信息",
        "applyConfig": "应用所选的垃圾信息过滤设置",
        "denyList": "手动过滤垃圾信息",
        "denyListEmpty": "暂无已屏蔽的地址",
        "unblockConfirm": "解除地址屏蔽",
        "blockConfirm": "将地址标记为垃圾信息来源",
        "description": "如需手动屏蔽地址，请打开交易或地址的菜单，选择“将地址标记为垃圾信息来源”。"
    },
    "security": {
        "title": "安全",
        "passcodeSettings": {
            "setupTitle": "设置 PIN 码",
            "confirmTitle": "确认 PIN 码",
            "changeTitle": "更改 PIN 码",
            "resetTitle": "重置 PIN 码",
            "resetDescription": "如果忘记 PIN 码，可以输入创建钱包时记下的 24 个助记词来重置。",
            "resetAction": "重置",
            "error": "PIN 码不正确",
            "tryAgain": "重试",
            "success": "PIN 码已设置",
            "enterNew": "创建 PIN 码",
            "confirmNew": "确认新 PIN 码",
            "enterCurrent": "输入 PIN 码",
            "enterPrevious": "输入当前 PIN 码",
            "enterNewDescription": "设置 PIN 码可以在您使用应用时提供额外保护",
            "changeLength": "使用 {{length}} 位 PIN 码",
            "forgotPasscode": "忘记 PIN 码？",
            "logoutAndReset": "退出登录并清除本地所有钱包数据"
        },
        "auth": {
            "biometricsPermissionCheck": {
                "title": "需要权限",
                "message": "请允许应用通过生物识别验证您的身份",
                "openSettings": "打开设置",
                "authenticate": "使用密码验证"
            },
            "biometricsSetupAgain": {
                "title": "检测到新的生物识别信息",
                "message": "请在安全设置中重新设置生物识别",
                "setup": "设置",
                "authenticate": "使用密码继续"
            },
            "biometricsReenable": {
                "title": "重新启用生物识别？",
                "message": "设备的生物识别信息已更改，因此生物识别验证已关闭。您现在可以重新启用。",
                "enable": "启用",
                "notNow": "暂不"
            },
            "biometricsCooldown": {
                "title": "生物识别暂时不可用",
                "message": "请稍后重试，或锁定设备后使用设备密码解锁，以启用生物识别。"
            },
            "biometricsCorrupted": {
                "title": "生物识别不可用，也未设置 PIN 码",
                "message": "请先确认您有 24 个助记词，再点击“恢复”。点击后，您将退出登录，本地钱包数据也将被清除。请使用这些助记词恢复钱包。",
                "messageLogout": "点击“退出登录”将从此设备移除所有钱包。请先确认您能恢复所有钱包。",
                "logout": "退出登录",
                "restore": "恢复"
            },
            "canceled": {
                "title": "已取消",
                "message": "身份验证已取消，请重试"
            }
        }
    },
    "report": {
        "title": "举报",
        "scam": "诈骗",
        "bug": "程序错误",
        "spam": "垃圾信息",
        "offense": "冒犯性内容",
        "posted": "举报已提交",
        "error": "提交举报时出错",
        "message": "留言（必填）",
        "reason": "举报原因"
    },
    "review": {
        "title": "评价扩展程序",
        "rating": "评分",
        "review": "评价（选填）",
        "heading": "标题",
        "error": "发布评价时出错",
        "posted": "感谢您的反馈！",
        "postedDescription": "您的评价将在审核后发布"
    },
    "deleteAccount": {
        "title": "确定要删除您的账户吗？",
        "action": "删除账户和所有数据",
        "logOutAndDelete": "退出登录并删除所有数据",
        "description": "此设备上的所有数据和当前选中的钱包都将被删除，您的区块链账户也将被删除。\n您需要将所有 GRAM 转至其他钱包。继续前，请确保账户余额超过 {{amount}} GRAM，以便完成交易。",
        "complete": "账户已删除",
        "error": {
            "hasNfts": "您的钱包中还有 NFT。若要删除账户，请先将这些 NFT 发送到其他钱包。",
            "fetchingNfts": "无法确定钱包中是否有 NFT。如需删除账户，请先确认钱包中没有 NFT。",
            "hasUSDTBalanceTitle": "您的钱包中还有 USDT 余额",
            "hasUSDTBalanceMessage": "如需删除账户，请将您的 USDT 发送到其他钱包。"
        },
        "confirm": {
            "selectedWalletTitle": "确定要删除所选钱包吗？",
            "selectedWalletMessage": "应用中只会删除这个钱包。该钱包中的所有 GRAM 将转至您指定的地址。\n继续前，请仔细核对收款地址。此交易将收取标准区块链手续费。",
            "title": "确定要从此应用中删除您的账户和所有数据吗？",
            "message": "您的账户和所有数据将从此应用中删除，您的所有 GRAM 将转至您指定的钱包地址。\n继续前，请仔细核对收款地址。此交易将收取标准区块链手续费。"
        },
        "checkRecipient": "核对收款人",
        "checkRecipientDescription": "如需停用账户，您必须将所有资金转入其他钱包（收款地址）。继续前请仔细核对地址。"
    },
    "logout": {
        "title": "确定要退出 {{name}} 吗？",
        "logoutDescription": "您将无法再访问该钱包。已保存好助记词吗？"
    },
    "contacts": {
        "title": "联系人",
        "contact": "联系人",
        "unknown": "未知",
        "contacts": "我的联系人",
        "name": "名",
        "lastName": "姓",
        "company": "公司",
        "add": "添加联系人",
        "edit": "编辑",
        "save": "保存",
        "notes": "备注",
        "alert": {
            "name": "姓名有误",
            "nameDescription": "联系人姓名不能为空，且不得超过 126 个字符",
            "notes": "字段有误",
            "notesDescription": "联系人各字段不得超过 280 个字符"
        },
        "delete": "删除联系人",
        "empty": "暂无联系人",
        "description": "长按交易或地址、点击“添加联系人”按钮（如有），或在下方的最近交易中选择地址，即可添加到通讯录。",
        "contactAddress": "联系人地址",
        "search": "姓名或钱包地址",
        "new": "新联系人"
    },
    "currency": {
        "USD": "美元",
        "EUR": "欧元",
        "RUB": "俄罗斯卢布",
        "GBP": "英镑",
        "CHF": "瑞士法郎",
        "CNY": "人民币",
        "KRW": "韩元",
        "IDR": "印尼盾",
        "INR": "印度卢比",
        "JPY": "日元"
    },
    "txActions": {
        "addressShare": "分享地址",
        "addressContact": "将地址添加到通讯录",
        "addressContactEdit": "编辑联系人",
        "addressMarkSpam": "将地址标记为垃圾信息来源",
        "viewInExplorer": "在区块浏览器中查看",
        "txShare": "分享交易",
        "txRepeat": "重复此交易",
        "view": "在 Tonviewer 中查看",
        "share": {
            "address": "TON 地址",
            "transaction": "TON 交易"
        }
    },
    "hardwareWallet": {
        "ledger": "Ledger",
        "title": "连接 Ledger",
        "description": "您的 Ledger 硬件钱包",
        "installationIOS": "解锁 Ledger，通过 Bluetooth（蓝牙）连接手机，并允许 Tonhub 访问。",
        "installationAndroid": "解锁 Ledger，通过 Bluetooth（蓝牙）或 USB 数据线连接手机，并允许 Tonhub 访问。",
        "installationGuide": "Ledger 连接 TON 指南",
        "connectionDescriptionAndroid": "通过 USB 或 Bluetooth（蓝牙）连接 Ledger",
        "connectionDescriptionIOS": "通过 Bluetooth（蓝牙）连接 Ledger",
        "connectionHIDDescription_1": "1. 开启并解锁 Ledger",
        "connectionHIDDescription_2": "2. 点击“继续”",
        "openTheAppDescription": "在 Ledger 上打开 TON 应用",
        "unlockLedgerDescription": "解锁 Ledger",
        "chooseAccountDescription": "选择要使用的账户",
        "bluetoothScanDescription_1": "1. 开启并解锁 Ledger",
        "bluetoothScanDescription_2": "2. 请确保已开启 Bluetooth（蓝牙）",
        "bluetoothScanDescription_3": "3. 点击“扫描”查找可用设备，然后选择相应的 Ledger Nano X",
        "bluetoothScanDescription_3_and": "3. 点击“扫描”查找可用设备（需要访问设备位置数据，并获得搜索附近设备的权限）",
        "bluetoothScanDescription_4_and": "4. 然后选择相应的 Ledger Nano X",
        "openAppVerifyAddress": "请核对所选账户的地址，然后按提示在 Ledger 的 TON 应用中验证地址。",
        "devices": "您的设备",
        "connection": "连接",
        "actions": {
            "connect": "连接 Ledger",
            "selectAccount": "选择账户",
            "account": "账户 #{{account}}",
            "loadAddress": "验证地址",
            "connectHid": "通过 USB 连接 Ledger",
            "connectBluetooth": "通过 Bluetooth（蓝牙）连接 Ledger",
            "scanBluetooth": "重新扫描",
            "confirmOnLedger": "在 Ledger 上验证",
            "sending": "等待交易",
            "sent": "交易已发送",
            "mainAddress": "主地址",
            "givePermissions": "授予权限"
        },
        "confirm": {
            "add": "确定要添加此应用吗？",
            "remove": "确定要移除此应用吗？"
        },
        "errors": {
            "bleTitle": "Bluetooth（蓝牙）错误",
            "noDevice": "未找到设备",
            "appNotOpen": "Ledger 上未打开 TON 应用",
            "openApp": "请在 Ledger 上打开 TON 应用",
            "turnOnBluetooth": "请开启 Bluetooth（蓝牙）后重试",
            "lostConnection": "与 Ledger 的连接已断开",
            "transactionNotFound": "未找到交易",
            "transactionRejected": "交易已被拒绝",
            "transferFailed": "转账失败",
            "permissions": "请允许访问 Bluetooth（蓝牙）和位置信息",
            "unknown": "未知错误",
            "reboot": "请重启设备后重试",
            "turnOnLocation": "请开启定位服务后重试。扫描附近设备需要使用定位服务。",
            "locationServicesUnauthorized": "未授予定位权限",
            "bluetoothScanFailed": "Bluetooth（蓝牙）扫描失败",
            "unsafeTransfer": "请在 TON Ledger 应用中允许盲签",
            "userCanceled": "已在 Ledger 上拒绝",
            "updateApp": "请在 Ledger Live 中将 TON 应用更新至最新版本",
            "permissionsIos": "请允许访问 Bluetooth（蓝牙）"
        },
        "moreAbout": "进一步了解 Ledger",
        "verifyAddress": {
            "title": "在 Ledger 上确认地址",
            "message": "请在 Ledger 设备上核对地址：{{address}}",
            "action": "验证",
            "invalidAddressTitle": "地址无效",
            "invalidAddressMessage": "此地址无效，请核对地址后重试",
            "failed": "验证地址失败",
            "failedMessage": "请重新连接 Ledger 后重试",
            "verifying": "在 Ledger 上确认",
            "validAddressTitle": "地址有效"
        }
    },
    "devTools": {
        "webView": {
            "domainKey": "域名密钥",
            "createDomainKey": "创建域名密钥",
            "exists": "已存在",
            "missing": "缺少域名密钥",
            "mainButtonApi": "主按钮 API",
            "statusBarApi": "状态栏 API",
            "toasterApi": "提示通知 API",
            "queryApi": "查询 API"
        },
        "logs": {
            "empty": "没有可发送的错误记录",
            "result": "已发送：{{sent}}，失败：{{failed}}",
            "confirmClear": "确定要删除所有已保存的错误记录吗？",
            "clear": "清空所有错误记录",
            "cleared": "所有错误记录已清空",
            "title": "错误日志",
            "stored": "已保存的错误",
            "sending": "正在发送…（{{sent}}/{{total}}）",
            "sendAll": "发送所有错误记录",
            "refresh": "刷新",
            "recent": "最近的错误"
        },
        "storage": {
            "kind": "存储类型",
            "ref": "存储引用",
            "key": "存储键",
            "biometrics": "生物识别状态",
            "unset": "未设置",
            "passcode": "密码状态",
            "check": "重新检查密钥存储状态",
            "local": "WebView 本地存储",
            "openHolders": "请先打开 Holders 账户以查看状态",
            "object": "LocalStorage 对象",
            "readWrite": "LocalStorage 读写",
            "size": "LocalStorage 大小",
            "count": "键的数量",
            "noKeys": "没有键"
        },
        "unavailable": "不可用",
        "available": "可用",
        "copyPrivateKeyTitle": "将私钥复制到剪贴板",
        "copyPrivateKeyWarning": "警告！将私钥复制到剪贴板并不安全。继续操作须自行承担风险。请仅在导出到 Phantom 钱包时使用此功能。",
        "copySolanaKey": "复制 Solana 私钥",
        "clearCache": "清除缓存并重置",
        "storageStatus": "存储状态",
        "screenProtector": "屏幕保护",
        "enabled": "已启用",
        "disabled": "已停用",
        "refetchCards": "重新获取卡片",
        "refetchStatus": "重新获取状态",
        "devWebView": "开发用 WebView",
        "exportWallets": "🔐 用 PGP 导出钱包",
        "importWallets": "📥 用 PGP 导入钱包",
        "openLedgerSignData": "打开 LedgerSignData",
        "storeCode": "商店代码",
        "countryCode": "国家或地区代码",
        "holdersChat": "Holders AI 聊天",
        "greeting": "你好，最近怎么样？",
        "flags": {
            "endpoint": "Whales Connect 端点",
            "resetTo": "重置为 {{endpoint}}？",
            "flag": "功能开关：{{key}}",
            "restart": "重启应用后更改生效。",
            "reset": "重置",
            "defaultValue": "{{value}}（默认）",
            "prompt": "默认值：{{endpoint}}。留空可恢复默认值。"
        },
        "ledger": {
            "notConnected": "未连接",
            "title": "用 Ledger 签署应用数据",
            "dataCell": "数据 Cell（Base64）",
            "extCell": "扩展 Cell（Base64）",
            "request": "请求",
            "signature": "签名",
            "cell": "Cell",
            "timestamp": "时间戳"
        },
        "pgp": {
            "noWallet": "未选择钱包",
            "enterKey": "请输入接收方的 PGP 公钥",
            "invalidKey": "PGP 公钥格式无效",
            "encrypted": "加密成功！",
            "encryptFailed": "钱包加密失败",
            "exportTitle": "PGP 导出",
            "exportHint": "使用 PGP 加密当前钱包的助记词。请输入接收方的公钥以创建加密备份。",
            "wallet": "要导出的钱包",
            "recipientKey": "接收方的 PGP 公钥",
            "encrypting": "正在加密…",
            "encrypt": "🔐 加密",
            "message": "加密消息",
            "sendHint": "点击复制。请将这条加密消息发送给接收方。",
            "loadFailed": "无法加载 PGP 密钥对",
            "created": "已创建 PGP 密钥对！",
            "createFailed": "生成 PGP 密钥对失败",
            "paste": "请粘贴加密消息",
            "missingKeys": "没有可用的密钥对。请加载或创建一对密钥。",
            "invalidMessage": "PGP 加密消息格式无效",
            "walletMissing": "解密后的数据中未找到钱包",
            "invalidPhrase": "加密数据中的助记词无效",
            "alreadyExists": "两个版本的钱包均已存在",
            "imported": "钱包“{{name}}”已成功导入",
            "decryptFailed": "消息解密失败。请确认发送方使用了您的公钥加密消息。",
            "importTitle": "PGP 导入",
            "importHint": "从 PGP 加密备份导入钱包。请先将公钥分享给发送方，再将收到的加密消息粘贴到下方。",
            "publicKey": "您的公钥",
            "noKeypair": "您还没有 PGP 密钥对。请创建一对密钥，以接收加密的钱包备份。",
            "creating": "正在创建…",
            "create": "🔐 创建 PGP 密钥对",
            "unlockHint": "您的 PGP 密钥对已安全保存。解锁后即可查看公钥。",
            "unlock": "🔓 解锁 PGP 密钥对",
            "share": "请将此公钥分享给发送方，以便对方为您加密备份。",
            "copyPublic": "📋 复制公钥",
            "pasteHint": "粘贴您收到的加密消息。",
            "importing": "正在导入…",
            "importWallet": "📥 导入钱包",
            "complete": "✅ 导入完成"
        },
        "switchNetwork": "网络",
        "switchNetworkAlertTitle": "正在切换到 {{network}} 网络",
        "switchNetworkAlertMessage": "确定要切换网络吗？",
        "switchNetworkAlertAction": "切换",
        "copySeed": "复制助记词",
        "copySeedAlertTitle": "将 24 个助记词复制到剪贴板",
        "copySeedAlertMessage": "警告！将 24 个助记词复制到剪贴板并不安全。继续操作须自行承担风险。",
        "copySeedAlertAction": "复制",
        "holdersOfflineApp": "Holders 离线应用"
    },
    "wallets": {
        "choose_versions": "选择要添加的钱包",
        "noVersionTitle": "选择版本",
        "noVersionDescription": "未选择钱包版本",
        "switchToAlertTitle": "正在切换到 {{wallet}}",
        "switchToAlertMessage": "确定要切换钱包吗？",
        "switchToAlertAction": "切换",
        "addNewTitle": "添加钱包",
        "addNewAlertTitle": "正在添加新钱包",
        "addNewAlertMessage": "确定要添加新钱包吗？",
        "addNewAlertAction": "添加",
        "alreadyExistsAlertTitle": "钱包已存在",
        "alreadyExistsAlertMessage": "此地址的钱包已存在",
        "settings": {
            "changeAvatar": "更换头像",
            "selectAvatarTitle": "图片",
            "selectColorTitle": "背景颜色"
        }
    },
    "webView": {
        "errorWithCode": "错误 {{code}}：{{error}}",
        "checkInternetAndReload": "请检查网络连接，然后尝试重新加载页面",
        "contactSupportOrTryToReload": "请联系客服或尝试重新加载页面",
        "contactSupport": "联系客服"
    },
    "appAuth": {
        "description": "继续登录应用"
    },
    "screenCapture": {
        "title": "截图不错，但这样做并不安全",
        "description": "强烈不建议保留未加密的助记词电子副本，包括保存在电脑或在线账户中，或截屏保存。",
        "action": "我了解并愿意承担风险"
    },
    "onboarding": {
        "avatar": "您可以在这里更改钱包头像和名称",
        "wallet": "您可以在这里添加新钱包或切换钱包",
        "price": "您可以在这里更改主要货币"
    },
    "newAddressFormat": {
        "title": "地址格式",
        "fragmentTitle": "新地址类型",
        "learnMore": "了解新地址",
        "shortDescription": "地址更新将使 TON 区块链更安全、更稳定。发送至旧地址的所有资产仍会转入您的钱包。",
        "description_0_0": "最近，TON ",
        "description_0_link": "公布了此次地址更新",
        "description_0_1": " 并请所有钱包支持新格式。",
        "title_1": "为什么要更新？",
        "description_1": "此次更新可帮助开发者区分钱包地址和合约地址，避免在发送交易时出错。",
        "title_2": "您需要做什么？",
        "description_2": "点击上一页的按钮，授权我们在应用中以新格式显示所有地址。您可以在设置中切换回旧格式。",
        "title_3": "旧地址会怎样？",
        "description_3": "发送至旧地址的所有 GRAM、代币、NFT 和其他资产仍会转入您的钱包。",
        "description_4": "要了解升级的技术细节，请参阅",
        "action": "使用 {{format}}",
        "oldAddress": "旧地址",
        "newAddress": "新地址",
        "bannerTitle": "更新您的地址",
        "bannerDescription": "从 EQ 改为 UQ"
    },
    "changelly": {
        "title": "Changelly 是一个非托管式即时加密货币兑换平台",
        "description": "您即将使用 Changelly 的服务，该服务由与 Tonhub 无关联的独立第三方运营。\n您必须同意使用条款和隐私政策才能继续。",
        "dontShowTitle": "使用 Changelly 时不再显示",
        "bannerTitle": "充值 USDC",
        "bannerDescription": "现已支持 Tron、Solana、Ethereum 和 Polygon！",
        "tonhubBannerTitle": "Tonhub 已接入 Changelly！",
        "tonhubBannerDescription": "从其他区块链充值",
        "minimumAmount": "最低金额：{{amount}}",
        "maximumAmount": "最高金额：{{amount}}"
    },
    "order": {
        "enterAmount": "输入转账金额",
        "give": "支付",
        "get": "获得",
        "exchangeRate": "兑换率",
        "networkServiceFee": "网络费和服务费",
        "serviceFee": "服务费",
        "poweredBy": "技术支持：",
        "continue": "继续",
        "sendToDeposit": "将 {{currency}} 发送到充值地址",
        "waitingTransfer": "等待转账…",
        "amount": "金额",
        "address": "地址",
        "network": "网络",
        "youSend": "您发送",
        "wallet": "钱包",
        "youGet": "您收到",
        "closeOrder": "关闭订单",
        "deposit": "充值",
        "underReview": "审核中",
        "reviewDescription": "Changelly 正在审核你的转账。请耐心等待，不要重复转账。",
        "waitingForTransfer": "等待转账",
        "chooseCrypto": "选择加密货币",
        "chooseAsset": "选择您想收到的资产：",
        "orderCloseTitle": "确定要关闭此订单吗？",
        "orderCloseDescription": "订单关闭后，所有已发送至指定地址的资金都将永久丢失，无法找回。\n\n如遇问题或有疑问，请联系我们的客服团队。",
        "orderCloseConfirm": "是的，我同意关闭订单",
        "contactSupport": "联系客服",
        "info": {
            "title": {
                "pending": "充值处理中",
                "success": "充值成功",
                "failure": "充值失败"
            },
            "description": {
                "pending": "已收到付款。充值到账需要 5 分钟至 10 小时。",
                "success": "加密货币已到账",
                "failure": "付款失败。请联系客服。"
            },
            "notifications": {
                "amountCopiedSuccess": "金额已复制",
                "payAddressCopiedSuccess": "地址已复制",
                "orderClosedSuccess": "订单已关闭"
            },
            "status": {
                "pending": "转账中",
                "success": "付款成功",
                "failure": "付款失败"
            }
        }
    },
    "w5": {
        "banner": {
            "title": "添加 W5 钱包",
            "description": "转账 USDT 无需用 GRAM 支付 Gas 费"
        },
        "update": {
            "title": "将钱包升级到 W5",
            "subtitle_1": "转账 USDT 无需用 GRAM 支付 Gas 费",
            "description_1": "发送 USDT 不再需要 GRAM。交易费可以从您的代币余额中扣除。",
            "subtitle_2": "节省手续费",
            "description_2": "W5 可将单笔交易的操作数量提高到原来的 60 倍，大幅节省手续费。",
            "subtitle_3": "您的助记词不会改变",
            "description_3": "V4 和 W5 钱包使用相同的助记词。您随时可以在首页顶部选择相应地址来切换版本。",
            "switch_button": "切换到 W5"
        },
        "gaslessInfo": "发送此代币时无需用 GRAM 支付 Gas 费，费用将直接从您的代币余额中扣除。"
    },
    "browser": {
        "suggestions": {
            "tonviewer": "Tonviewer 的 TON 区块浏览器：链上分析",
            "stonFi": "STON.fi — TON 区块链上的 AMM 去中心化交易所",
            "domains": "购买 .ton 域名",
            "cryptoBlog": "Crypto Penetration 博客 🔩",
            "getgems": "Getgems — TON NFT 市场"
        },
        "listings": {
            "categories": {
                "other": "其他",
                "exchange": "交易平台",
                "defi": "DeFi",
                "nft": "NFT",
                "games": "游戏",
                "social": "社交",
                "utils": "实用工具",
                "services": "服务"
            },
            "title": "为您推荐"
        },
        "refresh": "重新加载",
        "back": "后退",
        "forward": "前进",
        "share": "分享",
        "search": {
            "placeholder": "搜索",
            "invalidUrl": "网址无效",
            "urlNotReachable": "无法访问此网址",
            "suggestions": {
                "web": "在 {{engine}} 中搜索",
                "ddg": "DuckDuckGo",
                "google": "Google"
            }
        },
        "alertModal": {
            "message": "您即将打开第三方网页应用。我们不对第三方应用的内容或安全性负责。",
            "action": "打开"
        }
    },
    "swap": {
        "title": "DeDust.io — The Open Network 上的 AMM 去中心化交易所",
        "description": "您即将使用 DeDust.io 的服务，该服务由与 Tonhub 无关联的独立第三方运营。\n您必须同意使用条款和隐私政策才能继续。",
        "termsAndPrivacy": "我已阅读并同意 ",
        "dontShowTitle": "使用 DeDust.io 时不再显示"
    },
    "mandatoryAuth": {
        "title": "检查备份",
        "description": "开启钱包访问验证，有助于保护您的银行卡信息。",
        "alert": "请记下钱包设置中“安全”一栏的 24 个助记词。这样即使手机丢失或忘记 PIN 码，也能帮助您恢复访问权限。",
        "confirmDescription": "我已写下钱包的 24 个助记词并存放在安全的地方",
        "action": "启用",
        "settingsDescription": "由于应用会显示银行产品，因此必须进行身份验证。在您启用身份验证前，敏感数据将保持隐藏。"
    },
    "update": {
        "callToAction": "更新 Tonhub",
        "forceTitle": "需要更新",
        "forceDescription": "此版本的 Tonhub 已停止支持，请更新应用后继续。",
        "forceSupport": "联系客服"
    },
    "savings": {
        "ton": "GRAM 储蓄账户",
        "usdt": "USDT 储蓄账户",
        "general": "{{symbol}} 储蓄账户"
    },
    "spending": {
        "ton": "GRAM 消费账户",
        "usdt": "USDT 消费账户",
        "general": "{{symbol}} 消费账户"
    },
    "solana": {
        "instructions": {
            "createAssociatedTokenAccount": "创建 ATA",
            "unknown": "未知指令",
            "systemTransfer": "转账 SOL",
            "createAccount": "创建账户",
            "tokenTransfer": "代币转账",
            "depositCard": "账户存款",
            "closeCard": "注销卡片",
            "updateCardLimits": "更新卡片限额",
            "executeWithdrawal": "执行提现",
            "cancelWithdrawal": "取消提现",
            "allocateWithdrawals": "分配提现请求",
            "deleteCard": "删除卡片",
            "updateCardStateV2": "更新卡片状态",
            "createRoot": "创建根节点",
            "issueCard": "发卡",
            "refund": "退款",
            "syncCardBalance": "同步卡片余额",
            "updateCardState": "更新卡片状态",
            "withdrawFromTreasure": "从金库提取",
            "addToWhitelist": "加入白名单",
            "removeFromWhitelist": "从白名单移除",
            "resetWhitelist": "重置白名单",
            "changeController": "更换控制器",
            "changeGracefulPeriod": "更改宽限期",
            "assignNewTreasureAuthority": "指定新的金库管理员",
            "setSupportAuthority": "指定客服负责人",
            "setWithdrawalConfig": "设置提现参数",
            "fixIncorrectDeposit": "更正错误存款",
            "instruction-12": "转账"
        },
        "banner": {
            "title": "现已支持 Solana",
            "description": "接收、存储和发送 SOL 与 USDC"
        }
    },
    "iban": {
        "banner": {
            "title": "通过 IBAN 充值",
            "description": "申请抢先体验"
        }
    },
    "walletRequests": {
        "title": "有人想向您转账。请确认这是您的地址。",
        "description": "如果地址所有者使用 Tonhub，您可以请对方核实地址是否正确且归其所有。",
        "request": "请求确认",
        "confirmed": "地址已确认！",
        "declined": "请求已被拒绝",
        "expired": "请求已过期",
        "pending": "等待确认…"
    },
    "aiChat": {
        "title": "AI 助手",
        "sessionId": "会话",
        "connecting": "连接中…",
        "noConnection": "未连接",
        "welcomeTitle": "欢迎使用 AI 聊天！",
        "welcomeSubtitle": "询问支出情况或寻求建议",
        "placeholder": "输入消息…",
        "characterCount": "{{count}}/1000",
        "recoveringRequest": "正在恢复请求…",
        "clearHistory": "清空历史记录",
        "reconnect": "重新连接",
        "messageTooLong": "消息过长，最多允许 1000 个字符。",
        "notConnected": "未连接到聊天服务器",
        "loadingProfile": "正在加载个人资料…",
        "profileNotAvailable": "无法获取个人资料，请检查您的 Holders 账户。",
        "errors": {
            "certificateError": "证书验证失败，请检查服务器的 SSL 配置。",
            "connectionError": "WebSocket 连接错误",
            "sessionNotFound": "未找到会话",
            "invalidUserId": "用户 ID 格式无效"
        },
        "initMessage": {
            "holdersTx": "请详细介绍这笔交易：{{tx}}"
        },
        "banner": {
            "title": "智能理财",
            "description": "更智能地了解您的支出"
        },
        "tx": {
            "transaction": "{{type}}交易",
            "categories": {
                "any": "不限",
                "culture": "文化",
                "entertainment": "娱乐",
                "finance": "金融",
                "groceries": "食品杂货",
                "health_and_beauty": "健康与美容",
                "home_and_utilities": "家居与水电燃气",
                "professional_services": "专业服务",
                "public_administrations": "政府部门",
                "restaurants": "餐饮",
                "shopping": "购物",
                "software": "软件",
                "transport": "交通",
                "travel": "旅行",
                "withdrawal": "提现",
                "purchase": "消费",
                "general": "一般",
                "purchase_reversal": "退款",
                "deposit": "存款",
                "other": "系统"
            }
        }
    }
};

export default schema;
