import type { DraftSchema } from "./drafts";

const schema: DraftSchema = {
    "lang": "ko",
    "common": {
        "testnetOnly": "{{service}} 서비스는 테스트넷에서만 이용할 수 있습니다",
        "mainnetOnly": "{{service}} 서비스는 메인넷에서만 이용할 수 있습니다",
        "and": "및",
        "accept": "동의",
        "start": "시작",
        "continue": "계속",
        "continueAnyway": "그래도 계속",
        "back": "뒤로",
        "logout": "로그아웃",
        "logoutFrom": "{{name}}에서 로그아웃",
        "cancel": "취소",
        "balance": "잔액",
        "totalBalance": "총 잔액",
        "walletAddress": "지갑 주소",
        "recipientAddress": "받는 사람 주소",
        "recipient": "받는 사람",
        "copy": "복사",
        "copiedAlert": "클립보드에 복사했습니다",
        "copied": "복사했습니다",
        "share": "공유",
        "send": "보내기",
        "yes": "예",
        "no": "아니요",
        "amount": "금액",
        "today": "오늘",
        "yesterday": "어제",
        "comment": "댓글",
        "products": "상품",
        "confirm": "확인",
        "soon": "곧",
        "in": "남은 시간:",
        "max": "최대",
        "close": "닫기",
        "delete": "삭제",
        "apply": "적용",
        "domainOrAddress": "지갑 주소 또는 도메인",
        "domainOrAddressOrContact": "주소, 도메인 또는 이름",
        "domain": "도메인",
        "search": "검색",
        "termsOfService": "서비스 이용약관",
        "privacyPolicy": "개인정보 처리방침",
        "apy": "APY",
        "tx": "거래",
        "add": "추가",
        "connect": "연결",
        "gotIt": "알겠습니다",
        "error": "오류",
        "wallet": "지갑",
        "wallets": "지갑 목록",
        "cards": "카드",
        "later": "나중에",
        "select": "선택",
        "show": "표시",
        "hide": "숨기기",
        "showAll": "모두 표시",
        "hideAll": "모두 숨기기",
        "done": "완료",
        "mainWallet": "기본 지갑",
        "walletName": "지갑 이름",
        "from": "보낸 사람",
        "to": "받는 사람",
        "transaction": "거래",
        "somethingWentWrong": "문제가 발생했습니다",
        "checkInternetConnection": "인터넷 연결을 확인하세요",
        "reload": "새로고침",
        "errorOccurred": "오류가 발생했습니다: {{error}}",
        "recent": "최근 항목",
        "ok": "확인",
        "attention": "주의",
        "save": "저장",
        "assets": "자산",
        "message": "메시지",
        "messages": "메시지 목록",
        "airdrop": "에어드롭",
        "myWallets": "내 지갑",
        "showMore": "더 보기",
        "balances": "잔액 목록",
        "loading": "불러오는 중…",
        "notFound": "찾을 수 없습니다",
        "unverified": "미인증",
        "addressBook": "주소록",
        "gasless": "토큰으로 수수료 결제",
        "address": "주소",
        "poolAddress": "풀 주소",
        "currencyChanged": "통화가 변경되었습니다",
        "required": "필수",
        "operation": "작업",
        "description": "설명",
        "openSettings": "설정 열기",
        "exchanges": "거래소",
        "directDepositAddress": "직접 입금 주소",
        "goBackTo": "{{name}} 화면으로 돌아가기",
        "viewIn": "{{name}}에서 보기",
        "moreAbout": "{{name}} 자세히 알아보기"
    },
    "syncStatus": {
        "connecting": "연결 중",
        "updating": "업데이트 중",
        "online": "연결됨"
    },
    "home": {
        "home": "홈",
        "history": "내역",
        "browser": "브라우저",
        "settings": "설정"
    },
    "settings": {
        "version": "버전 {{version}}",
        "title": "더 보기",
        "backupKeys": "지갑 백업",
        "holdersAccounts": "결제 계좌",
        "migrateOldWallets": "이전 지갑 옮기기",
        "termsOfService": "서비스 이용약관",
        "privacyPolicy": "개인정보 처리방침",
        "developerTools": "개발자 도구",
        "spamFilter": "스팸 필터",
        "primaryCurrency": "기본 통화",
        "experimental": "실험실",
        "support": {
            "title": "고객 지원",
            "telegram": "Telegram",
            "form": "문의 양식",
            "holders": "은행 카드 및 계좌",
            "tonhub": "Tonhub"
        },
        "telegram": "Telegram 채널 구독",
        "rateApp": "앱 평가",
        "deleteAccount": "계정 삭제",
        "theme": "테마",
        "searchEngine": "검색 엔진",
        "deleteWallet": "지갑 삭제",
        "deleteWalletWithName": "‘{{name}}’ 지갑 삭제",
        "disconnectWallet": "지갑 연결 해제",
        "disconnectWalletWithName": "‘{{name}}’ 지갑 연결 해제",
        "language": "언어"
    },
    "walletImportSelector": {
        "description": "복구 문구를 입력하거나 Ledger를 안전하게 연결하세요",
        "title": "지갑 가져오기",
        "seed": "복구 단어 입력"
    },
    "ledgerOnboarding": {
        "title": "보안 설정",
        "description": "보안 설정을 완료하기 위해 Ledger를 연결하기 전에 지갑을 하나 더 만듭니다.",
        "button": "지갑 만들기"
    },
    "theme": {
        "title": "테마",
        "light": "라이트",
        "dark": "다크",
        "system": "시스템 설정 따르기"
    },
    "wallet": {
        "sync": "지갑 데이터 다운로드 중",
        "balanceTitle": "Gram 잔액",
        "owner": "소유자",
        "mainAccount": "기본 계정",
        "actions": {
            "receive": "받기",
            "send": "보내기",
            "buy": "구매",
            "swap": "스왑",
            "deposit": "입금",
            "payments": "결제",
            "scan": "스캔"
        },
        "empty": {
            "message": "아직 거래 내역이 없습니다",
            "receive": "GRAM 받기",
            "description": "첫 거래를 시작해 보세요"
        },
        "pendingTransactions": "처리 대기 중인 거래"
    },
    "transactions": {
        "title": "거래",
        "history": "내역",
        "filter": {
            "holders": "카드",
            "ton": "지갑 거래",
            "any": "전체",
            "type": "유형",
            "accounts": "지출"
        }
    },
    "tx": {
        "sending": "보내는 중",
        "sent": "보냄",
        "received": "받음",
        "bounced": "반송됨",
        "tokenTransfer": "토큰 전송",
        "airdrop": "에어드롭",
        "tokenMint": "토큰 발행",
        "failed": "실패",
        "timeout": "시간 초과",
        "batch": "일괄 처리"
    },
    "txPreview": {
        "sendAgain": "다시 보내기",
        "blockchainFee": "네트워크 수수료",
        "blockchainFeeDescription": "가스비라고도 하는 이 수수료는 블록체인에서 거래를 처리하는 데 필요합니다. 검증자가 거래를 블록에 포함하기 위해 수행해야 하는 작업량에 따라 가스비가 달라집니다."
    },
    "receive": {
        "title": "받기",
        "subtitleTon": "이 주소에는 TON 네트워크의 Gram과 토큰만 보내세요. 그렇지 않으면 자금을 잃을 수 있습니다.",
        "subtitleSolana": "이 주소에는 Solana 네트워크의 SOL과 SPL 토큰만 보내세요. 그렇지 않으면 자금을 잃을 수 있습니다.",
        "share": {
            "title": "내 Tonhub 주소",
            "button": "세부 정보 공유",
            "error": "주소를 공유하지 못했습니다. 다시 시도하거나 고객 지원팀에 문의하세요."
        },
        "holdersJettonWarning": "이 주소로는 {{symbol}}만 보내세요. 다른 토큰을 보내면 해당 토큰을 잃게 됩니다.",
        "assets": "토큰 및 계정",
        "fromExchange": "거래소에서 입금",
        "fromAnotherWallet": "다른 지갑에서 입금",
        "otherCoins": "기타 토큰",
        "deposit": "입금 대상"
    },
    "transfer": {
        "title": "보내기",
        "titleAction": "작업",
        "confirm": "정말 계속하시겠어요?",
        "error": {
            "invalidAddress": "유효하지 않은 주소입니다",
            "invalidAddressMessage": "받는 사람의 주소를 확인하세요",
            "invalidAmount": "유효하지 않은 금액입니다",
            "invalidDomain": "유효하지 않은 도메인입니다",
            "invalidDomainString": "4자 이상 126자 이하로 입력하세요. 영문자(a-z), 숫자(0-9), 하이픈(-)을 사용할 수 있습니다. 처음과 끝에는 하이픈을 사용할 수 없습니다.",
            "sendingToYourself": "자신에게 보낼 수 없습니다",
            "zeroCoins": "코인을 하나도 보내지 않는 거래는 할 수 없습니다",
            "zeroCoinsAlert": "전송할 코인 수량이 없습니다",
            "notEnoughCoins": "잔액이 부족합니다",
            "addressIsForTestnet": "테스트넷용 주소입니다",
            "addressCantReceive": "이 주소는 코인을 받을 수 없습니다",
            "addressIsNotActive": "이 지갑에는 거래 내역이 없습니다",
            "addressIsNotActiveDescription": "이 지갑 주소에서 아직 거래를 진행한 적이 없다는 뜻입니다",
            "invalidTransaction": "유효하지 않은 거래입니다",
            "invalidTransactionMessage": "거래 세부 정보를 확인하세요",
            "memoRequired": "자금을 잃지 않도록 메모나 태그를 추가하세요",
            "holdersMemoRequired": "댓글/MEMO",
            "memoChange": "메모 또는 태그를 ‘{{memo}}’로 변경",
            "statusUnknown": "거래 상태를 알 수 없습니다. 중복 결제를 방지하려면 다시 시도하기 전에 지갑의 거래 내역을 확인하세요.",
            "gaslessFailed": "거래를 전송하지 못했습니다",
            "gaslessFailedMessage": "다시 시도하거나 고객 지원팀에 문의하세요",
            "gaslessFailedEstimate": "수수료를 예상할 수 없습니다. 나중에 다시 시도하거나 고객 지원팀에 문의하세요.",
            "gaslessCooldown": "토큰으로 가스비를 내는 거래는 몇 분에 한 번만 가능합니다. 잠시 기다리거나 GRAM으로 거래 수수료를 결제하세요.",
            "gaslessCooldownTitle": "다음 거래까지 몇 분만 기다려 주세요",
            "gaslessCooldownWait": "기다리기",
            "gaslessCooldownPayTon": "GRAM으로 가스비 결제",
            "gaslessNotEnoughFunds": "잔액 부족",
            "gaslessNotEnoughFundsMessage": "토큰으로 수수료를 내면 전송 금액과 수수료의 합계가 잔액을 초과합니다. 금액을 줄이거나 고객 지원팀에 문의하세요.",
            "gaslessTryLater": "나중에 다시 시도하세요",
            "gaslessTryLaterMessage": "나중에 다시 시도하거나 고객 지원팀에 문의하세요",
            "gaslessNotEnoughCoins": "전송 수수료: {{fee}}. 부족한 금액: {{missing}}",
            "notEnoughJettons": "{{symbol}} 잔액 부족",
            "jettonChange": "받는 사람은 {{symbol}} 전송만 지원합니다. 받는 사람이나 전송 통화를 변경하세요.",
            "ledgerErrorConnectionTitle": "Ledger가 연결되지 않았습니다",
            "ledgerErrorConnectionMessage": "Ledger를 연결하고 다시 시도하세요",
            "notEnoughGasTitle": "가스비를 낼 GRAM이 부족합니다",
            "notEnoughGasMessage": "지갑에 GRAM을 충전하고 다시 시도하세요. 최소 {{diff}} GRAM이 더 필요합니다."
        },
        "changeJetton": "{{symbol}} 사용",
        "sendAll": "최대",
        "scanQR": "QR 코드 스캔",
        "sendTo": "받는 사람",
        "fee": "블록체인 수수료: {{fee}}",
        "feeEmpty": "수수료는 나중에 계산됩니다",
        "feeTitle": "블록체인 수수료",
        "feeTotalTitle": "총 블록체인 수수료",
        "purpose": "거래 목적",
        "comment": "메시지(선택 사항)",
        "commentDescription": "블록체인에서 누구나 이 메시지를 볼 수 있습니다",
        "commentRequired": "보내기 전에 메모나 태그를 확인하세요",
        "commentLabel": "메시지",
        "checkComment": "보내기 전 확인",
        "confirmTitle": "거래 승인",
        "confirmManyTitle": "거래 {{count}}건 승인",
        "unknown": "알 수 없는 작업",
        "moreDetails": "자세히 보기",
        "gasFee": "가스비",
        "contact": "내 연락처에 등록됨",
        "firstTime": "처음 보내는 주소",
        "requestsToSign": "{{app}}에서 서명을 요청했습니다",
        "smartContract": "스마트 계약 작업",
        "txsSummary": "합계",
        "txsTotal": "총금액",
        "gasDetails": "가스비 세부 정보",
        "jettonGas": "토큰 전송 가스비",
        "unusualJettonsGas": "가스비가 평소보다 높습니다",
        "unusualJettonsGasTitle": "토큰 전송 수수료는 {{amount}} GRAM입니다",
        "unusualJettonsGasMessage": "토큰 거래 수수료(가스비)가 평소보다 높습니다",
        "addressNotActive": "이 지갑에서 보낸 내역이 없습니다",
        "wrongJettonTitle": "잘못된 토큰",
        "wrongJettonMessage": "보유하지 않은 토큰을 보내려고 합니다",
        "notEnoughJettonsTitle": "토큰 부족",
        "notEnoughJettonsMessage": "보유량보다 많은 토큰을 보내려고 합니다",
        "aboutFees": "수수료 안내",
        "aboutFeesDescription": "블록체인 거래 수수료는 네트워크 혼잡도, 거래 데이터 크기, 가스 가격, 블록체인 설정 등 여러 요인에 따라 달라집니다. 거래 처리 수요가 높거나 메시지나 댓글 등 거래 데이터의 크기가 클수록 수수료가 높아집니다.",
        "gaslessTransferSwitch": "{{symbol}} 토큰으로 가스비 결제",
        "solana": {
            "error": {
                "title": "Solana 거래 오류",
                "networkRequestFailed": "네트워크 오류입니다. 나중에 다시 시도하거나 고객 지원팀에 문의하세요.",
                "connectionTimeout": "연결 시간이 초과되었습니다. 나중에 다시 시도하거나 고객 지원팀에 문의하세요.",
                "connectionRefused": "연결이 거부되었습니다. 나중에 다시 시도하거나 고객 지원팀에 문의하세요.",
                "connectionReset": "연결이 초기화되었습니다. 나중에 다시 시도하거나 고객 지원팀에 문의하세요.",
                "insufficientLamports": "SOL 잔액 부족",
                "insufficientLamportsWithAmount": "SOL 잔액이 부족합니다. 추가로 필요한 금액: {{amount}}",
                "insufficientTokenFunds": "토큰 잔액 부족",
                "rateLimited": "현재 요청이 많습니다. 나중에 다시 시도하거나 고객 지원팀에 문의하세요.",
                "signingFailed": "거래에 서명하지 못했습니다",
                "insufficientFundsForRentTitle": "잔액이 최소 기준에 미달합니다",
                "insufficientFundsForRent": "{{address}} 주소로 보내기에 SOL이 부족합니다. 예상 최소 잔액: {{amount}}",
                "blockhashExpired": "거래가 만료되었습니다. 다시 시도하세요.",
                "accountNotFound": "받는 사람의 계정을 찾을 수 없습니다",
                "accountNotInitialized": "받는 사람의 계정이 아직 블록체인에서 초기화되지 않았습니다",
                "insufficientFundsForFee": "거래 수수료를 낼 SOL이 부족합니다",
                "customProgramError": "프로그램 오류(코드: {{code}})",
                "transactionTooLarge": "거래 데이터가 너무 큽니다",
                "duplicateTransaction": "이미 처리된 거래입니다",
                "simulationFailed": "거래 시뮬레이션에 실패했습니다",
                "unknownError": "알 수 없는 오류가 발생했습니다"
            }
        }
    },
    "auth": {
        "phoneVerify": "전화번호 인증",
        "phoneNumber": "전화번호",
        "phoneTitle": "내 전화번호",
        "phoneSubtitle": "전화번호를 확인하기 위해\n인증 코드를 보내 드립니다.",
        "codeTitle": "코드 입력",
        "codeSubtitle": "인증 코드를 보낸 번호: ",
        "codeHint": "코드",
        "title": "{{name}}에 로그인",
        "message": "에서 지갑 계정 {{wallet}}에 연결을 요청했습니다",
        "hint": "앱에 자금이 전송되지 않으며 앱에 코인 접근 권한도 부여되지 않습니다.",
        "action": "허용",
        "expired": "이미 만료된 인증 요청입니다",
        "failed": "인증 실패",
        "completed": "이미 완료된 인증 요청입니다",
        "authorized": "권한 부여 요청이 승인되었습니다",
        "authorizedDescription": "이제 앱으로 돌아갈 수 있습니다.",
        "noExtensions": "아직 확장 기능이 없습니다",
        "noApps": "아직 연결된 앱이 없습니다",
        "name": "연결된 앱",
        "yourWallet": "내 지갑",
        "revoke": {
            "title": "정말 접근 권한을 취소하시겠어요?",
            "message": "지갑과 앱의 연결이 해제됩니다. 언제든지 다시 연결을 시도할 수 있습니다.",
            "action": "권한 취소"
        },
        "apps": {
            "title": "신뢰하는 앱",
            "delete": {
                "title": "이 확장 기능을 삭제하시겠어요?",
                "message": "지갑과 확장 기능의 연결이 해제됩니다. 언제든지 다시 연결을 시도할 수 있습니다."
            },
            "description": "권한을 부여한 앱과 확장 기능이 여기에 표시됩니다. 언제든지 각 앱이나 확장 기능의 접근 권한을 취소할 수 있습니다.",
            "installExtension": "이 앱의 확장 기능을 설치하고 열기",
            "moreWallets": "다른 지갑({{count}}개)",
            "connectionSecureDescription": "앱에 자금이 전송되지 않으며 앱에 코인 접근 권한도 부여되지 않습니다",
            "invalidManifest": "앱 매니페스트 오류",
            "invalidManifestDescription": "앱을 지갑에 연결하지 못했습니다. 해당 앱의 고객 지원팀에 문의하세요.",
            "authorized": "{{name}} 앱이 지갑에 연결되었습니다"
        },
        "consent": "‘계속’을 누르면 다음 내용에 동의하게 됩니다."
    },
    "install": {
        "title": "연결 요청",
        "message": "<strong>{{name}}</strong> 앱에서 계정 연결을 요청합니다",
        "action": "설치"
    },
    "sign": {
        "title": "서명 요청",
        "message": "메시지 서명을 요청받았습니다",
        "hint": "앱으로 자금이 전송되지 않으며 앱에 코인 접근 권한도 부여되지 않습니다.",
        "action": "서명",
        "binary": "바이너리 페이로드가 포함된 메시지",
        "binaryData": "바이너리 데이터",
        "cellSchema": "셀 스키마",
        "cellData": "셀 데이터"
    },
    "migrate": {
        "title": "이전 지갑 옮기기",
        "subtitle": "구버전 지갑을 사용하셨다면 이전 주소에 있는 모든 자금을 자동으로 옮길 수 있습니다.",
        "inProgress": "이전 지갑을 옮기는 중…",
        "transfer": "{{address}} 주소에서 코인 전송 중",
        "check": "주소 확인 중: {{address}}",
        "keyStoreTitle": "새 보안 방식으로 전환",
        "keyStoreSubtitle": "키를 안전하게 보호하기 위해 보호 방식을 업데이트했습니다. 키를 새로운 보안 저장소로 옮기려면 사용자의 허가가 필요합니다.",
        "failed": "지갑을 옮기지 못했습니다"
    },
    "qr": {
        "title": "카메라로 QR 코드를 비추세요",
        "requestingPermission": "카메라 권한 요청 중…",
        "noPermission": "QR 코드를 스캔하려면 카메라 접근을 허용하세요",
        "requestPermission": "설정 열기",
        "failedToReadFromImage": "이미지에서 QR 코드를 읽지 못했습니다",
        "galleryPermissionTitle": "권한 필요",
        "galleryPermissionMessage": "사진에 있는 QR 코드를 스캔하려면 앱에서 사진에 접근할 수 있어야 합니다"
    },
    "products": {
        "addNew": "새 상품 추가",
        "tonConnect": {
            "errors": {
                "connection": "연결 오류",
                "invalidKey": "유효하지 않은 dApp 키입니다",
                "invalidSession": "유효하지 않은 세션입니다",
                "invalidTestnetFlag": "유효하지 않은 네트워크입니다",
                "alreadyCompleted": "이미 완료된 요청입니다",
                "unknown": "알 수 없는 오류입니다. 다시 시도하거나 고객 지원팀에 문의하세요."
            },
            "successAuth": "연결됨"
        },
        "savings": "저축",
        "accounts": "토큰",
        "services": "확장 기능",
        "oldWallets": {
            "title": "이전 지갑",
            "subtitle": "이전 지갑을 옮기려면 누르세요"
        },
        "transactionRequest": {
            "title": "거래 요청이 도착했습니다",
            "subtitle": "눌러서 요청 확인",
            "groupTitle": "거래 요청",
            "wrongNetwork": "잘못된 네트워크",
            "wrongFrom": "잘못된 보낸 사람",
            "invalidFrom": "보낸 사람의 주소가 유효하지 않습니다",
            "noConnection": "앱이 연결되지 않았습니다",
            "expired": "요청이 만료되었습니다",
            "invalidRequest": "유효하지 않은 요청입니다",
            "failedToReport": "거래는 전송되었지만 Tonhub에서 앱에 해당 사실을 알리지 못했습니다.",
            "failedToReportCanceled": "Tonhub에서 앱에 결과를 전달하지 못했습니다."
        },
        "signatureRequest": {
            "title": "서명 요청이 도착했습니다",
            "subtitle": "눌러서 요청 확인"
        },
        "staking": {
            "stakedUsde": "스테이킹 중인 USDe",
            "earnings": "수익",
            "title": "Gram(구 TON) 스테이킹",
            "usdeTitle": "USDe 스테이킹",
            "balance": "스테이킹 잔액",
            "subtitle": {
                "join": "{{tokenName}} 스테이킹 수익률 최대 {{apy}}%",
                "joined": "최대 수익률 {{apy}}%",
                "rewards": "예상 이자",
                "apy": "예치금 APY: 약 13.3",
                "devPromo": "테스트 코인 늘리기"
            },
            "pools": {
                "title": "스테이킹 풀",
                "active": "활성",
                "best": "추천",
                "alternatives": "다른 옵션",
                "private": "비공개 풀",
                "restrictedTitle": "참여가 제한된 풀입니다",
                "restrictedMessage": "이 스테이킹 풀은 Whales Club 회원만 이용할 수 있습니다",
                "viewClub": "Whales Club 보기",
                "nominators": "위임자",
                "nominatorsDescription": "누구나 참여 가능",
                "club": "클럽",
                "clubDescription": "Whales Club 회원 전용",
                "team": "팀",
                "teamDescription": "Ton Whales 팀원과 Whales Club 상위 15명 전용",
                "joinClub": "참여",
                "joinTeam": "참여",
                "clubBanner": "클럽 가입",
                "clubBannerLearnMore": "클럽 알아보기",
                "clubBannerDescription": "Whales Club 회원 전용",
                "teamBanner": "팀 합류",
                "teamBannerLearnMore": "팀 알아보기",
                "teamBannerDescription": "팀원과 Whales Club 상위 15명 전용",
                "epnPartners": "ePN Partners",
                "epnPartnersDescription": "200,000명 이상의 웹마스터와 함께하세요",
                "moreAboutEPN": "정보",
                "lockups": "락업 풀",
                "lockupsDescription": "대량의 TON을 락업한 사용자가 추가 수익을 얻을 수 있습니다",
                "tonkeeper": "Tonkeeper",
                "tonkeeperDescription": "사용하기 쉬운 TON 모바일 지갑",
                "liquid": "유동 스테이킹",
                "liquidDescription": "GRAM을 스테이킹하고 그 대가로 wsTON 토큰을 받으세요",
                "rateTitle": "교환 비율",
                "liquidUsde": "USDe 유동 스테이킹",
                "liquidUsdeDescription": "USDe를 스테이킹하고 그 대가로 tsUSDe 토큰을 받으세요",
                "ethenaPoints": "더 많은 보상 받기",
                "ethenaPointsDescription": "인증을 완료하고 스테이킹 보상을 늘리세요"
            },
            "transfer": {
                "stakingWarning": "언제든 원하는 금액으로 스테이킹을 시작하거나 기존 금액을 늘릴 수 있습니다. 최소 금액은 {{minAmount}}입니다.",
                "depositStakeTitle": "스테이킹",
                "depositStakeConfirmTitle": "스테이킹 확인",
                "withdrawStakeTitle": "출금 요청",
                "withdrawStakeConfirmTitle": "출금 확인",
                "topUpTitle": "충전",
                "topUpConfirmTitle": "충전 확인",
                "notEnoughStaked": "스테이킹한 코인이 부족합니다",
                "confirmWithdraw": "출금 요청",
                "confirmWithdrawReady": "지금 출금",
                "restrictedTitle": "이 스테이킹 풀은 이용이 제한되어 있습니다",
                "restrictedMessage": "지갑 주소가 허용 목록에 없으면 자금은 스테이킹에 사용되지 않고 출금할 때까지 풀 잔액에 남습니다.",
                "notEnoughCoinsFee": "지갑에 수수료를 낼 GRAM이 부족합니다. 스테이킹 잔액이 아니라 기본 잔액이 {{amount}} GRAM보다 많아야 합니다.",
                "notEnoughCoins": "스테이킹 잔액을 늘리기에 지갑 잔액이 부족합니다",
                "ledgerSignText": "스테이킹: {{action}}"
            },
            "nextCycle": "다음 주기",
            "cycleNote": "모든 거래는 주기가 끝나면 반영됩니다",
            "cycleNoteWithdraw": "주기가 끝나면 요청이 처리됩니다. 출금을 한 번 더 확인해야 합니다.",
            "buttonTitle": "스테이킹하기",
            "balanceTitle": "스테이킹 잔액",
            "actions": {
                "deposit": "입금",
                "top_up": "충전",
                "withdraw": "출금",
                "calc": "계산",
                "swap": "즉시 스왑"
            },
            "join": {
                "title": "TON 검증자 되기",
                "message": "스테이킹은 TON 생태계 전체에 도움이 됩니다. 네트워크 보안에 기여하면서 보상을 받을 수 있습니다.",
                "buttonTitle": "수익 창출 시작",
                "moreAbout": "Ton Whales 스테이킹 풀 알아보기",
                "earn": "최대",
                "onYourTons": "보유 GRAM에 대한 수익률",
                "apy": "13.3%",
                "yearly": "APY",
                "cycle": "36시간마다 스테이킹 보상 받기",
                "ownership": "스테이킹한 GRAM의 소유권은 계속 본인에게 있습니다",
                "withdraw": "언제든지 출금 및 추가 입금 가능",
                "successTitle": "{{amount}} GRAM을 스테이킹했습니다",
                "successEtimation": "예상 연간 수익은 {{amount}} GRAM (${{price}})입니다.",
                "successNote": "스테이킹한 GRAM은 다음 주기가 시작되면 활성화됩니다."
            },
            "pool": {
                "balance": "총 스테이킹 금액",
                "members": "위임자",
                "profitability": "수익률"
            },
            "empty": {
                "message": "아직 거래 내역이 없습니다"
            },
            "pending": "대기 중",
            "withdrawStatus": {
                "pending": "출금 대기 중",
                "ready": "출금 가능",
                "withdrawNow": "지금 출금하려면 누르세요"
            },
            "depositStatus": {
                "pending": "입금 대기 중"
            },
            "withdraw": "출금",
            "sync": "스테이킹 데이터 다운로드 중",
            "unstake": {
                "title": "정말 출금을 요청하시겠어요?",
                "message": "출금을 요청하면 대기 중인 입금액도 모두 반환됩니다."
            },
            "unstakeLiquid": {
                "title": "wsTON 출금",
                "message": "주기 종료 후 바로 출금하거나 다음 서비스에서 wsTON을 GRAM으로 즉시 교환할 수 있습니다: "
            },
            "unstakeLiquidUsde": {
                "title": "tsUSDe 출금",
                "message": "잠금 기간이 끝나면(첫 스테이킹 해제 요청 후 7일) 바로 출금할 수 있습니다. tsUSDe를 USDe로 즉시 교환하려면 다음 플랫폼을 이용하세요: "
            },
            "learnMore": "정보",
            "moreInfo": "자세히 보기",
            "calc": {
                "yearly": "연간 보상",
                "monthly": "월간 보상",
                "daily": "일일 보상",
                "note": "모든 수수료를 반영한 금액입니다",
                "text": "수익 계산기",
                "yearlyTopUp": "충전 후 수익",
                "yearlyTotal": "연간 총보상",
                "yearlyCurrent": "현재 연간 수익",
                "topUpTitle": "내 연간 보상",
                "goToTopUp": "충전하기"
            },
            "info": {
                "rate": "최대 13.3%",
                "rateTitle": "APY",
                "frequency": "36시간마다",
                "frequencyTitle": "보상 지급 주기",
                "minDeposit": "최소 입금액",
                "poolFee": "3.3%",
                "poolFeeTitle": "풀 수수료",
                "depositFee": "입금 수수료",
                "withdrawFee": "출금 수수료",
                "withdrawRequestFee": "출금 요청 수수료",
                "withdrawCompleteFee": "출금 완료 요청 수수료",
                "depositFeeDescription": "GRAM 입금 수수료입니다. 사용하지 않은 금액은 지갑으로 반환됩니다.",
                "withdrawFeeDescription": "출금에 필요한 작업 수수료를 충당하기 위해 보내야 하는 GRAM 수량입니다. 사용하지 않은 금액은 지갑 잔액으로 반환됩니다.",
                "withdrawCompleteDescription": "출금 완료에 필요한 작업 수수료를 충당하기 위해 보내야 하는 GRAM 수량입니다. 사용하지 않은 금액은 지갑 잔액으로 반환됩니다.",
                "blockchainFee": "블록체인 수수료",
                "cooldownTitle": "간편 처리 기간",
                "cooldownActive": "적용 중",
                "cooldownInactive": "적용 안 됨",
                "cooldownDescription": "이 기간에는 모든 거래가 즉시 반영됩니다",
                "cooldownAlert": "스테이킹 주기가 시작될 때마다 간편 처리 기간이 주어집니다. 이 기간에는 주기가 끝날 때까지 기다리지 않고 즉시 출금하거나 추가 입금할 수 있습니다. 출금을 위해 거래를 한 번 더 보낼 필요가 없어 출금 수수료가 절반으로 줄어듭니다. 두 풀 모두 간편 처리 기간이라면 해당 주기의 수익을 잃지 않고 풀 간에 자금을 옮길 수 있습니다.",
                "lockedAlert": "스테이킹 주기가 진행되는 동안 입출금은 대기 상태로 유지됩니다. 모든 거래는 주기가 끝나면 반영됩니다."
            },
            "minAmountWarning": "최소 금액은 {{minAmount}} GRAM입니다",
            "tryAgainLater": "나중에 다시 시도하세요",
            "banner": {
                "estimatedEarnings": "예상 연간 수익이 {{amount}} GRAM ({{price}})만큼 줄어듭니다",
                "estimatedEarningsDev": "예상 연간 수익이 줄어듭니다",
                "message": "정말 스테이킹을 해제하시겠어요?"
            },
            "activePools": "활성 풀",
            "analytics": {
                "operations": "작업",
                "operationsDescription": "충전 및 출금",
                "analyticsTitle": "분석",
                "analyticsSubtitle": "총수익",
                "labels": {
                    "week": "1주",
                    "month": "1개월",
                    "year": "1년",
                    "allTime": "전체"
                }
            }
        },
        "holders": {
            "title": "은행 계좌",
            "loadingLongerTitle": "연결 문제",
            "loadingLonger": "인터넷 연결을 확인하고 페이지를 새로고침하세요. 문제가 지속되면 고객 지원팀에 문의하세요.",
            "accounts": {
                "title": "지출",
                "prepaidTitle": "선불카드",
                "account": "계좌",
                "basicAccount": "결제 계좌",
                "proAccount": "Pro 계좌",
                "noCards": "카드 없음",
                "prepaidCard": "Tonhub 선불카드 *{{lastFourDigits}}",
                "prepaidCardDescription": "일상에서 사용하는 충전식 카드",
                "hiddenCards": "숨긴 카드",
                "hiddenAccounts": "숨긴 계좌",
                "primaryName": "기본 계좌",
                "paymentName": "결제 계좌 {{accountIndex}}",
                "vestingName": "신탁 계좌 {{accountIndex}}",
                "vestingPrimaryName": "신탁 계좌",
                "topUp": "계좌에 입금",
                "addNew": "새 계좌 추가",
                "network": "{{networkName}} 네트워크"
            },
            "physicalCard": {
                "supportMessage": "안녕하세요. Holders 실물 카드 배송에 관해 문의드립니다."
            },
            "pageTitles": {
                "general": "Tonhub 카드 목록",
                "card": "Tonhub 카드",
                "cardDetails": "카드 정보",
                "cardCredentials": "카드 정보",
                "cardLimits": "카드 {{cardNumber}} 이용 한도",
                "cardLimitsDefault": "카드 이용 한도",
                "cardDeposit": "GRAM 충전",
                "transfer": "송금",
                "cardSmartContract": "카드 스마트 계약",
                "setUpCard": "카드 설정",
                "pin": "카드 비밀번호 변경"
            },
            "card": {
                "card": "카드",
                "cards": "Holders 카드",
                "title": "Tonhub 카드 {{cardNumber}}",
                "defaultSubtitle": "어디서든 카드로 USDT 또는 GRAM 결제",
                "defaultTitle": "Tonhub 카드",
                "eurSubtitle": "Tonhub EUR",
                "type": {
                    "physical": "실물 카드",
                    "virtual": "가상 카드"
                },
                "notifications": {
                    "type": {
                        "card_ready": "카드 활성화 완료",
                        "deposit": "카드 충전",
                        "charge": "결제",
                        "charge_failed": "결제",
                        "limits_change": {
                            "pending": "한도 변경 중",
                            "completed": "한도 변경 완료"
                        },
                        "card_withdraw": "지갑으로 송금",
                        "contract_closed": "계약 종료",
                        "card_block": "카드 이용 정지",
                        "card_freeze": "카드 일시 정지",
                        "card_unfreeze": "카드 일시 정지 해제",
                        "card_paid": "은행 카드 발급"
                    },
                    "category": {
                        "deposit": "충전",
                        "card_withdraw": "송금",
                        "charge": "구매",
                        "charge_failed": "구매",
                        "other": "기타"
                    },
                    "status": {
                        "charge_failed": {
                            "limit": {
                                "onetime": "실패(건당 한도 초과)",
                                "daily": "실패(일일 한도 초과)",
                                "monthly": "실패(월간 한도 초과)"
                            },
                            "failed": "실패"
                        },
                        "completed": "완료"
                    }
                }
            },
            "confirm": {
                "title": "정말 이 화면을 닫으시겠어요?",
                "message": "변경한 내용이 모두 사라집니다"
            },
            "enroll": {
                "poweredBy": "TON 기반, Holders 기술 지원",
                "description_1": "스마트 계약은 본인만 관리할 수 있습니다",
                "description_2": "본인 외에는 누구도 자금에 접근할 수 없습니다",
                "description_3": "자금에 대한 모든 권한은 본인에게 있습니다",
                "moreInfo": "Holders 자세히 알아보기",
                "buttonSub": "본인 확인(KYC)과 카드 발급에는 약 5분이 걸립니다",
                "failed": {
                    "title": "권한 인증 실패",
                    "noAppData": "앱 데이터 없음",
                    "noDomainKey": "도메인 키 없음",
                    "createDomainKey": "도메인 키 생성 중",
                    "fetchToken": "토큰을 가져오는 중",
                    "createSignature": "서명 생성 중"
                },
                "ledger": {
                    "confirmTitle": "Ledger로 계속",
                    "confirmMessage": "권한 부여 요청에 서명하고 지갑 주소를 확인하세요"
                }
            },
            "otpBanner": {
                "title": "새 결제 요청",
                "accept": "수락",
                "decline": "거절",
                "expired": "만료됨"
            },
            "banner": {
                "fewMore": "몇 단계만 더 진행하면 됩니다",
                "ready": "인증이 완료되었습니다! 카드가 준비되었습니다!",
                "readyAction": "지금 받기",
                "emailAction": "이메일 인증",
                "kycAction": "본인 확인",
                "failedAction": "인증 실패",
                "dogsTitle": "이제 DOGS를 지원합니다",
                "dogsSubtitle": "DOGS로 카드를 간편하게 충전하세요"
            },
            "dogsbanner": {
                "subtitle": "DOGS로 나만의 카드를 만들고 추가 기능과 함께 전 세계에서 결제하세요.",
                "action": "카드 꾸미기"
            },
            "transaction": {
                "type": {
                    "cardReady": "카드 활성화 완료",
                    "accountReady": "계좌 활성화 완료",
                    "deposit": "계좌 입금",
                    "prepaidTopUp": "선불카드 충전",
                    "payment": "결제",
                    "decline": "거절",
                    "refund": "환불",
                    "limitsChanging": "한도 변경 중",
                    "limitsChanged": "한도 변경 완료",
                    "cardWithdraw": "지갑으로 송금",
                    "contractClosed": "계약 종료",
                    "cardBlock": "카드 이용 정지",
                    "cardFreeze": "카드 일시 정지",
                    "cardUnfreeze": "카드 일시 정지 해제",
                    "cardPaid": "은행 카드 발급",
                    "unknown": "알 수 없음"
                },
                "rejectReason": {
                    "approve": "해당 없음",
                    "generic": "문제가 발생했습니다. 다시 시도해 주세요. 오류가 계속되면 고객 지원팀에 문의하세요.",
                    "fraud_or_ban": "문제가 발생했습니다. 다시 시도해 주세요. 오류가 계속되면 고객 지원팀에 문의하세요.",
                    "not_able_to_trace_back_to_original_transaction": "문제가 발생했습니다. 다시 시도해 주세요. 오류가 계속되면 고객 지원팀에 문의하세요.",
                    "do_not_honour": "이 가맹점에서는 거래를 처리할 수 없습니다.",
                    "card_not_effective": "카드 이용이 정지되어 거래가 거절되었습니다. 모바일 앱에서 이용 정지를 해제하거나 고객 지원팀에 문의하세요.",
                    "expired_card": "카드 유효기간이 만료되었습니다. 모바일 앱에서 새 카드를 신청하세요.",
                    "incorrect_pin": "카드 비밀번호에 문제가 있는 것 같습니다. 입력 내용을 확인하고 다시 시도하세요. 문제가 지속되면 고객 지원팀에 문의하세요.",
                    "cvc2_or_cvv2_incorrect": "CVV가 올바르지 않습니다. 카드 뒷면의 세 자리 코드를 확인하고 다시 시도하세요.",
                    "incorrect_expiry_date": "입력한 유효기간이 올바르지 않습니다. 카드나 모바일 앱에서 유효기간을 확인하고 다시 시도하세요.",
                    "invalid_card_number": "입력한 카드 번호가 올바르지 않습니다. 카드나 모바일 앱에서 번호를 확인하고 다시 시도하세요.",
                    "blocked_merchant_country_code": "이 국가에서는 해당 카드로 거래할 수 없습니다.",
                    "insufficient_funds": "계좌 잔액이 부족해 거래를 완료할 수 없습니다. 계좌에 입금하고 다시 시도하세요.",
                    "exceeds_contactless_payments_daily_limit": "일일 지출 한도 초과로 거래가 거절되었습니다. 고객 지원팀에 문의하거나 내일 다시 시도하세요.",
                    "exceeds_contactless_payments_monthly_limit": "월간 지출 한도 초과로 거래가 거절되었습니다. 고객 지원팀에 문의하거나 나중에 다시 시도하세요.",
                    "exceeds_contactless_payments_transaction_limit": "건당 최대 금액 초과로 거래가 거절되었습니다. 고객 지원팀에 문의하세요.",
                    "exceeds_contactless_payments_weekly_limit": "주간 지출 한도 초과로 거래가 거절되었습니다. 고객 지원팀에 문의하거나 나중에 다시 시도하세요.",
                    "exceeds_daily_overall_limit": "카드 일일 지출 한도 초과로 거래가 거절되었습니다. 고객 지원팀에 문의하거나 내일 다시 시도하세요.",
                    "exceeds_internet_purchase_payments_daily_limit": "일일 온라인 거래 한도 초과로 거래가 거절되었습니다. 고객 지원팀에 문의하거나 내일 다시 시도하세요.",
                    "exceeds_internet_purchase_payments_monthly_limit": "월간 온라인 거래 한도 초과로 거래가 거절되었습니다. 고객 지원팀에 문의하거나 나중에 다시 시도하세요.",
                    "exceeds_internet_purchase_payments_transaction_limit": "건당 최대 금액 초과로 거래가 거절되었습니다. 고객 지원팀에 문의하세요.",
                    "exceeds_internet_purchase_payments_weekly_limit": "주간 온라인 거래 한도 초과로 거래가 거절되었습니다. 고객 지원팀에 문의하거나 나중에 다시 시도하세요.",
                    "exceeds_monthly_overall_limit": "카드 월간 지출 한도 초과로 거래가 거절되었습니다. 고객 지원팀에 문의하거나 나중에 다시 시도하세요.",
                    "exceeds_purchases_daily_limit": "카드 일일 지출 한도 초과로 거래가 거절되었습니다. 고객 지원팀에 문의하거나 내일 다시 시도하세요.",
                    "exceeds_purchases_monthly_limit": "카드 월간 지출 한도 초과로 거래가 거절되었습니다. 고객 지원팀에 문의하거나 나중에 다시 시도하세요.",
                    "exceeds_purchases_transaction_limit": "건당 최대 금액 초과로 거래가 거절되었습니다. 고객 지원팀에 문의하세요.",
                    "exceeds_purchases_weekly_limit": "카드 주간 지출 한도 초과로 거래가 거절되었습니다. 고객 지원팀에 문의하거나 나중에 다시 시도하세요.",
                    "exceeds_settlement_risk_limit": "건당 최대 거래 금액을 초과하여 거래가 거절되었습니다. 고객 지원팀에 문의하세요.",
                    "exceeds_weekly_overall_limit": "카드 주간 지출 한도 초과로 거래가 거절되었습니다. 고객 지원팀에 문의하거나 나중에 다시 시도하세요.",
                    "exceeds_withdrawal_amount_limit": "카드 현금 인출 한도 초과로 거래가 거절되었습니다. 고객 지원팀에 문의하세요.",
                    "exceeds_withdrawal_maximum_limit": "카드 현금 인출 한도 초과로 거래가 거절되었습니다. 고객 지원팀에 문의하세요.",
                    "exceeds_withdrawal_minimum_limit": "거래 금액이 올바르지 않습니다",
                    "exceeds_withdrawals_daily_limit": "카드 일일 현금 인출 한도 초과로 거래가 거절되었습니다. 고객 지원팀에 문의하거나 내일 다시 시도하세요.",
                    "exceeds_withdrawals_monthly_limit": "카드 월간 현금 인출 한도 초과로 거래가 거절되었습니다. 고객 지원팀에 문의하거나 나중에 다시 시도하세요.",
                    "exceeds_withdrawals_transaction_limit": "카드의 현금 인출 한도를 초과하여 거래가 거절되었습니다. 고객 지원팀에 문의하거나 내일 다시 시도하세요.",
                    "exceeds_withdrawals_weekly_limit": "카드 주간 현금 인출 한도 초과로 거래가 거절되었습니다. 고객 지원팀에 문의하거나 나중에 다시 시도하세요.",
                    "transaction_not_permitted_to_card_holder": "지원하지 않는 거래 유형입니다. 가맹점에 문의하세요.",
                    "blocked_merchant_category_code": "이 가맹점에서는 거래를 처리할 수 없습니다.",
                    "blocked_merchant_id": "이 가맹점에서는 거래를 처리할 수 없습니다.",
                    "blocked_merchant_name": "이 가맹점에서는 거래를 처리할 수 없습니다.",
                    "blocked_terminal_id": "문제가 발생했습니다. 다시 시도해 주세요. 오류가 계속되면 고객 지원팀에 문의하세요.",
                    "no_card_record": "문제가 발생했습니다. 다시 시도해 주세요. 오류가 계속되면 고객 지원팀에 문의하세요.",
                    "suspected_fraud": "문제가 발생했습니다. 다시 시도해 주세요. 오류가 계속되면 고객 지원팀에 문의하세요.",
                    "token_not_effective": "문제가 발생했습니다. 다시 시도해 주세요. 오류가 계속되면 고객 지원팀에 문의하세요.",
                    "client_system_malfunction": "문제가 발생했습니다. 다시 시도해 주세요. 오류가 계속되면 고객 지원팀에 문의하세요.",
                    "system_malfunction": "문제가 발생했습니다. 다시 시도해 주세요. 오류가 계속되면 고객 지원팀에 문의하세요.",
                    "contactless_payments_switched_off": "카드의 비접촉 결제 기능이 꺼져 있어 거래가 거절되었습니다. 고객 지원팀에 문의하세요.",
                    "internet_purchase_payments_switched_off": "카드의 온라인 구매 기능이 꺼져 있어 거래가 거절되었습니다. 고객 지원팀에 문의하세요.",
                    "withdrawals_switched_off": "카드의 현금 인출 기능이 꺼져 있어 거래가 거절되었습니다. 고객 지원팀에 문의하세요.",
                    "purchases_switched_off": "카드의 구매 기능이 꺼져 있어 거래가 거절되었습니다. 고객 지원팀에 문의하세요.",
                    "advice_acknowledged_no_financial_liability_accepted": "이 가맹점에서는 거래를 처리할 수 없습니다.",
                    "merchant_without_3ds": "이 가맹점에서는 거래를 처리할 수 없습니다."
                },
                "to": {
                    "single": "받는 곳",
                    "prepaidCard": "선불카드로",
                    "wallet": "지갑으로",
                    "account": "계좌로"
                },
                "from": {
                    "single": "보내는 곳",
                    "prepaidCard": "선불카드에서",
                    "wallet": "지갑에서",
                    "account": "계좌에서"
                },
                "category": {
                    "transfers": "출금",
                    "purchase": "구매",
                    "cash": "현금 인출",
                    "other": "기타",
                    "deposit": "충전"
                },
                "status": {
                    "failed": "실패",
                    "overOnetimeFailed": "실패(건당 한도 초과)",
                    "overDailyFailed": "실패(일일 한도 초과)",
                    "overMonthlyFailed": "실패(월간 한도 초과)",
                    "complete": "완료"
                },
                "statsBlock": {
                    "title": "거래",
                    "description": "{{month}} 지출",
                    "spent": "지출액",
                    "in": "{{month}} 기준"
                },
                "list": {
                    "emptyText": "아직 거래가 없습니다"
                },
                "single": {
                    "report": "문제 신고"
                },
                "pendingPopover": {
                    "title": "대기 중인 거래",
                    "cancelButtonText": "거래 세부 정보 보기",
                    "text": "블록체인에서 검증 중입니다. 몇 분 정도 걸릴 수 있습니다."
                }
            },
            "noDirectDeposit": {
                "warningTitle": "직접 입금을 지원하지 않습니다",
                "alertTitle": "계약을 업데이트했습니다",
                "alertDescription": "새 계좌를 개설하고 모든 자금과 카드를 새 계좌로 옮겨 주세요. 새 계좌는 더 안전하고 직접 입금을 지원합니다.",
                "buttonTitle": "새 계좌 개설"
            },
            "dogsInvite": {
                "title": "DOGS 카드로 시작하세요",
                "subtitle": "여기에서 DOGS 카드를 발급받고 DOGS로 바로 충전할 수 있습니다. 빠른 발급부터 간편한 충전까지 한곳에서 이용하세요."
            }
        }
    },
    "welcome": {
        "title": "Tonhub",
        "titleDev": "Ton Sandbox 지갑",
        "subtitle": "간편하고 안전한 TON 지갑",
        "subtitleDev": "개발자용 지갑",
        "createWallet": "새 지갑 만들기",
        "importWallet": "이미 지갑이 있습니다",
        "slogan": "새로워진 Tonhub를 소개합니다",
        "sloganDev": "Ton Sandbox를 소개합니다",
        "slide_1": {
            "title": "안전한 보호",
            "subtitle": "믿을 수 있는 스마트 계약과 기기 암호, Touch ID 또는 Face ID로 보호합니다. 모든 거래는 탈중앙화 블록체인에서 이루어집니다."
        },
        "slide_2": {
            "title": "멋진 암호화폐 카드까지",
            "subtitle": "지금 카드를 신청하세요. 내부 송금과 쇼핑을 몇 분 만에 끝낼 수 있습니다.\n특별한 Tonhub 카드로 모두 가능합니다"
        },
        "slide_3": {
            "title": "빠른 처리",
            "subtitle": "TON의 독자적인 설계 덕분에 몇 초 만에 거래가 처리됩니다"
        }
    },
    "legal": {
        "title": "약관 및 정책",
        "subtitle": "다음 내용을 읽고 동의합니다.",
        "create": "백업 만들기",
        "createSubtitle": "복구 문구는 안전한 곳에 보관하고 누구에게도 알려 주지 마세요. 기기를 분실한 경우 지갑에 다시 접근할 수 있는 유일한 방법입니다.",
        "privacyPolicy": "개인정보 처리방침",
        "termsOfService": "서비스 이용약관"
    },
    "create": {
        "addNew": "새 지갑 만들기",
        "inProgress": "만드는 중…",
        "backupTitle": "내 복구 문구",
        "backupSubtitle": "24개의 단어를 표시된 순서 그대로 적어 다른 사람이 볼 수 없는 곳에 보관하세요.",
        "okSaved": "기록했습니다",
        "copy": "클립보드에 복사"
    },
    "import": {
        "title": "복구 문구 입력",
        "subtitle": "지갑을 만들 때 적어 둔 비밀 단어 24개를 입력해 지갑 접근 권한을 복구하세요.",
        "fullSeedPlaceholder": "비밀 단어 24개 입력",
        "fullSeedPaste": "또는 단어를 공백으로 구분한 복구 문구 전체를 붙여넣으세요"
    },
    "secure": {
        "title": "지갑 보호",
        "titleUnprotected": "기기가 보호되지 않습니다",
        "subtitle": "생체 인증을 사용하면 본인만 송금을 승인하도록 하는 데 도움이 됩니다.",
        "subtitleUnprotected": "자산 보호를 위해 기기 암호를 설정할 것을 강력히 권장합니다.",
        "subtitleNoBiometrics": "자산 보호를 위해 기기에서 생체 인증을 활성화할 것을 강력히 권장합니다. 본인만 송금을 승인하도록 하는 데 도움이 됩니다.",
        "messageNoBiometrics": "자산 보호를 위해 기기에서 생체 인증을 활성화할 것을 강력히 권장합니다.",
        "protectFaceID": "Face ID 활성화",
        "protectTouchID": "Touch ID 활성화",
        "protectBiometrics": "생체 인증 활성화",
        "protectPasscode": "기기 암호 활성화",
        "upgradeTitle": "업그레이드 필요",
        "upgradeMessage": "업그레이드를 위해 앱에서 지갑 키에 접근할 수 있도록 허용하세요. 업그레이드 중에는 자금이 전송되지 않습니다. 키를 백업했는지 꼭 확인하세요.",
        "allowUpgrade": "업그레이드 허용",
        "backup": "비밀 단어 백업",
        "onLaterTitle": "나중에 설정",
        "onLaterMessage": "설정에서 나중에 보호 기능을 설정할 수 있습니다",
        "onLaterButton": "나중에 설정",
        "onBiometricsError": "생체 인증 오류",
        "lockAppWithAuth": "앱 로그인 시 본인 인증",
        "methodPasscode": "기기 암호",
        "passcodeSetupDescription": "PIN은 지갑에 대한 무단 접근을 방지하는 데 도움이 됩니다"
    },
    "backup": {
        "title": "내 복구 문구",
        "subtitle": "아래 24개의 단어를 순서대로 적어 다른 사람이 볼 수 없는 안전한 곳에 보관하세요."
    },
    "backupIntro": {
        "title": "지갑 백업하기",
        "subtitle": "비밀 단어 24개를 확실히 저장하셨나요?",
        "saved": "예, 저장했습니다",
        "goToBackup": "아니요, 백업하러 가기"
    },
    "errors": {
        "incorrectWords": {
            "title": "잘못된 단어",
            "message": "입력한 비밀 단어가 올바르지 않습니다. 입력 내용을 다시 확인하고 시도하세요."
        },
        "secureStorageError": {
            "title": "보안 저장소 오류",
            "message": "데이터를 저장할 수 없습니다."
        },
        "title": "이런!",
        "invalidNumber": "유효한 숫자가 아닙니다. 입력한 값을 확인하고 다시 시도하세요.",
        "codeTooManyAttempts": "시도 횟수가 너무 많습니다. 15분 후에 다시 시도하세요.",
        "codeInvalid": "유효하지 않은 코드입니다. 코드를 확인하고 다시 시도하세요.",
        "unknown": "이런, 알 수 없는 오류가 발생했습니다. 무슨 일인지 저희도 모르겠네요. 껐다가 다시 켜 보시겠어요?"
    },
    "confirm": {
        "logout": {
            "title": "정말 이 앱에서 지갑 연결을 해제하고 앱에 있는 내 데이터를 모두 삭제하시겠어요?",
            "selectedWalletMessage": "이 기기에서 이 지갑만 삭제됩니다. 연결을 해제하기 전에 이 지갑의 복구 문구를 저장했는지 확인하세요.",
            "message": "이 기기에서 모든 계정이 삭제됩니다. 계속하기 전에 비밀 단어 24개를 백업했는지 확인하세요."
        },
        "changeCurrency": "기본 통화를 {{currency}} 단위로 변경"
    },
    "neocrypto": {
        "buttonTitle": "구매",
        "alert": {
            "title": "결제 방법",
            "message": "필수 항목 입력 -> 암호화폐 선택 후 지갑 주소와 구매 금액 입력 -> 결제 단계로 이동 -> 청구 정보를 정확히 입력하세요. 제휴사가 신용카드 결제를 안전하게 처리합니다 -> 구매 완료. 계정이 필요하지 않습니다!"
        },
        "title": "신용카드로 USD, EUR 또는 RUB를 사용해 GRAM 구매",
        "description": "Neocrypto로 이동합니다. 결제 관련 서비스는 제삼자가 소유한 별도 플랫폼인 Neocrypto에서 제공합니다.\n\n서비스를 이용하기 전에 Neocrypto의 이용약관을 읽고 동의해 주세요.",
        "doNotShow": "Neocrypto 이용 시 다시 표시하지 않기",
        "termsAndPrivacy": "다음 내용을 읽고 동의합니다: ",
        "confirm": {
            "title": "정말 이 양식을 닫으시겠어요?",
            "message": "변경한 내용이 모두 사라집니다"
        }
    },
    "known": {
        "deposit": "입금",
        "depositOk": "입금 접수 완료",
        "withdraw": "{{coins}} GRAM 출금 요청",
        "withdrawAll": "보유 코인 전액 출금 요청",
        "withdrawLiquid": "출금",
        "withdrawCompleted": "출금 완료",
        "withdrawRequested": "출금 요청 완료",
        "upgrade": "코드를 {{hash}} 버전으로 업그레이드",
        "upgradeOk": "업그레이드 완료",
        "cashback": "Tokenback",
        "tokenSent": "토큰 보냄",
        "tokenReceived": "토큰 받음",
        "holders": {
            "topUpTitle": "충전 금액",
            "accountTopUp": "{{amount}} GRAM 충전",
            "accountJettonTopUp": "계좌 입금",
            "limitsChange": "한도 변경",
            "limitsTitle": "한도",
            "limitsOneTime": "건당",
            "limitsDaily": "일일",
            "limitsMonthly": "월간",
            "accountLimitsChange": "한도 변경"
        }
    },
    "jetton": {
        "token": "토큰",
        "productButtonTitle": "토큰",
        "productButtonSubtitle": "{{jettonName}} 외 {{count}}개",
        "hidden": "숨긴 토큰",
        "liquidPoolDescriptionDedust": "DeDust DEX의 {{name0}}/{{name1}} 유동성",
        "liquidPoolDescriptionStonFi": "STON.fi DEX의 {{name0}}/{{name1}} 유동성",
        "emptyBalance": "잔액 없음",
        "jettonsNotFound": "토큰을 찾을 수 없습니다"
    },
    "connections": {
        "extensions": "확장 기능",
        "connections": "연결"
    },
    "accounts": {
        "active": "활성",
        "noActive": "활성 계좌 없음",
        "disabled": "숨김",
        "alertActive": "{{symbol}} 활성화",
        "alertDisabled": "{{symbol}} 숨기기",
        "description": "홈 화면에서 계좌 버튼을 길게 누르거나 이 메뉴에서 계좌를 누르면 해당 계좌를 홈 화면에 표시하거나 숨길 수 있습니다.",
        "noAccounts": "아직 계좌가 없습니다"
    },
    "spamFilter": {
        "minAmount": "최소 GRAM 금액",
        "dontShowComments": "스팸 거래의 댓글 숨기기",
        "minAmountDescription": "{{amount}} GRAM 미만의 거래는 자동으로 스팸으로 표시됩니다",
        "applyConfig": "선택한 스팸 필터 설정 적용",
        "denyList": "수동 스팸 필터",
        "denyListEmpty": "차단한 주소가 없습니다",
        "unblockConfirm": "주소 차단 해제",
        "blockConfirm": "주소를 스팸으로 표시",
        "description": "주소를 직접 차단하려면 거래 또는 주소 메뉴를 열고 ‘주소를 스팸으로 표시’를 선택하세요."
    },
    "security": {
        "title": "보안",
        "passcodeSettings": {
            "setupTitle": "PIN 설정",
            "confirmTitle": "PIN 확인",
            "changeTitle": "PIN 변경",
            "resetTitle": "PIN 재설정",
            "resetDescription": "PIN을 잊어버린 경우 지갑을 만들 때 적어 둔 비밀 단어 24개를 입력해 PIN을 재설정할 수 있습니다.",
            "resetAction": "재설정",
            "error": "PIN이 올바르지 않습니다",
            "tryAgain": "다시 시도",
            "success": "PIN이 설정되었습니다",
            "enterNew": "PIN 만들기",
            "confirmNew": "새 PIN 확인",
            "enterCurrent": "PIN 입력",
            "enterPrevious": "현재 PIN 입력",
            "enterNewDescription": "PIN을 설정하면 앱을 더 안전하게 사용할 수 있습니다",
            "changeLength": "{{length}}자리 PIN 사용",
            "forgotPasscode": "PIN을 잊으셨나요?",
            "logoutAndReset": "로그아웃하고 이 기기의 지갑 데이터 모두 삭제"
        },
        "auth": {
            "biometricsPermissionCheck": {
                "title": "권한 필요",
                "message": "본인 인증을 위해 앱에서 생체 인증을 사용하도록 허용하세요",
                "openSettings": "설정 열기",
                "authenticate": "기기 암호로 인증"
            },
            "biometricsSetupAgain": {
                "title": "새 생체 정보가 감지되었습니다",
                "message": "보안 설정에서 생체 인증을 다시 설정하세요",
                "setup": "설정",
                "authenticate": "기기 암호로 계속"
            },
            "biometricsReenable": {
                "title": "생체 인증을 다시 켜시겠어요?",
                "message": "기기의 생체 정보가 변경되어 생체 인증이 꺼졌습니다. 지금 다시 켤 수 있습니다.",
                "enable": "활성화",
                "notNow": "나중에"
            },
            "biometricsCooldown": {
                "title": "생체 인증 일시 중지",
                "message": "나중에 다시 시도하거나 기기를 잠근 다음 기기 암호로 잠금을 해제해 생체 인증을 활성화하세요."
            },
            "biometricsCorrupted": {
                "title": "생체 인증을 사용할 수 없고 PIN도 설정되지 않았습니다",
                "message": "‘복원’을 누르기 전에 비밀 단어 24개가 있는지 확인하세요. ‘복원’을 누르면 로그아웃되고 이 기기의 지갑 데이터가 삭제됩니다. 비밀 단어를 사용해 지갑을 복원하세요.",
                "messageLogout": "‘로그아웃’을 누르면 이 기기에서 모든 지갑이 삭제됩니다. 먼저 모든 지갑을 복원할 수 있는지 확인하세요.",
                "logout": "로그아웃",
                "restore": "복원"
            },
            "canceled": {
                "title": "취소됨",
                "message": "인증이 취소되었습니다. 다시 시도하세요."
            }
        }
    },
    "report": {
        "title": "신고",
        "scam": "사기",
        "bug": "버그",
        "spam": "스팸",
        "offense": "불쾌감을 주는 콘텐츠",
        "posted": "신고가 접수되었습니다",
        "error": "신고를 보내지 못했습니다",
        "message": "메시지(필수)",
        "reason": "신고 사유"
    },
    "review": {
        "title": "확장 기능 평가",
        "rating": "평점",
        "review": "리뷰(선택 사항)",
        "heading": "제목",
        "error": "리뷰를 게시하지 못했습니다",
        "posted": "의견을 보내 주셔서 감사합니다!",
        "postedDescription": "검토 후 리뷰가 게시됩니다"
    },
    "deleteAccount": {
        "title": "정말 계정을 삭제하시겠어요?",
        "action": "계정 및 모든 데이터 삭제",
        "logOutAndDelete": "로그아웃 및 모든 데이터 삭제",
        "description": "이 기기에서 모든 데이터와 현재 선택한 지갑이 삭제되며 블록체인 계정도 삭제됩니다.\n보유한 GRAM을 모두 다른 지갑으로 전송해야 합니다. 거래를 완료하려면 계속하기 전에 계정 잔액이 {{amount}} GRAM을 초과하는지 확인하세요.",
        "complete": "계정 삭제 완료",
        "error": {
            "hasNfts": "지갑에 NFT가 있습니다. 계정을 삭제하려면 NFT를 다른 지갑으로 보내세요.",
            "fetchingNfts": "지갑에 NFT가 있는지 확인할 수 없습니다. 계정을 삭제하려면 지갑에 NFT가 남아 있지 않은지 확인하세요.",
            "hasUSDTBalanceTitle": "지갑에 USDT 잔액이 있습니다",
            "hasUSDTBalanceMessage": "계정을 삭제하려면 USDT를 다른 지갑으로 보내세요."
        },
        "confirm": {
            "selectedWalletTitle": "선택한 지갑을 삭제하시겠어요?",
            "selectedWalletMessage": "앱에서 이 지갑만 삭제됩니다. 이 지갑에 있는 모든 GRAM이 지정한 주소로 전송됩니다.\n계속하기 전에 받는 사람의 주소를 주의 깊게 확인하세요. 이 거래에는 표준 블록체인 수수료가 부과됩니다.",
            "title": "정말 이 앱에서 계정과 모든 데이터를 삭제하시겠어요?",
            "message": "이 앱에서 계정과 모든 데이터가 삭제되며 보유한 GRAM이 모두 지정한 지갑 주소로 전송됩니다.\n계속하기 전에 받는 사람의 주소를 주의 깊게 확인하세요. 이 거래에는 표준 블록체인 수수료가 부과됩니다."
        },
        "checkRecipient": "받는 사람 확인",
        "checkRecipientDescription": "계정을 비활성화하려면 모든 자금을 다른 지갑(받는 사람 주소)으로 보내야 합니다. 계속하기 전에 주소를 주의 깊게 확인하세요."
    },
    "logout": {
        "title": "정말 {{name}}에서 로그아웃하시겠어요?",
        "logoutDescription": "지갑에 접근할 수 없게 됩니다. 복구 문구를 저장하셨나요?"
    },
    "contacts": {
        "title": "연락처 목록",
        "contact": "연락처",
        "unknown": "알 수 없음",
        "contacts": "내 연락처",
        "name": "이름",
        "lastName": "성",
        "company": "회사",
        "add": "연락처 추가",
        "edit": "편집",
        "save": "저장",
        "notes": "메모",
        "alert": {
            "name": "잘못된 이름",
            "nameDescription": "연락처 이름은 비워 둘 수 없으며 126자를 넘을 수 없습니다",
            "notes": "잘못된 입력 항목",
            "notesDescription": "연락처의 각 항목은 280자를 넘을 수 없습니다"
        },
        "delete": "연락처 삭제",
        "empty": "아직 연락처가 없습니다",
        "description": "거래나 주소를 길게 누르거나 ‘연락처 추가’ 버튼이 표시될 때 누르면 주소를 연락처에 추가할 수 있습니다. 아래 최근 거래에서 주소를 선택해도 됩니다.",
        "contactAddress": "연락처 주소",
        "search": "이름 또는 지갑 주소",
        "new": "새 연락처"
    },
    "currency": {
        "USD": "미국 달러",
        "EUR": "유로",
        "RUB": "러시아 루블",
        "GBP": "영국 파운드",
        "CHF": "스위스 프랑",
        "CNY": "중국 위안",
        "KRW": "대한민국 원",
        "IDR": "인도네시아 루피아",
        "INR": "인도 루피",
        "JPY": "일본 엔"
    },
    "txActions": {
        "addressShare": "주소 공유",
        "addressContact": "연락처에 주소 추가",
        "addressContactEdit": "연락처 편집",
        "addressMarkSpam": "주소를 스팸으로 표시",
        "viewInExplorer": "탐색기에서 보기",
        "txShare": "거래 공유",
        "txRepeat": "같은 거래 다시 실행",
        "view": "Tonviewer에서 보기",
        "share": {
            "address": "TON 주소",
            "transaction": "TON 거래"
        }
    },
    "hardwareWallet": {
        "ledger": "Ledger",
        "title": "Ledger 연결",
        "description": "내 Ledger 하드웨어 지갑",
        "installationIOS": "Ledger의 잠금을 해제하고 Bluetooth로 스마트폰에 연결한 다음 Tonhub의 접근을 허용하세요.",
        "installationAndroid": "Ledger의 잠금을 해제하고 Bluetooth 또는 USB 케이블로 스마트폰에 연결한 다음 Tonhub의 접근을 허용하세요.",
        "installationGuide": "Ledger와 TON 연결 가이드",
        "connectionDescriptionAndroid": "USB 또는 Bluetooth로 Ledger 연결",
        "connectionDescriptionIOS": "Bluetooth로 Ledger 연결",
        "connectionHIDDescription_1": "1. Ledger의 전원을 켜고 잠금을 해제하세요",
        "connectionHIDDescription_2": "2. ‘계속’을 누르세요",
        "openTheAppDescription": "Ledger에서 TON 앱을 여세요",
        "unlockLedgerDescription": "Ledger 잠금을 해제하세요",
        "chooseAccountDescription": "사용할 계정을 선택하세요",
        "bluetoothScanDescription_1": "1. Ledger의 전원을 켜고 잠금을 해제하세요",
        "bluetoothScanDescription_2": "2. Bluetooth가 켜져 있는지 확인하세요",
        "bluetoothScanDescription_3": "3. ‘스캔’을 눌러 사용 가능한 기기를 검색하고 해당 Ledger Nano X를 선택하세요",
        "bluetoothScanDescription_3_and": "3. ‘스캔’을 눌러 사용 가능한 기기를 검색하세요. 기기 위치 정보 접근 권한과 주변 기기 검색 권한이 필요합니다.",
        "bluetoothScanDescription_4_and": "4. 해당 Ledger Nano X를 선택하세요",
        "openAppVerifyAddress": "선택한 계정의 주소를 확인한 후 안내가 표시되면 Ledger의 TON 앱에서 주소를 대조하세요.",
        "devices": "내 기기",
        "connection": "연결",
        "actions": {
            "connect": "Ledger 연결",
            "selectAccount": "계정 선택",
            "account": "계정 #{{account}}",
            "loadAddress": "주소 확인",
            "connectHid": "USB로 Ledger 연결",
            "connectBluetooth": "Bluetooth로 Ledger 연결",
            "scanBluetooth": "다시 스캔",
            "confirmOnLedger": "Ledger에서 확인",
            "sending": "거래 대기 중",
            "sent": "거래 전송 완료",
            "mainAddress": "기본 주소",
            "givePermissions": "권한 부여"
        },
        "confirm": {
            "add": "정말 이 앱을 추가하시겠어요?",
            "remove": "정말 이 앱을 삭제하시겠어요?"
        },
        "errors": {
            "bleTitle": "Bluetooth 오류",
            "noDevice": "기기를 찾을 수 없습니다",
            "appNotOpen": "Ledger에서 TON 앱이 열려 있지 않습니다",
            "openApp": "Ledger에서 TON 앱을 여세요",
            "turnOnBluetooth": "Bluetooth를 켜고 다시 시도하세요",
            "lostConnection": "Ledger와의 연결이 끊겼습니다",
            "transactionNotFound": "거래를 찾을 수 없습니다",
            "transactionRejected": "거래가 거절되었습니다",
            "transferFailed": "송금 실패",
            "permissions": "Bluetooth와 위치 정보 접근을 허용하세요",
            "unknown": "알 수 없는 오류",
            "reboot": "기기를 다시 시작하고 다시 시도하세요",
            "turnOnLocation": "위치 서비스를 켜고 다시 시도하세요. 주변 기기를 검색하려면 위치 서비스가 필요합니다.",
            "locationServicesUnauthorized": "위치 서비스 사용 권한이 없습니다",
            "bluetoothScanFailed": "Bluetooth 스캔 실패",
            "unsafeTransfer": "TON Ledger 앱에서 블라인드 서명을 허용하세요",
            "userCanceled": "Ledger에서 거절됨",
            "updateApp": "Ledger Live에서 TON 앱을 최신 버전으로 업데이트하세요",
            "permissionsIos": "Bluetooth 접근을 허용하세요"
        },
        "moreAbout": "Ledger 자세히 알아보기",
        "verifyAddress": {
            "title": "Ledger에서 주소 확인",
            "message": "Ledger 기기에서 다음 주소를 확인하세요: {{address}}",
            "action": "확인",
            "invalidAddressTitle": "유효하지 않은 주소입니다",
            "invalidAddressMessage": "유효하지 않은 주소입니다. 주소를 확인하고 다시 시도하세요.",
            "failed": "주소를 확인하지 못했습니다",
            "failedMessage": "Ledger를 다시 연결하고 시도하세요",
            "verifying": "Ledger에서 승인",
            "validAddressTitle": "유효한 주소입니다"
        }
    },
    "devTools": {
        "webView": {
            "domainKey": "도메인 키",
            "createDomainKey": "도메인 키 생성",
            "exists": "있음",
            "missing": "도메인 키 없음",
            "mainButtonApi": "기본 버튼 API",
            "statusBarApi": "상태 표시줄 API",
            "toasterApi": "토스트 알림 API",
            "queryApi": "쿼리 API"
        },
        "logs": {
            "empty": "전송할 오류가 없습니다",
            "result": "전송됨: {{sent}}, 실패: {{failed}}",
            "confirmClear": "정말 저장된 오류를 모두 삭제하시겠어요?",
            "clear": "모든 오류 삭제",
            "cleared": "모든 오류가 삭제되었습니다",
            "title": "오류 로그",
            "stored": "저장된 오류",
            "sending": "보내는 중… ({{sent}}/{{total}})",
            "sendAll": "모든 오류 전송",
            "refresh": "새로고침",
            "recent": "최근 오류"
        },
        "storage": {
            "kind": "저장소 유형",
            "ref": "저장소 참조",
            "key": "저장소 키",
            "biometrics": "생체 인증 상태",
            "unset": "미설정",
            "passcode": "기기 암호 상태",
            "check": "키 저장 상태 다시 확인",
            "local": "WebView 로컬 저장소",
            "openHolders": "상태를 확인하려면 먼저 Holders 계좌를 여세요",
            "object": "LocalStorage 객체",
            "readWrite": "LocalStorage 읽기/쓰기",
            "size": "LocalStorage 크기",
            "count": "키 개수",
            "noKeys": "키 없음"
        },
        "unavailable": "사용 불가",
        "available": "사용 가능",
        "copyPrivateKeyTitle": "개인 키를 클립보드에 복사",
        "copyPrivateKeyWarning": "경고! 개인 키를 클립보드에 복사하는 것은 안전하지 않습니다. 계속 진행할 경우 위험은 본인이 부담합니다. Phantom 지갑으로 내보낼 때만 사용하세요.",
        "copySolanaKey": "Solana 개인 키 복사",
        "clearCache": "캐시 삭제 및 초기화",
        "storageStatus": "저장소 상태",
        "screenProtector": "화면 보호",
        "enabled": "켜짐",
        "disabled": "꺼짐",
        "refetchCards": "카드 정보 다시 가져오기",
        "refetchStatus": "상태 다시 가져오기",
        "devWebView": "개발용 WebView",
        "exportWallets": "🔐 PGP로 지갑 내보내기",
        "importWallets": "📥 PGP로 지갑 가져오기",
        "openLedgerSignData": "LedgerSignData 열기",
        "storeCode": "스토어 코드",
        "countryCode": "국가 코드",
        "holdersChat": "Holders AI 채팅",
        "greeting": "안녕하세요, 잘 지내세요?",
        "flags": {
            "endpoint": "Whales Connect 엔드포인트",
            "resetTo": "{{endpoint}} 값으로 초기화하시겠어요?",
            "flag": "플래그: {{key}}",
            "restart": "변경 사항을 적용하려면 앱을 다시 시작하세요.",
            "reset": "초기화",
            "defaultValue": "{{value}}(기본값)",
            "prompt": "기본값: {{endpoint}}. 기본값으로 되돌리려면 비워 두세요."
        },
        "ledger": {
            "notConnected": "연결 안 됨",
            "title": "Ledger로 앱 데이터 서명",
            "dataCell": "데이터 셀(Base64)",
            "extCell": "확장 셀(Base64)",
            "request": "요청",
            "signature": "서명",
            "cell": "셀",
            "timestamp": "타임스탬프"
        },
        "pgp": {
            "noWallet": "선택한 지갑이 없습니다",
            "enterKey": "받는 사람의 PGP 공개 키를 입력하세요",
            "invalidKey": "PGP 공개 키 형식이 올바르지 않습니다",
            "encrypted": "암호화되었습니다!",
            "encryptFailed": "지갑을 암호화하지 못했습니다",
            "exportTitle": "PGP 내보내기",
            "exportHint": "현재 지갑의 복구 문구를 PGP로 암호화합니다. 암호화된 백업을 만들려면 받는 사람의 공개 키를 입력하세요.",
            "wallet": "내보낼 지갑",
            "recipientKey": "받는 사람의 PGP 공개 키",
            "encrypting": "암호화 중…",
            "encrypt": "🔐 암호화",
            "message": "암호화된 메시지",
            "sendHint": "눌러서 복사하세요. 이 암호화된 메시지를 받는 사람에게 보내세요.",
            "loadFailed": "PGP 키 쌍을 불러오지 못했습니다",
            "created": "PGP 키 쌍을 만들었습니다!",
            "createFailed": "PGP 키 쌍을 생성하지 못했습니다",
            "paste": "암호화된 메시지를 붙여넣으세요",
            "missingKeys": "사용 가능한 키 쌍이 없습니다. 키 쌍을 불러오거나 새로 만드세요.",
            "invalidMessage": "PGP로 암호화된 메시지 형식이 올바르지 않습니다",
            "walletMissing": "복호화한 데이터에서 지갑을 찾지 못했습니다",
            "invalidPhrase": "암호화된 데이터의 복구 문구가 올바르지 않습니다",
            "alreadyExists": "두 버전의 지갑이 모두 이미 존재합니다",
            "imported": "‘{{name}}’ 지갑을 가져왔습니다",
            "decryptFailed": "메시지를 복호화하지 못했습니다. 본인의 공개 키로 암호화된 메시지인지 확인하세요.",
            "importTitle": "PGP 가져오기",
            "importHint": "PGP로 암호화된 백업에서 지갑을 가져옵니다. 보내는 사람에게 본인의 공개 키를 공유한 후 아래에 암호화된 메시지를 붙여넣으세요.",
            "publicKey": "내 공개 키",
            "noKeypair": "아직 PGP 키 쌍이 없습니다. 암호화된 지갑 백업을 받으려면 키 쌍을 만드세요.",
            "creating": "만드는 중…",
            "create": "🔐 PGP 키 쌍 만들기",
            "unlockHint": "PGP 키 쌍이 안전하게 저장되어 있습니다. 공개 키를 보려면 잠금을 해제하세요.",
            "unlock": "🔓 PGP 키 쌍 잠금 해제",
            "share": "보내는 사람이 이 공개 키로 백업을 암호화할 수 있도록 키를 공유하세요.",
            "copyPublic": "📋 공개 키 복사",
            "pasteHint": "받은 암호화 메시지를 붙여넣으세요.",
            "importing": "가져오는 중…",
            "importWallet": "📥 지갑 가져오기",
            "complete": "✅ 가져오기 완료"
        },
        "switchNetwork": "네트워크",
        "switchNetworkAlertTitle": "{{network}} 네트워크로 전환 중",
        "switchNetworkAlertMessage": "정말 네트워크를 전환하시겠어요?",
        "switchNetworkAlertAction": "전환",
        "copySeed": "복구 문구 복사",
        "copySeedAlertTitle": "단어 24개로 된 복구 문구를 클립보드에 복사",
        "copySeedAlertMessage": "경고! 단어 24개로 된 복구 문구를 클립보드에 복사하는 것은 안전하지 않습니다. 계속 진행할 경우 위험은 본인이 부담합니다.",
        "copySeedAlertAction": "복사",
        "holdersOfflineApp": "Holders 오프라인 앱"
    },
    "wallets": {
        "choose_versions": "추가할 지갑 선택",
        "noVersionTitle": "버전 선택",
        "noVersionDescription": "지갑 버전을 선택하지 않았습니다",
        "switchToAlertTitle": "{{wallet}} 지갑으로 전환 중",
        "switchToAlertMessage": "정말 지갑을 전환하시겠어요?",
        "switchToAlertAction": "전환",
        "addNewTitle": "지갑 추가",
        "addNewAlertTitle": "새 지갑 추가 중",
        "addNewAlertMessage": "정말 새 지갑을 추가하시겠어요?",
        "addNewAlertAction": "추가",
        "alreadyExistsAlertTitle": "이미 존재하는 지갑입니다",
        "alreadyExistsAlertMessage": "이 주소의 지갑이 이미 있습니다",
        "settings": {
            "changeAvatar": "프로필 사진 변경",
            "selectAvatarTitle": "사진",
            "selectColorTitle": "배경색"
        }
    },
    "webView": {
        "errorWithCode": "오류 {{code}}: {{error}}",
        "checkInternetAndReload": "인터넷 연결을 확인하고 페이지를 새로고침하세요",
        "contactSupportOrTryToReload": "고객 지원팀에 문의하거나 페이지를 새로고침하세요",
        "contactSupport": "고객 지원팀에 문의"
    },
    "appAuth": {
        "description": "앱 로그인을 계속하려면"
    },
    "screenCapture": {
        "title": "멋진 스크린샷이지만 안전하지 않습니다",
        "description": "암호화되지 않은 복구 문구를 디지털 사본으로 보관하는 것은 권장하지 않습니다. 컴퓨터나 온라인 계정에 저장하거나 스크린샷을 찍는 것도 여기에 포함됩니다.",
        "action": "위험을 감수하고 계속"
    },
    "onboarding": {
        "avatar": "여기에서 지갑의 프로필 사진과 이름을 변경할 수 있습니다",
        "wallet": "여기에서 새 지갑을 추가하거나 다른 지갑으로 전환할 수 있습니다",
        "price": "여기에서 기본 통화를 변경할 수 있습니다"
    },
    "newAddressFormat": {
        "title": "주소 형식",
        "fragmentTitle": "새 주소 유형",
        "learnMore": "새 주소 알아보기",
        "shortDescription": "주소가 업데이트되면 TON 블록체인이 더욱 안전하고 안정적으로 바뀝니다. 기존 주소로 보낸 모든 자산은 계속 내 지갑으로 들어옵니다.",
        "description_0_0": "최근 TON은 ",
        "description_0_link": "주소 업데이트를 발표하고",
        "description_0_1": " 모든 지갑에 새 형식 지원을 요청했습니다.",
        "title_1": "왜 변경되나요?",
        "description_1": "개발자는 이 업데이트를 통해 지갑 주소와 계약 주소를 구분하고 거래를 전송할 때 오류를 방지할 수 있습니다.",
        "title_2": "무엇을 해야 하나요?",
        "description_2": "이전 화면의 버튼을 누르고 앱의 모든 주소를 새 형식으로 표시하도록 허용하세요. 설정에서 기존 형식으로 돌아갈 수 있습니다.",
        "title_3": "기존 주소는 어떻게 되나요?",
        "description_3": "기존 주소로 전송된 모든 GRAM, 토큰, NFT 및 기타 자산은 계속 내 지갑으로 들어옵니다.",
        "description_4": "업데이트의 기술적 세부 정보 보기:",
        "action": "{{format}} 형식 사용",
        "oldAddress": "기존 주소",
        "newAddress": "새 주소",
        "bannerTitle": "주소 업데이트",
        "bannerDescription": "EQ에서 UQ로"
    },
    "changelly": {
        "title": "Changelly는 암호화폐를 즉시 교환할 수 있는 비수탁형 거래소입니다",
        "description": "Tonhub와 관련이 없는 독립된 제삼자가 운영하는 Changelly 서비스를 이용하려고 합니다.\n계속하려면 이용약관 및 개인정보 처리방침에 동의해야 합니다.",
        "dontShowTitle": "Changelly 이용 시 다시 표시하지 않기",
        "bannerTitle": "USDC 입금",
        "bannerDescription": "Tron, Solana, Ethereum, Polygon을 지원합니다!",
        "tonhubBannerTitle": "Tonhub에서 Changelly를 만나보세요!",
        "tonhubBannerDescription": "다른 블록체인에서 입금",
        "minimumAmount": "최소 금액: {{amount}}",
        "maximumAmount": "최대 금액: {{amount}}"
    },
    "order": {
        "enterAmount": "전송 금액 입력",
        "give": "보낼 금액",
        "get": "받을 금액",
        "exchangeRate": "교환 비율",
        "networkServiceFee": "네트워크 및 서비스 수수료",
        "serviceFee": "서비스 수수료",
        "poweredBy": "서비스 제공:",
        "continue": "계속",
        "sendToDeposit": "입금 주소로 {{currency}} 보내기",
        "waitingTransfer": "전송 대기 중…",
        "amount": "금액",
        "address": "주소",
        "network": "네트워크",
        "youSend": "보낼 금액",
        "wallet": "지갑",
        "youGet": "받을 금액",
        "closeOrder": "주문 닫기",
        "deposit": "입금",
        "underReview": "검토 중",
        "reviewDescription": "Changelly에서 송금 내역을 검토하고 있습니다. 자금을 다시 보내지 말고 기다려 주세요.",
        "waitingForTransfer": "전송 대기 중",
        "chooseCrypto": "암호화폐 선택",
        "chooseAsset": "받을 자산을 선택하세요.",
        "orderCloseTitle": "정말 이 주문을 닫으시겠어요?",
        "orderCloseDescription": "주문을 닫으면 지정된 주소로 이미 전송한 모든 자금이 영구적으로 손실되며 복구할 수 없습니다.\n\n문제가 있거나 궁금한 점이 있으면 고객 지원팀에 문의하세요.",
        "orderCloseConfirm": "예, 주문을 닫는 데 동의합니다",
        "contactSupport": "고객 지원팀에 문의",
        "info": {
            "title": {
                "pending": "입금 처리 중",
                "success": "입금 완료",
                "failure": "입금 실패"
            },
            "description": {
                "pending": "결제가 확인되었습니다. 충전에는 5분에서 10시간이 걸립니다.",
                "success": "계정에 암호화폐가 입금되었습니다",
                "failure": "결제에 실패했습니다. 고객 지원팀에 문의하세요."
            },
            "notifications": {
                "amountCopiedSuccess": "금액을 복사했습니다",
                "payAddressCopiedSuccess": "주소를 복사했습니다",
                "orderClosedSuccess": "주문을 닫았습니다"
            },
            "status": {
                "pending": "전송 중",
                "success": "결제 완료",
                "failure": "결제 실패"
            }
        }
    },
    "w5": {
        "banner": {
            "title": "W5 지갑 추가",
            "description": "GRAM으로 가스비를 내지 않고 USDT 전송"
        },
        "update": {
            "title": "지갑을 W5로 업그레이드",
            "subtitle_1": "GRAM으로 가스비를 내지 않고 USDT 전송",
            "description_1": "이제 USDT를 보낼 때 GRAM이 필요하지 않습니다. 토큰 잔액으로 거래 수수료를 낼 수 있습니다.",
            "subtitle_2": "수수료 절약",
            "description_2": "W5를 사용하면 한 거래에서 실행할 수 있는 작업 수가 60배로 늘어나고 수수료도 크게 절약할 수 있습니다.",
            "subtitle_3": "복구 문구는 바뀌지 않습니다",
            "description_3": "V4와 W5 지갑은 같은 복구 문구를 사용합니다. 홈 화면 상단에서 원하는 주소를 선택해 언제든지 버전을 전환할 수 있습니다.",
            "switch_button": "W5로 전환"
        },
        "gaslessInfo": "이 토큰을 보낼 때 가스비를 내기 위해 GRAM을 보유할 필요가 없습니다. 수수료는 토큰 잔액에서 바로 차감됩니다."
    },
    "browser": {
        "suggestions": {
            "tonviewer": "Tonviewer의 TON 탐색기: 블록체인 분석",
            "stonFi": "STON.fi — TON 블록체인의 AMM 기반 탈중앙화 거래소",
            "domains": ".ton 도메인 구매",
            "cryptoBlog": "Crypto Penetration 블로그 🔩",
            "getgems": "Getgems — TON NFT 마켓플레이스"
        },
        "listings": {
            "categories": {
                "other": "기타",
                "exchange": "거래소",
                "defi": "DeFi",
                "nft": "NFT",
                "games": "게임",
                "social": "소셜",
                "utils": "유틸리티",
                "services": "서비스"
            },
            "title": "추천"
        },
        "refresh": "새로고침",
        "back": "뒤로",
        "forward": "앞으로",
        "share": "공유",
        "search": {
            "placeholder": "검색",
            "invalidUrl": "유효하지 않은 URL",
            "urlNotReachable": "URL에 접근할 수 없습니다",
            "suggestions": {
                "web": "{{engine}}에서 검색",
                "ddg": "DuckDuckGo",
                "google": "Google"
            }
        },
        "alertModal": {
            "message": "제삼자가 제공하는 웹 앱을 열려고 합니다. 당사는 제삼자 앱의 콘텐츠나 보안에 대해 책임지지 않습니다.",
            "action": "열기"
        }
    },
    "swap": {
        "title": "DeDust.io — The Open Network의 AMM 기반 탈중앙화 거래소",
        "description": "Tonhub와 관련이 없는 독립된 제삼자가 운영하는 DeDust.io 서비스를 이용하려고 합니다.\n계속하려면 이용약관 및 개인정보 처리방침에 동의해야 합니다.",
        "termsAndPrivacy": "다음 내용을 읽고 동의합니다: ",
        "dontShowTitle": "DeDust.io 이용 시 다시 표시하지 않기"
    },
    "mandatoryAuth": {
        "title": "백업 확인",
        "description": "지갑을 열 때 본인 인증을 사용하도록 설정하세요. 은행 카드 정보를 안전하게 보호하는 데 도움이 됩니다.",
        "alert": "지갑 설정의 ‘보안’에서 비밀 단어 24개를 적어 두세요. 휴대폰을 잃어버리거나 PIN을 잊었을 때 지갑에 다시 접근하는 데 도움이 됩니다.",
        "confirmDescription": "지갑의 비밀 단어 24개를 적어 안전한 곳에 보관했습니다",
        "action": "활성화",
        "settingsDescription": "앱에 금융 상품이 표시되므로 본인 인증이 필요합니다. 인증을 켤 때까지 민감한 정보는 숨겨집니다."
    },
    "update": {
        "callToAction": "Tonhub 업데이트",
        "forceTitle": "업데이트 필요",
        "forceDescription": "이 버전의 Tonhub는 더 이상 지원되지 않습니다. 계속하려면 앱을 업데이트하세요.",
        "forceSupport": "고객 지원팀에 문의"
    },
    "savings": {
        "ton": "GRAM 저축 계좌",
        "usdt": "USDT 저축 계좌",
        "general": "{{symbol}} 저축 계좌"
    },
    "spending": {
        "ton": "GRAM 결제 계좌",
        "usdt": "USDT 결제 계좌",
        "general": "{{symbol}} 결제 계좌"
    },
    "solana": {
        "instructions": {
            "createAssociatedTokenAccount": "ATA 생성",
            "unknown": "알 수 없는 명령",
            "systemTransfer": "SOL 전송",
            "createAccount": "계정 생성",
            "tokenTransfer": "토큰 전송",
            "depositCard": "계좌 입금",
            "closeCard": "카드 해지",
            "updateCardLimits": "카드 이용 한도 업데이트",
            "executeWithdrawal": "출금 실행",
            "cancelWithdrawal": "출금 취소",
            "allocateWithdrawals": "출금 할당",
            "deleteCard": "카드 삭제",
            "updateCardStateV2": "카드 상태 업데이트",
            "createRoot": "루트 생성",
            "issueCard": "카드 발급",
            "refund": "환불",
            "syncCardBalance": "카드 잔액 동기화",
            "updateCardState": "카드 상태 업데이트",
            "withdrawFromTreasure": "금고에서 출금",
            "addToWhitelist": "허용 목록에 추가",
            "removeFromWhitelist": "허용 목록에서 삭제",
            "resetWhitelist": "허용 목록 초기화",
            "changeController": "관리자 변경",
            "changeGracefulPeriod": "유예 기간 변경",
            "assignNewTreasureAuthority": "새 금고 관리자 지정",
            "setSupportAuthority": "지원 담당자 지정",
            "setWithdrawalConfig": "출금 설정 지정",
            "fixIncorrectDeposit": "잘못된 입금 수정",
            "instruction-12": "송금"
        },
        "banner": {
            "title": "이제 Solana를 사용할 수 있습니다",
            "description": "SOL과 USDC 받기, 보관하기, 보내기"
        }
    },
    "iban": {
        "banner": {
            "title": "IBAN으로 입금",
            "description": "먼저 이용하기"
        }
    },
    "walletRequests": {
        "title": "누군가 자금을 보내려고 합니다. 본인의 주소가 맞는지 확인하세요.",
        "description": "이 주소의 소유자가 Tonhub를 사용한다면 정확한 주소인지, 본인 소유가 맞는지 확인을 요청할 수 있습니다.",
        "request": "확인 요청",
        "confirmed": "주소 확인 완료!",
        "declined": "요청이 거절되었습니다",
        "expired": "요청이 만료되었습니다",
        "pending": "확인 대기 중…"
    },
    "aiChat": {
        "title": "AI 도우미",
        "sessionId": "세션",
        "connecting": "연결 중…",
        "noConnection": "연결 끊김",
        "welcomeTitle": "AI 채팅에 오신 것을 환영합니다!",
        "welcomeSubtitle": "지출에 관해 질문하거나 조언을 구해 보세요",
        "placeholder": "메시지 입력…",
        "characterCount": "{{count}}/1000",
        "recoveringRequest": "요청 복구 중…",
        "clearHistory": "기록 지우기",
        "reconnect": "다시 연결",
        "messageTooLong": "메시지가 너무 깁니다. 최대 1000자까지 입력할 수 있습니다.",
        "notConnected": "채팅 서버에 연결되지 않았습니다",
        "loadingProfile": "프로필 불러오는 중…",
        "profileNotAvailable": "프로필을 사용할 수 없습니다. Holders 계정을 확인하세요.",
        "errors": {
            "certificateError": "인증서 검증에 실패했습니다. 서버의 SSL 설정을 확인하세요.",
            "connectionError": "WebSocket 연결 오류",
            "sessionNotFound": "세션을 찾을 수 없습니다",
            "invalidUserId": "사용자 ID 형식이 올바르지 않습니다"
        },
        "initMessage": {
            "holdersTx": "이 거래에 대해 자세히 알려 주세요: {{tx}}"
        },
        "banner": {
            "title": "스마트 금융",
            "description": "내 지출을 더 쉽게 파악하세요"
        },
        "tx": {
            "transaction": "{{type}} 거래",
            "categories": {
                "any": "전체",
                "culture": "문화",
                "entertainment": "엔터테인먼트",
                "finance": "금융",
                "groceries": "식료품",
                "health_and_beauty": "건강 및 미용",
                "home_and_utilities": "주거 및 공과금",
                "professional_services": "전문 서비스",
                "public_administrations": "공공기관",
                "restaurants": "음식점",
                "shopping": "쇼핑",
                "software": "소프트웨어",
                "transport": "교통",
                "travel": "여행",
                "withdrawal": "출금",
                "purchase": "구매",
                "general": "일반",
                "purchase_reversal": "환불",
                "deposit": "입금",
                "other": "시스템"
            }
        }
    }
};

export default schema;
