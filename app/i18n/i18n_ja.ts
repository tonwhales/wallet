import type { DraftSchema } from "./drafts";

const schema: DraftSchema = {
    "lang": "ja",
    "common": {
        "testnetOnly": "{{service}}はテストネットでのみ利用できます",
        "mainnetOnly": "{{service}}はメインネットでのみ利用できます",
        "and": "と",
        "accept": "同意する",
        "start": "開始",
        "continue": "続ける",
        "continueAnyway": "このまま続ける",
        "back": "戻る",
        "logout": "ログアウト",
        "logoutFrom": "{{name}}からログアウト",
        "cancel": "キャンセル",
        "balance": "残高",
        "totalBalance": "合計残高",
        "walletAddress": "ウォレットアドレス",
        "recipientAddress": "受取人のアドレス",
        "recipient": "受取人",
        "copy": "コピー",
        "copiedAlert": "クリップボードにコピーしました",
        "copied": "コピーしました",
        "share": "共有",
        "send": "送金",
        "yes": "はい",
        "no": "いいえ",
        "amount": "金額",
        "today": "今日",
        "yesterday": "昨日",
        "comment": "コメント",
        "products": "サービス",
        "confirm": "確認",
        "soon": "まもなく",
        "in": "あと",
        "max": "最大",
        "close": "閉じる",
        "delete": "削除",
        "apply": "適用",
        "domainOrAddress": "ウォレットアドレスまたはドメイン",
        "domainOrAddressOrContact": "アドレス、ドメイン、名前",
        "domain": "ドメイン",
        "search": "検索",
        "termsOfService": "利用規約",
        "privacyPolicy": "プライバシーポリシー",
        "apy": "APY",
        "tx": "取引",
        "add": "追加",
        "connect": "接続",
        "gotIt": "わかりました",
        "error": "エラー",
        "wallet": "ウォレット",
        "wallets": "ウォレット一覧",
        "cards": "カード",
        "later": "あとで",
        "select": "選択",
        "show": "表示",
        "hide": "非表示",
        "showAll": "すべて表示",
        "hideAll": "すべて非表示",
        "done": "完了",
        "mainWallet": "メインウォレット",
        "walletName": "ウォレット名",
        "from": "送金元",
        "to": "送金先",
        "transaction": "取引",
        "somethingWentWrong": "問題が発生しました",
        "checkInternetConnection": "インターネット接続を確認してください",
        "reload": "再読み込み",
        "errorOccurred": "エラーが発生しました：{{error}}",
        "recent": "最近の項目",
        "ok": "OK",
        "attention": "ご注意",
        "save": "保存",
        "assets": "資産",
        "message": "メッセージ",
        "messages": "メッセージ一覧",
        "airdrop": "エアドロップ",
        "myWallets": "マイウォレット",
        "showMore": "もっと見る",
        "balances": "残高一覧",
        "loading": "読み込み中…",
        "notFound": "見つかりませんでした",
        "unverified": "未確認",
        "addressBook": "アドレス帳",
        "gasless": "トークンで手数料を支払う",
        "address": "アドレス",
        "poolAddress": "プールアドレス",
        "currencyChanged": "通貨を変更しました",
        "required": "必須",
        "operation": "操作",
        "description": "説明",
        "openSettings": "設定を開く",
        "exchanges": "取引所",
        "directDepositAddress": "直接入金用アドレス",
        "goBackTo": "{{name}}に戻る",
        "viewIn": "{{name}}で見る",
        "moreAbout": "{{name}}について詳しく見る"
    },
    "syncStatus": {
        "connecting": "接続中",
        "updating": "更新中",
        "online": "接続済み"
    },
    "home": {
        "home": "ホーム",
        "history": "履歴",
        "browser": "ブラウザ",
        "settings": "設定"
    },
    "settings": {
        "version": "バージョン {{version}}",
        "title": "その他",
        "backupKeys": "ウォレットをバックアップ",
        "holdersAccounts": "決済用口座",
        "migrateOldWallets": "旧ウォレットを移行",
        "termsOfService": "利用規約",
        "privacyPolicy": "プライバシーポリシー",
        "developerTools": "開発者ツール",
        "spamFilter": "スパムフィルター",
        "primaryCurrency": "メイン通貨",
        "experimental": "試験中の機能",
        "support": {
            "title": "サポート",
            "telegram": "Telegram",
            "form": "お問い合わせフォーム",
            "holders": "銀行カードと口座",
            "tonhub": "Tonhub"
        },
        "telegram": "Telegramチャンネルをフォロー",
        "rateApp": "アプリを評価",
        "deleteAccount": "アカウントを削除",
        "theme": "テーマ",
        "searchEngine": "検索エンジン",
        "deleteWallet": "ウォレットを削除",
        "deleteWalletWithName": "ウォレット「{{name}}」を削除",
        "disconnectWallet": "ウォレットの接続を解除",
        "disconnectWalletWithName": "ウォレット「{{name}}」の接続を解除",
        "language": "言語"
    },
    "walletImportSelector": {
        "description": "リカバリーフレーズを入力するか、Ledgerを安全に接続してください",
        "title": "ウォレットをインポート",
        "seed": "リカバリーフレーズの単語を入力"
    },
    "ledgerOnboarding": {
        "title": "セキュリティ設定",
        "description": "セキュリティ設定を完了するため、Ledgerを接続する前に追加のウォレットを作成します。",
        "button": "ウォレットを作成"
    },
    "theme": {
        "title": "テーマ",
        "light": "ライト",
        "dark": "ダーク",
        "system": "システム設定に従う"
    },
    "wallet": {
        "sync": "ウォレットのデータをダウンロード中",
        "balanceTitle": "Gram残高",
        "owner": "所有者",
        "mainAccount": "メインアカウント",
        "actions": {
            "receive": "受け取る",
            "send": "送金",
            "buy": "購入",
            "swap": "スワップ",
            "deposit": "入金",
            "payments": "支払い",
            "scan": "スキャン"
        },
        "empty": {
            "message": "取引はまだありません",
            "receive": "GRAMを受け取る",
            "description": "最初の取引をしてみましょう"
        },
        "pendingTransactions": "保留中の取引"
    },
    "transactions": {
        "title": "取引",
        "history": "履歴",
        "filter": {
            "holders": "カード",
            "ton": "ウォレットの取引",
            "any": "すべて",
            "type": "種類",
            "accounts": "支出"
        }
    },
    "tx": {
        "sending": "送金中",
        "sent": "送金済み",
        "received": "受取済み",
        "bounced": "返送済み",
        "tokenTransfer": "トークン送金",
        "airdrop": "エアドロップ",
        "tokenMint": "トークン発行",
        "failed": "失敗",
        "timeout": "タイムアウト",
        "batch": "一括処理"
    },
    "txPreview": {
        "sendAgain": "もう一度送る",
        "blockchainFee": "ネットワーク手数料",
        "blockchainFeeDescription": "ガス代とも呼ばれ、ブロックチェーン上で取引を処理するために必要な手数料です。バリデーターが取引をブロックに含めるために必要な作業量によって金額が変わります。"
    },
    "receive": {
        "title": "受け取る",
        "subtitleTon": "このアドレスにはTONネットワーク上のGramとトークンのみを送ってください。それ以外を送ると資金を失うおそれがあります。",
        "subtitleSolana": "このアドレスにはSolanaネットワーク上のSOLとSPLトークンのみを送ってください。それ以外を送ると資金を失うおそれがあります。",
        "share": {
            "title": "自分のTonhubアドレス",
            "button": "詳細を共有",
            "error": "アドレスを共有できませんでした。もう一度試すか、サポートにお問い合わせください。"
        },
        "holdersJettonWarning": "このアドレスには{{symbol}}のみを送ってください。他のトークンを送ると、そのトークンは失われます。",
        "assets": "トークンとアカウント",
        "fromExchange": "取引所から入金",
        "fromAnotherWallet": "別のウォレットから入金",
        "otherCoins": "その他のトークン",
        "deposit": "入金先"
    },
    "transfer": {
        "title": "送金",
        "titleAction": "操作",
        "confirm": "本当に続けますか？",
        "error": {
            "invalidAddress": "アドレスが無効です",
            "invalidAddressMessage": "受取人のアドレスを確認してください",
            "invalidAmount": "金額が無効です",
            "invalidDomain": "ドメインが無効です",
            "invalidDomainString": "4文字以上126文字以内で入力してください。英字（a-z）、数字（0-9）、ハイフン（-）を使用できます。先頭と末尾にはハイフンを使用できません。",
            "sendingToYourself": "自分自身には送金できません",
            "zeroCoins": "金額がゼロの場合は送金できません",
            "zeroCoinsAlert": "送金額がゼロになっています",
            "notEnoughCoins": "残高が不足しています",
            "addressIsForTestnet": "テストネット用のアドレスです",
            "addressCantReceive": "このアドレスではコインを受け取れません",
            "addressIsNotActive": "このウォレットには取引履歴がありません",
            "addressIsNotActiveDescription": "このウォレットアドレスからはまだ取引が行われていません",
            "invalidTransaction": "無効な取引です",
            "invalidTransactionMessage": "取引内容を確認してください",
            "memoRequired": "資金を失わないようにメモまたはタグを追加してください",
            "holdersMemoRequired": "コメント／MEMO",
            "memoChange": "メモまたはタグを「{{memo}}」に変更",
            "statusUnknown": "取引状況が不明です。二重払いを防ぐため、再試行する前にウォレットの取引履歴を確認してください。",
            "gaslessFailed": "取引を送信できませんでした",
            "gaslessFailedMessage": "もう一度試すか、サポートにお問い合わせください",
            "gaslessFailedEstimate": "手数料を見積もれませんでした。しばらくしてからもう一度試すか、サポートにお問い合わせください。",
            "gaslessCooldown": "トークンでガス代を支払えるのは数分に一度だけです。しばらく待つか、GRAMで取引手数料をお支払いください。",
            "gaslessCooldownTitle": "次の取引まで数分お待ちください",
            "gaslessCooldownWait": "待つ",
            "gaslessCooldownPayTon": "GRAMでガス代を支払う",
            "gaslessNotEnoughFunds": "残高不足",
            "gaslessNotEnoughFundsMessage": "手数料をトークンで支払う場合、送金額と手数料の合計が残高を超えます。送金額を減らすか、サポートにお問い合わせください。",
            "gaslessTryLater": "しばらくしてからもう一度お試しください",
            "gaslessTryLaterMessage": "しばらくしてからもう一度試すか、サポートにお問い合わせください",
            "gaslessNotEnoughCoins": "送金には{{fee}}の手数料が必要です。{{missing}}不足しています。",
            "notEnoughJettons": "{{symbol}}の残高が不足しています",
            "jettonChange": "送金先は{{symbol}}での送金にのみ対応しています。送金先または通貨を変更してください。",
            "ledgerErrorConnectionTitle": "Ledgerが接続されていません",
            "ledgerErrorConnectionMessage": "Ledgerを接続してもう一度お試しください",
            "notEnoughGasTitle": "ガス代を支払うためのGRAMが不足しています",
            "notEnoughGasMessage": "ウォレットにGRAMを入金してもう一度お試しください。少なくともあと{{diff}} GRAM必要です。"
        },
        "changeJetton": "{{symbol}}に切り替える",
        "sendAll": "最大",
        "scanQR": "QRコードをスキャン",
        "sendTo": "送金先",
        "fee": "ブロックチェーン手数料：{{fee}}",
        "feeEmpty": "手数料はあとで計算されます",
        "feeTitle": "ブロックチェーン手数料",
        "feeTotalTitle": "ブロックチェーン手数料の合計",
        "purpose": "取引の目的",
        "comment": "メッセージ（任意）",
        "commentDescription": "このメッセージはブロックチェーン上で誰でも閲覧できます",
        "commentRequired": "送金前にメモまたはタグを確認してください",
        "commentLabel": "メッセージ",
        "checkComment": "送金前に確認",
        "confirmTitle": "取引を承認",
        "confirmManyTitle": "{{count}}件の取引を承認",
        "unknown": "不明な操作",
        "moreDetails": "詳細を見る",
        "gasFee": "ガス代",
        "contact": "連絡先に登録済み",
        "firstTime": "初めての送金先",
        "requestsToSign": "{{app}}が署名を求めています",
        "smartContract": "スマートコントラクトの操作",
        "txsSummary": "合計",
        "txsTotal": "合計金額",
        "gasDetails": "ガス代の詳細",
        "jettonGas": "トークン送金のガス代",
        "unusualJettonsGas": "ガス代が通常より高くなっています",
        "unusualJettonsGasTitle": "トークンの送金手数料は{{amount}} GRAMです",
        "unusualJettonsGasMessage": "トークンの取引手数料（ガス代）が通常より高くなっています",
        "addressNotActive": "このウォレットからの送金履歴はありません",
        "wrongJettonTitle": "トークンが正しくありません",
        "wrongJettonMessage": "保有していないトークンを送ろうとしています",
        "notEnoughJettonsTitle": "トークンが不足しています",
        "notEnoughJettonsMessage": "保有量を超えるトークンを送ろうとしています",
        "aboutFees": "手数料について",
        "aboutFeesDescription": "ブロックチェーンの取引手数料は、ネットワークの混雑状況、取引のデータ量、ガス価格、ブロックチェーンの設定などによって決まります。取引処理の需要が高いほど、またメッセージやコメントなどのデータ量が多いほど、手数料は高くなります。",
        "gaslessTransferSwitch": "{{symbol}}でガス代を支払う",
        "solana": {
            "error": {
                "title": "Solanaの取引エラー",
                "networkRequestFailed": "ネットワークエラーです。しばらくしてからもう一度試すか、サポートにお問い合わせください。",
                "connectionTimeout": "接続がタイムアウトしました。しばらくしてからもう一度試すか、サポートにお問い合わせください。",
                "connectionRefused": "接続が拒否されました。しばらくしてからもう一度試すか、サポートにお問い合わせください。",
                "connectionReset": "接続がリセットされました。しばらくしてからもう一度試すか、サポートにお問い合わせください。",
                "insufficientLamports": "SOLが不足しています",
                "insufficientLamportsWithAmount": "SOLが不足しています。あと{{amount}}必要です。",
                "insufficientTokenFunds": "トークン残高が不足しています",
                "rateLimited": "現在リクエストが集中しています。しばらくしてからもう一度試すか、サポートにお問い合わせください。",
                "signingFailed": "取引に署名できませんでした",
                "insufficientFundsForRentTitle": "残高が最低額を下回っています",
                "insufficientFundsForRent": "{{address}}への送金に必要なSOLが不足しています。必要な最低残高の目安：{{amount}}",
                "blockhashExpired": "取引の有効期限が切れました。もう一度お試しください。",
                "accountNotFound": "受取人のアカウントが見つかりません",
                "accountNotInitialized": "受取人のアカウントはまだブロックチェーン上で初期化されていません",
                "insufficientFundsForFee": "取引手数料を支払うためのSOLが不足しています",
                "customProgramError": "プログラムエラー（コード：{{code}}）",
                "transactionTooLarge": "取引のデータ量が大きすぎます",
                "duplicateTransaction": "この取引はすでに処理されています",
                "simulationFailed": "取引のシミュレーションに失敗しました",
                "unknownError": "不明なエラーが発生しました"
            }
        }
    },
    "auth": {
        "phoneVerify": "電話番号の確認",
        "phoneNumber": "電話番号",
        "phoneTitle": "ご利用の電話番号",
        "phoneSubtitle": "電話番号を確認するために\n認証コードを送信します。",
        "codeTitle": "コードを入力",
        "codeSubtitle": "認証コードの送信先： ",
        "codeHint": "コード",
        "title": "{{name}}にログイン",
        "message": "がウォレットのアカウント{{wallet}}への接続を求めています",
        "hint": "アプリに資金が送られることはなく、アプリにコインへのアクセス権が付与されることもありません。",
        "action": "許可",
        "expired": "この認証リクエストの有効期限は切れています",
        "failed": "認証に失敗しました",
        "completed": "この認証リクエストはすでに完了しています",
        "authorized": "認可リクエストが承認されました",
        "authorizedDescription": "アプリに戻れます。",
        "noExtensions": "拡張機能はまだありません",
        "noApps": "接続済みのアプリはまだありません",
        "name": "接続済みのアプリ",
        "yourWallet": "ご利用のウォレット",
        "revoke": {
            "title": "本当にアクセス権を取り消しますか？",
            "message": "ウォレットとアプリの接続が解除されます。いつでも再接続を試すことができます。",
            "action": "取り消す"
        },
        "apps": {
            "title": "信頼済みアプリ",
            "delete": {
                "title": "この拡張機能を削除しますか？",
                "message": "ウォレットと拡張機能の接続が解除されます。いつでも再接続を試すことができます。"
            },
            "description": "許可したアプリや拡張機能がここに表示されます。アクセス権はいつでも取り消せます。",
            "installExtension": "このアプリの拡張機能をインストールして開く",
            "moreWallets": "その他のウォレット（{{count}}）",
            "connectionSecureDescription": "アプリに資金が送られることはなく、アプリにコインへのアクセス権が付与されることもありません",
            "invalidManifest": "アプリのマニフェストエラー",
            "invalidManifestDescription": "アプリがウォレットに接続できませんでした。アプリのサポートにお問い合わせください。",
            "authorized": "{{name}}をウォレットに接続しました"
        },
        "consent": "「続ける」をタップすると、以下に同意したことになります："
    },
    "install": {
        "title": "接続リクエスト",
        "message": "<strong>{{name}}</strong>がアカウントへの接続を求めています",
        "action": "インストール"
    },
    "sign": {
        "title": "署名リクエスト",
        "message": "メッセージへの署名を求められています",
        "hint": "アプリに資金が送られることも、コインへのアクセスが許可されることもありません。",
        "action": "署名する",
        "binary": "バイナリペイロードを含むメッセージ",
        "binaryData": "バイナリデータ",
        "cellSchema": "セルのスキーマ",
        "cellData": "セルのデータ"
    },
    "migrate": {
        "title": "旧ウォレットを移行",
        "subtitle": "古いバージョンのウォレットをお使いの場合、以前のアドレスからすべての資金を自動で移せます。",
        "inProgress": "旧ウォレットを移行中…",
        "transfer": "{{address}}からコインを移動中",
        "check": "アドレスを確認中：{{address}}",
        "keyStoreTitle": "新しいセキュリティ方式への移行",
        "keyStoreSubtitle": "鍵を常に安全に保つため、保護方法を更新しました。新しい安全な保管領域に鍵を移すには、許可が必要です。",
        "failed": "移行に失敗しました"
    },
    "qr": {
        "title": "QRコードにカメラを向けてください",
        "requestingPermission": "カメラの使用許可をリクエスト中…",
        "noPermission": "QRコードをスキャンするにはカメラへのアクセスを許可してください",
        "requestPermission": "設定を開く",
        "failedToReadFromImage": "画像からQRコードを読み取れませんでした",
        "galleryPermissionTitle": "許可が必要です",
        "galleryPermissionMessage": "写真のQRコードをスキャンするには、アプリに写真へのアクセスを許可してください"
    },
    "products": {
        "addNew": "新しいサービスを追加",
        "tonConnect": {
            "errors": {
                "connection": "接続エラー",
                "invalidKey": "dAppのキーが無効です",
                "invalidSession": "無効なセッションです",
                "invalidTestnetFlag": "ネットワークが無効です",
                "alreadyCompleted": "このリクエストは完了しています",
                "unknown": "不明なエラーです。もう一度試すか、サポートにお問い合わせください。"
            },
            "successAuth": "接続済み"
        },
        "savings": "貯蓄",
        "accounts": "トークン",
        "services": "拡張機能",
        "oldWallets": {
            "title": "旧ウォレット",
            "subtitle": "タップして旧ウォレットを移行"
        },
        "transactionRequest": {
            "title": "取引リクエストが届きました",
            "subtitle": "タップしてリクエストを確認",
            "groupTitle": "取引リクエスト",
            "wrongNetwork": "ネットワークが違います",
            "wrongFrom": "送信者が違います",
            "invalidFrom": "送信者のアドレスが無効です",
            "noConnection": "アプリが接続されていません",
            "expired": "リクエストの有効期限が切れました",
            "invalidRequest": "無効なリクエストです",
            "failedToReport": "取引は送信されましたが、Tonhubからアプリに通知できませんでした。",
            "failedToReportCanceled": "Tonhubからアプリに結果を通知できませんでした。"
        },
        "signatureRequest": {
            "title": "署名を求められています",
            "subtitle": "タップしてリクエストを確認"
        },
        "staking": {
            "stakedUsde": "ステーキング中のUSDe",
            "earnings": "収益",
            "title": "Gram（旧 TON）のステーキング",
            "usdeTitle": "USDeのステーキング",
            "balance": "ステーキング残高",
            "subtitle": {
                "join": "{{tokenName}}で最大{{apy}}%の利回り",
                "joined": "最大{{apy}}%の利回り",
                "rewards": "推定利息",
                "apy": "預入額のAPYは約13.3",
                "devPromo": "テスト用コインを増やす"
            },
            "pools": {
                "title": "ステーキングプール",
                "active": "有効",
                "best": "おすすめ",
                "alternatives": "その他の選択肢",
                "private": "限定プール",
                "restrictedTitle": "利用が制限されているプールです",
                "restrictedMessage": "このステーキングプールはWhales Club会員限定です",
                "viewClub": "Whales Clubを見る",
                "nominators": "ノミネーター",
                "nominatorsDescription": "誰でも利用可能",
                "club": "クラブ",
                "clubDescription": "Whales Club会員向け",
                "team": "チーム",
                "teamDescription": "Ton WhalesのチームメンバーとWhales Clubの上位15名向け",
                "joinClub": "参加する",
                "joinTeam": "参加する",
                "clubBanner": "クラブに参加",
                "clubBannerLearnMore": "クラブについて",
                "clubBannerDescription": "Whales Club会員限定",
                "teamBanner": "チームに参加",
                "teamBannerLearnMore": "チームについて",
                "teamBannerDescription": "チームメンバーとWhales Clubの上位15名向け",
                "epnPartners": "ePN Partners",
                "epnPartnersDescription": "200,000人を超えるウェブマスターの仲間に加わりましょう",
                "moreAboutEPN": "情報",
                "lockups": "ロックアッププール",
                "lockupsDescription": "多額のTONをロックアップしている方が追加の収益を得られます",
                "tonkeeper": "Tonkeeper",
                "tonkeeperDescription": "TONに対応した使いやすいモバイルウォレット",
                "liquid": "リキッドステーキング",
                "liquidDescription": "GRAMをステーキングして、代わりにwsTONトークンを受け取ります",
                "rateTitle": "交換レート",
                "liquidUsde": "USDeのリキッドステーキング",
                "liquidUsdeDescription": "USDeをステーキングして、代わりにtsUSDeトークンを受け取ります",
                "ethenaPoints": "報酬を増やす",
                "ethenaPointsDescription": "認証を完了するとステーキング報酬が増えます"
            },
            "transfer": {
                "stakingWarning": "いつでもお好きな金額でステーキングを始めたり、追加したりできます。最低額は{{minAmount}}です。",
                "depositStakeTitle": "ステーキング",
                "depositStakeConfirmTitle": "ステーキングを確定",
                "withdrawStakeTitle": "出金申請",
                "withdrawStakeConfirmTitle": "出金を確定",
                "topUpTitle": "チャージ",
                "topUpConfirmTitle": "チャージを確定",
                "notEnoughStaked": "ステーキング中のコインが不足しています",
                "confirmWithdraw": "出金を申請",
                "confirmWithdrawReady": "今すぐ出金",
                "restrictedTitle": "このステーキングプールは利用が制限されています",
                "restrictedMessage": "ウォレットアドレスが許可リストにない場合、資金はステーキングされず、出金するまでプール残高に残ります。",
                "notEnoughCoinsFee": "ウォレットのGRAMが手数料の支払いに足りません。ステーキング残高ではなく、メイン残高に{{amount}} GRAMを超える金額が必要です。",
                "notEnoughCoins": "ステーキング残高を増やすための資金がウォレットに足りません",
                "ledgerSignText": "ステーキング：{{action}}"
            },
            "nextCycle": "次のサイクル",
            "cycleNote": "すべての取引はサイクル終了後に反映されます",
            "cycleNoteWithdraw": "申請はサイクル終了後に処理されます。出金をもう一度確定する必要があります。",
            "buttonTitle": "ステーキングする",
            "balanceTitle": "ステーキング残高",
            "actions": {
                "deposit": "入金",
                "top_up": "チャージ",
                "withdraw": "出金",
                "calc": "計算",
                "swap": "今すぐスワップ"
            },
            "join": {
                "title": "TONのバリデーターになる",
                "message": "ステーキングはTONのエコシステム全体に役立ちます。ネットワークの安全性向上に貢献しながら報酬を得られます。",
                "buttonTitle": "報酬を獲得する",
                "moreAbout": "Ton Whalesのステーキングプールについて",
                "earn": "最大",
                "onYourTons": "保有するGRAMの利回り",
                "apy": "13.3%",
                "yearly": "APY",
                "cycle": "36時間ごとにステーキング報酬を獲得",
                "ownership": "ステーキング中もGRAMの所有権はあなたにあります",
                "withdraw": "いつでも出金・追加入金が可能",
                "successTitle": "{{amount}} GRAMをステーキングしました",
                "successEtimation": "年間の推定収益は{{amount}} GRAM（${{price}}）です。",
                "successNote": "ステーキングしたGRAMは次のサイクル開始時に有効になります。"
            },
            "pool": {
                "balance": "ステーキング総額",
                "members": "ノミネーター",
                "profitability": "収益率"
            },
            "empty": {
                "message": "取引はまだありません"
            },
            "pending": "保留中",
            "withdrawStatus": {
                "pending": "出金保留中",
                "ready": "出金可能",
                "withdrawNow": "タップして今すぐ出金"
            },
            "depositStatus": {
                "pending": "入金保留中"
            },
            "withdraw": "出金",
            "sync": "ステーキングデータをダウンロード中",
            "unstake": {
                "title": "本当に出金を申請しますか？",
                "message": "出金を申請すると、保留中の入金分もすべて返金されます。"
            },
            "unstakeLiquid": {
                "title": "wsTONを出金",
                "message": "サイクル終了後に直接出金できます。wsTONを今すぐGRAMに交換する場合はこちら： "
            },
            "unstakeLiquidUsde": {
                "title": "tsUSDeを出金",
                "message": "ロック期間が終了すると（最初のステーキング解除申請から7日後）、すぐに出金できます。tsUSDeをUSDeに即時交換する場合はこちら： "
            },
            "learnMore": "情報",
            "moreInfo": "詳細",
            "calc": {
                "yearly": "年間報酬",
                "monthly": "月間報酬",
                "daily": "毎日の報酬",
                "note": "すべての手数料を含めて計算しています",
                "text": "収益シミュレーター",
                "yearlyTopUp": "追加入金後の利益",
                "yearlyTotal": "年間報酬総額",
                "yearlyCurrent": "現在の年間利益",
                "topUpTitle": "年間報酬",
                "goToTopUp": "チャージに進む"
            },
            "info": {
                "rate": "最大13.3%",
                "rateTitle": "APY",
                "frequency": "36時間ごと",
                "frequencyTitle": "報酬の頻度",
                "minDeposit": "最低入金額",
                "poolFee": "3.3%",
                "poolFeeTitle": "プール手数料",
                "depositFee": "入金手数料",
                "withdrawFee": "出金手数料",
                "withdrawRequestFee": "出金申請手数料",
                "withdrawCompleteFee": "出金完了申請手数料",
                "depositFeeDescription": "GRAMの入金手数料です。未使用分はウォレットに戻ります。",
                "withdrawFeeDescription": "出金手続きの手数料を支払うために送金する必要があるGRAMの数量です。未使用分はウォレット残高に戻ります。",
                "withdrawCompleteDescription": "出金完了手続きの手数料を支払うために送金する必要があるGRAMの数量です。未使用分はウォレット残高に戻ります。",
                "blockchainFee": "ブロックチェーン手数料",
                "cooldownTitle": "簡易手続き期間",
                "cooldownActive": "適用中",
                "cooldownInactive": "適用期間外",
                "cooldownDescription": "この期間はすべての取引がすぐに反映されます",
                "cooldownAlert": "各ステーキングサイクルの開始時には簡易手続き期間があります。この期間はサイクル終了を待たずにすぐ出金や追加入金ができます。出金時に再度取引を送信する必要がないため、出金手数料が半額になります。両方のプールが簡易手続き期間中であれば、サイクルの利益を失うことなくプール間で資金を移動できます。",
                "lockedAlert": "ステーキングサイクル中は入出金が保留されます。すべての取引はサイクル終了後に反映されます。"
            },
            "minAmountWarning": "最低額は{{minAmount}} GRAMです",
            "tryAgainLater": "しばらくしてからもう一度お試しください",
            "banner": {
                "estimatedEarnings": "年間の推定収益が{{amount}} GRAM ({{price}})減少します",
                "estimatedEarningsDev": "年間の推定収益が減少します",
                "message": "本当にステーキングを解除しますか？"
            },
            "activePools": "稼働中のプール",
            "analytics": {
                "operations": "操作",
                "operationsDescription": "チャージと出金",
                "analyticsTitle": "分析",
                "analyticsSubtitle": "合計利益",
                "labels": {
                    "week": "1週間",
                    "month": "1か月",
                    "year": "1年",
                    "allTime": "全期間"
                }
            }
        },
        "holders": {
            "title": "銀行口座",
            "loadingLongerTitle": "接続に問題があります",
            "loadingLonger": "インターネット接続を確認し、ページを再読み込みしてください。問題が続く場合はサポートにお問い合わせください。",
            "accounts": {
                "title": "支出",
                "prepaidTitle": "プリペイドカード",
                "account": "口座",
                "basicAccount": "決済用口座",
                "proAccount": "Pro口座",
                "noCards": "カードがありません",
                "prepaidCard": "Tonhubプリペイド *{{lastFourDigits}}",
                "prepaidCardDescription": "毎日のお支払いに使えるチャージ式カード",
                "hiddenCards": "非表示のカード",
                "hiddenAccounts": "非表示の口座",
                "primaryName": "メイン口座",
                "paymentName": "決済用口座 {{accountIndex}}",
                "vestingName": "信託口座 {{accountIndex}}",
                "vestingPrimaryName": "信託口座",
                "topUp": "口座に入金",
                "addNew": "新しい口座を追加",
                "network": "{{networkName}}ネットワーク"
            },
            "physicalCard": {
                "supportMessage": "Holdersの物理カードの配送について質問があります。"
            },
            "pageTitles": {
                "general": "Tonhubカード一覧",
                "card": "Tonhubカード",
                "cardDetails": "カード情報",
                "cardCredentials": "カード情報",
                "cardLimits": "カード{{cardNumber}}の利用限度額",
                "cardLimitsDefault": "カードの利用限度額",
                "cardDeposit": "GRAMをチャージ",
                "transfer": "送金",
                "cardSmartContract": "カードのスマートコントラクト",
                "setUpCard": "カードを設定",
                "pin": "暗証番号を変更"
            },
            "card": {
                "card": "カード",
                "cards": "Holdersのカード",
                "title": "Tonhubカード {{cardNumber}}",
                "defaultSubtitle": "どこでもカードでUSDTまたはGRAM払い",
                "defaultTitle": "Tonhubカード",
                "eurSubtitle": "Tonhub EUR",
                "type": {
                    "physical": "物理カード",
                    "virtual": "バーチャル"
                },
                "notifications": {
                    "type": {
                        "card_ready": "カードが有効になりました",
                        "deposit": "カードへのチャージ",
                        "charge": "支払い",
                        "charge_failed": "支払い",
                        "limits_change": {
                            "pending": "利用限度額を変更中",
                            "completed": "利用限度額が変更されました"
                        },
                        "card_withdraw": "ウォレットに送金",
                        "contract_closed": "コントラクトが終了しました",
                        "card_block": "カードがブロックされました",
                        "card_freeze": "カードが一時停止されました",
                        "card_unfreeze": "カードの一時停止が解除されました",
                        "card_paid": "銀行カードの発行"
                    },
                    "category": {
                        "deposit": "チャージ",
                        "card_withdraw": "送金",
                        "charge": "購入",
                        "charge_failed": "購入",
                        "other": "その他"
                    },
                    "status": {
                        "charge_failed": {
                            "limit": {
                                "onetime": "失敗（取引ごとの限度額超過）",
                                "daily": "失敗（日次利用限度額超過）",
                                "monthly": "失敗（月間利用限度額超過）"
                            },
                            "failed": "失敗"
                        },
                        "completed": "完了"
                    }
                }
            },
            "confirm": {
                "title": "本当にこの画面を閉じますか？",
                "message": "変更内容はすべて破棄されます"
            },
            "enroll": {
                "poweredBy": "TONを基盤に、Holdersの技術で実現",
                "description_1": "スマートコントラクトを管理できるのはあなただけです",
                "description_2": "あなた以外は資金にアクセスできません",
                "description_3": "お金は完全にあなたのものです",
                "moreInfo": "Holdersについて詳しく見る",
                "buttonSub": "本人確認（KYC）とカードの発行には約5分かかります",
                "failed": {
                    "title": "認可できませんでした",
                    "noAppData": "アプリのデータがありません",
                    "noDomainKey": "ドメインキーがありません",
                    "createDomainKey": "ドメインキーの作成中",
                    "fetchToken": "トークンの取得中",
                    "createSignature": "署名の作成中"
                },
                "ledger": {
                    "confirmTitle": "Ledgerで続ける",
                    "confirmMessage": "認可リクエストに署名し、ウォレットアドレスを確認してください"
                }
            },
            "otpBanner": {
                "title": "新しい支払いリクエスト",
                "accept": "承認",
                "decline": "拒否",
                "expired": "期限切れ"
            },
            "banner": {
                "fewMore": "あと少しで完了します",
                "ready": "本人確認が完了し、カードが使えるようになりました！",
                "readyAction": "今すぐ入手",
                "emailAction": "メールアドレスを確認",
                "kycAction": "本人確認",
                "failedAction": "認証に失敗しました",
                "dogsTitle": "DOGSに対応しました",
                "dogsSubtitle": "DOGSで簡単にカードにチャージ"
            },
            "dogsbanner": {
                "subtitle": "カードをDOGS仕様にカスタマイズして、追加機能を使いながら世界中でお支払いできます。",
                "action": "カードをカスタマイズ"
            },
            "transaction": {
                "type": {
                    "cardReady": "カードが有効になりました",
                    "accountReady": "口座が有効になりました",
                    "deposit": "口座への入金",
                    "prepaidTopUp": "プリペイドカードへのチャージ",
                    "payment": "支払い",
                    "decline": "拒否",
                    "refund": "返金",
                    "limitsChanging": "利用限度額を変更中",
                    "limitsChanged": "利用限度額が変更されました",
                    "cardWithdraw": "ウォレットに送金",
                    "contractClosed": "コントラクトが終了しました",
                    "cardBlock": "カードがブロックされました",
                    "cardFreeze": "カードが一時停止されました",
                    "cardUnfreeze": "カードの一時停止が解除されました",
                    "cardPaid": "銀行カードの発行",
                    "unknown": "不明"
                },
                "rejectReason": {
                    "approve": "該当なし",
                    "generic": "問題が発生したようです。もう一度お試しください。問題が続く場合はサポートにお問い合わせください。",
                    "fraud_or_ban": "問題が発生したようです。もう一度お試しください。問題が続く場合はサポートにお問い合わせください。",
                    "not_able_to_trace_back_to_original_transaction": "問題が発生したようです。もう一度お試しください。問題が続く場合はサポートにお問い合わせください。",
                    "do_not_honour": "この加盟店での取引を処理できません。",
                    "card_not_effective": "カードがブロックされているため、取引が拒否されました。アプリからブロックを解除するか、サポートにお問い合わせください。",
                    "expired_card": "カードの有効期限が切れています。アプリから新しいカードをお申し込みください。",
                    "incorrect_pin": "暗証番号に問題があるようです。入力内容を確認してもう一度お試しください。問題が続く場合はサポートにお問い合わせください。",
                    "cvc2_or_cvv2_incorrect": "CVVが正しくありません。カード裏面の三桁のコードを確認してもう一度お試しください。",
                    "incorrect_expiry_date": "入力した有効期限が正しくありません。カードまたはアプリで有効期限を確認してもう一度お試しください。",
                    "invalid_card_number": "入力したカード番号が正しくありません。カードまたはアプリで番号を確認してもう一度お試しください。",
                    "blocked_merchant_country_code": "この国ではカードを利用できません。",
                    "insufficient_funds": "口座残高が不足しているため、取引を完了できません。口座に入金してもう一度お試しください。",
                    "exceeds_contactless_payments_daily_limit": "日次利用限度額を超えるため、取引が拒否されました。サポートに問い合わせるか、明日もう一度お試しください。",
                    "exceeds_contactless_payments_monthly_limit": "月間利用限度額を超えるため、取引が拒否されました。サポートに問い合わせるか、しばらくしてからもう一度お試しください。",
                    "exceeds_contactless_payments_transaction_limit": "取引ごとの上限額を超えるため、取引が拒否されました。サポートにお問い合わせください。",
                    "exceeds_contactless_payments_weekly_limit": "週間利用限度額を超えるため、取引が拒否されました。サポートに問い合わせるか、しばらくしてからもう一度お試しください。",
                    "exceeds_daily_overall_limit": "カードの日次利用限度額を超えるため、取引が拒否されました。サポートに問い合わせるか、明日もう一度お試しください。",
                    "exceeds_internet_purchase_payments_daily_limit": "オンライン取引の日次限度額を超えるため、取引が拒否されました。サポートに問い合わせるか、明日もう一度お試しください。",
                    "exceeds_internet_purchase_payments_monthly_limit": "オンライン取引の月間限度額を超えるため、取引が拒否されました。サポートに問い合わせるか、しばらくしてからもう一度お試しください。",
                    "exceeds_internet_purchase_payments_transaction_limit": "取引ごとの上限額を超えるため、取引が拒否されました。サポートにお問い合わせください。",
                    "exceeds_internet_purchase_payments_weekly_limit": "オンライン取引の週間限度額を超えるため、取引が拒否されました。サポートに問い合わせるか、しばらくしてからもう一度お試しください。",
                    "exceeds_monthly_overall_limit": "カードの月間利用限度額を超えるため、取引が拒否されました。サポートに問い合わせるか、しばらくしてからもう一度お試しください。",
                    "exceeds_purchases_daily_limit": "カードの日次利用限度額を超えるため、取引が拒否されました。サポートに問い合わせるか、明日もう一度お試しください。",
                    "exceeds_purchases_monthly_limit": "カードの月間利用限度額を超えるため、取引が拒否されました。サポートに問い合わせるか、しばらくしてからもう一度お試しください。",
                    "exceeds_purchases_transaction_limit": "取引ごとの上限額を超えるため、取引が拒否されました。サポートにお問い合わせください。",
                    "exceeds_purchases_weekly_limit": "カードの週間利用限度額を超えるため、取引が拒否されました。サポートに問い合わせるか、しばらくしてからもう一度お試しください。",
                    "exceeds_settlement_risk_limit": "取引ごとの上限額を超えたため、取引が拒否されました。サポートにお問い合わせください。",
                    "exceeds_weekly_overall_limit": "カードの週間利用限度額を超えるため、取引が拒否されました。サポートに問い合わせるか、しばらくしてからもう一度お試しください。",
                    "exceeds_withdrawal_amount_limit": "カードの現金引き出し限度額を超えるため、取引が拒否されました。サポートにお問い合わせください。",
                    "exceeds_withdrawal_maximum_limit": "カードの現金引き出し限度額を超えるため、取引が拒否されました。サポートにお問い合わせください。",
                    "exceeds_withdrawal_minimum_limit": "取引金額が正しくありません",
                    "exceeds_withdrawals_daily_limit": "カードの日次現金引き出し限度額を超えるため、取引が拒否されました。サポートに問い合わせるか、明日もう一度お試しください。",
                    "exceeds_withdrawals_monthly_limit": "カードの月間現金引き出し限度額を超えるため、取引が拒否されました。サポートに問い合わせるか、しばらくしてからもう一度お試しください。",
                    "exceeds_withdrawals_transaction_limit": "カードの現金引き出し限度額を超えたため、取引が拒否されました。サポートにお問い合わせいただくか、明日もう一度お試しください。",
                    "exceeds_withdrawals_weekly_limit": "カードの週間現金引き出し限度額を超えるため、取引が拒否されました。サポートに問い合わせるか、しばらくしてからもう一度お試しください。",
                    "transaction_not_permitted_to_card_holder": "この取引の種類には対応していません。加盟店にお問い合わせください。",
                    "blocked_merchant_category_code": "この加盟店での取引を処理できません。",
                    "blocked_merchant_id": "この加盟店での取引を処理できません。",
                    "blocked_merchant_name": "この加盟店での取引を処理できません。",
                    "blocked_terminal_id": "問題が発生したようです。もう一度お試しください。問題が続く場合はサポートにお問い合わせください。",
                    "no_card_record": "問題が発生したようです。もう一度お試しください。問題が続く場合はサポートにお問い合わせください。",
                    "suspected_fraud": "問題が発生したようです。もう一度お試しください。問題が続く場合はサポートにお問い合わせください。",
                    "token_not_effective": "問題が発生したようです。もう一度お試しください。問題が続く場合はサポートにお問い合わせください。",
                    "client_system_malfunction": "問題が発生したようです。もう一度お試しください。問題が続く場合はサポートにお問い合わせください。",
                    "system_malfunction": "問題が発生したようです。もう一度お試しください。問題が続く場合はサポートにお問い合わせください。",
                    "contactless_payments_switched_off": "カードのタッチ決済が無効になっているため、取引が拒否されました。サポートにお問い合わせください。",
                    "internet_purchase_payments_switched_off": "カードのオンライン決済が無効になっているため、取引が拒否されました。サポートにお問い合わせください。",
                    "withdrawals_switched_off": "カードの現金引き出しが無効になっているため、取引が拒否されました。サポートにお問い合わせください。",
                    "purchases_switched_off": "カードでの購入が無効になっているため、取引が拒否されました。サポートにお問い合わせください。",
                    "advice_acknowledged_no_financial_liability_accepted": "この加盟店での取引を処理できません。",
                    "merchant_without_3ds": "この加盟店での取引を処理できません。"
                },
                "to": {
                    "single": "送金先",
                    "prepaidCard": "プリペイドカードへ",
                    "wallet": "ウォレットへ",
                    "account": "口座へ"
                },
                "from": {
                    "single": "送金元",
                    "prepaidCard": "プリペイドカードから",
                    "wallet": "ウォレットから",
                    "account": "口座から"
                },
                "category": {
                    "transfers": "出金",
                    "purchase": "購入",
                    "cash": "現金の引き出し",
                    "other": "その他",
                    "deposit": "チャージ"
                },
                "status": {
                    "failed": "失敗",
                    "overOnetimeFailed": "失敗（取引ごとの限度額超過）",
                    "overDailyFailed": "失敗（日次利用限度額超過）",
                    "overMonthlyFailed": "失敗（月間利用限度額超過）",
                    "complete": "完了"
                },
                "statsBlock": {
                    "title": "取引",
                    "description": "{{month}}の支出",
                    "spent": "利用額",
                    "in": "（{{month}}）"
                },
                "list": {
                    "emptyText": "取引はまだありません"
                },
                "single": {
                    "report": "問題を報告"
                },
                "pendingPopover": {
                    "title": "保留中の取引",
                    "cancelButtonText": "取引の詳細を表示",
                    "text": "ブロックチェーン上で検証中です。数分かかることがあります。"
                }
            },
            "noDirectDeposit": {
                "warningTitle": "直接入金には対応していません",
                "alertTitle": "コントラクトを更新しました",
                "alertDescription": "新しい口座を開設し、すべての資金とカードを移してください。新しい口座はより安全で、直接入金にも対応しています。",
                "buttonTitle": "新しい口座を開設"
            },
            "dogsInvite": {
                "title": "DOGSカードを始めましょう",
                "subtitle": "ここからDOGSカードを発行して、DOGSで直接チャージできます。お申し込みからチャージまで簡単に行えます。"
            }
        }
    },
    "welcome": {
        "title": "Tonhub",
        "titleDev": "Ton Sandboxウォレット",
        "subtitle": "シンプルで安全なTONウォレット",
        "subtitleDev": "開発者向けウォレット",
        "createWallet": "新しいウォレットを作成",
        "importWallet": "すでにウォレットを持っている",
        "slogan": "新しいTonhubへようこそ",
        "sloganDev": "Ton Sandboxへようこそ",
        "slide_1": {
            "title": "安心のセキュリティ",
            "subtitle": "信頼性の高いスマートコントラクトに加え、パスコードとTouch IDまたはFace IDで保護します。すべての取引は分散型ブロックチェーン上で行われます。"
        },
        "slide_2": {
            "title": "便利な暗号資産カードも利用できます",
            "subtitle": "今すぐカードを注文。内部送金もお買い物も数分で完了。\nすべてを叶える、Tonhubならではのカード"
        },
        "slide_3": {
            "title": "スピーディーな取引",
            "subtitle": "TON独自の仕組みにより、取引は数秒で完了します"
        }
    },
    "legal": {
        "title": "利用条件",
        "subtitle": "以下の内容を読み、同意します：",
        "create": "バックアップを作成",
        "createSubtitle": "リカバリーフレーズは安全な場所に保管し、誰にも教えないでください。端末を紛失した場合、ウォレットにアクセスできる唯一の手段です。",
        "privacyPolicy": "プライバシーポリシー",
        "termsOfService": "利用規約"
    },
    "create": {
        "addNew": "新しいウォレットを作成",
        "inProgress": "作成中…",
        "backupTitle": "リカバリーフレーズ",
        "backupSubtitle": "この24個の単語を表示された順番どおりに書き留め、他人に知られない場所に保管してください。",
        "okSaved": "書き留めました",
        "copy": "クリップボードにコピー"
    },
    "import": {
        "title": "リカバリーフレーズを入力",
        "subtitle": "ウォレットへのアクセスを復元するには、作成時に書き留めた24個の秘密の単語を入力してください。",
        "fullSeedPlaceholder": "24個の秘密の単語を入力",
        "fullSeedPaste": "または、単語をスペースで区切ってリカバリーフレーズ全体を貼り付けてください"
    },
    "secure": {
        "title": "ウォレットを保護",
        "titleUnprotected": "端末が保護されていません",
        "subtitle": "生体認証を使うと、本人以外が送金を承認するリスクを減らせます。",
        "subtitleUnprotected": "資産を保護するため、端末のパスコードを有効にすることを強くおすすめします。",
        "subtitleNoBiometrics": "資産を保護するため、端末の生体認証を有効にすることを強くおすすめします。本人以外が送金を承認するリスクを減らせます。",
        "messageNoBiometrics": "資産を保護するため、端末の生体認証を有効にすることを強くおすすめします。",
        "protectFaceID": "Face IDを有効にする",
        "protectTouchID": "Touch IDを有効にする",
        "protectBiometrics": "生体認証を有効にする",
        "protectPasscode": "端末のパスコードを有効にする",
        "upgradeTitle": "アップグレードが必要です",
        "upgradeMessage": "アップグレードのため、アプリにウォレットの鍵へのアクセスを許可してください。アップグレード中に資金が移動することはありません。鍵のバックアップがあることを必ずご確認ください。",
        "allowUpgrade": "アップグレードを許可",
        "backup": "秘密の単語をバックアップ",
        "onLaterTitle": "あとで設定",
        "onLaterMessage": "保護機能はあとで設定画面から設定できます",
        "onLaterButton": "あとで設定",
        "onBiometricsError": "生体認証に失敗しました",
        "lockAppWithAuth": "アプリへのログイン時に認証する",
        "methodPasscode": "パスコード",
        "passcodeSetupDescription": "PINを設定すると第三者によるウォレットへの不正アクセスを防ぐのに役立ちます"
    },
    "backup": {
        "title": "リカバリーフレーズ",
        "subtitle": "以下の24個の単語を順番どおりに書き留め、他人に知られない安全な場所に保管してください。"
    },
    "backupIntro": {
        "title": "ウォレットをバックアップしてください",
        "subtitle": "24個の秘密の単語を確実に保存しましたか？",
        "saved": "はい、保存しました",
        "goToBackup": "いいえ、バックアップに戻る"
    },
    "errors": {
        "incorrectWords": {
            "title": "単語が正しくありません",
            "message": "入力した秘密の単語が正しくありません。入力内容を確認してもう一度お試しください。"
        },
        "secureStorageError": {
            "title": "セキュアストレージのエラー",
            "message": "データを保存できませんでした。"
        },
        "title": "おっと！",
        "invalidNumber": "有効な数値ではありません。入力内容を確認して、もう一度お試しください。",
        "codeTooManyAttempts": "試行回数が多すぎます。15分後にもう一度お試しください。",
        "codeInvalid": "コードが無効です。コードを確認してもう一度お試しください。",
        "unknown": "おっと、原因不明のエラーです。何が起きたのかわかりません。電源を切って入れ直してみてください。"
    },
    "confirm": {
        "logout": {
            "title": "本当にこのアプリからウォレットを切断し、アプリ内のご自身のデータをすべて削除しますか？",
            "selectedWalletMessage": "この端末から削除されるのはこのウォレットだけです。接続を解除する前に、リカバリーフレーズを保存したことを確認してください。",
            "message": "この端末からすべてのアカウントが削除されます。続行する前に、24個の秘密の単語をバックアップしたことを確認してください。"
        },
        "changeCurrency": "メイン通貨を{{currency}}に変更"
    },
    "neocrypto": {
        "buttonTitle": "購入",
        "alert": {
            "title": "お支払いの流れ",
            "message": "必須項目に入力 -> 暗号資産を選び、ウォレットアドレスと購入金額を指定 -> 支払いへ進む -> 請求先情報を正確に入力。クレジットカード決済は提携先が安全に処理します -> 購入を完了。アカウントは不要です！"
        },
        "title": "クレジットカードでUSD、EUR、RUBを使ってGRAMを購入",
        "description": "Neocryptoに移動します。決済サービスを提供するNeocryptoは、第三者が所有する独立したプラットフォームです。\n\nご利用前にNeocryptoの利用規約を読み、同意してください。",
        "doNotShow": "Neocryptoでは今後表示しない",
        "termsAndPrivacy": "以下の内容を読み、同意します： ",
        "confirm": {
            "title": "本当にこのフォームを閉じますか？",
            "message": "変更内容はすべて破棄されます"
        }
    },
    "known": {
        "deposit": "入金",
        "depositOk": "入金を受け付けました",
        "withdraw": "{{coins}} GRAMの出金申請",
        "withdrawAll": "全額の出金を申請",
        "withdrawLiquid": "出金",
        "withdrawCompleted": "出金が完了しました",
        "withdrawRequested": "出金を申請しました",
        "upgrade": "コードを{{hash}}にアップグレード",
        "upgradeOk": "アップグレードが完了しました",
        "cashback": "Tokenback",
        "tokenSent": "トークンを送信しました",
        "tokenReceived": "トークンを受け取りました",
        "holders": {
            "topUpTitle": "チャージ金額",
            "accountTopUp": "{{amount}} GRAMをチャージ",
            "accountJettonTopUp": "口座への入金",
            "limitsChange": "利用限度額の変更",
            "limitsTitle": "利用限度額",
            "limitsOneTime": "取引ごと",
            "limitsDaily": "日次",
            "limitsMonthly": "月間",
            "accountLimitsChange": "利用限度額の変更"
        }
    },
    "jetton": {
        "token": "トークン",
        "productButtonTitle": "トークン",
        "productButtonSubtitle": "{{jettonName}}とその他{{count}}件",
        "hidden": "非表示のトークン",
        "liquidPoolDescriptionDedust": "DeDust DEXの{{name0}}/{{name1}}の流動性",
        "liquidPoolDescriptionStonFi": "STON.fi DEXの{{name0}}/{{name1}}の流動性",
        "emptyBalance": "残高なし",
        "jettonsNotFound": "トークンが見つかりませんでした"
    },
    "connections": {
        "extensions": "拡張機能",
        "connections": "接続"
    },
    "accounts": {
        "active": "有効",
        "noActive": "有効な口座はありません",
        "disabled": "非表示",
        "alertActive": "{{symbol}}を有効にする",
        "alertDisabled": "{{symbol}}を非表示にする",
        "description": "ホーム画面の口座ボタンを長押しするか、このメニューで口座をタップすると、ホーム画面での表示・非表示を切り替えられます。",
        "noAccounts": "口座はまだありません"
    },
    "spamFilter": {
        "minAmount": "GRAMの最低額",
        "dontShowComments": "スパム取引のコメントを表示しない",
        "minAmountDescription": "{{amount}} GRAM未満の取引は自動的にスパムとしてマークされます",
        "applyConfig": "選択したスパムフィルター設定を適用",
        "denyList": "手動スパムフィルター",
        "denyListEmpty": "ブロック中のアドレスはありません",
        "unblockConfirm": "アドレスのブロックを解除",
        "blockConfirm": "アドレスをスパムとしてマーク",
        "description": "アドレスを手動でブロックするには、取引またはアドレスのメニューを開き、「アドレスをスパムとしてマーク」を選択します。"
    },
    "security": {
        "title": "セキュリティ",
        "passcodeSettings": {
            "setupTitle": "PINを設定",
            "confirmTitle": "PINを確認",
            "changeTitle": "PINを変更",
            "resetTitle": "PINをリセット",
            "resetDescription": "PINを忘れた場合は、ウォレット作成時に書き留めた24個の秘密の単語を入力してリセットできます。",
            "resetAction": "リセット",
            "error": "PINが違います",
            "tryAgain": "再試行",
            "success": "PINを設定しました",
            "enterNew": "PINを作成",
            "confirmNew": "新しいPINを確認",
            "enterCurrent": "PINを入力",
            "enterPrevious": "現在のPINを入力",
            "enterNewDescription": "PINを設定すると、アプリをより安全に利用できます",
            "changeLength": "{{length}}桁のPINを使用",
            "forgotPasscode": "PINをお忘れですか？",
            "logoutAndReset": "ログアウトして端末内のウォレットデータをすべて消去"
        },
        "auth": {
            "biometricsPermissionCheck": {
                "title": "許可が必要です",
                "message": "本人確認のため、アプリに生体認証の使用を許可してください",
                "openSettings": "設定を開く",
                "authenticate": "パスコードで認証"
            },
            "biometricsSetupAgain": {
                "title": "新しい生体情報を検出しました",
                "message": "セキュリティ設定で生体認証を再設定してください",
                "setup": "設定する",
                "authenticate": "パスコードで続ける"
            },
            "biometricsReenable": {
                "title": "生体認証を再び有効にしますか？",
                "message": "端末の生体情報が変更されたため、生体認証が無効になりました。今すぐ有効に戻せます。",
                "enable": "有効にする",
                "notNow": "今はしない"
            },
            "biometricsCooldown": {
                "title": "生体認証を一時停止中",
                "message": "しばらくしてからもう一度試すか、端末をロックして端末のパスコードで解除し、生体認証を有効にしてください。"
            },
            "biometricsCorrupted": {
                "title": "生体認証が利用できず、PINも未設定です",
                "message": "「復元」をタップする前に、24個の秘密の単語が手元にあることを確認してください。「復元」をタップするとログアウトし、端末内のウォレットデータが消去されます。その単語を使ってウォレットを復元してください。",
                "messageLogout": "「ログアウト」をタップすると、この端末からすべてのウォレットが削除されます。事前にすべて復元できることを確認してください。",
                "logout": "ログアウト",
                "restore": "復元"
            },
            "canceled": {
                "title": "キャンセルしました",
                "message": "認証がキャンセルされました。もう一度お試しください。"
            }
        }
    },
    "report": {
        "title": "報告",
        "scam": "詐欺",
        "bug": "不具合",
        "spam": "スパム",
        "offense": "不快なコンテンツ",
        "posted": "報告を送信しました",
        "error": "報告を送信できませんでした",
        "message": "メッセージ（必須）",
        "reason": "報告の理由"
    },
    "review": {
        "title": "拡張機能を評価",
        "rating": "評価",
        "review": "レビュー（任意）",
        "heading": "タイトル",
        "error": "レビューを投稿できませんでした",
        "posted": "ご意見ありがとうございます！",
        "postedDescription": "レビューは審査後に公開されます"
    },
    "deleteAccount": {
        "title": "本当にアカウントを削除しますか？",
        "action": "アカウントとすべてのデータを削除",
        "logOutAndDelete": "ログアウトしてすべてのデータを削除",
        "description": "この端末からすべてのデータと選択中のウォレットが削除されます。ブロックチェーン上のアカウントも削除されます。\nすべてのGRAMを別のウォレットに送金する必要があります。取引を完了するため、続行する前に口座残高が{{amount}} GRAMを超えていることを確認してください。",
        "complete": "アカウントを削除しました",
        "error": {
            "hasNfts": "ウォレットにNFTが残っています。アカウントを削除するには、NFTを別のウォレットに送ってください。",
            "fetchingNfts": "ウォレットにNFTがあるか確認できませんでした。アカウントを削除するには、NFTが残っていないことを確認してください。",
            "hasUSDTBalanceTitle": "ウォレットにUSDTの残高があります",
            "hasUSDTBalanceMessage": "アカウントを削除するには、USDTを別のウォレットに送ってください。"
        },
        "confirm": {
            "selectedWalletTitle": "選択したウォレットを削除しますか？",
            "selectedWalletMessage": "アプリから削除されるのはこのウォレットだけです。このウォレット内のすべてのGRAMが指定したアドレスに送金されます。\n続行する前に送金先アドレスをよく確認してください。この取引には標準のブロックチェーン手数料がかかります。",
            "title": "本当にこのアプリからアカウントとすべてのデータを削除しますか？",
            "message": "このアプリからアカウントとすべてのデータが削除され、指定したウォレットアドレスにすべてのGRAMが送金されます。\n続行する前に送金先アドレスをよく確認してください。この取引には標準のブロックチェーン手数料がかかります。"
        },
        "checkRecipient": "送金先を確認",
        "checkRecipientDescription": "アカウントを無効にするには、すべての資金を別のウォレット（受取人のアドレス）に送る必要があります。続行する前にアドレスを慎重に確認してください。"
    },
    "logout": {
        "title": "本当に{{name}}からログアウトしますか？",
        "logoutDescription": "ウォレットにアクセスできなくなります。リカバリーフレーズは保存しましたか？"
    },
    "contacts": {
        "title": "連絡先一覧",
        "contact": "連絡先",
        "unknown": "不明",
        "contacts": "自分の連絡先",
        "name": "名",
        "lastName": "姓",
        "company": "会社名",
        "add": "連絡先を追加",
        "edit": "編集",
        "save": "保存",
        "notes": "メモ",
        "alert": {
            "name": "名前が正しくありません",
            "nameDescription": "連絡先の名前は空欄にできません。126文字以内で入力してください。",
            "notes": "入力内容が正しくありません",
            "notesDescription": "連絡先の各項目は280文字以内で入力してください"
        },
        "delete": "連絡先を削除",
        "empty": "連絡先はまだありません",
        "description": "アドレスを連絡先に追加するには、取引やアドレスを長押しするか、「連絡先を追加」ボタンが表示されていればタップします。下にある最近の取引からアドレスを選ぶこともできます。",
        "contactAddress": "連絡先のアドレス",
        "search": "名前またはウォレットアドレス",
        "new": "新しい連絡先"
    },
    "currency": {
        "USD": "米ドル",
        "EUR": "ユーロ",
        "RUB": "ロシアルーブル",
        "GBP": "英ポンド",
        "CHF": "スイスフラン",
        "CNY": "中国人民元",
        "KRW": "韓国ウォン",
        "IDR": "インドネシアルピア",
        "INR": "インドルピー",
        "JPY": "日本円"
    },
    "txActions": {
        "addressShare": "アドレスを共有",
        "addressContact": "アドレスを連絡先に追加",
        "addressContactEdit": "連絡先を編集",
        "addressMarkSpam": "アドレスをスパムとしてマーク",
        "viewInExplorer": "エクスプローラーで表示",
        "txShare": "取引を共有",
        "txRepeat": "同じ取引をもう一度行う",
        "view": "Tonviewerで表示",
        "share": {
            "address": "TONアドレス",
            "transaction": "TONの取引"
        }
    },
    "hardwareWallet": {
        "ledger": "Ledger",
        "title": "Ledgerを接続",
        "description": "Ledgerハードウェアウォレット",
        "installationIOS": "Ledgerのロックを解除し、Bluetoothでスマートフォンに接続して、Tonhubからのアクセスを許可してください。",
        "installationAndroid": "Ledgerのロックを解除し、BluetoothまたはUSBケーブルでスマートフォンに接続して、Tonhubからのアクセスを許可してください。",
        "installationGuide": "LedgerをTONに接続する方法",
        "connectionDescriptionAndroid": "USBまたはBluetoothでLedgerを接続",
        "connectionDescriptionIOS": "BluetoothでLedgerを接続",
        "connectionHIDDescription_1": "1. Ledgerの電源を入れ、ロックを解除します",
        "connectionHIDDescription_2": "2.「続ける」をタップします",
        "openTheAppDescription": "LedgerでTONアプリを開いてください",
        "unlockLedgerDescription": "Ledgerのロックを解除してください",
        "chooseAccountDescription": "使用するアカウントを選択してください",
        "bluetoothScanDescription_1": "1. Ledgerの電源を入れ、ロックを解除します",
        "bluetoothScanDescription_2": "2. Bluetoothがオンになっていることを確認します",
        "bluetoothScanDescription_3": "3.「スキャン」をタップして利用可能なデバイスを検索し、お使いのLedger Nano Xを選択します",
        "bluetoothScanDescription_3_and": "3.「スキャン」をタップして利用可能なデバイスを検索します。端末の位置情報へのアクセスと、付近のデバイスを検索する許可が必要です。",
        "bluetoothScanDescription_4_and": "4. お使いのLedger Nano Xを選択します",
        "openAppVerifyAddress": "選択したアカウントのアドレスを確認し、指示が表示されたらLedgerのTONアプリでアドレスを照合してください。",
        "devices": "お使いのデバイス",
        "connection": "接続",
        "actions": {
            "connect": "Ledgerを接続",
            "selectAccount": "アカウントを選択",
            "account": "アカウント #{{account}}",
            "loadAddress": "アドレスを確認",
            "connectHid": "USBでLedgerを接続",
            "connectBluetooth": "BluetoothでLedgerを接続",
            "scanBluetooth": "再スキャン",
            "confirmOnLedger": "Ledgerで確認",
            "sending": "取引を待っています",
            "sent": "取引を送信しました",
            "mainAddress": "メインアドレス",
            "givePermissions": "許可する"
        },
        "confirm": {
            "add": "本当にこのアプリを追加しますか？",
            "remove": "本当にこのアプリを削除しますか？"
        },
        "errors": {
            "bleTitle": "Bluetoothエラー",
            "noDevice": "デバイスが見つかりません",
            "appNotOpen": "LedgerでTONアプリが開いていません",
            "openApp": "LedgerでTONアプリを開いてください",
            "turnOnBluetooth": "Bluetoothをオンにしてもう一度お試しください",
            "lostConnection": "Ledgerとの接続が切れました",
            "transactionNotFound": "取引が見つかりません",
            "transactionRejected": "取引が拒否されました",
            "transferFailed": "送金に失敗しました",
            "permissions": "Bluetoothと位置情報へのアクセスを許可してください",
            "unknown": "不明なエラー",
            "reboot": "端末を再起動してもう一度お試しください",
            "turnOnLocation": "位置情報サービスをオンにしてもう一度お試しください。付近のデバイスを検索するために必要です。",
            "locationServicesUnauthorized": "位置情報の利用が許可されていません",
            "bluetoothScanFailed": "Bluetoothのスキャンに失敗しました",
            "unsafeTransfer": "TON Ledgerアプリでブラインド署名を許可してください",
            "userCanceled": "Ledgerで拒否されました",
            "updateApp": "Ledger LiveでTONアプリを最新バージョンに更新してください",
            "permissionsIos": "Bluetoothへのアクセスを許可してください"
        },
        "moreAbout": "Ledgerについて詳しく見る",
        "verifyAddress": {
            "title": "Ledgerでアドレスを確認",
            "message": "Ledgerで次のアドレスを照合してください：{{address}}",
            "action": "確認",
            "invalidAddressTitle": "アドレスが無効です",
            "invalidAddressMessage": "このアドレスは無効です。アドレスを確認してもう一度お試しください。",
            "failed": "アドレスを確認できませんでした",
            "failedMessage": "Ledgerを再接続してもう一度お試しください",
            "verifying": "Ledgerで承認",
            "validAddressTitle": "このアドレスは有効です"
        }
    },
    "devTools": {
        "webView": {
            "domainKey": "ドメインキー",
            "createDomainKey": "ドメインキーを作成",
            "exists": "あり",
            "missing": "ドメインキーがありません",
            "mainButtonApi": "メインボタンAPI",
            "statusBarApi": "ステータスバーAPI",
            "toasterApi": "トースト通知API",
            "queryApi": "クエリAPI"
        },
        "logs": {
            "empty": "送信するエラーはありません",
            "result": "送信済み：{{sent}}、失敗：{{failed}}",
            "confirmClear": "本当に保存済みのエラーをすべて削除しますか？",
            "clear": "すべてのエラーを消去",
            "cleared": "すべてのエラーを消去しました",
            "title": "エラーログ",
            "stored": "保存済みのエラー",
            "sending": "送信中…（{{sent}}/{{total}}）",
            "sendAll": "すべてのエラーを送信",
            "refresh": "更新",
            "recent": "最近のエラー"
        },
        "storage": {
            "kind": "ストレージの種類",
            "ref": "ストレージ参照",
            "key": "ストレージキー",
            "biometrics": "生体認証の状態",
            "unset": "未設定",
            "passcode": "パスコードの状態",
            "check": "鍵の保管状況を再確認",
            "local": "WebViewのローカルストレージ",
            "openHolders": "状態を確認するには、まずHolders口座を開いてください",
            "object": "LocalStorageオブジェクト",
            "readWrite": "LocalStorageの読み書き",
            "size": "LocalStorageのサイズ",
            "count": "キーの数",
            "noKeys": "キーがありません"
        },
        "unavailable": "利用不可",
        "available": "利用可能",
        "copyPrivateKeyTitle": "秘密鍵をクリップボードにコピー",
        "copyPrivateKeyWarning": "警告！秘密鍵をクリップボードにコピーするのは危険です。自己責任で続行してください。Phantomウォレットへのエクスポートにのみ使用してください。",
        "copySolanaKey": "Solanaの秘密鍵をコピー",
        "clearCache": "キャッシュを消去してリセット",
        "storageStatus": "ストレージの状態",
        "screenProtector": "画面保護",
        "enabled": "有効",
        "disabled": "無効",
        "refetchCards": "カードを再取得",
        "refetchStatus": "状態を再取得",
        "devWebView": "開発用WebView",
        "exportWallets": "🔐 PGPでウォレットをエクスポート",
        "importWallets": "📥 PGPでウォレットをインポート",
        "openLedgerSignData": "LedgerSignDataを開く",
        "storeCode": "ストアコード",
        "countryCode": "国コード",
        "holdersChat": "HoldersのAIチャット",
        "greeting": "こんにちは、お元気ですか？",
        "flags": {
            "endpoint": "Whales Connectのエンドポイント",
            "resetTo": "{{endpoint}}にリセットしますか？",
            "flag": "フラグ：{{key}}",
            "restart": "変更を反映するにはアプリを再起動してください。",
            "reset": "リセット",
            "defaultValue": "{{value}}（デフォルト）",
            "prompt": "デフォルト：{{endpoint}}。空欄にするとデフォルトに戻ります。"
        },
        "ledger": {
            "notConnected": "未接続",
            "title": "Ledgerでアプリデータに署名",
            "dataCell": "データセル（Base64）",
            "extCell": "拡張セル（Base64）",
            "request": "リクエスト",
            "signature": "署名",
            "cell": "セル",
            "timestamp": "タイムスタンプ"
        },
        "pgp": {
            "noWallet": "ウォレットが選択されていません",
            "enterKey": "受取人のPGP公開鍵を入力してください",
            "invalidKey": "PGP公開鍵の形式が無効です",
            "encrypted": "暗号化しました！",
            "encryptFailed": "ウォレットを暗号化できませんでした",
            "exportTitle": "PGPエクスポート",
            "exportHint": "現在のウォレットのリカバリーフレーズをPGPで暗号化します。暗号化されたバックアップを作成するには、受取人の公開鍵を入力してください。",
            "wallet": "エクスポートするウォレット",
            "recipientKey": "受取人のPGP公開鍵",
            "encrypting": "暗号化中…",
            "encrypt": "🔐 暗号化",
            "message": "暗号化されたメッセージ",
            "sendHint": "タップしてコピーし、暗号化されたこのメッセージを受取人に送ってください。",
            "loadFailed": "PGP鍵ペアを読み込めませんでした",
            "created": "PGP鍵ペアを作成しました！",
            "createFailed": "PGP鍵ペアを生成できませんでした",
            "paste": "暗号化されたメッセージを貼り付けてください",
            "missingKeys": "鍵ペアがありません。読み込むか、新しく作成してください。",
            "invalidMessage": "PGP暗号化メッセージの形式が無効です",
            "walletMissing": "復号したデータにウォレットが見つかりません",
            "invalidPhrase": "暗号化されたデータ内のリカバリーフレーズが無効です",
            "alreadyExists": "両方のバージョンのウォレットがすでに存在します",
            "imported": "ウォレット「{{name}}」をインポートしました",
            "decryptFailed": "メッセージを復号できませんでした。ご自身の公開鍵で暗号化されていることを確認してください。",
            "importTitle": "PGPインポート",
            "importHint": "PGPで暗号化したバックアップからウォレットをインポートします。ご自身の公開鍵を送信者と共有し、届いた暗号化メッセージを下に貼り付けてください。",
            "publicKey": "あなたの公開鍵",
            "noKeypair": "PGP鍵ペアがまだありません。暗号化されたウォレットのバックアップを受け取るには、鍵ペアを作成してください。",
            "creating": "作成中…",
            "create": "🔐 PGP鍵ペアを作成",
            "unlockHint": "PGP鍵ペアは安全に保管されています。ロックを解除すると公開鍵を確認できます。",
            "unlock": "🔓 PGP鍵ペアのロックを解除",
            "share": "送信者があなた宛てにバックアップを暗号化できるよう、この公開鍵を共有してください。",
            "copyPublic": "📋 公開鍵をコピー",
            "pasteHint": "受け取った暗号化メッセージを貼り付けてください。",
            "importing": "インポート中…",
            "importWallet": "📥 ウォレットをインポート",
            "complete": "✅ インポート完了"
        },
        "switchNetwork": "ネットワーク",
        "switchNetworkAlertTitle": "{{network}}ネットワークに切り替え中",
        "switchNetworkAlertMessage": "本当にネットワークを切り替えますか？",
        "switchNetworkAlertAction": "切り替える",
        "copySeed": "リカバリーフレーズをコピー",
        "copySeedAlertTitle": "24個の単語からなるリカバリーフレーズをクリップボードにコピー",
        "copySeedAlertMessage": "警告！24個の単語からなるリカバリーフレーズをクリップボードにコピーするのは危険です。自己責任で続行してください。",
        "copySeedAlertAction": "コピー",
        "holdersOfflineApp": "Holdersオフラインアプリ"
    },
    "wallets": {
        "choose_versions": "追加するウォレットを選択",
        "noVersionTitle": "バージョンを選択",
        "noVersionDescription": "ウォレットのバージョンが選択されていません",
        "switchToAlertTitle": "{{wallet}}に切り替え中",
        "switchToAlertMessage": "本当にウォレットを切り替えますか？",
        "switchToAlertAction": "切り替える",
        "addNewTitle": "ウォレットを追加",
        "addNewAlertTitle": "新しいウォレットを追加中",
        "addNewAlertMessage": "本当に新しいウォレットを追加しますか？",
        "addNewAlertAction": "追加",
        "alreadyExistsAlertTitle": "ウォレットはすでに存在します",
        "alreadyExistsAlertMessage": "このアドレスのウォレットはすでに存在します",
        "settings": {
            "changeAvatar": "アイコンを変更",
            "selectAvatarTitle": "画像",
            "selectColorTitle": "背景色"
        }
    },
    "webView": {
        "errorWithCode": "エラー {{code}}：{{error}}",
        "checkInternetAndReload": "インターネット接続を確認し、ページを再読み込みしてください",
        "contactSupportOrTryToReload": "サポートに問い合わせるか、ページを再読み込みしてください",
        "contactSupport": "サポートに問い合わせる"
    },
    "appAuth": {
        "description": "アプリへのログインを続けるため"
    },
    "screenCapture": {
        "title": "スクリーンショットは便利ですが、安全ではありません",
        "description": "リカバリーフレーズを暗号化せずにデジタル形式で保管することはおすすめしません。パソコンやオンラインアカウントへの保存、スクリーンショットの撮影も同様です。",
        "action": "リスクを承知で続ける"
    },
    "onboarding": {
        "avatar": "ここでウォレットのアイコンと名前を変更できます",
        "wallet": "ここで新しいウォレットの追加やウォレットの切り替えができます",
        "price": "ここでメイン通貨を変更できます"
    },
    "newAddressFormat": {
        "title": "アドレス形式",
        "fragmentTitle": "新しいアドレス形式",
        "learnMore": "新しいアドレスについて",
        "shortDescription": "アドレスの更新により、TONブロックチェーンの安全性と安定性がさらに高まります。古いアドレスに送られた資産はすべて引き続きウォレットに届きます。",
        "description_0_0": "先日、TONは ",
        "description_0_link": "アドレス形式の更新を発表し、",
        "description_0_1": " すべてのウォレットに対応を要請しました。",
        "title_1": "なぜ更新するのですか？",
        "description_1": "この更新により、開発者はウォレットとコントラクトのアドレスを区別でき、取引送信時のミスを防げます。",
        "title_2": "何をすればよいですか？",
        "description_2": "前の画面のボタンをタップして、アプリ内のすべてのアドレスを新しい形式で表示することを許可してください。設定で古い形式に戻せます。",
        "title_3": "古いアドレスはどうなりますか？",
        "description_3": "古いアドレスに送られたGRAM、トークン、NFTなどの資産はすべて引き続きウォレットに届きます。",
        "description_4": "更新の技術的な詳細はこちら：",
        "action": "{{format}}を使用",
        "oldAddress": "古いアドレス",
        "newAddress": "新しいアドレス",
        "bannerTitle": "アドレスを更新",
        "bannerDescription": "EQからUQへ"
    },
    "changelly": {
        "title": "Changellyは暗号資産を即時交換できるノンカストディアル型のサービスです",
        "description": "これから利用するChangellyのサービスは、Tonhubとは関係のない独立した第三者が運営しています。\n続行するには、利用規約とプライバシーポリシーへの同意が必要です。",
        "dontShowTitle": "Changellyでは今後表示しない",
        "bannerTitle": "USDCの入金",
        "bannerDescription": "Tron、Solana、Ethereum、Polygonが利用可能になりました！",
        "tonhubBannerTitle": "TonhubにChangellyが登場！",
        "tonhubBannerDescription": "他のブロックチェーンから入金",
        "minimumAmount": "最低額：{{amount}}",
        "maximumAmount": "上限額：{{amount}}"
    },
    "order": {
        "enterAmount": "送金額を入力",
        "give": "支払額",
        "get": "受取額",
        "exchangeRate": "交換レート",
        "networkServiceFee": "ネットワーク手数料とサービス手数料",
        "serviceFee": "サービス手数料",
        "poweredBy": "提供：",
        "continue": "続ける",
        "sendToDeposit": "入金用アドレスに{{currency}}を送ってください",
        "waitingTransfer": "送金待ち…",
        "amount": "金額",
        "address": "アドレス",
        "network": "ネットワーク",
        "youSend": "送金額",
        "wallet": "ウォレット",
        "youGet": "受取額",
        "closeOrder": "注文を閉じる",
        "deposit": "入金",
        "underReview": "確認中",
        "reviewDescription": "Changelly が送金内容を確認しています。再度送金せずにお待ちください。",
        "waitingForTransfer": "送金待ち",
        "chooseCrypto": "暗号資産を選択",
        "chooseAsset": "受け取りたい資産を選択してください：",
        "orderCloseTitle": "本当にこの注文を閉じますか？",
        "orderCloseDescription": "注文を閉じると、指定のアドレスにすでに送金した資金はすべて永久に失われ、取り戻せません。\n\n問題やご質問がある場合は、サポートチームにお問い合わせください。",
        "orderCloseConfirm": "はい、注文を閉じることに同意します",
        "contactSupport": "サポートに問い合わせる",
        "info": {
            "title": {
                "pending": "入金処理中",
                "success": "入金が完了しました",
                "failure": "入金に失敗しました"
            },
            "description": {
                "pending": "お支払いを受け付けました。入金の反映には5分から10時間かかります。",
                "success": "アカウントに暗号資産が入金されました",
                "failure": "支払いに失敗しました。サポートにお問い合わせください。"
            },
            "notifications": {
                "amountCopiedSuccess": "金額をコピーしました",
                "payAddressCopiedSuccess": "アドレスをコピーしました",
                "orderClosedSuccess": "注文を閉じました"
            },
            "status": {
                "pending": "送金中",
                "success": "支払いが完了しました",
                "failure": "支払いに失敗しました"
            }
        }
    },
    "w5": {
        "banner": {
            "title": "W5ウォレットを追加",
            "description": "ガス代をGRAMで支払わずにUSDTを送金"
        },
        "update": {
            "title": "ウォレットをW5にアップグレード",
            "subtitle_1": "ガス代をGRAMで支払わずにUSDTを送金",
            "description_1": "USDTの送金にGRAMはもう必要ありません。取引手数料はトークン残高から支払えます。",
            "subtitle_2": "手数料を節約",
            "description_2": "W5では、一度の取引で実行できる操作の数が60倍になり、手数料を大幅に節約できます。",
            "subtitle_3": "リカバリーフレーズは変わりません",
            "description_3": "V4とW5のウォレットは同じリカバリーフレーズを使用します。ホーム画面上部でアドレスを選択すれば、いつでもバージョンを切り替えられます。",
            "switch_button": "W5に切り替える"
        },
        "gaslessInfo": "このトークンの送金時にはガス代の支払いにGRAMは必要ありません。手数料はトークン残高から直接差し引かれます。"
    },
    "browser": {
        "suggestions": {
            "tonviewer": "TonviewerのTONエクスプローラー：ブロックチェーン分析",
            "stonFi": "STON.fi — TONブロックチェーンの自動マーケットメーカー（AMM）を採用した分散型取引所",
            "domains": ".tonドメインを購入",
            "cryptoBlog": "Crypto Penetrationブログ 🔩",
            "getgems": "Getgems — TONのNFTマーケットプレイス"
        },
        "listings": {
            "categories": {
                "other": "その他",
                "exchange": "取引所",
                "defi": "DeFi",
                "nft": "NFT",
                "games": "ゲーム",
                "social": "ソーシャル",
                "utils": "ユーティリティ",
                "services": "サービス"
            },
            "title": "おすすめ"
        },
        "refresh": "再読み込み",
        "back": "戻る",
        "forward": "進む",
        "share": "共有",
        "search": {
            "placeholder": "検索",
            "invalidUrl": "URLが無効です",
            "urlNotReachable": "このURLにアクセスできません",
            "suggestions": {
                "web": "{{engine}}で検索",
                "ddg": "DuckDuckGo",
                "google": "Google"
            }
        },
        "alertModal": {
            "message": "第三者のウェブアプリを開こうとしています。第三者アプリの内容や安全性について、当社は責任を負いません。",
            "action": "開く"
        }
    },
    "swap": {
        "title": "DeDust.io — The Open Network上の自動マーケットメーカー（AMM）を採用した分散型取引所",
        "description": "これから利用するDeDust.ioのサービスは、Tonhubとは関係のない独立した第三者が運営しています。\n続行するには、利用規約とプライバシーポリシーへの同意が必要です。",
        "termsAndPrivacy": "以下の内容を読み、同意します： ",
        "dontShowTitle": "DeDust.ioでは今後表示しない"
    },
    "mandatoryAuth": {
        "title": "バックアップを確認",
        "description": "ウォレットを開くときに本人確認を有効にすると、銀行カードの情報を保護するのに役立ちます。",
        "alert": "ウォレット設定の「セキュリティ」にある24個の秘密の単語を書き留めてください。スマートフォンの紛失時やPINを忘れたときに、アクセスを復旧するのに役立ちます。",
        "confirmDescription": "ウォレットの24個の秘密の単語を書き留め、安全な場所に保管しました",
        "action": "有効にする",
        "settingsDescription": "アプリには銀行関連のサービスが表示されるため、本人確認が必要です。認証を有効にするまで、機密情報は表示されません。"
    },
    "update": {
        "callToAction": "Tonhubを更新",
        "forceTitle": "更新が必要です",
        "forceDescription": "このバージョンのTonhubはサポートを終了しました。続行するにはアプリを更新してください。",
        "forceSupport": "サポートに問い合わせる"
    },
    "savings": {
        "ton": "GRAM貯蓄口座",
        "usdt": "USDT貯蓄口座",
        "general": "{{symbol}}貯蓄口座"
    },
    "spending": {
        "ton": "GRAM決済用口座",
        "usdt": "USDT決済用口座",
        "general": "{{symbol}}決済用口座"
    },
    "solana": {
        "instructions": {
            "createAssociatedTokenAccount": "ATAを作成",
            "unknown": "不明な命令",
            "systemTransfer": "SOL送金",
            "createAccount": "アカウントを作成",
            "tokenTransfer": "トークン送金",
            "depositCard": "口座への入金",
            "closeCard": "カードを解約",
            "updateCardLimits": "カードの利用限度額を更新",
            "executeWithdrawal": "出金を実行",
            "cancelWithdrawal": "出金をキャンセル",
            "allocateWithdrawals": "出金を割り当てる",
            "deleteCard": "カードを削除",
            "updateCardStateV2": "カードの状態を更新",
            "createRoot": "ルートを作成",
            "issueCard": "カードを発行",
            "refund": "返金",
            "syncCardBalance": "カード残高を同期",
            "updateCardState": "カードの状態を更新",
            "withdrawFromTreasure": "金庫から出金",
            "addToWhitelist": "許可リストに追加",
            "removeFromWhitelist": "許可リストから削除",
            "resetWhitelist": "許可リストをリセット",
            "changeController": "管理者を変更",
            "changeGracefulPeriod": "猶予期間を変更",
            "assignNewTreasureAuthority": "金庫の新しい管理者を指定",
            "setSupportAuthority": "サポート担当者を指定",
            "setWithdrawalConfig": "出金設定を変更",
            "fixIncorrectDeposit": "誤った入金を修正",
            "instruction-12": "送金"
        },
        "banner": {
            "title": "Solanaに対応しました",
            "description": "SOLとUSDCの受け取り、保管、送金"
        }
    },
    "iban": {
        "banner": {
            "title": "IBANによる入金",
            "description": "早期アクセスを申し込む"
        }
    },
    "walletRequests": {
        "title": "あなたに送金しようとしている人がいます。ご自身のアドレスであることを確認してください。",
        "description": "このアドレスの所有者がTonhubを使っていれば、アドレスが正しく本人のものであることを確認してもらえます。",
        "request": "確認を依頼",
        "confirmed": "アドレスが確認されました！",
        "declined": "リクエストが拒否されました",
        "expired": "リクエストの有効期限が切れました",
        "pending": "確認待ち…"
    },
    "aiChat": {
        "title": "AIアシスタント",
        "sessionId": "セッション",
        "connecting": "接続中…",
        "noConnection": "接続されていません",
        "welcomeTitle": "AIチャットへようこそ！",
        "welcomeSubtitle": "支出について質問したりアドバイスを求めたりできます",
        "placeholder": "メッセージを入力…",
        "characterCount": "{{count}}/1000",
        "recoveringRequest": "リクエストを復元中…",
        "clearHistory": "履歴を消去",
        "reconnect": "再接続",
        "messageTooLong": "メッセージが長すぎます。1000文字以内で入力してください。",
        "notConnected": "チャットサーバーに接続されていません",
        "loadingProfile": "プロフィールを読み込み中…",
        "profileNotAvailable": "プロフィールを取得できません。Holdersアカウントを確認してください。",
        "errors": {
            "certificateError": "証明書の検証に失敗しました。サーバーのSSL設定を確認してください。",
            "connectionError": "WebSocket接続エラー",
            "sessionNotFound": "セッションが見つかりません",
            "invalidUserId": "ユーザーIDの形式が無効です"
        },
        "initMessage": {
            "holdersTx": "この取引について詳しく教えてください：{{tx}}"
        },
        "banner": {
            "title": "スマートな資金管理",
            "description": "支出をもっとわかりやすく"
        },
        "tx": {
            "transaction": "取引：{{type}}",
            "categories": {
                "any": "すべて",
                "culture": "文化",
                "entertainment": "娯楽",
                "finance": "金融",
                "groceries": "食料品",
                "health_and_beauty": "健康・美容",
                "home_and_utilities": "住居・光熱費",
                "professional_services": "専門サービス",
                "public_administrations": "行政機関",
                "restaurants": "飲食店",
                "shopping": "ショッピング",
                "software": "ソフトウェア",
                "transport": "交通",
                "travel": "旅行",
                "withdrawal": "出金",
                "purchase": "購入",
                "general": "一般",
                "purchase_reversal": "返金",
                "deposit": "入金",
                "other": "システム"
            }
        }
    }
};

export default schema;
