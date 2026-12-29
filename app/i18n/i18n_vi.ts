import type { DraftSchema } from "./drafts";

const schema: DraftSchema = {
    "lang": "vi",
    "common": {
        "testnetOnly": "{{service}} chỉ có trên mạng thử nghiệm",
        "mainnetOnly": "{{service}} chỉ có trên mạng chính",
        "and": "và",
        "accept": "Chấp nhận",
        "start": "Bắt đầu",
        "continue": "Tiếp tục",
        "continueAnyway": "Vẫn tiếp tục",
        "back": "Quay lại",
        "logout": "Đăng xuất",
        "logoutFrom": "Đăng xuất khỏi {{name}}",
        "cancel": "Hủy",
        "balance": "Số dư",
        "totalBalance": "Tổng số dư",
        "walletAddress": "Địa chỉ ví",
        "recipientAddress": "Địa chỉ người nhận",
        "recipient": "Người nhận",
        "copy": "Sao chép",
        "copiedAlert": "Đã sao chép vào bộ nhớ tạm",
        "copied": "Đã sao chép",
        "share": "Chia sẻ",
        "send": "Gửi",
        "yes": "Có",
        "no": "Không",
        "amount": "Số tiền",
        "today": "Hôm nay",
        "yesterday": "Hôm qua",
        "comment": "Lời nhắn",
        "products": "Sản phẩm",
        "confirm": "Xác nhận",
        "soon": "sắp ra mắt",
        "in": "sau",
        "max": "Tối đa",
        "close": "Đóng",
        "delete": "Xóa",
        "apply": "Áp dụng",
        "domainOrAddress": "Địa chỉ ví hoặc tên miền",
        "domainOrAddressOrContact": "Địa chỉ, tên miền hoặc tên",
        "domain": "Tên miền",
        "search": "Tìm kiếm",
        "termsOfService": "Điều khoản dịch vụ",
        "privacyPolicy": "Chính sách quyền riêng tư",
        "apy": "APY",
        "tx": "Giao dịch",
        "add": "Thêm",
        "connect": "Kết nối",
        "gotIt": "Đã hiểu",
        "error": "Lỗi",
        "wallet": "Ví",
        "wallets": "Danh sách ví",
        "cards": "Thẻ",
        "later": "Để sau",
        "select": "Chọn",
        "show": "Hiện",
        "hide": "Ẩn",
        "showAll": "Hiện tất cả",
        "hideAll": "Ẩn tất cả",
        "done": "Xong",
        "mainWallet": "Ví chính",
        "walletName": "Tên ví",
        "from": "Từ",
        "to": "Đến",
        "transaction": "Giao dịch",
        "somethingWentWrong": "Đã xảy ra lỗi",
        "checkInternetConnection": "Kiểm tra kết nối Internet",
        "reload": "Tải lại",
        "errorOccurred": "Đã xảy ra lỗi: {{error}}",
        "recent": "Gần đây",
        "ok": "OK",
        "attention": "Lưu ý",
        "save": "Lưu",
        "assets": "Tài sản",
        "message": "Tin nhắn",
        "messages": "Tin nhắn",
        "airdrop": "Airdrop",
        "myWallets": "Ví của tôi",
        "showMore": "Xem thêm",
        "balances": "Số dư",
        "loading": "Đang tải...",
        "notFound": "Không tìm thấy",
        "unverified": "Chưa xác minh",
        "addressBook": "Sổ địa chỉ",
        "gasless": "Trả phí bằng token",
        "address": "Địa chỉ",
        "poolAddress": "Địa chỉ pool",
        "currencyChanged": "Đã đổi đơn vị tiền tệ",
        "required": "bắt buộc",
        "operation": "Thao tác",
        "description": "Mô tả",
        "openSettings": "Mở cài đặt",
        "exchanges": "Sàn giao dịch",
        "directDepositAddress": "Địa chỉ nạp trực tiếp",
        "goBackTo": "Quay lại {{name}}",
        "viewIn": "Xem trong {{name}}",
        "moreAbout": "Tìm hiểu thêm về {{name}}"
    },
    "syncStatus": {
        "connecting": "Đang kết nối",
        "updating": "Đang cập nhật",
        "online": "Đã kết nối"
    },
    "home": {
        "home": "Trang chủ",
        "history": "Lịch sử",
        "browser": "Trình duyệt",
        "settings": "Cài đặt"
    },
    "settings": {
        "version": "Phiên bản {{version}}",
        "title": "Thêm",
        "backupKeys": "Sao lưu ví",
        "holdersAccounts": "Tài khoản chi tiêu",
        "migrateOldWallets": "Chuyển ví cũ",
        "termsOfService": "Điều khoản dịch vụ",
        "privacyPolicy": "Chính sách quyền riêng tư",
        "developerTools": "Công cụ cho nhà phát triển",
        "spamFilter": "Bộ lọc thư rác",
        "primaryCurrency": "Đơn vị tiền tệ chính",
        "experimental": "Tính năng thử nghiệm",
        "support": {
            "title": "Hỗ trợ",
            "telegram": "Telegram",
            "form": "Biểu mẫu hỗ trợ",
            "holders": "Thẻ và tài khoản ngân hàng",
            "tonhub": "Tonhub"
        },
        "telegram": "Theo dõi chúng tôi trên Telegram",
        "rateApp": "Đánh giá ứng dụng",
        "deleteAccount": "Xóa tài khoản",
        "theme": "Giao diện",
        "searchEngine": "Công cụ tìm kiếm",
        "deleteWallet": "Xóa ví",
        "deleteWalletWithName": "Xóa ví “{{name}}”",
        "disconnectWallet": "Ngắt kết nối ví",
        "disconnectWalletWithName": "Ngắt kết nối ví “{{name}}”",
        "language": "Ngôn ngữ"
    },
    "walletImportSelector": {
        "description": "Nhập cụm từ khôi phục hoặc kết nối an toàn với Ledger",
        "title": "Nhập ví",
        "seed": "Nhập các từ khôi phục"
    },
    "ledgerOnboarding": {
        "title": "Thiết lập bảo mật",
        "description": "Trước khi kết nối Ledger, chúng tôi sẽ tạo thêm một ví để hoàn tất thiết lập bảo mật",
        "button": "Tạo ví"
    },
    "theme": {
        "title": "Giao diện",
        "light": "Sáng",
        "dark": "Tối",
        "system": "Theo hệ thống"
    },
    "wallet": {
        "sync": "Đang tải dữ liệu ví",
        "balanceTitle": "Số dư Gram",
        "owner": "Chủ sở hữu",
        "mainAccount": "Tài khoản chính",
        "actions": {
            "receive": "Nhận",
            "send": "Gửi",
            "buy": "Mua",
            "swap": "Hoán đổi",
            "deposit": "Nạp tiền",
            "payments": "Thanh toán",
            "scan": "Quét"
        },
        "empty": {
            "message": "Bạn chưa có giao dịch nào",
            "receive": "Nhận GRAM",
            "description": "Thực hiện giao dịch đầu tiên"
        },
        "pendingTransactions": "Giao dịch đang chờ xử lý"
    },
    "transactions": {
        "title": "Giao dịch",
        "history": "Lịch sử",
        "filter": {
            "holders": "Thẻ",
            "ton": "Giao dịch của ví",
            "any": "Tất cả",
            "type": "Loại",
            "accounts": "Chi tiêu"
        }
    },
    "tx": {
        "sending": "Đang gửi",
        "sent": "Đã gửi",
        "received": "Đã nhận",
        "bounced": "Bị trả lại",
        "tokenTransfer": "Chuyển token",
        "airdrop": "Airdrop",
        "tokenMint": "Đúc token",
        "failed": "Thất bại",
        "timeout": "Đã hết thời gian chờ",
        "batch": "Theo lô"
    },
    "txPreview": {
        "sendAgain": "Gửi lại",
        "blockchainFee": "Phí mạng",
        "blockchainFeeDescription": "Phí này còn gọi là phí GAS, cần thiết để xử lý thành công giao dịch trên blockchain. Mức phí GAS phụ thuộc vào khối lượng công việc mà các trình xác thực phải thực hiện để đưa giao dịch vào khối."
    },
    "receive": {
        "title": "Nhận",
        "subtitleTon": "Chỉ gửi Gram và token trên mạng TON đến địa chỉ này. Nếu không, bạn có thể mất tiền.",
        "subtitleSolana": "Chỉ gửi SOL và token SPL trên mạng Solana đến địa chỉ này. Nếu không, bạn có thể mất tiền.",
        "share": {
            "title": "Địa chỉ Tonhub của tôi",
            "button": "Chia sẻ thông tin",
            "error": "Không thể chia sẻ địa chỉ. Vui lòng thử lại hoặc liên hệ bộ phận hỗ trợ"
        },
        "holdersJettonWarning": "Chỉ chuyển {{symbol}} đến địa chỉ này. Nếu gửi token khác, bạn sẽ mất số token đó.",
        "assets": "Token và tài khoản",
        "fromExchange": "Nạp từ sàn giao dịch",
        "fromAnotherWallet": "Nạp tiền từ ví khác",
        "otherCoins": "Token khác",
        "deposit": "Nạp vào"
    },
    "transfer": {
        "title": "Gửi",
        "titleAction": "Thao tác",
        "confirm": "Bạn có chắc muốn tiếp tục không?",
        "error": {
            "invalidAddress": "Địa chỉ không hợp lệ",
            "invalidAddressMessage": "Vui lòng kiểm tra địa chỉ người nhận",
            "invalidAmount": "Số tiền không hợp lệ",
            "invalidDomain": "Tên miền không hợp lệ",
            "invalidDomainString": "Từ 4 đến 126 ký tự. Chỉ dùng chữ cái Latinh (a-z), chữ số (0-9) và dấu gạch nối (-). Không được đặt dấu gạch nối ở đầu hoặc cuối.",
            "sendingToYourself": "Bạn không thể gửi coin cho chính mình",
            "zeroCoins": "Rất tiếc, số coin gửi không được bằng không",
            "zeroCoinsAlert": "Bạn đang cố gửi số coin bằng không",
            "notEnoughCoins": "Số dư của bạn không đủ",
            "addressIsForTestnet": "Địa chỉ này dành cho mạng thử nghiệm",
            "addressCantReceive": "Địa chỉ này không thể nhận coin",
            "addressIsNotActive": "Ví này chưa có lịch sử giao dịch",
            "addressIsNotActiveDescription": "Điều này có nghĩa là chưa có giao dịch nào được thực hiện từ địa chỉ ví này",
            "invalidTransaction": "Giao dịch không hợp lệ",
            "invalidTransactionMessage": "Vui lòng kiểm tra chi tiết giao dịch",
            "memoRequired": "Thêm memo/tag để tránh mất tiền",
            "holdersMemoRequired": "Lời nhắn/MEMO",
            "memoChange": "Đổi memo/tag thành “{{memo}}”",
            "statusUnknown": "Chưa rõ trạng thái giao dịch. Hãy kiểm tra lịch sử ví trước khi thử lại để tránh thanh toán hai lần.",
            "gaslessFailed": "Không thể gửi giao dịch",
            "gaslessFailedMessage": "Vui lòng thử lại hoặc liên hệ bộ phận hỗ trợ",
            "gaslessFailedEstimate": "Không thể ước tính phí. Vui lòng thử lại sau hoặc liên hệ bộ phận hỗ trợ",
            "gaslessCooldown": "Bạn chỉ có thể trả phí gas bằng token vài phút một lần. Vui lòng chờ hoặc trả phí giao dịch bằng GRAM.",
            "gaslessCooldownTitle": "Chờ vài phút trước khi thực hiện giao dịch tiếp theo",
            "gaslessCooldownWait": "Tôi sẽ chờ",
            "gaslessCooldownPayTon": "Trả phí gas bằng GRAM",
            "gaslessNotEnoughFunds": "Không đủ tiền",
            "gaslessNotEnoughFundsMessage": "Khi trả phí bằng token, tổng số tiền chuyển và phí vượt quá số dư của bạn. Hãy thử gửi ít hơn hoặc liên hệ bộ phận hỗ trợ.",
            "gaslessTryLater": "Thử lại sau",
            "gaslessTryLaterMessage": "Bạn có thể thử lại sau hoặc liên hệ bộ phận hỗ trợ",
            "gaslessNotEnoughCoins": "Cần {{fee}} để trả phí gửi, còn thiếu {{missing}}",
            "notEnoughJettons": "Không đủ {{symbol}}",
            "jettonChange": "Người nhận chỉ hỗ trợ chuyển {{symbol}}. Vui lòng đổi người nhận hoặc loại tiền chuyển",
            "ledgerErrorConnectionTitle": "Chưa kết nối Ledger",
            "ledgerErrorConnectionMessage": "Vui lòng kết nối Ledger và thử lại",
            "notEnoughGasTitle": "Không đủ GRAM để trả phí gas",
            "notEnoughGasMessage": "Vui lòng nạp thêm GRAM vào ví (cần thêm ít nhất {{diff}} GRAM) rồi thử lại"
        },
        "changeJetton": "Chuyển sang {{symbol}}",
        "sendAll": "Tối đa",
        "scanQR": "quét mã QR",
        "sendTo": "Gửi đến",
        "fee": "Phí blockchain: {{fee}}",
        "feeEmpty": "Phí sẽ được tính sau",
        "feeTitle": "Phí blockchain",
        "feeTotalTitle": "Tổng phí blockchain",
        "purpose": "Mục đích giao dịch",
        "comment": "Tin nhắn (không bắt buộc)",
        "commentDescription": "Mọi người trên blockchain đều sẽ thấy tin nhắn này",
        "commentRequired": "Kiểm tra memo/tag trước khi gửi",
        "commentLabel": "Tin nhắn",
        "checkComment": "Kiểm tra trước khi gửi",
        "confirmTitle": "Xác nhận giao dịch",
        "confirmManyTitle": "Xác nhận {{count}} giao dịch",
        "unknown": "Thao tác không xác định",
        "moreDetails": "Xem chi tiết",
        "gasFee": "Phí gas",
        "contact": "Liên hệ của bạn",
        "firstTime": "Gửi lần đầu",
        "requestsToSign": "{{app}} yêu cầu bạn ký",
        "smartContract": "Thao tác hợp đồng thông minh",
        "txsSummary": "Tổng cộng",
        "txsTotal": "Tổng số tiền",
        "gasDetails": "Chi tiết phí gas",
        "jettonGas": "Phí gas để gửi token",
        "unusualJettonsGas": "Phí gas cao hơn bình thường",
        "unusualJettonsGasTitle": "Phí gửi token là {{amount}} GRAM",
        "unusualJettonsGasMessage": "Phí giao dịch token (gas) cao hơn bình thường",
        "addressNotActive": "Ví này chưa có giao dịch chuyển đi",
        "wrongJettonTitle": "Sai token",
        "wrongJettonMessage": "Bạn đang cố gửi loại token mà bạn không có",
        "notEnoughJettonsTitle": "Không đủ token",
        "notEnoughJettonsMessage": "Bạn đang cố gửi nhiều token hơn số đang có",
        "aboutFees": "Thông tin về phí",
        "aboutFeesDescription": "Phí giao dịch trên blockchain phụ thuộc vào nhiều yếu tố như tình trạng nghẽn mạng, kích thước giao dịch, giá gas và thông số cấu hình blockchain. Nhu cầu xử lý giao dịch trên blockchain càng cao hoặc kích thước giao dịch (tin nhắn/lời nhắn) càng lớn thì phí càng cao.",
        "gaslessTransferSwitch": "Trả phí gas bằng {{symbol}}",
        "solana": {
            "error": {
                "title": "Lỗi giao dịch Solana",
                "networkRequestFailed": "Lỗi mạng, vui lòng thử lại sau hoặc liên hệ bộ phận hỗ trợ",
                "connectionTimeout": "Đã hết thời gian chờ kết nối, vui lòng thử lại sau hoặc liên hệ bộ phận hỗ trợ",
                "connectionRefused": "Kết nối bị từ chối, vui lòng thử lại sau hoặc liên hệ bộ phận hỗ trợ",
                "connectionReset": "Kết nối bị đặt lại, vui lòng thử lại sau hoặc liên hệ bộ phận hỗ trợ",
                "insufficientLamports": "Không đủ SOL",
                "insufficientLamportsWithAmount": "Không đủ SOL, cần thêm {{amount}}",
                "insufficientTokenFunds": "Số dư token không đủ",
                "rateLimited": "Nhu cầu hiện đang rất cao, vui lòng thử lại sau hoặc liên hệ bộ phận hỗ trợ",
                "signingFailed": "Không thể ký giao dịch",
                "insufficientFundsForRentTitle": "Số dư dưới mức tối thiểu",
                "insufficientFundsForRent": "Không đủ SOL để gửi đến {{address}}. Số dư tối thiểu ước tính: {{amount}}",
                "blockhashExpired": "Giao dịch đã hết hạn, vui lòng thử lại",
                "accountNotFound": "Không tìm thấy tài khoản người nhận",
                "accountNotInitialized": "Tài khoản người nhận chưa được khởi tạo trên blockchain",
                "insufficientFundsForFee": "Không đủ SOL để trả phí giao dịch",
                "customProgramError": "Lỗi chương trình (mã: {{code}})",
                "transactionTooLarge": "Giao dịch quá lớn",
                "duplicateTransaction": "Giao dịch này đã được xử lý",
                "simulationFailed": "Không thể mô phỏng giao dịch",
                "unknownError": "Đã xảy ra lỗi không xác định"
            }
        }
    },
    "auth": {
        "phoneVerify": "Xác minh số điện thoại",
        "phoneNumber": "Số điện thoại",
        "phoneTitle": "Số của bạn",
        "phoneSubtitle": "Chúng tôi sẽ gửi mã xác minh\nđể xác nhận số điện thoại của bạn.",
        "codeTitle": "Nhập mã",
        "codeSubtitle": "Chúng tôi đã gửi mã xác minh đến ",
        "codeHint": "Mã",
        "title": "Đăng nhập vào {{name}}",
        "message": "yêu cầu kết nối với tài khoản ví {{wallet}} của bạn",
        "hint": "Ứng dụng sẽ không nhận được tiền hay quyền truy cập vào số coin của bạn.",
        "action": "Cho phép",
        "expired": "Yêu cầu xác thực này đã hết hạn",
        "failed": "Xác thực thất bại",
        "completed": "Yêu cầu xác thực này đã hoàn tất",
        "authorized": "Đã phê duyệt yêu cầu cấp quyền",
        "authorizedDescription": "Giờ bạn có thể quay lại ứng dụng.",
        "noExtensions": "Chưa có tiện ích mở rộng",
        "noApps": "Chưa kết nối ứng dụng nào",
        "name": "Ứng dụng đã kết nối",
        "yourWallet": "Ví của bạn",
        "revoke": {
            "title": "Bạn có chắc muốn thu hồi quyền truy cập không?",
            "message": "Thao tác này sẽ ngắt kết nối giữa ví và ứng dụng. Bạn luôn có thể thử kết nối lại.",
            "action": "Thu hồi"
        },
        "apps": {
            "title": "Ứng dụng tin cậy",
            "delete": {
                "title": "Xóa tiện ích mở rộng này?",
                "message": "Thao tác này sẽ ngắt kết nối giữa ví và tiện ích mở rộng. Bạn luôn có thể thử kết nối lại."
            },
            "description": "Các ứng dụng và tiện ích mở rộng bạn đã cấp quyền sẽ xuất hiện ở đây. Bạn có thể thu hồi quyền truy cập của từng ứng dụng hoặc tiện ích bất cứ lúc nào.",
            "installExtension": "Cài đặt và mở tiện ích mở rộng cho ứng dụng này",
            "moreWallets": "Ví khác ({{count}})",
            "connectionSecureDescription": "Ứng dụng sẽ không nhận được tiền hay quyền truy cập vào số coin của bạn",
            "invalidManifest": "Lỗi tệp manifest của ứng dụng",
            "invalidManifestDescription": "Ứng dụng này không thể kết nối với ví của bạn. Vui lòng liên hệ bộ phận hỗ trợ của ứng dụng.",
            "authorized": "{{name}} đã kết nối với ví của bạn"
        },
        "consent": "Khi nhấn “Tiếp tục”, bạn chấp nhận các điều khoản sau của chúng tôi:"
    },
    "install": {
        "title": "Yêu cầu kết nối",
        "message": "<strong>{{name}}</strong> muốn kết nối với tài khoản của bạn",
        "action": "Cài đặt"
    },
    "sign": {
        "title": "Yêu cầu chữ ký",
        "message": "Có yêu cầu ký tin nhắn",
        "hint": "Không có khoản tiền nào được chuyển cho ứng dụng và ứng dụng sẽ không được cấp quyền truy cập vào số coin của bạn.",
        "action": "Ký",
        "binary": "Tin nhắn chứa dữ liệu nhị phân",
        "binaryData": "Dữ liệu nhị phân",
        "cellSchema": "Cấu trúc ô",
        "cellData": "Dữ liệu ô"
    },
    "migrate": {
        "title": "Chuyển ví cũ",
        "subtitle": "Nếu dùng ví phiên bản cũ, bạn có thể tự động chuyển toàn bộ tiền từ các địa chỉ cũ.",
        "inProgress": "Đang chuyển ví cũ...",
        "transfer": "Đang chuyển coin từ {{address}}",
        "check": "Đang kiểm tra địa chỉ {{address}}",
        "keyStoreTitle": "Chuyển sang phương thức bảo mật mới",
        "keyStoreSubtitle": "Để giữ an toàn cho khóa của bạn, chúng tôi đã cập nhật cách bảo vệ khóa. Chúng tôi cần bạn cho phép chuyển khóa sang nơi lưu trữ an toàn mới.",
        "failed": "Không thể chuyển dữ liệu"
    },
    "qr": {
        "title": "Hướng camera vào mã QR",
        "requestingPermission": "Đang yêu cầu quyền sử dụng camera...",
        "noPermission": "Cho phép truy cập camera để quét mã QR",
        "requestPermission": "Mở cài đặt",
        "failedToReadFromImage": "Không thể đọc mã QR từ ảnh",
        "galleryPermissionTitle": "Cần cấp quyền",
        "galleryPermissionMessage": "Để quét mã QR trong ảnh, ứng dụng cần quyền truy cập thư viện ảnh của bạn"
    },
    "products": {
        "addNew": "Thêm sản phẩm mới",
        "tonConnect": {
            "errors": {
                "connection": "Lỗi kết nối",
                "invalidKey": "Khóa dApp không hợp lệ",
                "invalidSession": "Phiên không hợp lệ",
                "invalidTestnetFlag": "Mạng không hợp lệ",
                "alreadyCompleted": "Yêu cầu đã hoàn tất",
                "unknown": "Lỗi không xác định, vui lòng thử lại hoặc liên hệ bộ phận hỗ trợ"
            },
            "successAuth": "Đã kết nối"
        },
        "savings": "Tiết kiệm",
        "accounts": "Token",
        "services": "Tiện ích mở rộng",
        "oldWallets": {
            "title": "Ví cũ",
            "subtitle": "Nhấn để chuyển ví cũ"
        },
        "transactionRequest": {
            "title": "Có yêu cầu giao dịch",
            "subtitle": "Nhấn để xem yêu cầu",
            "groupTitle": "Yêu cầu giao dịch",
            "wrongNetwork": "Sai mạng",
            "wrongFrom": "Sai người gửi",
            "invalidFrom": "Địa chỉ người gửi không hợp lệ",
            "noConnection": "Ứng dụng chưa kết nối",
            "expired": "Yêu cầu đã hết hạn",
            "invalidRequest": "Yêu cầu không hợp lệ",
            "failedToReport": "Đã gửi giao dịch nhưng Tonhub không thể báo kết quả cho ứng dụng.",
            "failedToReportCanceled": "Tonhub không thể báo kết quả cho ứng dụng."
        },
        "signatureRequest": {
            "title": "Có yêu cầu chữ ký",
            "subtitle": "Nhấn để xem yêu cầu"
        },
        "staking": {
            "stakedUsde": "USDe đã stake",
            "earnings": "Thu nhập",
            "title": "Staking Gram (trước đây là TON)",
            "usdeTitle": "Staking USDe",
            "balance": "Số dư staking",
            "subtitle": {
                "join": "Nhận tới {{apy}}% với {{tokenName}}",
                "joined": "Nhận tới {{apy}}%",
                "rewards": "Tiền lãi ước tính",
                "apy": "APY của khoản gửi: ~13,3",
                "devPromo": "Tăng số coin thử nghiệm của bạn"
            },
            "pools": {
                "title": "Pool staking",
                "active": "Đang hoạt động",
                "best": "Tốt nhất",
                "alternatives": "Lựa chọn khác",
                "private": "Pool riêng",
                "restrictedTitle": "Pool giới hạn quyền tham gia",
                "restrictedMessage": "Pool staking này chỉ dành cho thành viên Whales Club",
                "viewClub": "Xem Whales Club",
                "nominators": "Người ủy thác",
                "nominatorsDescription": "Dành cho mọi người",
                "club": "Câu lạc bộ",
                "clubDescription": "Dành cho thành viên Whales Club",
                "team": "Đội ngũ",
                "teamDescription": "Dành cho đội ngũ Ton Whales và 15 thành viên đứng đầu Whales Club",
                "joinClub": "Tham gia",
                "joinTeam": "Tham gia",
                "clubBanner": "Tham gia câu lạc bộ",
                "clubBannerLearnMore": "Tìm hiểu về câu lạc bộ",
                "clubBannerDescription": "Dành cho thành viên Whales Club của chúng tôi",
                "teamBanner": "Gia nhập đội ngũ",
                "teamBannerLearnMore": "Tìm hiểu về đội ngũ",
                "teamBannerDescription": "Dành cho đội ngũ của chúng tôi và 15 thành viên đứng đầu Whales Club",
                "epnPartners": "Đối tác ePN",
                "epnPartnersDescription": "Tham gia cùng hơn 200.000 quản trị viên web",
                "moreAboutEPN": "Thông tin",
                "lockups": "Pool tiền bị khóa",
                "lockupsDescription": "Cho phép người nắm giữ lượng lớn TON bị khóa có thêm thu nhập",
                "tonkeeper": "Tonkeeper",
                "tonkeeperDescription": "Ví di động dễ dùng trên TON",
                "liquid": "Staking thanh khoản",
                "liquidDescription": "Stake GRAM để nhận token wsTON thay thế",
                "rateTitle": "Tỷ giá",
                "liquidUsde": "Staking thanh khoản USDe",
                "liquidUsdeDescription": "Stake USDe để nhận token tsUSDe thay thế",
                "ethenaPoints": "Nhận thêm phần thưởng",
                "ethenaPointsDescription": "Hoàn tất xác minh để tăng phần thưởng staking"
            },
            "transfer": {
                "stakingWarning": "Bạn luôn có thể tạo hoặc tăng khoản staking với số tiền tùy chọn. Lưu ý số tiền tối thiểu là {{minAmount}}",
                "depositStakeTitle": "Staking",
                "depositStakeConfirmTitle": "Xác nhận staking",
                "withdrawStakeTitle": "Yêu cầu rút tiền",
                "withdrawStakeConfirmTitle": "Xác nhận rút tiền",
                "topUpTitle": "Nạp thêm",
                "topUpConfirmTitle": "Xác nhận nạp thêm",
                "notEnoughStaked": "Rất tiếc, bạn chưa stake đủ coin",
                "confirmWithdraw": "Yêu cầu rút tiền",
                "confirmWithdrawReady": "Rút ngay",
                "restrictedTitle": "Pool staking này giới hạn quyền tham gia",
                "restrictedMessage": "Nếu địa chỉ ví của bạn không nằm trong danh sách được phép, tiền của bạn sẽ không được stake mà sẽ nằm trong số dư của pool để chờ rút",
                "notEnoughCoinsFee": "Ví của bạn không đủ GRAM để trả phí. Bạn cần có hơn {{amount}} GRAM trong số dư chính, không phải số dư staking.",
                "notEnoughCoins": "Số dư ví không đủ để nạp thêm vào số dư staking",
                "ledgerSignText": "Staking: {{action}}"
            },
            "nextCycle": "Chu kỳ tiếp theo",
            "cycleNote": "Tất cả giao dịch có hiệu lực khi chu kỳ kết thúc",
            "cycleNoteWithdraw": "Yêu cầu sẽ được xử lý sau khi chu kỳ kết thúc. Bạn sẽ cần xác nhận rút tiền một lần nữa.",
            "buttonTitle": "stake",
            "balanceTitle": "Số dư staking",
            "actions": {
                "deposit": "Nạp tiền",
                "top_up": "Nạp thêm",
                "withdraw": "Rút tiền",
                "calc": "Tính",
                "swap": "Hoán đổi ngay"
            },
            "join": {
                "title": "Trở thành trình xác thực TON",
                "message": "Staking mang lại lợi ích chung cho hệ sinh thái TON. Bạn có thể góp phần bảo vệ mạng lưới và nhận phần thưởng",
                "buttonTitle": "Bắt đầu kiếm tiền",
                "moreAbout": "Tìm hiểu thêm về pool staking Ton Whales",
                "earn": "Nhận tới",
                "onYourTons": "từ số GRAM của bạn",
                "apy": "13,3%",
                "yearly": "APY",
                "cycle": "Nhận phần thưởng staking mỗi 36 giờ",
                "ownership": "Số GRAM bạn stake vẫn thuộc về bạn",
                "withdraw": "Rút và nạp thêm bất cứ lúc nào",
                "successTitle": "Đã stake {{amount}} GRAM",
                "successEtimation": "Thu nhập hằng năm ước tính của bạn là {{amount}} GRAM (${{price}}).",
                "successNote": "Số GRAM bạn stake sẽ được kích hoạt khi chu kỳ tiếp theo bắt đầu."
            },
            "pool": {
                "balance": "Tổng số đã stake",
                "members": "Người ủy thác",
                "profitability": "Tỷ suất sinh lời"
            },
            "empty": {
                "message": "Bạn chưa có giao dịch nào"
            },
            "pending": "đang chờ",
            "withdrawStatus": {
                "pending": "Đang chờ rút",
                "ready": "Đã có thể rút",
                "withdrawNow": "Nhấn để rút ngay"
            },
            "depositStatus": {
                "pending": "Đang chờ nạp tiền"
            },
            "withdraw": "Rút tiền",
            "sync": "Đang tải dữ liệu staking",
            "unstake": {
                "title": "Bạn có chắc muốn gửi yêu cầu rút tiền không?",
                "message": "Lưu ý: nếu bạn yêu cầu rút tiền, mọi khoản nạp đang chờ xử lý cũng sẽ được hoàn lại."
            },
            "unstakeLiquid": {
                "title": "Rút wsTON của bạn",
                "message": "Bạn có thể rút tiền trực tiếp khi chu kỳ kết thúc hoặc đổi ngay wsTON lấy GRAM trên "
            },
            "unstakeLiquidUsde": {
                "title": "Rút tsUSDe của bạn",
                "message": "Bạn có thể rút tiền ngay khi hết thời gian khóa (7 ngày sau yêu cầu hủy staking đầu tiên) hoặc hoán đổi ngay tsUSDe sang USDe trên "
            },
            "learnMore": "Thông tin",
            "moreInfo": "Thông tin thêm",
            "calc": {
                "yearly": "Phần thưởng hằng năm",
                "monthly": "Phần thưởng hằng tháng",
                "daily": "Phần thưởng hằng ngày",
                "note": "Đã tính tất cả các khoản phí",
                "text": "Công cụ tính thu nhập",
                "yearlyTopUp": "Lợi nhuận sau khi nạp thêm",
                "yearlyTotal": "Tổng phần thưởng trong một năm",
                "yearlyCurrent": "Lợi nhuận hiện tại (trong một năm)",
                "topUpTitle": "Phần thưởng hằng năm của bạn",
                "goToTopUp": "Đến mục Nạp thêm"
            },
            "info": {
                "rate": "tối đa 13,3%",
                "rateTitle": "APY",
                "frequency": "Mỗi 36 giờ",
                "frequencyTitle": "Tần suất nhận thưởng",
                "minDeposit": "Mức nạp tối thiểu",
                "poolFee": "3,3%",
                "poolFeeTitle": "Phí pool",
                "depositFee": "Phí nạp tiền",
                "withdrawFee": "Phí rút tiền",
                "withdrawRequestFee": "Phí yêu cầu rút tiền",
                "withdrawCompleteFee": "Phí yêu cầu hoàn tất rút tiền",
                "depositFeeDescription": "Phí nạp GRAM. Phần chưa dùng sẽ được hoàn lại vào ví của bạn.",
                "withdrawFeeDescription": "Số GRAM cần chuyển để trả phí thao tác rút tiền. Phần chưa dùng sẽ được hoàn vào số dư ví",
                "withdrawCompleteDescription": "Số GRAM cần chuyển để trả phí thao tác hoàn tất rút tiền. Phần chưa dùng sẽ được hoàn vào số dư ví",
                "blockchainFee": "Phí blockchain",
                "cooldownTitle": "Giai đoạn xử lý nhanh",
                "cooldownActive": "Đang hoạt động",
                "cooldownInactive": "Không hoạt động",
                "cooldownDescription": "Mọi giao dịch đều có hiệu lực ngay trong giai đoạn này",
                "cooldownAlert": "Mỗi chu kỳ staking bắt đầu bằng giai đoạn xử lý nhanh. Trong giai đoạn này, bạn có thể rút hoặc nạp thêm ngay mà không cần chờ hết chu kỳ. Bạn cũng không cần gửi giao dịch thứ hai để rút tiền nên phí rút giảm một nửa. Nếu cả hai pool đều đang trong giai đoạn xử lý nhanh, bạn có thể chuyển tiền giữa hai pool mà không mất lợi nhuận của chu kỳ",
                "lockedAlert": "Trong chu kỳ staking, các khoản rút và nạp sẽ ở trạng thái chờ. Mọi giao dịch có hiệu lực khi chu kỳ kết thúc"
            },
            "minAmountWarning": "Số tiền tối thiểu là {{minAmount}} GRAM",
            "tryAgainLater": "Vui lòng thử lại sau",
            "banner": {
                "estimatedEarnings": "Thu nhập hằng năm ước tính của bạn sẽ giảm {{amount}} GRAM ({{price}})",
                "estimatedEarningsDev": "Thu nhập hằng năm ước tính của bạn sẽ giảm",
                "message": "Bạn có chắc muốn ngừng staking không?"
            },
            "activePools": "Pool đang hoạt động",
            "analytics": {
                "operations": "Thao tác",
                "operationsDescription": "Nạp thêm và rút tiền",
                "analyticsTitle": "Phân tích",
                "analyticsSubtitle": "Tổng lợi nhuận",
                "labels": {
                    "week": "1 tuần",
                    "month": "1 tháng",
                    "year": "1 năm",
                    "allTime": "Tất cả"
                }
            }
        },
        "holders": {
            "title": "Tài khoản ngân hàng",
            "loadingLongerTitle": "Sự cố kết nối",
            "loadingLonger": "Kiểm tra kết nối Internet và tải lại trang. Nếu vẫn gặp sự cố, vui lòng liên hệ bộ phận hỗ trợ",
            "accounts": {
                "title": "Chi tiêu",
                "prepaidTitle": "Thẻ trả trước",
                "account": "Tài khoản",
                "basicAccount": "Tài khoản chi tiêu",
                "proAccount": "Tài khoản Pro",
                "noCards": "Không có thẻ",
                "prepaidCard": "Thẻ trả trước Tonhub *{{lastFourDigits}}",
                "prepaidCardDescription": "Thẻ có thể nạp lại để chi tiêu hằng ngày",
                "hiddenCards": "Thẻ đã ẩn",
                "hiddenAccounts": "Tài khoản đã ẩn",
                "primaryName": "Tài khoản chính",
                "paymentName": "Tài khoản chi tiêu {{accountIndex}}",
                "vestingName": "Tài khoản ủy thác {{accountIndex}}",
                "vestingPrimaryName": "Tài khoản ủy thác",
                "topUp": "Nạp tiền vào tài khoản",
                "addNew": "Thêm tài khoản mới",
                "network": "Mạng {{networkName}}"
            },
            "physicalCard": {
                "supportMessage": "Xin chào, tôi muốn hỏi về việc giao thẻ vật lý Holders của tôi."
            },
            "pageTitles": {
                "general": "Các thẻ Tonhub",
                "card": "Thẻ Tonhub",
                "cardDetails": "Chi tiết thẻ",
                "cardCredentials": "Chi tiết thẻ",
                "cardLimits": "Hạn mức thẻ {{cardNumber}}",
                "cardLimitsDefault": "Hạn mức thẻ",
                "cardDeposit": "Nạp GRAM",
                "transfer": "Chuyển tiền",
                "cardSmartContract": "Hợp đồng thông minh của thẻ",
                "setUpCard": "Thiết lập thẻ",
                "pin": "Đổi mã PIN"
            },
            "card": {
                "card": "Thẻ",
                "cards": "Thẻ Holders",
                "title": "Thẻ Tonhub {{cardNumber}}",
                "defaultSubtitle": "Dùng thẻ thanh toán bằng USDT hoặc GRAM ở mọi nơi",
                "defaultTitle": "Thẻ Tonhub",
                "eurSubtitle": "Tonhub EUR",
                "type": {
                    "physical": "Thẻ vật lý",
                    "virtual": "Thẻ ảo"
                },
                "notifications": {
                    "type": {
                        "card_ready": "Đã kích hoạt thẻ",
                        "deposit": "Nạp tiền vào thẻ",
                        "charge": "Thanh toán",
                        "charge_failed": "Thanh toán",
                        "limits_change": {
                            "pending": "Đang thay đổi hạn mức",
                            "completed": "Đã thay đổi hạn mức"
                        },
                        "card_withdraw": "Chuyển vào ví",
                        "contract_closed": "Đã đóng hợp đồng",
                        "card_block": "Thẻ bị khóa",
                        "card_freeze": "Đã tạm khóa thẻ",
                        "card_unfreeze": "Đã bỏ tạm khóa thẻ",
                        "card_paid": "Phát hành thẻ ngân hàng"
                    },
                    "category": {
                        "deposit": "Nạp thêm",
                        "card_withdraw": "Chuyển tiền",
                        "charge": "Mua hàng",
                        "charge_failed": "Mua hàng",
                        "other": "Khác"
                    },
                    "status": {
                        "charge_failed": {
                            "limit": {
                                "onetime": "Thất bại (vượt hạn mức mỗi giao dịch)",
                                "daily": "Thất bại (vượt hạn mức ngày)",
                                "monthly": "Thất bại (vượt hạn mức tháng)"
                            },
                            "failed": "Thất bại"
                        },
                        "completed": "Đã hoàn tất"
                    }
                }
            },
            "confirm": {
                "title": "Bạn có chắc muốn đóng màn hình này không?",
                "message": "Thao tác này sẽ hủy mọi thay đổi của bạn"
            },
            "enroll": {
                "poweredBy": "Dựa trên TON, được Holders hỗ trợ",
                "description_1": "Chỉ bạn mới quản lý hợp đồng thông minh",
                "description_2": "Không ai ngoài bạn có quyền truy cập vào tiền của bạn",
                "description_3": "Bạn thực sự làm chủ số tiền của mình",
                "moreInfo": "Tìm hiểu thêm về Holders",
                "buttonSub": "Xác minh KYC và phát hành thẻ mất khoảng 5 phút",
                "failed": {
                    "title": "Không thể cấp quyền",
                    "noAppData": "Không có dữ liệu ứng dụng",
                    "noDomainKey": "Không có khóa tên miền",
                    "createDomainKey": "Trong khi tạo khóa tên miền",
                    "fetchToken": "Trong khi lấy token",
                    "createSignature": "Trong khi tạo chữ ký"
                },
                "ledger": {
                    "confirmTitle": "Tiếp tục với Ledger",
                    "confirmMessage": "Ký xác nhận cấp quyền và xác nhận địa chỉ ví"
                }
            },
            "otpBanner": {
                "title": "Yêu cầu thanh toán mới",
                "accept": "Chấp nhận",
                "decline": "Từ chối",
                "expired": "Đã hết hạn"
            },
            "banner": {
                "fewMore": "Chỉ còn vài bước nữa",
                "ready": "Đã xác minh xong! Thẻ của bạn đã sẵn sàng!",
                "readyAction": "Nhận ngay",
                "emailAction": "Xác minh email",
                "kycAction": "Xác minh danh tính",
                "failedAction": "Xác minh thất bại",
                "dogsTitle": "Đã hỗ trợ DOGS",
                "dogsSubtitle": "Dễ dàng nạp tiền vào thẻ bằng DOGS"
            },
            "dogsbanner": {
                "subtitle": "Tùy chỉnh thẻ với DOGS và thanh toán trên toàn thế giới với các tính năng bổ sung.",
                "action": "Tùy chỉnh thẻ"
            },
            "transaction": {
                "type": {
                    "cardReady": "Đã kích hoạt thẻ",
                    "accountReady": "Đã kích hoạt tài khoản",
                    "deposit": "Nạp tiền vào tài khoản",
                    "prepaidTopUp": "Nạp tiền vào thẻ trả trước",
                    "payment": "Thanh toán",
                    "decline": "Từ chối",
                    "refund": "Hoàn tiền",
                    "limitsChanging": "Đang thay đổi hạn mức",
                    "limitsChanged": "Đã thay đổi hạn mức",
                    "cardWithdraw": "Chuyển vào ví",
                    "contractClosed": "Đã đóng hợp đồng",
                    "cardBlock": "Thẻ bị khóa",
                    "cardFreeze": "Đã tạm khóa thẻ",
                    "cardUnfreeze": "Đã bỏ tạm khóa thẻ",
                    "cardPaid": "Phát hành thẻ ngân hàng",
                    "unknown": "Không xác định"
                },
                "rejectReason": {
                    "approve": "Không có thông tin",
                    "generic": "Có vẻ đã xảy ra sự cố. Vui lòng thử lại. Nếu lỗi vẫn còn, hãy liên hệ bộ phận chăm sóc khách hàng",
                    "fraud_or_ban": "Có vẻ đã xảy ra sự cố. Vui lòng thử lại. Nếu lỗi vẫn còn, hãy liên hệ bộ phận chăm sóc khách hàng",
                    "not_able_to_trace_back_to_original_transaction": "Có vẻ đã xảy ra sự cố. Vui lòng thử lại. Nếu lỗi vẫn còn, hãy liên hệ bộ phận chăm sóc khách hàng",
                    "do_not_honour": "Chúng tôi không thể thực hiện thao tác này cho đơn vị bán hàng này",
                    "card_not_effective": "Giao dịch bị từ chối vì thẻ đang bị khóa. Để tiếp tục, vui lòng mở khóa thẻ trong ứng dụng di động hoặc liên hệ bộ phận chăm sóc khách hàng",
                    "expired_card": "Thẻ của bạn đã hết hạn. Vui lòng yêu cầu cấp thẻ mới trong ứng dụng di động",
                    "incorrect_pin": "Có vẻ mã PIN gặp vấn đề. Vui lòng kiểm tra thông tin và thử lại. Nếu sự cố vẫn tiếp diễn, hãy liên hệ bộ phận chăm sóc khách hàng",
                    "cvc2_or_cvv2_incorrect": "Mã CVV không đúng. Vui lòng kiểm tra mã gồm ba chữ số ở mặt sau thẻ và thử lại",
                    "incorrect_expiry_date": "Ngày hết hạn bạn nhập không đúng. Vui lòng kiểm tra ngày hết hạn trên thẻ hoặc trong ứng dụng di động và thử lại",
                    "invalid_card_number": "Số thẻ bạn nhập không đúng. Vui lòng kiểm tra số trên thẻ hoặc trong ứng dụng di động và thử lại",
                    "blocked_merchant_country_code": "Bạn không thể dùng thẻ để giao dịch tại quốc gia này",
                    "insufficient_funds": "Tài khoản không đủ tiền để hoàn tất giao dịch. Vui lòng nạp thêm tiền rồi thử lại",
                    "exceeds_contactless_payments_daily_limit": "Giao dịch bị từ chối vì vượt hạn mức chi tiêu hằng ngày. Vui lòng liên hệ bộ phận chăm sóc khách hàng hoặc thử lại vào ngày mai",
                    "exceeds_contactless_payments_monthly_limit": "Giao dịch bị từ chối vì vượt hạn mức chi tiêu hằng tháng. Vui lòng liên hệ bộ phận chăm sóc khách hàng hoặc thử lại sau",
                    "exceeds_contactless_payments_transaction_limit": "Giao dịch bị từ chối vì vượt số tiền tối đa cho mỗi giao dịch. Vui lòng liên hệ bộ phận chăm sóc khách hàng",
                    "exceeds_contactless_payments_weekly_limit": "Giao dịch bị từ chối vì vượt hạn mức chi tiêu hằng tuần. Vui lòng liên hệ bộ phận chăm sóc khách hàng hoặc thử lại sau",
                    "exceeds_daily_overall_limit": "Giao dịch bị từ chối vì vượt hạn mức chi tiêu bằng thẻ hằng ngày. Vui lòng liên hệ bộ phận chăm sóc khách hàng hoặc thử lại vào ngày mai",
                    "exceeds_internet_purchase_payments_daily_limit": "Giao dịch bị từ chối vì vượt hạn mức giao dịch trực tuyến hằng ngày. Vui lòng liên hệ bộ phận chăm sóc khách hàng hoặc thử lại vào ngày mai",
                    "exceeds_internet_purchase_payments_monthly_limit": "Giao dịch bị từ chối vì vượt hạn mức giao dịch trực tuyến hằng tháng. Vui lòng liên hệ bộ phận chăm sóc khách hàng hoặc thử lại sau",
                    "exceeds_internet_purchase_payments_transaction_limit": "Giao dịch bị từ chối vì vượt số tiền tối đa cho mỗi giao dịch. Vui lòng liên hệ bộ phận chăm sóc khách hàng",
                    "exceeds_internet_purchase_payments_weekly_limit": "Giao dịch bị từ chối vì vượt hạn mức giao dịch trực tuyến hằng tuần. Vui lòng liên hệ bộ phận chăm sóc khách hàng hoặc thử lại sau",
                    "exceeds_monthly_overall_limit": "Giao dịch bị từ chối vì vượt hạn mức chi tiêu bằng thẻ hằng tháng. Vui lòng liên hệ bộ phận chăm sóc khách hàng hoặc thử lại sau",
                    "exceeds_purchases_daily_limit": "Giao dịch bị từ chối vì vượt hạn mức chi tiêu bằng thẻ hằng ngày. Vui lòng liên hệ bộ phận chăm sóc khách hàng hoặc thử lại vào ngày mai",
                    "exceeds_purchases_monthly_limit": "Giao dịch bị từ chối vì vượt hạn mức chi tiêu bằng thẻ hằng tháng. Vui lòng liên hệ bộ phận chăm sóc khách hàng hoặc thử lại sau",
                    "exceeds_purchases_transaction_limit": "Giao dịch bị từ chối vì vượt số tiền tối đa cho mỗi giao dịch. Vui lòng liên hệ bộ phận chăm sóc khách hàng",
                    "exceeds_purchases_weekly_limit": "Giao dịch bị từ chối vì vượt hạn mức chi tiêu bằng thẻ hằng tuần. Vui lòng liên hệ bộ phận chăm sóc khách hàng hoặc thử lại sau",
                    "exceeds_settlement_risk_limit": "Giao dịch bị từ chối vì vượt quá số tiền tối đa cho mỗi giao dịch. Vui lòng liên hệ bộ phận hỗ trợ.",
                    "exceeds_weekly_overall_limit": "Giao dịch bị từ chối vì vượt hạn mức chi tiêu bằng thẻ hằng tuần. Vui lòng liên hệ bộ phận chăm sóc khách hàng hoặc thử lại sau",
                    "exceeds_withdrawal_amount_limit": "Giao dịch bị từ chối vì vượt hạn mức rút tiền mặt bằng thẻ. Vui lòng liên hệ bộ phận chăm sóc khách hàng",
                    "exceeds_withdrawal_maximum_limit": "Giao dịch bị từ chối vì vượt hạn mức rút tiền mặt bằng thẻ. Vui lòng liên hệ bộ phận chăm sóc khách hàng",
                    "exceeds_withdrawal_minimum_limit": "Số tiền giao dịch không đúng",
                    "exceeds_withdrawals_daily_limit": "Giao dịch bị từ chối vì vượt hạn mức rút tiền mặt bằng thẻ hằng ngày. Vui lòng liên hệ bộ phận chăm sóc khách hàng hoặc thử lại vào ngày mai",
                    "exceeds_withdrawals_monthly_limit": "Giao dịch bị từ chối vì vượt hạn mức rút tiền mặt bằng thẻ hằng tháng. Vui lòng liên hệ bộ phận chăm sóc khách hàng hoặc thử lại sau",
                    "exceeds_withdrawals_transaction_limit": "Giao dịch bị từ chối vì vượt quá hạn mức rút tiền mặt của thẻ. Vui lòng liên hệ bộ phận hỗ trợ hoặc thử lại vào ngày mai.",
                    "exceeds_withdrawals_weekly_limit": "Giao dịch bị từ chối vì vượt hạn mức rút tiền mặt bằng thẻ hằng tuần. Vui lòng liên hệ bộ phận chăm sóc khách hàng hoặc thử lại sau",
                    "transaction_not_permitted_to_card_holder": "Không hỗ trợ loại giao dịch này. Vui lòng liên hệ bên bán",
                    "blocked_merchant_category_code": "Chúng tôi không thể thực hiện thao tác này cho đơn vị bán hàng này",
                    "blocked_merchant_id": "Chúng tôi không thể thực hiện thao tác này cho đơn vị bán hàng này",
                    "blocked_merchant_name": "Chúng tôi không thể thực hiện thao tác này cho đơn vị bán hàng này",
                    "blocked_terminal_id": "Có vẻ đã xảy ra sự cố. Vui lòng thử lại. Nếu lỗi vẫn còn, hãy liên hệ bộ phận chăm sóc khách hàng",
                    "no_card_record": "Có vẻ đã xảy ra sự cố. Vui lòng thử lại. Nếu lỗi vẫn còn, hãy liên hệ bộ phận chăm sóc khách hàng",
                    "suspected_fraud": "Có vẻ đã xảy ra sự cố. Vui lòng thử lại. Nếu lỗi vẫn còn, hãy liên hệ bộ phận chăm sóc khách hàng",
                    "token_not_effective": "Có vẻ đã xảy ra sự cố. Vui lòng thử lại. Nếu lỗi vẫn còn, hãy liên hệ bộ phận chăm sóc khách hàng",
                    "client_system_malfunction": "Có vẻ đã xảy ra sự cố. Vui lòng thử lại. Nếu lỗi vẫn còn, hãy liên hệ bộ phận chăm sóc khách hàng",
                    "system_malfunction": "Có vẻ đã xảy ra sự cố. Vui lòng thử lại. Nếu lỗi vẫn còn, hãy liên hệ bộ phận chăm sóc khách hàng",
                    "contactless_payments_switched_off": "Giao dịch bị từ chối vì tính năng thanh toán không tiếp xúc trên thẻ đang tắt. Vui lòng liên hệ bộ phận chăm sóc khách hàng",
                    "internet_purchase_payments_switched_off": "Giao dịch bị từ chối vì tính năng mua hàng trực tuyến trên thẻ đang tắt. Vui lòng liên hệ bộ phận chăm sóc khách hàng",
                    "withdrawals_switched_off": "Giao dịch bị từ chối vì tính năng rút tiền mặt trên thẻ đang tắt. Vui lòng liên hệ bộ phận chăm sóc khách hàng",
                    "purchases_switched_off": "Giao dịch bị từ chối vì tính năng mua hàng trên thẻ đang tắt. Vui lòng liên hệ bộ phận chăm sóc khách hàng",
                    "advice_acknowledged_no_financial_liability_accepted": "Chúng tôi không thể thực hiện thao tác này cho đơn vị bán hàng này",
                    "merchant_without_3ds": "Chúng tôi không thể thực hiện thao tác này cho đơn vị bán hàng này"
                },
                "to": {
                    "single": "Đến",
                    "prepaidCard": "Đến thẻ trả trước",
                    "wallet": "Đến ví",
                    "account": "Đến tài khoản"
                },
                "from": {
                    "single": "Từ",
                    "prepaidCard": "Từ thẻ trả trước",
                    "wallet": "Từ ví",
                    "account": "Từ tài khoản"
                },
                "category": {
                    "transfers": "Các khoản rút",
                    "purchase": "Mua hàng",
                    "cash": "Rút tiền mặt",
                    "other": "Khác",
                    "deposit": "Các khoản nạp"
                },
                "status": {
                    "failed": "Thất bại",
                    "overOnetimeFailed": "Thất bại (vượt hạn mức mỗi giao dịch)",
                    "overDailyFailed": "Thất bại (vượt hạn mức ngày)",
                    "overMonthlyFailed": "Thất bại (vượt hạn mức tháng)",
                    "complete": "Đã hoàn tất"
                },
                "statsBlock": {
                    "title": "Giao dịch",
                    "description": "Chi tiêu trong {{month}}",
                    "spent": "Đã chi",
                    "in": "trong {{month}}"
                },
                "list": {
                    "emptyText": "Chưa có giao dịch"
                },
                "single": {
                    "report": "Báo sự cố"
                },
                "pendingPopover": {
                    "title": "Giao dịch đang chờ xử lý",
                    "cancelButtonText": "Xem chi tiết giao dịch",
                    "text": "Blockchain đang xác thực giao dịch. Quá trình này có thể mất vài phút"
                }
            },
            "noDirectDeposit": {
                "warningTitle": "Không hỗ trợ nạp trực tiếp",
                "alertTitle": "Chúng tôi đã cập nhật hợp đồng",
                "alertDescription": "Vui lòng tạo tài khoản mới rồi chuyển toàn bộ tiền và thẻ sang đó. Tài khoản mới an toàn hơn và hỗ trợ nạp trực tiếp",
                "buttonTitle": "Tạo tài khoản mới"
            },
            "dogsInvite": {
                "title": "Bắt đầu dùng thẻ DOGS",
                "subtitle": "Bạn có thể mở thẻ DOGS tại đây và nạp trực tiếp bằng DOGS. Thiết lập nhanh, nạp tiền dễ dàng, tất cả ở cùng một nơi."
            }
        }
    },
    "welcome": {
        "title": "Tonhub",
        "titleDev": "Ví Ton Sandbox",
        "subtitle": "Ví TON đơn giản và an toàn",
        "subtitleDev": "Ví dành cho nhà phát triển",
        "createWallet": "Tạo ví mới",
        "importWallet": "Tôi đã có ví",
        "slogan": "Đây là Tonhub phiên bản mới",
        "sloganDev": "Đây là Ton Sandbox",
        "slide_1": {
            "title": "Được bảo vệ",
            "subtitle": "Hợp đồng thông minh đáng tin cậy, Touch ID hoặc Face ID kết hợp với mật mã và mọi giao dịch trên blockchain phi tập trung"
        },
        "slide_2": {
            "title": "Kèm thẻ tiền mã hóa độc đáo",
            "subtitle": "Đặt thẻ ngay. Chuyển tiền nội bộ và mua sắm chỉ trong vài phút.\nTất cả với thẻ Tonhub độc đáo"
        },
        "slide_3": {
            "title": "Nhanh chóng",
            "subtitle": "Nhờ kiến trúc độc đáo của TON, giao dịch chỉ mất vài giây"
        }
    },
    "legal": {
        "title": "Pháp lý",
        "subtitle": "Tôi đã đọc và chấp nhận",
        "create": "Tạo bản sao lưu",
        "createSubtitle": "Hãy giữ cụm từ khôi phục ở nơi an toàn và đừng chia sẻ với bất kỳ ai. Đây là cách duy nhất để truy cập ví nếu bạn mất thiết bị.",
        "privacyPolicy": "Chính sách quyền riêng tư",
        "termsOfService": "Điều khoản dịch vụ"
    },
    "create": {
        "addNew": "Tạo ví mới",
        "inProgress": "Đang tạo...",
        "backupTitle": "Cụm từ khôi phục của bạn",
        "backupSubtitle": "Ghi lại 24 từ này theo đúng thứ tự và cất ở nơi bí mật",
        "okSaved": "OK, tôi đã lưu",
        "copy": "Sao chép vào bộ nhớ tạm"
    },
    "import": {
        "title": "Nhập cụm từ khôi phục",
        "subtitle": "Để khôi phục quyền truy cập ví, vui lòng nhập 24 từ bí mật bạn đã ghi lại khi tạo ví",
        "fullSeedPlaceholder": "Nhập 24 từ bí mật",
        "fullSeedPaste": "Hoặc dán toàn bộ cụm từ khôi phục, dùng dấu cách để phân tách các từ"
    },
    "secure": {
        "title": "Bảo vệ ví của bạn",
        "titleUnprotected": "Thiết bị chưa được bảo vệ",
        "subtitle": "Xác thực sinh trắc học giúp đảm bảo chỉ bạn mới có thể phê duyệt chuyển tiền.",
        "subtitleUnprotected": "Bạn rất nên bật mật mã thiết bị để bảo vệ tài sản.",
        "subtitleNoBiometrics": "Bạn rất nên bật sinh trắc học trên thiết bị để bảo vệ tài sản. Xác thực sinh trắc học giúp đảm bảo chỉ bạn mới có thể phê duyệt chuyển tiền.",
        "messageNoBiometrics": "Bạn rất nên bật sinh trắc học trên thiết bị để bảo vệ tài sản.",
        "protectFaceID": "Bật Face ID",
        "protectTouchID": "Bật Touch ID",
        "protectBiometrics": "Bật sinh trắc học",
        "protectPasscode": "Bật mật mã thiết bị",
        "upgradeTitle": "Cần nâng cấp",
        "upgradeMessage": "Vui lòng cho phép ứng dụng truy cập khóa ví để nâng cấp. Sẽ không có khoản tiền nào được chuyển trong quá trình này. Hãy đảm bảo bạn đã sao lưu khóa.",
        "allowUpgrade": "Cho phép nâng cấp",
        "backup": "Sao lưu các từ bí mật",
        "onLaterTitle": "Thiết lập sau",
        "onLaterMessage": "Bạn có thể thiết lập bảo vệ sau trong phần cài đặt",
        "onLaterButton": "Thiết lập sau",
        "onBiometricsError": "Lỗi xác thực sinh trắc học",
        "lockAppWithAuth": "Xác thực khi đăng nhập ứng dụng",
        "methodPasscode": "mật mã",
        "passcodeSetupDescription": "Mã PIN giúp bảo vệ ví khỏi truy cập trái phép"
    },
    "backup": {
        "title": "Cụm từ khôi phục của bạn",
        "subtitle": "Ghi lại 24 từ này theo thứ tự bên dưới và cất ở nơi bí mật, an toàn."
    },
    "backupIntro": {
        "title": "Sao lưu ví",
        "subtitle": "Bạn có chắc mình đã lưu đủ 24 từ bí mật không?",
        "saved": "Rồi, tôi đã lưu",
        "goToBackup": "Chưa, đi tới sao lưu"
    },
    "errors": {
        "incorrectWords": {
            "title": "Các từ không đúng",
            "message": "Bạn đã nhập sai các từ bí mật. Vui lòng kiểm tra kỹ rồi thử lại."
        },
        "secureStorageError": {
            "title": "Lỗi bộ nhớ bảo mật",
            "message": "Rất tiếc, chúng tôi không thể lưu dữ liệu."
        },
        "title": "Rất tiếc!",
        "invalidNumber": "Số không hợp lệ. Hãy kiểm tra dữ liệu đã nhập và thử lại.",
        "codeTooManyAttempts": "Bạn đã thử quá nhiều lần. Vui lòng thử lại sau 15 phút.",
        "codeInvalid": "Mã đã nhập không hợp lệ. Hãy kiểm tra mã và thử lại.",
        "unknown": "Gâu! Lỗi không xác định, mình thực sự không biết chuyện gì đang xảy ra. Bạn thử tắt rồi bật lại nhé?"
    },
    "confirm": {
        "logout": {
            "title": "Bạn có chắc muốn ngắt kết nối ví khỏi ứng dụng này và xóa toàn bộ dữ liệu của mình khỏi ứng dụng không?",
            "selectedWalletMessage": "Chỉ ví này bị xóa khỏi thiết bị này. Trước khi ngắt kết nối, hãy đảm bảo bạn đã lưu cụm từ khôi phục của ví.",
            "message": "Tất cả tài khoản sẽ bị xóa khỏi thiết bị này. Trước khi tiếp tục, hãy đảm bảo bạn đã sao lưu 24 từ bí mật."
        },
        "changeCurrency": "Đổi đơn vị tiền tệ chính thành {{currency}}"
    },
    "neocrypto": {
        "buttonTitle": "mua",
        "alert": {
            "title": "Quy trình thanh toán",
            "message": "Điền các trường bắt buộc -> Chọn tiền mã hóa, nhập địa chỉ ví và số tiền muốn mua -> Tiến hành thanh toán -> Nhập chính xác thông tin thanh toán. Đối tác của chúng tôi sẽ xử lý an toàn khoản thanh toán bằng thẻ tín dụng của bạn -> Hoàn tất giao dịch mua. Không cần tài khoản!"
        },
        "title": "Mua GRAM bằng thẻ tín dụng với USD, EUR hoặc RUB",
        "description": "Bạn sẽ được chuyển đến Neocrypto. Các dịch vụ thanh toán do Neocrypto cung cấp. Đây là nền tảng riêng thuộc sở hữu của bên thứ ba.\n\nVui lòng đọc và đồng ý với Điều khoản dịch vụ của Neocrypto trước khi sử dụng dịch vụ của họ",
        "doNotShow": "Không hiện lại cho Neocrypto",
        "termsAndPrivacy": "Tôi đã đọc và đồng ý với ",
        "confirm": {
            "title": "Bạn có chắc muốn đóng biểu mẫu này không?",
            "message": "Thao tác này sẽ hủy mọi thay đổi của bạn"
        }
    },
    "known": {
        "deposit": "Nạp tiền",
        "depositOk": "Đã chấp nhận khoản nạp",
        "withdraw": "Yêu cầu rút {{coins}} GRAM",
        "withdrawAll": "Yêu cầu rút toàn bộ coin",
        "withdrawLiquid": "Rút tiền",
        "withdrawCompleted": "Đã rút tiền xong",
        "withdrawRequested": "Đã yêu cầu rút tiền",
        "upgrade": "Nâng cấp mã lên {{hash}}",
        "upgradeOk": "Đã nâng cấp xong",
        "cashback": "Hoàn token",
        "tokenSent": "Đã gửi token",
        "tokenReceived": "Đã nhận token",
        "holders": {
            "topUpTitle": "Số tiền nạp thêm",
            "accountTopUp": "Nạp thêm {{amount}} GRAM",
            "accountJettonTopUp": "Nạp tiền vào tài khoản",
            "limitsChange": "Thay đổi hạn mức",
            "limitsTitle": "Hạn mức",
            "limitsOneTime": "Mỗi giao dịch",
            "limitsDaily": "Hằng ngày",
            "limitsMonthly": "Hằng tháng",
            "accountLimitsChange": "Thay đổi hạn mức"
        }
    },
    "jetton": {
        "token": "token",
        "productButtonTitle": "Token",
        "productButtonSubtitle": "{{jettonName}} và {{count}} mục khác",
        "hidden": "Token đã ẩn",
        "liquidPoolDescriptionDedust": "Thanh khoản cho {{name0}}/{{name1}} trên DeDust DEX",
        "liquidPoolDescriptionStonFi": "Thanh khoản cho {{name0}}/{{name1}} trên STON.fi DEX",
        "emptyBalance": "Không có số dư",
        "jettonsNotFound": "Không tìm thấy token"
    },
    "connections": {
        "extensions": "Tiện ích mở rộng",
        "connections": "Kết nối"
    },
    "accounts": {
        "active": "Đang hoạt động",
        "noActive": "Không có tài khoản đang hoạt động",
        "disabled": "Đã ẩn",
        "alertActive": "Đặt {{symbol}} thành đang hoạt động",
        "alertDisabled": "Ẩn {{symbol}}",
        "description": "Để thay đổi trạng thái tài khoản, hãy nhấn giữ nút tài khoản trên màn hình chính hoặc nhấn vào tài khoản trong menu này. Tài khoản sẽ được thêm vào màn hình chính hoặc bị ẩn.",
        "noAccounts": "Bạn chưa có tài khoản nào"
    },
    "spamFilter": {
        "minAmount": "Số GRAM tối thiểu",
        "dontShowComments": "Không hiện lời nhắn trong giao dịch spam",
        "minAmountDescription": "Giao dịch dưới {{amount}} GRAM sẽ tự động được đánh dấu là spam",
        "applyConfig": "Áp dụng cài đặt bộ lọc spam đã chọn",
        "denyList": "Lọc spam thủ công",
        "denyListEmpty": "Không có địa chỉ bị chặn",
        "unblockConfirm": "Bỏ chặn địa chỉ",
        "blockConfirm": "Đánh dấu địa chỉ là spam",
        "description": "Để chặn địa chỉ theo cách thủ công, hãy mở menu của giao dịch hoặc địa chỉ rồi chọn “Đánh dấu địa chỉ là spam”."
    },
    "security": {
        "title": "Bảo mật",
        "passcodeSettings": {
            "setupTitle": "Thiết lập mã PIN",
            "confirmTitle": "Xác nhận mã PIN",
            "changeTitle": "Đổi mã PIN",
            "resetTitle": "Đặt lại mã PIN",
            "resetDescription": "Nếu quên mã PIN, bạn có thể đặt lại bằng cách nhập 24 từ bí mật đã ghi khi tạo ví.",
            "resetAction": "Đặt lại",
            "error": "Mã PIN không đúng",
            "tryAgain": "Thử lại",
            "success": "Đã thiết lập mã PIN",
            "enterNew": "Tạo mã PIN",
            "confirmNew": "Xác nhận mã PIN mới",
            "enterCurrent": "Nhập mã PIN của bạn",
            "enterPrevious": "Nhập mã PIN hiện tại",
            "enterNewDescription": "Đặt mã PIN giúp tăng thêm một lớp bảo mật khi dùng ứng dụng",
            "changeLength": "Dùng mã PIN gồm {{length}} chữ số",
            "forgotPasscode": "Quên mã PIN?",
            "logoutAndReset": "Đăng xuất và xóa toàn bộ dữ liệu ví trên thiết bị"
        },
        "auth": {
            "biometricsPermissionCheck": {
                "title": "Cần cấp quyền",
                "message": "Vui lòng cho phép ứng dụng dùng sinh trắc học để xác thực",
                "openSettings": "Mở cài đặt",
                "authenticate": "Xác thực bằng mật mã"
            },
            "biometricsSetupAgain": {
                "title": "Phát hiện dữ liệu sinh trắc học mới",
                "message": "Vui lòng thiết lập lại sinh trắc học trong phần cài đặt bảo mật",
                "setup": "Thiết lập",
                "authenticate": "Tiếp tục bằng mật mã"
            },
            "biometricsReenable": {
                "title": "Bật lại sinh trắc học?",
                "message": "Dữ liệu sinh trắc học trên thiết bị đã thay đổi nên xác thực sinh trắc học đã bị tắt. Bạn có thể bật lại ngay.",
                "enable": "Bật",
                "notNow": "Để sau"
            },
            "biometricsCooldown": {
                "title": "Tạm ngừng xác thực sinh trắc học",
                "message": "Vui lòng thử lại sau hoặc khóa thiết bị rồi mở khóa bằng mật mã thiết bị để bật sinh trắc học"
            },
            "biometricsCorrupted": {
                "title": "Không dùng được sinh trắc học và chưa đặt mã PIN",
                "message": "Trước khi nhấn “Khôi phục”, hãy kiểm tra xem bạn có đủ 24 từ bí mật không. Khi bạn nhấn “Khôi phục”, bạn sẽ đăng xuất và dữ liệu ví trên thiết bị này sẽ bị xóa. Hãy dùng các từ đó để khôi phục ví.",
                "messageLogout": "Khi bạn nhấn “Đăng xuất”, tất cả ví trên thiết bị này sẽ bị xóa. Trước tiên, hãy đảm bảo bạn có thể khôi phục tất cả các ví.",
                "logout": "Đăng xuất",
                "restore": "Khôi phục"
            },
            "canceled": {
                "title": "Đã hủy",
                "message": "Đã hủy xác thực, vui lòng thử lại"
            }
        }
    },
    "report": {
        "title": "Báo cáo",
        "scam": "lừa đảo",
        "bug": "lỗi",
        "spam": "spam",
        "offense": "nội dung phản cảm",
        "posted": "Đã gửi báo cáo",
        "error": "Lỗi gửi báo cáo",
        "message": "Tin nhắn (bắt buộc)",
        "reason": "Lý do báo cáo"
    },
    "review": {
        "title": "Đánh giá tiện ích mở rộng",
        "rating": "điểm đánh giá",
        "review": "Nhận xét (không bắt buộc)",
        "heading": "Tiêu đề",
        "error": "Lỗi đăng đánh giá",
        "posted": "Cảm ơn bạn đã góp ý!",
        "postedDescription": "Đánh giá của bạn sẽ được công bố sau khi kiểm duyệt"
    },
    "deleteAccount": {
        "title": "Bạn có chắc muốn xóa tài khoản của mình không?",
        "action": "Xóa tài khoản và tất cả dữ liệu",
        "logOutAndDelete": "Đăng xuất và xóa tất cả dữ liệu",
        "description": "Tất cả dữ liệu và ví đang chọn sẽ bị xóa khỏi thiết bị này. Tài khoản của bạn trên blockchain cũng sẽ bị xóa.\nBạn cần chuyển toàn bộ GRAM sang ví khác. Trước khi tiếp tục, hãy đảm bảo tài khoản có hơn {{amount}} GRAM để hoàn tất giao dịch.",
        "complete": "Đã xóa tài khoản",
        "error": {
            "hasNfts": "Ví của bạn có NFT. Để xóa tài khoản, vui lòng chuyển chúng sang ví khác.",
            "fetchingNfts": "Không thể xác định ví có NFT hay không. Để xóa tài khoản, hãy đảm bảo ví không còn NFT.",
            "hasUSDTBalanceTitle": "Ví của bạn còn USDT",
            "hasUSDTBalanceMessage": "Để xóa tài khoản, vui lòng chuyển USDT sang ví khác."
        },
        "confirm": {
            "selectedWalletTitle": "Xóa ví đã chọn?",
            "selectedWalletMessage": "Chỉ ví này sẽ bị xóa khỏi ứng dụng. Toàn bộ GRAM trong ví này sẽ được chuyển đến địa chỉ bạn đã chỉ định.\nHãy kiểm tra kỹ địa chỉ người nhận trước khi tiếp tục. Giao dịch này chịu phí blockchain tiêu chuẩn.",
            "title": "Bạn có chắc muốn xóa tài khoản và tất cả dữ liệu khỏi ứng dụng này không?",
            "message": "Tài khoản và tất cả dữ liệu sẽ bị xóa khỏi ứng dụng này. Toàn bộ GRAM của bạn sẽ được chuyển tới địa chỉ ví bạn đã chỉ định.\nHãy kiểm tra kỹ địa chỉ người nhận trước khi tiếp tục. Giao dịch này chịu phí blockchain tiêu chuẩn."
        },
        "checkRecipient": "Kiểm tra người nhận",
        "checkRecipientDescription": "Để ngừng hoạt động tài khoản, bạn phải chuyển toàn bộ tiền sang ví khác (địa chỉ người nhận). Vui lòng kiểm tra kỹ địa chỉ trước khi tiếp tục"
    },
    "logout": {
        "title": "Bạn có chắc muốn đăng xuất khỏi {{name}} không?",
        "logoutDescription": "Quyền truy cập ví sẽ bị vô hiệu hóa. Bạn đã lưu cụm từ khôi phục chưa?"
    },
    "contacts": {
        "title": "Danh bạ",
        "contact": "Liên hệ",
        "unknown": "Không xác định",
        "contacts": "Danh bạ của tôi",
        "name": "Tên",
        "lastName": "Họ",
        "company": "Công ty",
        "add": "Thêm liên hệ",
        "edit": "Chỉnh sửa",
        "save": "Lưu",
        "notes": "Ghi chú",
        "alert": {
            "name": "Tên không hợp lệ",
            "nameDescription": "Tên liên hệ không được để trống hoặc dài quá 126 ký tự",
            "notes": "Trường không hợp lệ",
            "notesDescription": "Mỗi trường liên hệ không được dài quá 280 ký tự"
        },
        "delete": "Xóa liên hệ",
        "empty": "Chưa có liên hệ",
        "description": "Để thêm địa chỉ vào danh bạ, hãy nhấn giữ giao dịch hoặc địa chỉ, dùng nút “Thêm liên hệ” nếu có hoặc chọn địa chỉ trong các giao dịch gần đây bên dưới.",
        "contactAddress": "Địa chỉ liên hệ",
        "search": "Tên hoặc địa chỉ ví",
        "new": "Liên hệ mới"
    },
    "currency": {
        "USD": "Đô la Mỹ",
        "EUR": "Euro",
        "RUB": "Rúp Nga",
        "GBP": "Bảng Anh",
        "CHF": "Franc Thụy Sĩ",
        "CNY": "Nhân dân tệ Trung Quốc",
        "KRW": "Won Hàn Quốc",
        "IDR": "Rupiah Indonesia",
        "INR": "Rupee Ấn Độ",
        "JPY": "Yên Nhật"
    },
    "txActions": {
        "addressShare": "Chia sẻ địa chỉ",
        "addressContact": "Thêm địa chỉ vào danh bạ",
        "addressContactEdit": "Sửa liên hệ",
        "addressMarkSpam": "Đánh dấu địa chỉ là spam",
        "viewInExplorer": "Xem trên trình khám phá blockchain",
        "txShare": "Chia sẻ giao dịch",
        "txRepeat": "Lặp lại giao dịch",
        "view": "Xem trên Tonviewer",
        "share": {
            "address": "Địa chỉ TON",
            "transaction": "Giao dịch TON"
        }
    },
    "hardwareWallet": {
        "ledger": "Ledger",
        "title": "Kết nối Ledger",
        "description": "Ví cứng Ledger của bạn",
        "installationIOS": "Mở khóa Ledger, kết nối với điện thoại qua Bluetooth rồi cấp quyền truy cập cho Tonhub.",
        "installationAndroid": "Mở khóa Ledger, kết nối với điện thoại qua Bluetooth hoặc cáp USB rồi cấp quyền truy cập cho Tonhub.",
        "installationGuide": "Hướng dẫn kết nối Ledger với TON",
        "connectionDescriptionAndroid": "Kết nối Ledger qua USB hoặc Bluetooth",
        "connectionDescriptionIOS": "Kết nối Ledger qua Bluetooth",
        "connectionHIDDescription_1": "1. Bật và mở khóa Ledger",
        "connectionHIDDescription_2": "2. Nhấn “Tiếp tục”",
        "openTheAppDescription": "Mở ứng dụng TON trên Ledger",
        "unlockLedgerDescription": "Mở khóa Ledger",
        "chooseAccountDescription": "Chọn tài khoản bạn muốn dùng",
        "bluetoothScanDescription_1": "1. Bật và mở khóa Ledger",
        "bluetoothScanDescription_2": "2. Đảm bảo bạn đã bật Bluetooth",
        "bluetoothScanDescription_3": "3. Nhấn “Quét” để tìm thiết bị khả dụng rồi chọn Ledger Nano X phù hợp",
        "bluetoothScanDescription_3_and": "3. Nhấn “Quét” để tìm thiết bị khả dụng (chúng tôi cần quyền truy cập dữ liệu vị trí của thiết bị và quyền tìm thiết bị ở gần)",
        "bluetoothScanDescription_4_and": "4. Sau đó chọn Ledger Nano X phù hợp",
        "openAppVerifyAddress": "Kiểm tra địa chỉ tài khoản đã chọn rồi xác minh địa chỉ bằng ứng dụng TON trên Ledger khi được nhắc",
        "devices": "Thiết bị của bạn",
        "connection": "Kết nối",
        "actions": {
            "connect": "Kết nối Ledger",
            "selectAccount": "Chọn tài khoản",
            "account": "Tài khoản #{{account}}",
            "loadAddress": "Xác minh địa chỉ",
            "connectHid": "Kết nối Ledger qua USB",
            "connectBluetooth": "Kết nối Ledger qua Bluetooth",
            "scanBluetooth": "Quét lại",
            "confirmOnLedger": "Xác minh trên Ledger",
            "sending": "Đang chờ giao dịch",
            "sent": "Đã gửi giao dịch",
            "mainAddress": "Địa chỉ chính",
            "givePermissions": "Cấp quyền"
        },
        "confirm": {
            "add": "Bạn có chắc muốn thêm ứng dụng này không?",
            "remove": "Bạn có chắc muốn gỡ ứng dụng này không?"
        },
        "errors": {
            "bleTitle": "Lỗi Bluetooth",
            "noDevice": "Không tìm thấy thiết bị",
            "appNotOpen": "Ứng dụng TON chưa mở trên Ledger",
            "openApp": "Vui lòng mở ứng dụng TON trên Ledger",
            "turnOnBluetooth": "Vui lòng bật Bluetooth và thử lại",
            "lostConnection": "Mất kết nối với Ledger",
            "transactionNotFound": "Không tìm thấy giao dịch",
            "transactionRejected": "Giao dịch bị từ chối",
            "transferFailed": "Chuyển tiền thất bại",
            "permissions": "Vui lòng cho phép truy cập Bluetooth và vị trí",
            "unknown": "Lỗi không xác định",
            "reboot": "Vui lòng khởi động lại thiết bị và thử lại",
            "turnOnLocation": "Vui lòng bật dịch vụ vị trí và thử lại. Cần dịch vụ này để quét tìm thiết bị ở gần",
            "locationServicesUnauthorized": "Chưa cấp quyền sử dụng dịch vụ vị trí",
            "bluetoothScanFailed": "Quét Bluetooth thất bại",
            "unsafeTransfer": "Vui lòng cho phép ký mù trong ứng dụng TON Ledger",
            "userCanceled": "Đã từ chối trên Ledger",
            "updateApp": "Vui lòng cập nhật ứng dụng TON lên phiên bản mới nhất trong Ledger Live",
            "permissionsIos": "Vui lòng cho phép truy cập Bluetooth"
        },
        "moreAbout": "Tìm hiểu thêm về Ledger",
        "verifyAddress": {
            "title": "Xác nhận địa chỉ trên Ledger",
            "message": "Vui lòng xác minh địa chỉ {{address}} trên thiết bị Ledger",
            "action": "Xác minh",
            "invalidAddressTitle": "Địa chỉ không hợp lệ",
            "invalidAddressMessage": "Địa chỉ này không hợp lệ. Vui lòng kiểm tra địa chỉ và thử lại",
            "failed": "Không thể xác minh địa chỉ",
            "failedMessage": "Vui lòng kết nối lại Ledger và thử lại",
            "verifying": "Xác nhận trên Ledger",
            "validAddressTitle": "Địa chỉ này hợp lệ"
        }
    },
    "devTools": {
        "webView": {
            "domainKey": "Khóa tên miền",
            "createDomainKey": "Tạo khóa tên miền",
            "exists": "Đã tồn tại",
            "missing": "Không có khóa tên miền",
            "mainButtonApi": "API nút chính",
            "statusBarApi": "API thanh trạng thái",
            "toasterApi": "API thông báo nhanh",
            "queryApi": "API truy vấn"
        },
        "logs": {
            "empty": "Không có lỗi để gửi",
            "result": "Đã gửi: {{sent}}, thất bại: {{failed}}",
            "confirmClear": "Bạn có chắc muốn xóa tất cả lỗi đã lưu không?",
            "clear": "Xóa tất cả lỗi",
            "cleared": "Đã xóa tất cả lỗi",
            "title": "Nhật ký lỗi",
            "stored": "Lỗi đã lưu",
            "sending": "Đang gửi… ({{sent}}/{{total}})",
            "sendAll": "Gửi tất cả lỗi",
            "refresh": "Làm mới",
            "recent": "Lỗi gần đây"
        },
        "storage": {
            "kind": "Loại bộ nhớ",
            "ref": "Tham chiếu bộ nhớ",
            "key": "Khóa lưu trữ",
            "biometrics": "Trạng thái sinh trắc học",
            "unset": "Chưa đặt",
            "passcode": "Trạng thái mật mã",
            "check": "Kiểm tra lại trạng thái lưu trữ khóa",
            "local": "Bộ nhớ cục bộ của WebView",
            "openHolders": "Mở tài khoản Holders trước để kiểm tra trạng thái",
            "object": "Đối tượng LocalStorage",
            "readWrite": "Đọc/ghi LocalStorage",
            "size": "Dung lượng LocalStorage",
            "count": "Số khóa",
            "noKeys": "Không có khóa"
        },
        "unavailable": "Không khả dụng",
        "available": "Khả dụng",
        "copyPrivateKeyTitle": "Sao chép khóa riêng tư vào bộ nhớ tạm",
        "copyPrivateKeyWarning": "CẢNH BÁO! Sao chép khóa riêng tư vào bộ nhớ tạm không an toàn. Nếu tiếp tục, bạn tự chịu rủi ro. Chỉ dùng tính năng này để xuất sang ví Phantom.",
        "copySolanaKey": "Sao chép khóa riêng tư Solana",
        "clearCache": "Xóa bộ nhớ đệm và đặt lại",
        "storageStatus": "Trạng thái bộ nhớ",
        "screenProtector": "Bảo vệ màn hình",
        "enabled": "Đã bật",
        "disabled": "Đã tắt",
        "refetchCards": "Tải lại thông tin thẻ",
        "refetchStatus": "Tải lại trạng thái",
        "devWebView": "WebView cho nhà phát triển",
        "exportWallets": "🔐 Xuất ví bằng PGP",
        "importWallets": "📥 Nhập ví bằng PGP",
        "openLedgerSignData": "Mở LedgerSignData",
        "storeCode": "Mã cửa hàng",
        "countryCode": "Mã quốc gia",
        "holdersChat": "Trò chuyện AI của Holders",
        "greeting": "Xin chào, bạn khỏe không?",
        "flags": {
            "endpoint": "Điểm cuối Whales Connect",
            "resetTo": "Đặt lại thành {{endpoint}}?",
            "flag": "Cờ: {{key}}",
            "restart": "Khởi động lại ứng dụng để áp dụng thay đổi.",
            "reset": "Đặt lại",
            "defaultValue": "{{value}} (mặc định)",
            "prompt": "Mặc định: {{endpoint}}. Để trống để khôi phục mặc định."
        },
        "ledger": {
            "notConnected": "Chưa kết nối",
            "title": "Ký dữ liệu ứng dụng bằng Ledger",
            "dataCell": "Ô dữ liệu (Base64)",
            "extCell": "Ô tiện ích mở rộng (Base64)",
            "request": "Yêu cầu",
            "signature": "Chữ ký",
            "cell": "Ô",
            "timestamp": "Dấu thời gian"
        },
        "pgp": {
            "noWallet": "Chưa chọn ví",
            "enterKey": "Vui lòng nhập khóa công khai PGP của người nhận",
            "invalidKey": "Định dạng khóa công khai PGP không hợp lệ",
            "encrypted": "Đã mã hóa thành công!",
            "encryptFailed": "Không thể mã hóa ví",
            "exportTitle": "Xuất bằng PGP",
            "exportHint": "Mã hóa cụm từ khôi phục của ví hiện tại bằng PGP. Nhập khóa công khai của người nhận để tạo bản sao lưu được mã hóa.",
            "wallet": "Ví cần xuất",
            "recipientKey": "Khóa công khai PGP của người nhận",
            "encrypting": "Đang mã hóa...",
            "encrypt": "🔐 Mã hóa",
            "message": "Tin nhắn đã mã hóa",
            "sendHint": "Nhấn để sao chép. Gửi tin nhắn đã mã hóa này cho người nhận.",
            "loadFailed": "Không thể tải cặp khóa PGP",
            "created": "Đã tạo cặp khóa PGP!",
            "createFailed": "Không thể tạo cặp khóa PGP",
            "paste": "Vui lòng dán tin nhắn đã mã hóa",
            "missingKeys": "Chưa có cặp khóa. Vui lòng tải hoặc tạo một cặp khóa.",
            "invalidMessage": "Định dạng tin nhắn mã hóa bằng PGP không hợp lệ",
            "walletMissing": "Không tìm thấy ví trong dữ liệu đã giải mã",
            "invalidPhrase": "Cụm từ khôi phục trong dữ liệu mã hóa không hợp lệ",
            "alreadyExists": "Cả hai phiên bản ví đều đã tồn tại",
            "imported": "Đã nhập ví “{{name}}” thành công",
            "decryptFailed": "Không thể giải mã tin nhắn. Hãy đảm bảo tin nhắn được mã hóa bằng khóa công khai của bạn.",
            "importTitle": "Nhập bằng PGP",
            "importHint": "Nhập ví từ bản sao lưu mã hóa bằng PGP. Chia sẻ khóa công khai của bạn với người gửi rồi dán tin nhắn đã mã hóa vào bên dưới.",
            "publicKey": "Khóa công khai của bạn",
            "noKeypair": "Bạn chưa có cặp khóa PGP. Hãy tạo một cặp khóa để nhận bản sao lưu ví đã mã hóa.",
            "creating": "Đang tạo...",
            "create": "🔐 Tạo cặp khóa PGP",
            "unlockHint": "Cặp khóa PGP của bạn được lưu trữ an toàn. Mở khóa để xem khóa công khai.",
            "unlock": "🔓 Mở khóa cặp khóa PGP",
            "share": "Chia sẻ khóa này với người gửi để họ mã hóa bản sao lưu cho bạn.",
            "copyPublic": "📋 Sao chép khóa công khai",
            "pasteHint": "Dán tin nhắn đã mã hóa bạn nhận được.",
            "importing": "Đang nhập...",
            "importWallet": "📥 Nhập ví",
            "complete": "✅ Đã nhập xong"
        },
        "switchNetwork": "Mạng",
        "switchNetworkAlertTitle": "Đang chuyển sang mạng {{network}}",
        "switchNetworkAlertMessage": "Bạn có chắc muốn chuyển mạng không?",
        "switchNetworkAlertAction": "Chuyển",
        "copySeed": "Sao chép cụm từ khôi phục",
        "copySeedAlertTitle": "Sao chép cụm từ khôi phục gồm 24 từ vào bộ nhớ tạm?",
        "copySeedAlertMessage": "CẢNH BÁO! Sao chép cụm từ khôi phục gồm 24 từ vào bộ nhớ tạm không an toàn. Nếu tiếp tục, bạn tự chịu rủi ro.",
        "copySeedAlertAction": "Sao chép",
        "holdersOfflineApp": "Ứng dụng Holders ngoại tuyến"
    },
    "wallets": {
        "choose_versions": "Chọn ví cần thêm",
        "noVersionTitle": "Chọn phiên bản",
        "noVersionDescription": "Chưa chọn phiên bản ví",
        "switchToAlertTitle": "Đang chuyển sang {{wallet}}",
        "switchToAlertMessage": "Bạn có chắc muốn chuyển ví không?",
        "switchToAlertAction": "Chuyển",
        "addNewTitle": "Thêm ví",
        "addNewAlertTitle": "Đang thêm ví mới",
        "addNewAlertMessage": "Bạn có chắc muốn thêm ví mới không?",
        "addNewAlertAction": "Thêm",
        "alreadyExistsAlertTitle": "Ví đã tồn tại",
        "alreadyExistsAlertMessage": "Đã có ví dùng địa chỉ này",
        "settings": {
            "changeAvatar": "Đổi ảnh đại diện",
            "selectAvatarTitle": "Hình ảnh",
            "selectColorTitle": "Màu nền"
        }
    },
    "webView": {
        "errorWithCode": "Lỗi {{code}}: {{error}}",
        "checkInternetAndReload": "Vui lòng kiểm tra kết nối Internet và thử tải lại trang",
        "contactSupportOrTryToReload": "Liên hệ bộ phận hỗ trợ hoặc thử tải lại trang",
        "contactSupport": "Liên hệ hỗ trợ"
    },
    "appAuth": {
        "description": "Để tiếp tục đăng nhập ứng dụng"
    },
    "screenCapture": {
        "title": "Ảnh chụp màn hình đẹp đấy, nhưng không an toàn đâu",
        "description": "Chúng tôi khuyến cáo bạn KHÔNG lưu bản sao kỹ thuật số chưa mã hóa của cụm từ khôi phục, kể cả lưu trên máy tính, trong tài khoản trực tuyến hay chụp ảnh màn hình.",
        "action": "OK, tôi chấp nhận rủi ro"
    },
    "onboarding": {
        "avatar": "Bạn có thể đổi ảnh đại diện và tên ví tại đây",
        "wallet": "Bạn có thể thêm ví mới hoặc chuyển đổi giữa các ví tại đây",
        "price": "Bạn có thể đổi đơn vị tiền tệ chính tại đây"
    },
    "newAddressFormat": {
        "title": "Định dạng địa chỉ",
        "fragmentTitle": "Kiểu địa chỉ mới",
        "learnMore": "Tìm hiểu thêm về địa chỉ mới",
        "shortDescription": "Bản cập nhật địa chỉ sẽ giúp blockchain TON an toàn và ổn định hơn nữa. Mọi tài sản gửi đến địa chỉ cũ vẫn sẽ về ví của bạn.",
        "description_0_0": "Gần đây, TON ",
        "description_0_link": "đã công bố bản cập nhật địa chỉ này",
        "description_0_1": " và đề nghị tất cả các ví hỗ trợ.",
        "title_1": "Vì sao?",
        "description_1": "Bản cập nhật giúp nhà phát triển phân biệt địa chỉ ví và địa chỉ hợp đồng để tránh sai sót khi gửi giao dịch.",
        "title_2": "Bạn cần làm gì?",
        "description_2": "Nhấn nút trên màn hình trước để cho phép chúng tôi hiển thị mọi địa chỉ trong ứng dụng theo định dạng mới. Bạn có thể quay lại định dạng cũ trong phần cài đặt.",
        "title_3": "Địa chỉ cũ sẽ ra sao?",
        "description_3": "Toàn bộ GRAM, token, NFT và tài sản khác gửi đến địa chỉ cũ vẫn sẽ về ví của bạn.",
        "description_4": "Xem chi tiết kỹ thuật của bản nâng cấp tại",
        "action": "Dùng {{format}}",
        "oldAddress": "Địa chỉ cũ",
        "newAddress": "Địa chỉ mới",
        "bannerTitle": "Cập nhật địa chỉ",
        "bannerDescription": "Từ EQ sang UQ"
    },
    "changelly": {
        "title": "Changelly là nền tảng trao đổi tiền mã hóa tức thì, không lưu ký",
        "description": "Bạn sắp dùng dịch vụ Changelly do một bên độc lập không liên kết với Tonhub vận hành.\nBạn phải đồng ý với Điều khoản sử dụng và Chính sách quyền riêng tư để tiếp tục",
        "dontShowTitle": "Không hiện lại cho Changelly",
        "bannerTitle": "Nạp USDC",
        "bannerDescription": "Đã hỗ trợ Tron, Solana, Ethereum, Polygon!",
        "tonhubBannerTitle": "Đã có Changelly trong Tonhub!",
        "tonhubBannerDescription": "Nạp từ blockchain khác",
        "minimumAmount": "Số tiền tối thiểu: {{amount}}",
        "maximumAmount": "Số tiền tối đa: {{amount}}"
    },
    "order": {
        "enterAmount": "Nhập số tiền chuyển",
        "give": "Trả",
        "get": "Nhận",
        "exchangeRate": "Tỷ giá",
        "networkServiceFee": "Phí mạng và dịch vụ",
        "serviceFee": "Phí dịch vụ",
        "poweredBy": "Cung cấp bởi",
        "continue": "Tiếp tục",
        "sendToDeposit": "Gửi {{currency}} đến địa chỉ nạp",
        "waitingTransfer": "Đang chờ chuyển tiền...",
        "amount": "Số tiền",
        "address": "Địa chỉ",
        "network": "Mạng",
        "youSend": "Bạn gửi",
        "wallet": "Ví",
        "youGet": "Bạn nhận",
        "closeOrder": "Đóng lệnh",
        "deposit": "Nạp tiền",
        "underReview": "Đang xét duyệt",
        "reviewDescription": "Changelly đang xem xét giao dịch chuyển tiền của bạn. Vui lòng chờ và không gửi tiền lần nữa.",
        "waitingForTransfer": "Đang chờ chuyển tiền",
        "chooseCrypto": "Chọn tiền mã hóa",
        "chooseAsset": "Chọn tài sản bạn muốn nhận:",
        "orderCloseTitle": "Bạn có chắc muốn đóng lệnh này không?",
        "orderCloseDescription": "Sau khi đóng lệnh, mọi khoản tiền đã gửi đến địa chỉ được cung cấp sẽ mất vĩnh viễn và không thể khôi phục.\n\nNếu gặp sự cố hoặc có câu hỏi, vui lòng liên hệ đội ngũ hỗ trợ của chúng tôi.",
        "orderCloseConfirm": "Có, tôi đồng ý đóng lệnh",
        "contactSupport": "Liên hệ hỗ trợ",
        "info": {
            "title": {
                "pending": "Đang nạp tiền",
                "success": "Nạp tiền thành công",
                "failure": "Nạp tiền thất bại"
            },
            "description": {
                "pending": "Đã nhận thanh toán. Quá trình nạp tiền sẽ mất từ 5 phút đến 10 giờ.",
                "success": "Tiền mã hóa trong tài khoản",
                "failure": "Thanh toán thất bại. Vui lòng liên hệ bộ phận hỗ trợ."
            },
            "notifications": {
                "amountCopiedSuccess": "Đã sao chép số tiền",
                "payAddressCopiedSuccess": "Đã sao chép địa chỉ",
                "orderClosedSuccess": "Đã đóng lệnh"
            },
            "status": {
                "pending": "Đang chuyển",
                "success": "Thanh toán thành công",
                "failure": "Thanh toán thất bại"
            }
        }
    },
    "w5": {
        "banner": {
            "title": "Thêm ví W5",
            "description": "Chuyển USDT mà không cần trả phí gas bằng GRAM"
        },
        "update": {
            "title": "Cập nhật ví lên W5",
            "subtitle_1": "Chuyển USDT mà không cần trả phí gas bằng GRAM",
            "description_1": "Bạn không còn cần GRAM để gửi USDT. Bạn có thể dùng số dư token để trả phí giao dịch.",
            "subtitle_2": "Tiết kiệm phí",
            "description_2": "W5 cho phép tăng gấp 60 lần số thao tác trong một giao dịch và tiết kiệm đáng kể chi phí.",
            "subtitle_3": "Cụm từ khôi phục của bạn không thay đổi",
            "description_3": "Ví V4 và W5 dùng chung cụm từ khôi phục. Bạn luôn có thể chuyển phiên bản bằng cách chọn địa chỉ mong muốn ở đầu màn hình chính.",
            "switch_button": "Chuyển sang W5"
        },
        "gaslessInfo": "Khi gửi token này, bạn không cần dùng GRAM để trả phí gas. Phí sẽ được trừ trực tiếp vào số dư token của bạn."
    },
    "browser": {
        "suggestions": {
            "tonviewer": "Trình khám phá TON của Tonviewer: Phân tích blockchain",
            "stonFi": "STON.fi — sàn DEX dùng AMM cho blockchain TON",
            "domains": "Mua tên miền .ton",
            "cryptoBlog": "Nhật ký Crypto Penetration 🔩",
            "getgems": "Getgems — Chợ NFT trên TON"
        },
        "listings": {
            "categories": {
                "other": "Khác",
                "exchange": "Sàn giao dịch",
                "defi": "DeFi",
                "nft": "NFT",
                "games": "Trò chơi",
                "social": "Mạng xã hội",
                "utils": "Tiện ích",
                "services": "Dịch vụ"
            },
            "title": "Dành cho bạn"
        },
        "refresh": "Tải lại",
        "back": "Quay lại",
        "forward": "Tiến tới",
        "share": "Chia sẻ",
        "search": {
            "placeholder": "Tìm kiếm",
            "invalidUrl": "URL không hợp lệ",
            "urlNotReachable": "Không thể truy cập URL",
            "suggestions": {
                "web": "Tìm trên {{engine}}",
                "ddg": "DuckDuckGo",
                "google": "Google"
            }
        },
        "alertModal": {
            "message": "Bạn sắp mở ứng dụng web của bên thứ ba. Chúng tôi không chịu trách nhiệm về nội dung hoặc tính bảo mật của ứng dụng bên thứ ba.",
            "action": "Mở"
        }
    },
    "swap": {
        "title": "DeDust.io — sàn DEX dùng AMM trên The Open Network",
        "description": "Bạn sắp dùng dịch vụ DeDust.io do một bên độc lập không liên kết với Tonhub vận hành.\nBạn phải đồng ý với Điều khoản sử dụng và Chính sách quyền riêng tư để tiếp tục",
        "termsAndPrivacy": "Tôi đã đọc và đồng ý với ",
        "dontShowTitle": "Không hiện lại cho DeDust.io"
    },
    "mandatoryAuth": {
        "title": "Kiểm tra bản sao lưu",
        "description": "Bật xác minh khi mở ví để giúp bảo vệ thông tin thẻ ngân hàng của bạn.",
        "alert": "Ghi lại 24 từ bí mật trong mục “Bảo mật” ở phần cài đặt ví. Việc này giúp bạn lấy lại quyền truy cập nếu mất điện thoại hoặc quên mã PIN.",
        "confirmDescription": "Tôi đã ghi lại 24 từ bí mật của ví và cất ở nơi an toàn",
        "action": "Bật",
        "settingsDescription": "Ứng dụng hiển thị sản phẩm ngân hàng nên cần yêu cầu xác thực. Dữ liệu nhạy cảm sẽ bị ẩn cho đến khi bạn bật xác thực"
    },
    "update": {
        "callToAction": "Cập nhật Tonhub",
        "forceTitle": "Cần cập nhật",
        "forceDescription": "Phiên bản Tonhub này không còn được hỗ trợ. Hãy cập nhật ứng dụng để tiếp tục.",
        "forceSupport": "Liên hệ hỗ trợ"
    },
    "savings": {
        "ton": "Tài khoản tiết kiệm GRAM",
        "usdt": "Tài khoản tiết kiệm USDT",
        "general": "Tài khoản tiết kiệm {{symbol}}"
    },
    "spending": {
        "ton": "Tài khoản chi tiêu GRAM",
        "usdt": "Tài khoản chi tiêu USDT",
        "general": "Tài khoản chi tiêu {{symbol}}"
    },
    "solana": {
        "instructions": {
            "createAssociatedTokenAccount": "Tạo ATA",
            "unknown": "Lệnh không xác định",
            "systemTransfer": "Chuyển SOL",
            "createAccount": "Tạo tài khoản",
            "tokenTransfer": "Chuyển token",
            "depositCard": "Nạp tiền vào tài khoản",
            "closeCard": "Đóng thẻ",
            "updateCardLimits": "Cập nhật hạn mức thẻ",
            "executeWithdrawal": "Thực hiện rút tiền",
            "cancelWithdrawal": "Hủy rút tiền",
            "allocateWithdrawals": "Phân bổ các khoản rút tiền",
            "deleteCard": "Xóa thẻ",
            "updateCardStateV2": "Cập nhật trạng thái thẻ",
            "createRoot": "Tạo nút gốc",
            "issueCard": "Phát hành thẻ",
            "refund": "Hoàn tiền",
            "syncCardBalance": "Đồng bộ số dư thẻ",
            "updateCardState": "Cập nhật trạng thái thẻ",
            "withdrawFromTreasure": "Rút tiền từ kho quỹ",
            "addToWhitelist": "Thêm vào danh sách cho phép",
            "removeFromWhitelist": "Xóa khỏi danh sách cho phép",
            "resetWhitelist": "Đặt lại danh sách cho phép",
            "changeController": "Đổi bộ điều khiển",
            "changeGracefulPeriod": "Thay đổi thời gian ân hạn",
            "assignNewTreasureAuthority": "Chỉ định người quản lý kho quỹ mới",
            "setSupportAuthority": "Chỉ định người phụ trách hỗ trợ",
            "setWithdrawalConfig": "Thiết lập cấu hình rút tiền",
            "fixIncorrectDeposit": "Sửa khoản nạp sai",
            "instruction-12": "Chuyển tiền"
        },
        "banner": {
            "title": "Đã có Solana",
            "description": "Nhận, lưu trữ và gửi SOL và USDC"
        }
    },
    "iban": {
        "banner": {
            "title": "Nạp tiền qua IBAN",
            "description": "Đăng ký truy cập sớm"
        }
    },
    "walletRequests": {
        "title": "Có người muốn gửi tiền cho bạn. Hãy xác nhận đây là địa chỉ của bạn",
        "description": "Nếu chủ địa chỉ này dùng Tonhub, bạn có thể yêu cầu họ xác minh địa chỉ chính xác và thuộc về họ",
        "request": "Yêu cầu xác nhận",
        "confirmed": "Đã xác nhận địa chỉ!",
        "declined": "Yêu cầu bị từ chối",
        "expired": "Yêu cầu đã hết hạn",
        "pending": "Đang chờ xác nhận..."
    },
    "aiChat": {
        "title": "Trợ lý AI",
        "sessionId": "Phiên",
        "connecting": "Đang kết nối...",
        "noConnection": "Không có kết nối",
        "welcomeTitle": "Chào mừng bạn đến với trò chuyện AI!",
        "welcomeSubtitle": "Hỏi về chi tiêu của bạn hoặc xin lời khuyên",
        "placeholder": "Nhập tin nhắn...",
        "characterCount": "{{count}}/1000",
        "recoveringRequest": "Đang khôi phục yêu cầu...",
        "clearHistory": "Xóa lịch sử",
        "reconnect": "Kết nối lại",
        "messageTooLong": "Tin nhắn quá dài. Tối đa 1000 ký tự.",
        "notConnected": "Chưa kết nối với máy chủ trò chuyện",
        "loadingProfile": "Đang tải hồ sơ...",
        "profileNotAvailable": "Hồ sơ không khả dụng. Vui lòng kiểm tra tài khoản Holders.",
        "errors": {
            "certificateError": "Xác thực chứng chỉ thất bại. Kiểm tra cấu hình SSL của máy chủ.",
            "connectionError": "Lỗi kết nối WebSocket",
            "sessionNotFound": "Không tìm thấy phiên",
            "invalidUserId": "Định dạng ID người dùng không hợp lệ"
        },
        "initMessage": {
            "holdersTx": "Cho tôi biết thêm về giao dịch này: {{tx}}"
        },
        "banner": {
            "title": "Tài chính thông minh",
            "description": "Cách thông minh hơn để hiểu chi tiêu của bạn"
        },
        "tx": {
            "transaction": "Giao dịch {{type}}",
            "categories": {
                "any": "Bất kỳ",
                "culture": "Văn hóa",
                "entertainment": "Giải trí",
                "finance": "Tài chính",
                "groceries": "Thực phẩm và tạp hóa",
                "health_and_beauty": "Sức khỏe và làm đẹp",
                "home_and_utilities": "Nhà ở và tiện ích",
                "professional_services": "Dịch vụ chuyên môn",
                "public_administrations": "Cơ quan hành chính công",
                "restaurants": "Nhà hàng",
                "shopping": "Mua sắm",
                "software": "Phần mềm",
                "transport": "Giao thông",
                "travel": "Du lịch",
                "withdrawal": "Rút tiền",
                "purchase": "Mua hàng",
                "general": "Chung",
                "purchase_reversal": "Các khoản hoàn tiền",
                "deposit": "Tiền nạp",
                "other": "Hệ thống"
            }
        }
    }
};

export default schema;
