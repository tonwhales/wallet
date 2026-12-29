import type { DraftSchema } from "./drafts";

const schema: DraftSchema = {
    "lang": "th",
    "common": {
        "testnetOnly": "{{service}} ใช้ได้เฉพาะบนเครือข่ายทดสอบ",
        "mainnetOnly": "{{service}} ใช้ได้เฉพาะบนเครือข่ายหลัก",
        "and": "และ",
        "accept": "ยอมรับ",
        "start": "เริ่ม",
        "continue": "ดำเนินการต่อ",
        "continueAnyway": "ดำเนินการต่ออยู่ดี",
        "back": "กลับ",
        "logout": "ออกจากระบบ",
        "logoutFrom": "ออกจากระบบ {{name}}",
        "cancel": "ยกเลิก",
        "balance": "ยอดคงเหลือ",
        "totalBalance": "ยอดคงเหลือรวม",
        "walletAddress": "ที่อยู่กระเป๋าเงิน",
        "recipientAddress": "ที่อยู่ผู้รับ",
        "recipient": "ผู้รับ",
        "copy": "คัดลอก",
        "copiedAlert": "คัดลอกไปยังคลิปบอร์ดแล้ว",
        "copied": "คัดลอกแล้ว",
        "share": "แชร์",
        "send": "ส่ง",
        "yes": "ใช่",
        "no": "ไม่",
        "amount": "จำนวนเงิน",
        "today": "วันนี้",
        "yesterday": "เมื่อวาน",
        "comment": "ข้อความกำกับ",
        "products": "ผลิตภัณฑ์",
        "confirm": "ยืนยัน",
        "soon": "เร็ว ๆ นี้",
        "in": "ในอีก",
        "max": "สูงสุด",
        "close": "ปิด",
        "delete": "ลบ",
        "apply": "นำไปใช้",
        "domainOrAddress": "ที่อยู่กระเป๋าเงินหรือโดเมน",
        "domainOrAddressOrContact": "ที่อยู่ โดเมน หรือชื่อ",
        "domain": "โดเมน",
        "search": "ค้นหา",
        "termsOfService": "ข้อกำหนดการให้บริการ",
        "privacyPolicy": "นโยบายความเป็นส่วนตัว",
        "apy": "APY",
        "tx": "ธุรกรรม",
        "add": "เพิ่ม",
        "connect": "เชื่อมต่อ",
        "gotIt": "เข้าใจแล้ว",
        "error": "ข้อผิดพลาด",
        "wallet": "กระเป๋าเงิน",
        "wallets": "กระเป๋าเงิน",
        "cards": "บัตร",
        "later": "ไว้ทีหลัง",
        "select": "เลือก",
        "show": "แสดง",
        "hide": "ซ่อน",
        "showAll": "แสดงทั้งหมด",
        "hideAll": "ซ่อนทั้งหมด",
        "done": "เสร็จสิ้น",
        "mainWallet": "กระเป๋าเงินหลัก",
        "walletName": "ชื่อกระเป๋าเงิน",
        "from": "จาก",
        "to": "ถึง",
        "transaction": "ธุรกรรม",
        "somethingWentWrong": "เกิดข้อผิดพลาด",
        "checkInternetConnection": "ตรวจสอบการเชื่อมต่ออินเทอร์เน็ต",
        "reload": "โหลดใหม่",
        "errorOccurred": "เกิดข้อผิดพลาด: {{error}}",
        "recent": "ล่าสุด",
        "ok": "ตกลง",
        "attention": "โปรดทราบ",
        "save": "บันทึก",
        "assets": "สินทรัพย์",
        "message": "ข้อความ",
        "messages": "ข้อความทั้งหมด",
        "airdrop": "แอร์ดรอป",
        "myWallets": "กระเป๋าเงินของฉัน",
        "showMore": "แสดงเพิ่มเติม",
        "balances": "ยอดคงเหลือ",
        "loading": "กำลังโหลด...",
        "notFound": "ไม่พบ",
        "unverified": "ยังไม่ผ่านการตรวจสอบ",
        "addressBook": "สมุดที่อยู่",
        "gasless": "จ่ายค่าธรรมเนียมด้วยโทเคน",
        "address": "ที่อยู่",
        "poolAddress": "ที่อยู่พูล",
        "currencyChanged": "เปลี่ยนสกุลเงินแล้ว",
        "required": "จำเป็น",
        "operation": "การดำเนินการ",
        "description": "คำอธิบาย",
        "openSettings": "เปิดการตั้งค่า",
        "exchanges": "แพลตฟอร์มซื้อขาย",
        "directDepositAddress": "ที่อยู่สำหรับฝากโดยตรง",
        "goBackTo": "กลับไปที่ {{name}}",
        "viewIn": "ดูใน {{name}}",
        "moreAbout": "ข้อมูลเพิ่มเติมเกี่ยวกับ {{name}}"
    },
    "syncStatus": {
        "connecting": "กำลังเชื่อมต่อ",
        "updating": "กำลังอัปเดต",
        "online": "เชื่อมต่อแล้ว"
    },
    "home": {
        "home": "หน้าหลัก",
        "history": "ประวัติ",
        "browser": "เบราว์เซอร์",
        "settings": "การตั้งค่า"
    },
    "settings": {
        "version": "เวอร์ชัน {{version}}",
        "title": "เพิ่มเติม",
        "backupKeys": "สำรองข้อมูลกระเป๋าเงิน",
        "holdersAccounts": "บัญชีสำหรับใช้จ่าย",
        "migrateOldWallets": "ย้ายกระเป๋าเงินเดิม",
        "termsOfService": "ข้อกำหนดการให้บริการ",
        "privacyPolicy": "นโยบายความเป็นส่วนตัว",
        "developerTools": "เครื่องมือสำหรับนักพัฒนา",
        "spamFilter": "ตัวกรองสแปม",
        "primaryCurrency": "สกุลเงินหลัก",
        "experimental": "ฟีเจอร์ทดลอง",
        "support": {
            "title": "ความช่วยเหลือ",
            "telegram": "Telegram",
            "form": "แบบฟอร์มขอความช่วยเหลือ",
            "holders": "บัตรและบัญชีธนาคาร",
            "tonhub": "Tonhub"
        },
        "telegram": "ติดตามเราทาง Telegram",
        "rateApp": "ให้คะแนนแอป",
        "deleteAccount": "ลบบัญชี",
        "theme": "ธีม",
        "searchEngine": "เครื่องมือค้นหา",
        "deleteWallet": "ลบกระเป๋าเงิน",
        "deleteWalletWithName": "ลบกระเป๋าเงิน “{{name}}”",
        "disconnectWallet": "ยกเลิกการเชื่อมต่อกระเป๋าเงิน",
        "disconnectWalletWithName": "ยกเลิกการเชื่อมต่อกระเป๋าเงิน “{{name}}”",
        "language": "ภาษา"
    },
    "walletImportSelector": {
        "description": "ป้อนวลีกู้คืนหรือเชื่อมต่อ Ledger อย่างปลอดภัย",
        "title": "นำเข้ากระเป๋าเงิน",
        "seed": "ป้อนคำในวลีกู้คืน"
    },
    "ledgerOnboarding": {
        "title": "ตั้งค่าความปลอดภัย",
        "description": "ก่อนเชื่อมต่อ Ledger เราจะสร้างกระเป๋าเงินเพิ่มอีกใบเพื่อให้การตั้งค่าความปลอดภัยเสร็จสมบูรณ์",
        "button": "สร้างกระเป๋าเงิน"
    },
    "theme": {
        "title": "ธีม",
        "light": "สว่าง",
        "dark": "มืด",
        "system": "ตามระบบ"
    },
    "wallet": {
        "sync": "กำลังดาวน์โหลดข้อมูลกระเป๋าเงิน",
        "balanceTitle": "ยอดคงเหลือ Gram",
        "owner": "เจ้าของ",
        "mainAccount": "บัญชีหลัก",
        "actions": {
            "receive": "รับ",
            "send": "ส่ง",
            "buy": "ซื้อ",
            "swap": "แลก",
            "deposit": "ฝาก",
            "payments": "การชำระเงิน",
            "scan": "สแกน"
        },
        "empty": {
            "message": "คุณยังไม่มีธุรกรรม",
            "receive": "รับ GRAM",
            "description": "ทำธุรกรรมแรกของคุณ"
        },
        "pendingTransactions": "ธุรกรรมที่รอดำเนินการ"
    },
    "transactions": {
        "title": "ธุรกรรมทั้งหมด",
        "history": "ประวัติ",
        "filter": {
            "holders": "บัตร",
            "ton": "ธุรกรรมในกระเป๋าเงิน",
            "any": "ทั้งหมด",
            "type": "ประเภท",
            "accounts": "รายจ่าย"
        }
    },
    "tx": {
        "sending": "กำลังส่ง",
        "sent": "ส่งแล้ว",
        "received": "ได้รับแล้ว",
        "bounced": "ตีกลับ",
        "tokenTransfer": "โอนโทเคน",
        "airdrop": "แอร์ดรอป",
        "tokenMint": "สร้างโทเคน",
        "failed": "ไม่สำเร็จ",
        "timeout": "หมดเวลา",
        "batch": "รายการแบบกลุ่ม"
    },
    "txPreview": {
        "sendAgain": "ส่งอีกครั้ง",
        "blockchainFee": "ค่าธรรมเนียมเครือข่าย",
        "blockchainFeeDescription": "ค่าธรรมเนียมนี้เรียกอีกอย่างว่าค่า GAS ซึ่งจำเป็นสำหรับการประมวลผลธุรกรรมบนบล็อกเชนให้สำเร็จ ค่า GAS ขึ้นอยู่กับปริมาณงานที่ผู้ตรวจสอบต้องทำเพื่อรวมธุรกรรมไว้ในบล็อก"
    },
    "receive": {
        "title": "รับ",
        "subtitleTon": "ส่งเฉพาะ Gram และโทเคนบนเครือข่าย TON มายังที่อยู่นี้เท่านั้น มิฉะนั้นคุณอาจสูญเสียเงิน",
        "subtitleSolana": "ส่งเฉพาะ SOL และโทเคน SPL บนเครือข่าย Solana มายังที่อยู่นี้เท่านั้น มิฉะนั้นคุณอาจสูญเสียเงิน",
        "share": {
            "title": "ที่อยู่ Tonhub ของฉัน",
            "button": "แชร์รายละเอียด",
            "error": "แชร์ที่อยู่ไม่สำเร็จ โปรดลองอีกครั้งหรือติดต่อฝ่ายช่วยเหลือ"
        },
        "holdersJettonWarning": "โอนเฉพาะ {{symbol}} มายังที่อยู่นี้เท่านั้น หากส่งโทเคนอื่น คุณจะสูญเสียโทเคนนั้น",
        "assets": "โทเคนและบัญชี",
        "fromExchange": "ฝากจากแพลตฟอร์มซื้อขาย",
        "fromAnotherWallet": "ฝากเงินจากกระเป๋าเงินอื่น",
        "otherCoins": "โทเคนอื่น ๆ",
        "deposit": "ฝากเข้า"
    },
    "transfer": {
        "title": "ส่ง",
        "titleAction": "การดำเนินการ",
        "confirm": "คุณแน่ใจหรือไม่ว่าต้องการดำเนินการต่อ",
        "error": {
            "invalidAddress": "ที่อยู่ไม่ถูกต้อง",
            "invalidAddressMessage": "โปรดตรวจสอบที่อยู่ผู้รับ",
            "invalidAmount": "จำนวนเงินไม่ถูกต้อง",
            "invalidDomain": "โดเมนไม่ถูกต้อง",
            "invalidDomainString": "ใช้ 4 ถึง 126 อักขระ โดยใช้ตัวอักษรละติน (a-z) ตัวเลข (0-9) และขีดกลาง (-) ได้ แต่ห้ามขึ้นต้นหรือลงท้ายด้วยขีดกลาง",
            "sendingToYourself": "คุณส่งเหรียญให้ตัวเองไม่ได้",
            "zeroCoins": "ขออภัย จำนวนเหรียญที่ส่งต้องไม่เป็นศูนย์",
            "zeroCoinsAlert": "คุณกำลังพยายามส่งเหรียญจำนวนศูนย์",
            "notEnoughCoins": "ยอดคงเหลือของคุณไม่เพียงพอ",
            "addressIsForTestnet": "ที่อยู่นี้สำหรับเครือข่ายทดสอบ",
            "addressCantReceive": "ที่อยู่นี้รับเหรียญไม่ได้",
            "addressIsNotActive": "กระเป๋าเงินนี้ยังไม่มีประวัติ",
            "addressIsNotActiveDescription": "หมายความว่ายังไม่เคยมีการทำธุรกรรมจากที่อยู่กระเป๋าเงินนี้",
            "invalidTransaction": "ธุรกรรมไม่ถูกต้อง",
            "invalidTransactionMessage": "โปรดตรวจสอบรายละเอียดธุรกรรม",
            "memoRequired": "เพิ่ม memo/tag เพื่อป้องกันเงินสูญหาย",
            "holdersMemoRequired": "ข้อความกำกับ/MEMO",
            "memoChange": "เปลี่ยน memo/tag เป็น “{{memo}}”",
            "statusUnknown": "ไม่ทราบสถานะธุรกรรม โปรดตรวจสอบประวัติในกระเป๋าเงินของคุณก่อนลองอีกครั้งเพื่อหลีกเลี่ยงการจ่ายเงินซ้ำ",
            "gaslessFailed": "ส่งธุรกรรมไม่สำเร็จ",
            "gaslessFailedMessage": "โปรดลองอีกครั้งหรือติดต่อฝ่ายช่วยเหลือ",
            "gaslessFailedEstimate": "ประเมินค่าธรรมเนียมไม่สำเร็จ โปรดลองอีกครั้งภายหลังหรือติดต่อฝ่ายช่วยเหลือ",
            "gaslessCooldown": "คุณชำระค่าแก๊สด้วยโทเคนได้เพียงครั้งเดียวในช่วงไม่กี่นาที โปรดรอหรือชำระค่าธรรมเนียมธุรกรรมด้วย GRAM",
            "gaslessCooldownTitle": "รอสักสองสามนาทีก่อนทำธุรกรรมถัดไป",
            "gaslessCooldownWait": "ฉันจะรอ",
            "gaslessCooldownPayTon": "ชำระค่าแก๊สด้วย GRAM",
            "gaslessNotEnoughFunds": "เงินไม่เพียงพอ",
            "gaslessNotEnoughFundsMessage": "เมื่อจ่ายค่าธรรมเนียมด้วยโทเคน ยอดโอนรวมค่าธรรมเนียมจะเกินยอดคงเหลือของคุณ ลองลดจำนวนเงินที่ส่งหรือติดต่อฝ่ายช่วยเหลือ",
            "gaslessTryLater": "ลองอีกครั้งภายหลัง",
            "gaslessTryLaterMessage": "คุณลองอีกครั้งภายหลังหรือติดต่อฝ่ายช่วยเหลือได้",
            "gaslessNotEnoughCoins": "ต้องใช้ค่าธรรมเนียม {{fee}} ในการส่ง ยังขาดอีก {{missing}}",
            "notEnoughJettons": "{{symbol}} ไม่เพียงพอ",
            "jettonChange": "ผู้รับรองรับเฉพาะการโอน {{symbol}} โปรดเปลี่ยนผู้รับหรือสกุลเงินที่โอน",
            "ledgerErrorConnectionTitle": "ยังไม่ได้เชื่อมต่อ Ledger",
            "ledgerErrorConnectionMessage": "โปรดเชื่อมต่อ Ledger แล้วลองอีกครั้ง",
            "notEnoughGasTitle": "GRAM ไม่พอชำระค่าแก๊ส",
            "notEnoughGasMessage": "โปรดเติม GRAM ในกระเป๋าเงิน (ต้องเพิ่มอีกอย่างน้อย {{diff}} GRAM) แล้วลองอีกครั้ง"
        },
        "changeJetton": "เปลี่ยนเป็น {{symbol}}",
        "sendAll": "สูงสุด",
        "scanQR": "สแกนรหัส QR",
        "sendTo": "ส่งถึง",
        "fee": "ค่าธรรมเนียมบล็อกเชน: {{fee}}",
        "feeEmpty": "จะคำนวณค่าธรรมเนียมภายหลัง",
        "feeTitle": "ค่าธรรมเนียมบล็อกเชน",
        "feeTotalTitle": "ค่าธรรมเนียมบล็อกเชนรวม",
        "purpose": "วัตถุประสงค์ของธุรกรรม",
        "comment": "ข้อความ (ไม่บังคับ)",
        "commentDescription": "ทุกคนบนบล็อกเชนจะเห็นข้อความนี้",
        "commentRequired": "ตรวจสอบ memo/tag ก่อนส่ง",
        "commentLabel": "ข้อความ",
        "checkComment": "ตรวจสอบก่อนส่ง",
        "confirmTitle": "ยืนยันธุรกรรม",
        "confirmManyTitle": "ยืนยัน {{count}} ธุรกรรม",
        "unknown": "ไม่ทราบประเภทการดำเนินการ",
        "moreDetails": "รายละเอียดเพิ่มเติม",
        "gasFee": "ค่าแก๊ส",
        "contact": "ผู้ติดต่อของคุณ",
        "firstTime": "ส่งเป็นครั้งแรก",
        "requestsToSign": "{{app}} ขอให้คุณลงนาม",
        "smartContract": "การทำงานของสัญญาอัจฉริยะ",
        "txsSummary": "รวม",
        "txsTotal": "จำนวนเงินรวม",
        "gasDetails": "รายละเอียดค่าแก๊ส",
        "jettonGas": "ค่าแก๊สสำหรับส่งโทเคน",
        "unusualJettonsGas": "ค่าแก๊สสูงกว่าปกติ",
        "unusualJettonsGasTitle": "ค่าธรรมเนียมส่งโทเคนคือ {{amount}} GRAM",
        "unusualJettonsGasMessage": "ค่าธรรมเนียมธุรกรรมโทเคน (ค่าแก๊ส) สูงกว่าปกติ",
        "addressNotActive": "กระเป๋าเงินนี้ยังไม่เคยโอนออก",
        "wrongJettonTitle": "โทเคนไม่ถูกต้อง",
        "wrongJettonMessage": "คุณกำลังพยายามส่งโทเคนที่ไม่มีในกระเป๋าเงิน",
        "notEnoughJettonsTitle": "โทเคนไม่เพียงพอ",
        "notEnoughJettonsMessage": "คุณกำลังพยายามส่งโทเคนมากกว่าที่มี",
        "aboutFees": "เกี่ยวกับค่าธรรมเนียม",
        "aboutFeesDescription": "ค่าธรรมเนียมธุรกรรมบนบล็อกเชนขึ้นอยู่กับปัจจัยหลายอย่าง เช่น ความหนาแน่นของเครือข่าย ขนาดธุรกรรม ราคาแก๊ส และการตั้งค่าบล็อกเชน ยิ่งมีความต้องการประมวลผลธุรกรรมบนบล็อกเชนมาก หรือธุรกรรมมีขนาดใหญ่ (ข้อความหรือข้อความกำกับ) ค่าธรรมเนียมก็ยิ่งสูง",
        "gaslessTransferSwitch": "ชำระค่าแก๊สด้วย {{symbol}}",
        "solana": {
            "error": {
                "title": "เกิดข้อผิดพลาดในธุรกรรม Solana",
                "networkRequestFailed": "เครือข่ายขัดข้อง โปรดลองอีกครั้งภายหลังหรือติดต่อฝ่ายช่วยเหลือ",
                "connectionTimeout": "หมดเวลาเชื่อมต่อ โปรดลองอีกครั้งภายหลังหรือติดต่อฝ่ายช่วยเหลือ",
                "connectionRefused": "การเชื่อมต่อถูกปฏิเสธ โปรดลองอีกครั้งภายหลังหรือติดต่อฝ่ายช่วยเหลือ",
                "connectionReset": "การเชื่อมต่อถูกรีเซ็ต โปรดลองอีกครั้งภายหลังหรือติดต่อฝ่ายช่วยเหลือ",
                "insufficientLamports": "SOL ไม่เพียงพอ",
                "insufficientLamportsWithAmount": "SOL ไม่เพียงพอ ต้องเพิ่มอีก {{amount}}",
                "insufficientTokenFunds": "ยอดโทเคนไม่เพียงพอ",
                "rateLimited": "ขณะนี้มีผู้ใช้งานจำนวนมาก โปรดลองอีกครั้งภายหลังหรือติดต่อฝ่ายช่วยเหลือ",
                "signingFailed": "ลงนามธุรกรรมไม่สำเร็จ",
                "insufficientFundsForRentTitle": "ยอดคงเหลือต่ำกว่าขั้นต่ำ",
                "insufficientFundsForRent": "SOL ไม่พอส่งไปยัง {{address}} ยอดคงเหลือขั้นต่ำโดยประมาณ: {{amount}}",
                "blockhashExpired": "ธุรกรรมหมดอายุ โปรดลองอีกครั้ง",
                "accountNotFound": "ไม่พบบัญชีผู้รับ",
                "accountNotInitialized": "บัญชีผู้รับยังไม่ได้เริ่มใช้งานบนบล็อกเชน",
                "insufficientFundsForFee": "SOL ไม่พอชำระค่าธรรมเนียมธุรกรรม",
                "customProgramError": "โปรแกรมขัดข้อง (รหัส: {{code}})",
                "transactionTooLarge": "ธุรกรรมใหญ่เกินไป",
                "duplicateTransaction": "ประมวลผลธุรกรรมนี้แล้ว",
                "simulationFailed": "จำลองธุรกรรมไม่สำเร็จ",
                "unknownError": "เกิดข้อผิดพลาดที่ไม่ทราบสาเหตุ"
            }
        }
    },
    "auth": {
        "phoneVerify": "ยืนยันหมายเลขโทรศัพท์",
        "phoneNumber": "หมายเลขโทรศัพท์",
        "phoneTitle": "หมายเลขของคุณ",
        "phoneSubtitle": "เราจะส่งรหัสยืนยันให้คุณ\nเพื่อยืนยันหมายเลขโทรศัพท์",
        "codeTitle": "ป้อนรหัส",
        "codeSubtitle": "เราส่งรหัสยืนยันไปที่ ",
        "codeHint": "รหัส",
        "title": "เข้าสู่ระบบ {{name}}",
        "message": "ขอเชื่อมต่อกับบัญชีกระเป๋าเงิน {{wallet}} ของคุณ",
        "hint": "จะไม่มีการโอนเงินให้แอปหรืออนุญาตให้แอปเข้าถึงเหรียญของคุณ",
        "action": "อนุญาต",
        "expired": "คำขอยืนยันตัวตนนี้หมดอายุแล้ว",
        "failed": "ยืนยันตัวตนไม่สำเร็จ",
        "completed": "ดำเนินการตามคำขอยืนยันตัวตนนี้แล้ว",
        "authorized": "อนุมัติคำขอสิทธิ์แล้ว",
        "authorizedDescription": "ตอนนี้คุณกลับไปที่แอปได้แล้ว",
        "noExtensions": "ยังไม่มีส่วนขยาย",
        "noApps": "ยังไม่มีแอปที่เชื่อมต่อ",
        "name": "แอปที่เชื่อมต่อ",
        "yourWallet": "กระเป๋าเงินของคุณ",
        "revoke": {
            "title": "คุณแน่ใจหรือไม่ว่าต้องการเพิกถอนสิทธิ์การเข้าถึง",
            "message": "การดำเนินการนี้จะตัดการเชื่อมต่อระหว่างกระเป๋าเงินกับแอป แต่คุณลองเชื่อมต่อใหม่ได้เสมอ",
            "action": "เพิกถอนสิทธิ์"
        },
        "apps": {
            "title": "แอปที่เชื่อถือได้",
            "delete": {
                "title": "ลบส่วนขยายนี้ไหม",
                "message": "การดำเนินการนี้จะตัดการเชื่อมต่อระหว่างกระเป๋าเงินกับส่วนขยาย แต่คุณลองเชื่อมต่อใหม่ได้เสมอ"
            },
            "description": "แอปและส่วนขยายที่คุณอนุญาตจะแสดงที่นี่ คุณเพิกถอนสิทธิ์การเข้าถึงของแต่ละแอปหรือส่วนขยายได้ทุกเมื่อ",
            "installExtension": "ติดตั้งและเปิดส่วนขยายสำหรับแอปนี้",
            "moreWallets": "กระเป๋าเงินอื่น ๆ ({{count}})",
            "connectionSecureDescription": "จะไม่มีการโอนเงินให้แอปหรืออนุญาตให้แอปเข้าถึงเหรียญของคุณ",
            "invalidManifest": "ไฟล์ Manifest ของแอปมีข้อผิดพลาด",
            "invalidManifestDescription": "แอปนี้เชื่อมต่อกับกระเป๋าเงินของคุณไม่สำเร็จ โปรดติดต่อฝ่ายช่วยเหลือของแอปนั้น",
            "authorized": "เชื่อมต่อ {{name}} กับกระเป๋าเงินของคุณแล้ว"
        },
        "consent": "เมื่อแตะ “ดำเนินการต่อ” ถือว่าคุณยอมรับข้อกำหนดของเราดังนี้"
    },
    "install": {
        "title": "คำขอเชื่อมต่อ",
        "message": "<strong>{{name}}</strong> ต้องการเชื่อมต่อกับบัญชีของคุณ",
        "action": "ติดตั้ง"
    },
    "sign": {
        "title": "คำขอลงนาม",
        "message": "มีคำขอให้ลงนามในข้อความ",
        "hint": "จะไม่มีการโอนเงินให้แอป และแอปจะไม่ได้รับสิทธิ์เข้าถึงเหรียญของคุณ",
        "action": "ลงนาม",
        "binary": "ข้อความที่มีข้อมูลไบนารี",
        "binaryData": "ข้อมูลไบนารี",
        "cellSchema": "โครงสร้างเซลล์",
        "cellData": "ข้อมูลเซลล์"
    },
    "migrate": {
        "title": "ย้ายกระเป๋าเงินเดิม",
        "subtitle": "หากคุณใช้กระเป๋าเงินรุ่นเก่า คุณย้ายเงินทั้งหมดจากที่อยู่เดิมได้โดยอัตโนมัติ",
        "inProgress": "กำลังย้ายกระเป๋าเงินเดิม...",
        "transfer": "กำลังโอนเหรียญจาก {{address}}",
        "check": "กำลังตรวจสอบที่อยู่ {{address}}",
        "keyStoreTitle": "เปลี่ยนไปใช้วิธีรักษาความปลอดภัยแบบใหม่",
        "keyStoreSubtitle": "เราได้ปรับปรุงวิธีปกป้องคีย์เพื่อให้คีย์ของคุณปลอดภัยอยู่เสมอ เราต้องขออนุญาตคุณก่อนย้ายคีย์ไปยังที่จัดเก็บใหม่ที่ปลอดภัย",
        "failed": "ย้ายข้อมูลไม่สำเร็จ"
    },
    "qr": {
        "title": "หันกล้องไปที่รหัส QR",
        "requestingPermission": "กำลังขอสิทธิ์ใช้กล้อง...",
        "noPermission": "อนุญาตให้ใช้กล้องเพื่อสแกนรหัส QR",
        "requestPermission": "เปิดการตั้งค่า",
        "failedToReadFromImage": "อ่านรหัส QR จากรูปภาพไม่สำเร็จ",
        "galleryPermissionTitle": "ต้องได้รับอนุญาต",
        "galleryPermissionMessage": "แอปต้องเข้าถึงคลังรูปภาพเพื่อสแกนรหัส QR จากรูปภาพของคุณ"
    },
    "products": {
        "addNew": "เพิ่มผลิตภัณฑ์ใหม่",
        "tonConnect": {
            "errors": {
                "connection": "การเชื่อมต่อขัดข้อง",
                "invalidKey": "คีย์ dApp ไม่ถูกต้อง",
                "invalidSession": "เซสชันไม่ถูกต้อง",
                "invalidTestnetFlag": "เครือข่ายไม่ถูกต้อง",
                "alreadyCompleted": "ดำเนินการตามคำขอแล้ว",
                "unknown": "เกิดข้อผิดพลาดที่ไม่ทราบสาเหตุ โปรดลองอีกครั้งหรือติดต่อฝ่ายช่วยเหลือ"
            },
            "successAuth": "เชื่อมต่อแล้ว"
        },
        "savings": "เงินออม",
        "accounts": "โทเคน",
        "services": "ส่วนขยาย",
        "oldWallets": {
            "title": "กระเป๋าเงินเดิม",
            "subtitle": "แตะเพื่อย้ายกระเป๋าเงินเดิม"
        },
        "transactionRequest": {
            "title": "มีคำขอทำธุรกรรม",
            "subtitle": "แตะเพื่อดูคำขอ",
            "groupTitle": "คำขอทำธุรกรรม",
            "wrongNetwork": "ผิดเครือข่าย",
            "wrongFrom": "ผู้ส่งไม่ถูกต้อง",
            "invalidFrom": "ที่อยู่ผู้ส่งไม่ถูกต้อง",
            "noConnection": "แอปไม่ได้เชื่อมต่อ",
            "expired": "คำขอหมดอายุ",
            "invalidRequest": "คำขอไม่ถูกต้อง",
            "failedToReport": "ส่งธุรกรรมแล้ว แต่ Tonhub แจ้งผลกลับไปยังแอปไม่สำเร็จ",
            "failedToReportCanceled": "Tonhub แจ้งผลกลับไปยังแอปไม่สำเร็จ"
        },
        "signatureRequest": {
            "title": "มีคำขอให้ลงนาม",
            "subtitle": "แตะเพื่อดูคำขอ"
        },
        "staking": {
            "stakedUsde": "USDe ที่สเตกไว้",
            "earnings": "รายได้",
            "title": "สเตก Gram (เดิมคือ TON)",
            "usdeTitle": "การสเตก USDe",
            "balance": "ยอดสเตก",
            "subtitle": {
                "join": "รับผลตอบแทนสูงสุด {{apy}}% ด้วย {{tokenName}}",
                "joined": "รับผลตอบแทนสูงสุด {{apy}}%",
                "rewards": "ดอกเบี้ยโดยประมาณ",
                "apy": "APY ของเงินฝากประมาณ 13.3",
                "devPromo": "เพิ่มจำนวนเหรียญทดสอบของคุณ"
            },
            "pools": {
                "title": "พูลสเตก",
                "active": "ใช้งานอยู่",
                "best": "ดีที่สุด",
                "alternatives": "ตัวเลือกอื่น",
                "private": "พูลส่วนตัว",
                "restrictedTitle": "พูลนี้จำกัดสิทธิ์",
                "restrictedMessage": "พูลสเตกนี้สำหรับสมาชิก Whales Club เท่านั้น",
                "viewClub": "ดู Whales Club",
                "nominators": "ผู้เสนอชื่อ",
                "nominatorsDescription": "สำหรับทุกคน",
                "club": "คลับ",
                "clubDescription": "สำหรับสมาชิก Whales Club",
                "team": "ทีม",
                "teamDescription": "สำหรับทีม Ton Whales และสมาชิก Whales Club 15 อันดับแรก",
                "joinClub": "เข้าร่วม",
                "joinTeam": "เข้าร่วม",
                "clubBanner": "เข้าร่วมคลับของเรา",
                "clubBannerLearnMore": "รู้จักคลับของเรา",
                "clubBannerDescription": "สำหรับสมาชิก Whales Club ของเรา",
                "teamBanner": "เข้าร่วมทีมของเรา",
                "teamBannerLearnMore": "รู้จักทีมของเรา",
                "teamBannerDescription": "สำหรับทีมของเราและสมาชิก Whales Club 15 อันดับแรก",
                "epnPartners": "พันธมิตร ePN",
                "epnPartnersDescription": "เข้าร่วมกับผู้ดูแลเว็บไซต์กว่า 200,000 คน",
                "moreAboutEPN": "ข้อมูล",
                "lockups": "พูลเหรียญที่ล็อกไว้",
                "lockupsDescription": "ช่วยให้ผู้ที่ล็อก TON ไว้จำนวนมากมีรายได้เพิ่ม",
                "tonkeeper": "Tonkeeper",
                "tonkeeperDescription": "กระเป๋าเงินบนมือถือที่ใช้ง่ายสำหรับ TON",
                "liquid": "การสเตกแบบมีสภาพคล่อง",
                "liquidDescription": "นำ GRAM ไปสเตกแล้วรับโทเคน wsTON แทน",
                "rateTitle": "อัตราแลกเปลี่ยน",
                "liquidUsde": "การสเตก USDe แบบมีสภาพคล่อง",
                "liquidUsdeDescription": "นำ USDe ไปสเตกแล้วรับโทเคน tsUSDe แทน",
                "ethenaPoints": "รับรางวัลเพิ่ม",
                "ethenaPointsDescription": "ยืนยันตัวตนให้เสร็จเพื่อเพิ่มรางวัลจากการสเตก"
            },
            "transfer": {
                "stakingWarning": "คุณเริ่มสเตกใหม่หรือเพิ่มยอดสเตกเดิมได้ทุกเมื่อในจำนวนที่ต้องการ โปรดทราบว่ายอดขั้นต่ำคือ {{minAmount}}",
                "depositStakeTitle": "การสเตก",
                "depositStakeConfirmTitle": "ยืนยันการสเตก",
                "withdrawStakeTitle": "คำขอถอนเงิน",
                "withdrawStakeConfirmTitle": "ยืนยันการถอนเงิน",
                "topUpTitle": "เติมเงิน",
                "topUpConfirmTitle": "ยืนยันการเติมเงิน",
                "notEnoughStaked": "ขออภัย คุณมีเหรียญที่สเตกไว้ไม่เพียงพอ",
                "confirmWithdraw": "ขอถอนเงิน",
                "confirmWithdrawReady": "ถอนตอนนี้",
                "restrictedTitle": "พูลสเตกนี้จำกัดสิทธิ์",
                "restrictedMessage": "หากที่อยู่กระเป๋าเงินของคุณไม่อยู่ในรายชื่อที่ได้รับอนุญาต เงินของคุณจะไม่ถูกนำไปสเตก แต่จะอยู่ในยอดคงเหลือของพูลเพื่อรอการถอน",
                "notEnoughCoinsFee": "กระเป๋าเงินของคุณมี GRAM ไม่พอจ่ายค่าธรรมเนียม คุณต้องมีมากกว่า {{amount}} GRAM ในยอดคงเหลือหลัก ไม่ใช่ยอดที่นำไปสเตก",
                "notEnoughCoins": "ยอดคงเหลือในกระเป๋าเงินไม่พอเติมเข้ายอดสเตก",
                "ledgerSignText": "การสเตก: {{action}}"
            },
            "nextCycle": "รอบถัดไป",
            "cycleNote": "ธุรกรรมทั้งหมดจะมีผลเมื่อสิ้นสุดรอบ",
            "cycleNoteWithdraw": "คำขอของคุณจะดำเนินการหลังสิ้นสุดรอบ คุณจะต้องยืนยันการถอนเงินอีกครั้ง",
            "buttonTitle": "สเตก",
            "balanceTitle": "ยอดสเตก",
            "actions": {
                "deposit": "ฝาก",
                "top_up": "เติมเงิน",
                "withdraw": "ถอนเงิน",
                "calc": "คำนวณ",
                "swap": "แลกทันที"
            },
            "join": {
                "title": "เป็นผู้ตรวจสอบธุรกรรมของ TON",
                "message": "การสเตกเป็นประโยชน์ต่อระบบนิเวศ TON คุณมีส่วนช่วยให้เครือข่ายปลอดภัยและรับรางวัลได้ในขณะเดียวกัน",
                "buttonTitle": "เริ่มสร้างรายได้",
                "moreAbout": "ข้อมูลเพิ่มเติมเกี่ยวกับพูลสเตก Ton Whales",
                "earn": "รับผลตอบแทนสูงสุด",
                "onYourTons": "จาก GRAM ของคุณ",
                "apy": "13.3%",
                "yearly": "APY",
                "cycle": "รับรางวัลจากการสเตกทุก 36 ชม.",
                "ownership": "GRAM ที่คุณสเตกยังคงเป็นของคุณ",
                "withdraw": "ถอนและเติมเงินได้ทุกเมื่อ",
                "successTitle": "สเตก {{amount}} GRAM แล้ว",
                "successEtimation": "รายได้ต่อปีโดยประมาณของคุณคือ {{amount}} GRAM (${{price}})",
                "successNote": "GRAM ที่คุณสเตกไว้จะเริ่มทำงานเมื่อรอบถัดไปเริ่มต้น"
            },
            "pool": {
                "balance": "ยอดสเตกรวม",
                "members": "ผู้เสนอชื่อ",
                "profitability": "อัตราผลตอบแทน"
            },
            "empty": {
                "message": "คุณยังไม่มีธุรกรรม"
            },
            "pending": "รอดำเนินการ",
            "withdrawStatus": {
                "pending": "รอถอนเงิน",
                "ready": "พร้อมถอนเงิน",
                "withdrawNow": "แตะเพื่อถอนเงินตอนนี้"
            },
            "depositStatus": {
                "pending": "กำลังรอฝากเงิน"
            },
            "withdraw": "ถอนเงิน",
            "sync": "กำลังดาวน์โหลดข้อมูลการสเตก",
            "unstake": {
                "title": "คุณแน่ใจหรือไม่ว่าต้องการส่งคำขอถอนเงิน",
                "message": "โปรดทราบว่าหากคุณขอถอนเงิน ยอดฝากทั้งหมดที่รอดำเนินการจะถูกคืนให้คุณด้วย"
            },
            "unstakeLiquid": {
                "title": "ถอน wsTON ของคุณ",
                "message": "คุณถอนเงินได้โดยตรงเมื่อสิ้นสุดรอบ หรือแลก wsTON เป็น GRAM ได้ทันทีบน "
            },
            "unstakeLiquidUsde": {
                "title": "ถอน tsUSDe ของคุณ",
                "message": "คุณถอนเงินได้ทันทีเมื่อสิ้นสุดระยะเวลาล็อก (7 วันหลังจากขอเลิกสเตกครั้งแรก) หรือแลก tsUSDe เป็น USDe ได้ทันทีที่ "
            },
            "learnMore": "ข้อมูล",
            "moreInfo": "ข้อมูลเพิ่มเติม",
            "calc": {
                "yearly": "รางวัลรายปี",
                "monthly": "รางวัลรายเดือน",
                "daily": "รางวัลรายวัน",
                "note": "คำนวณรวมค่าธรรมเนียมทั้งหมดแล้ว",
                "text": "เครื่องคำนวณรายได้",
                "yearlyTopUp": "กำไรหลังเติมเงิน",
                "yearlyTotal": "รางวัลรวมในหนึ่งปี",
                "yearlyCurrent": "กำไรปัจจุบัน (ต่อปี)",
                "topUpTitle": "รางวัลรายปีของคุณ",
                "goToTopUp": "ไปที่หน้าเติมเงิน"
            },
            "info": {
                "rate": "สูงสุด 13.3%",
                "rateTitle": "APY",
                "frequency": "ทุก 36 ชั่วโมง",
                "frequencyTitle": "ความถี่ในการรับรางวัล",
                "minDeposit": "ยอดฝากขั้นต่ำ",
                "poolFee": "3.3%",
                "poolFeeTitle": "ค่าธรรมเนียมพูล",
                "depositFee": "ค่าฝากเงิน",
                "withdrawFee": "ค่าถอนเงิน",
                "withdrawRequestFee": "ค่าธรรมเนียมขอถอนเงิน",
                "withdrawCompleteFee": "ค่าธรรมเนียมขอดำเนินการถอนเงินให้เสร็จสิ้น",
                "depositFeeDescription": "ค่าธรรมเนียมการฝาก GRAM ส่วนที่ไม่ได้ใช้จะคืนเข้ากระเป๋าเงินของคุณ",
                "withdrawFeeDescription": "จำนวน GRAM ที่ต้องโอนเพื่อชำระค่าดำเนินการถอนเงิน ส่วนที่ไม่ได้ใช้จะคืนเข้ากระเป๋าเงินของคุณ",
                "withdrawCompleteDescription": "จำนวน GRAM ที่ต้องโอนเพื่อชำระค่าดำเนินการขั้นสุดท้ายในการถอนเงิน ส่วนที่ไม่ได้ใช้จะคืนเข้ากระเป๋าเงินของคุณ",
                "blockchainFee": "ค่าธรรมเนียมบล็อกเชน",
                "cooldownTitle": "ช่วงทำรายการด่วน",
                "cooldownActive": "ใช้งานอยู่",
                "cooldownInactive": "ไม่ได้ใช้งาน",
                "cooldownDescription": "ธุรกรรมทั้งหมดในช่วงนี้มีผลทันที",
                "cooldownAlert": "ช่วงทำรายการด่วนจะเริ่มพร้อมกับแต่ละรอบการสเตก ในช่วงนี้คุณถอนหรือเติมเงินได้ทันทีโดยไม่ต้องรอสิ้นสุดรอบ และไม่ต้องส่งธุรกรรมที่สองเพื่อถอนเงิน ค่าถอนจึงลดลงครึ่งหนึ่ง คุณย้ายเงินระหว่างพูลได้โดยไม่เสียกำไรของรอบนั้น หากทั้งสองพูลอยู่ในช่วงทำรายการด่วน",
                "lockedAlert": "ระหว่างรอบการสเตก การถอนและฝากเงินจะรอดำเนินการ ธุรกรรมทั้งหมดจะมีผลเมื่อสิ้นสุดรอบ"
            },
            "minAmountWarning": "จำนวนขั้นต่ำคือ {{minAmount}} GRAM",
            "tryAgainLater": "โปรดลองอีกครั้งภายหลัง",
            "banner": {
                "estimatedEarnings": "รายได้ต่อปีโดยประมาณของคุณจะลดลง {{amount}} GRAM ({{price}})",
                "estimatedEarningsDev": "รายได้ต่อปีโดยประมาณของคุณจะลดลง",
                "message": "คุณแน่ใจหรือไม่ว่าต้องการเลิกสเตก"
            },
            "activePools": "พูลที่ใช้งานอยู่",
            "analytics": {
                "operations": "รายการ",
                "operationsDescription": "เติมและถอนเงิน",
                "analyticsTitle": "การวิเคราะห์",
                "analyticsSubtitle": "กำไรรวม",
                "labels": {
                    "week": "1 สัปดาห์",
                    "month": "1 เดือน",
                    "year": "1 ปี",
                    "allTime": "ทั้งหมด"
                }
            }
        },
        "holders": {
            "title": "บัญชีธนาคาร",
            "loadingLongerTitle": "มีปัญหาในการเชื่อมต่อ",
            "loadingLonger": "ตรวจสอบการเชื่อมต่ออินเทอร์เน็ตแล้วโหลดหน้าใหม่ หากยังมีปัญหา โปรดติดต่อฝ่ายช่วยเหลือ",
            "accounts": {
                "title": "รายจ่าย",
                "prepaidTitle": "บัตรเติมเงิน",
                "account": "บัญชี",
                "basicAccount": "บัญชีสำหรับใช้จ่าย",
                "proAccount": "บัญชี Pro",
                "noCards": "ไม่มีบัตร",
                "prepaidCard": "บัตรเติมเงิน Tonhub *{{lastFourDigits}}",
                "prepaidCardDescription": "บัตรที่เติมเงินได้สำหรับใช้ในชีวิตประจำวัน",
                "hiddenCards": "บัตรที่ซ่อนอยู่",
                "hiddenAccounts": "บัญชีที่ซ่อนอยู่",
                "primaryName": "บัญชีหลัก",
                "paymentName": "บัญชีสำหรับใช้จ่าย {{accountIndex}}",
                "vestingName": "บัญชีทรัสต์ {{accountIndex}}",
                "vestingPrimaryName": "บัญชีทรัสต์",
                "topUp": "เติมเงินเข้าบัญชี",
                "addNew": "เพิ่มบัญชีใหม่",
                "network": "เครือข่าย {{networkName}}"
            },
            "physicalCard": {
                "supportMessage": "สวัสดี ขอสอบถามเรื่องการจัดส่งบัตร Holders ตัวจริงของฉัน"
            },
            "pageTitles": {
                "general": "บัตร Tonhub",
                "card": "บัตร Tonhub",
                "cardDetails": "รายละเอียดบัตร",
                "cardCredentials": "รายละเอียดบัตร",
                "cardLimits": "วงเงินบัตร {{cardNumber}}",
                "cardLimitsDefault": "วงเงินบัตร",
                "cardDeposit": "เติม GRAM",
                "transfer": "โอน",
                "cardSmartContract": "สัญญาอัจฉริยะของบัตร",
                "setUpCard": "ตั้งค่าบัตร",
                "pin": "เปลี่ยน PIN"
            },
            "card": {
                "card": "บัตร",
                "cards": "บัตร Holders",
                "title": "บัตร Tonhub {{cardNumber}}",
                "defaultSubtitle": "ใช้บัตรจ่ายด้วย USDT หรือ GRAM ได้ทุกที่",
                "defaultTitle": "บัตร Tonhub",
                "eurSubtitle": "Tonhub EUR",
                "type": {
                    "physical": "บัตรจริง",
                    "virtual": "เสมือน"
                },
                "notifications": {
                    "type": {
                        "card_ready": "เปิดใช้งานบัตรแล้ว",
                        "deposit": "เติมเงินเข้าบัตร",
                        "charge": "ชำระเงิน",
                        "charge_failed": "ชำระเงิน",
                        "limits_change": {
                            "pending": "กำลังเปลี่ยนวงเงิน",
                            "completed": "เปลี่ยนวงเงินแล้ว"
                        },
                        "card_withdraw": "โอนเข้ากระเป๋าเงิน",
                        "contract_closed": "ปิดสัญญาแล้ว",
                        "card_block": "บัตรถูกระงับ",
                        "card_freeze": "อายัดบัตรชั่วคราวแล้ว",
                        "card_unfreeze": "ยกเลิกการอายัดบัตรแล้ว",
                        "card_paid": "การออกบัตรธนาคาร"
                    },
                    "category": {
                        "deposit": "เติมเงิน",
                        "card_withdraw": "โอนเงิน",
                        "charge": "การซื้อสินค้า",
                        "charge_failed": "การซื้อสินค้า",
                        "other": "อื่น ๆ"
                    },
                    "status": {
                        "charge_failed": {
                            "limit": {
                                "onetime": "ไม่สำเร็จ (เกินวงเงินต่อรายการ)",
                                "daily": "ไม่สำเร็จ (เกินวงเงินรายวัน)",
                                "monthly": "ไม่สำเร็จ (เกินวงเงินรายเดือน)"
                            },
                            "failed": "ไม่สำเร็จ"
                        },
                        "completed": "เสร็จสมบูรณ์"
                    }
                }
            },
            "confirm": {
                "title": "คุณแน่ใจหรือไม่ว่าต้องการปิดหน้าจอนี้",
                "message": "การดำเนินการนี้จะยกเลิกการเปลี่ยนแปลงทั้งหมดของคุณ"
            },
            "enroll": {
                "poweredBy": "สร้างบน TON ขับเคลื่อนโดย Holders",
                "description_1": "มีเพียงคุณที่จัดการสัญญาอัจฉริยะได้",
                "description_2": "ไม่มีใครเข้าถึงเงินของคุณได้นอกจากคุณ",
                "description_3": "คุณเป็นเจ้าของเงินอย่างแท้จริง",
                "moreInfo": "ข้อมูลเพิ่มเติมเกี่ยวกับ Holders",
                "buttonSub": "การยืนยันตัวตน KYC และออกบัตรใช้เวลาประมาณ 5 นาที",
                "failed": {
                    "title": "อนุมัติสิทธิ์ไม่สำเร็จ",
                    "noAppData": "ไม่มีข้อมูลแอป",
                    "noDomainKey": "ไม่มีคีย์โดเมน",
                    "createDomainKey": "ขณะสร้างคีย์โดเมน",
                    "fetchToken": "ขณะดึงโทเคน",
                    "createSignature": "ขณะสร้างลายเซ็น"
                },
                "ledger": {
                    "confirmTitle": "ดำเนินการต่อด้วย Ledger",
                    "confirmMessage": "ลงนามอนุมัติสิทธิ์และยืนยันที่อยู่กระเป๋าเงิน"
                }
            },
            "otpBanner": {
                "title": "คำขอชำระเงินใหม่",
                "accept": "ยอมรับ",
                "decline": "ปฏิเสธ",
                "expired": "หมดอายุแล้ว"
            },
            "banner": {
                "fewMore": "เหลืออีกเพียงไม่กี่ขั้นตอน",
                "ready": "ยืนยันเรียบร้อยแล้ว บัตรของคุณพร้อมใช้งานแล้ว!",
                "readyAction": "รับเลย",
                "emailAction": "ยืนยันอีเมลของคุณ",
                "kycAction": "ยืนยันตัวตน",
                "failedAction": "ยืนยันไม่สำเร็จ",
                "dogsTitle": "รองรับ DOGS แล้ว",
                "dogsSubtitle": "เติมเงินเข้าบัตรด้วย DOGS ได้ง่าย ๆ"
            },
            "dogsbanner": {
                "subtitle": "ปรับแต่งบัตรด้วย DOGS และใช้จ่ายได้ทั่วโลกพร้อมฟีเจอร์พิเศษ",
                "action": "ปรับแต่งบัตร"
            },
            "transaction": {
                "type": {
                    "cardReady": "เปิดใช้งานบัตรแล้ว",
                    "accountReady": "เปิดใช้งานบัญชีแล้ว",
                    "deposit": "เติมเงินเข้าบัญชี",
                    "prepaidTopUp": "เติมเงินเข้าบัตรเติมเงิน",
                    "payment": "ชำระเงิน",
                    "decline": "ปฏิเสธ",
                    "refund": "คืนเงิน",
                    "limitsChanging": "กำลังเปลี่ยนวงเงิน",
                    "limitsChanged": "เปลี่ยนวงเงินแล้ว",
                    "cardWithdraw": "โอนเข้ากระเป๋าเงิน",
                    "contractClosed": "ปิดสัญญาแล้ว",
                    "cardBlock": "บัตรถูกระงับ",
                    "cardFreeze": "อายัดบัตรชั่วคราวแล้ว",
                    "cardUnfreeze": "ยกเลิกการอายัดบัตรแล้ว",
                    "cardPaid": "การออกบัตรธนาคาร",
                    "unknown": "ไม่ทราบ"
                },
                "rejectReason": {
                    "approve": "ไม่มีข้อมูล",
                    "generic": "ดูเหมือนจะมีปัญหา โปรดลองอีกครั้ง หากยังพบข้อผิดพลาด โปรดติดต่อฝ่ายบริการลูกค้า",
                    "fraud_or_ban": "ดูเหมือนจะมีปัญหา โปรดลองอีกครั้ง หากยังพบข้อผิดพลาด โปรดติดต่อฝ่ายบริการลูกค้า",
                    "not_able_to_trace_back_to_original_transaction": "ดูเหมือนจะมีปัญหา โปรดลองอีกครั้ง หากยังพบข้อผิดพลาด โปรดติดต่อฝ่ายบริการลูกค้า",
                    "do_not_honour": "เราไม่สามารถทำรายการให้ร้านค้านี้ได้",
                    "card_not_effective": "รายการถูกปฏิเสธเนื่องจากบัตรถูกระงับอยู่ โปรดยกเลิกการระงับบัตรผ่านแอปมือถือหรือติดต่อฝ่ายบริการลูกค้า",
                    "expired_card": "บัตรของคุณหมดอายุแล้ว โปรดสั่งบัตรใหม่ผ่านแอปมือถือ",
                    "incorrect_pin": "ดูเหมือนว่า PIN มีปัญหา โปรดตรวจสอบข้อมูลแล้วลองอีกครั้ง หากยังมีปัญหา โปรดติดต่อฝ่ายบริการลูกค้า",
                    "cvc2_or_cvv2_incorrect": "CVV ไม่ถูกต้อง โปรดตรวจสอบรหัสสามหลักหลังบัตรแล้วลองอีกครั้ง",
                    "incorrect_expiry_date": "วันหมดอายุไม่ถูกต้อง โปรดตรวจสอบวันหมดอายุบนบัตรหรือในแอปมือถือแล้วลองอีกครั้ง",
                    "invalid_card_number": "หมายเลขบัตรไม่ถูกต้อง โปรดตรวจสอบหมายเลขบนบัตรหรือในแอปมือถือแล้วลองอีกครั้ง",
                    "blocked_merchant_country_code": "บัตรของคุณใช้ทำรายการในประเทศนี้ไม่ได้",
                    "insufficient_funds": "เงินในบัญชีไม่พอทำรายการนี้ โปรดเติมเงินเข้าบัญชีแล้วลองอีกครั้ง",
                    "exceeds_contactless_payments_daily_limit": "รายการถูกปฏิเสธเนื่องจากเกินวงเงินใช้จ่ายรายวัน โปรดติดต่อฝ่ายบริการลูกค้าหรือลองอีกครั้งพรุ่งนี้",
                    "exceeds_contactless_payments_monthly_limit": "รายการถูกปฏิเสธเนื่องจากเกินวงเงินใช้จ่ายรายเดือน โปรดติดต่อฝ่ายบริการลูกค้าหรือลองอีกครั้งภายหลัง",
                    "exceeds_contactless_payments_transaction_limit": "รายการถูกปฏิเสธเนื่องจากเกินวงเงินสูงสุดต่อรายการ โปรดติดต่อฝ่ายบริการลูกค้า",
                    "exceeds_contactless_payments_weekly_limit": "รายการถูกปฏิเสธเนื่องจากเกินวงเงินใช้จ่ายรายสัปดาห์ โปรดติดต่อฝ่ายบริการลูกค้าหรือลองอีกครั้งภายหลัง",
                    "exceeds_daily_overall_limit": "รายการถูกปฏิเสธเนื่องจากเกินวงเงินใช้จ่ายผ่านบัตรรายวัน โปรดติดต่อฝ่ายบริการลูกค้าหรือลองอีกครั้งพรุ่งนี้",
                    "exceeds_internet_purchase_payments_daily_limit": "รายการถูกปฏิเสธเนื่องจากเกินวงเงินทำรายการออนไลน์รายวัน โปรดติดต่อฝ่ายบริการลูกค้าหรือลองอีกครั้งพรุ่งนี้",
                    "exceeds_internet_purchase_payments_monthly_limit": "รายการถูกปฏิเสธเนื่องจากเกินวงเงินทำรายการออนไลน์รายเดือน โปรดติดต่อฝ่ายบริการลูกค้าหรือลองอีกครั้งภายหลัง",
                    "exceeds_internet_purchase_payments_transaction_limit": "รายการถูกปฏิเสธเนื่องจากเกินวงเงินสูงสุดต่อรายการ โปรดติดต่อฝ่ายบริการลูกค้า",
                    "exceeds_internet_purchase_payments_weekly_limit": "รายการถูกปฏิเสธเนื่องจากเกินวงเงินทำรายการออนไลน์รายสัปดาห์ โปรดติดต่อฝ่ายบริการลูกค้าหรือลองอีกครั้งภายหลัง",
                    "exceeds_monthly_overall_limit": "รายการถูกปฏิเสธเนื่องจากเกินวงเงินใช้จ่ายผ่านบัตรรายเดือน โปรดติดต่อฝ่ายบริการลูกค้าหรือลองอีกครั้งภายหลัง",
                    "exceeds_purchases_daily_limit": "รายการถูกปฏิเสธเนื่องจากเกินวงเงินใช้จ่ายผ่านบัตรรายวัน โปรดติดต่อฝ่ายบริการลูกค้าหรือลองอีกครั้งพรุ่งนี้",
                    "exceeds_purchases_monthly_limit": "รายการถูกปฏิเสธเนื่องจากเกินวงเงินใช้จ่ายผ่านบัตรรายเดือน โปรดติดต่อฝ่ายบริการลูกค้าหรือลองอีกครั้งภายหลัง",
                    "exceeds_purchases_transaction_limit": "รายการถูกปฏิเสธเนื่องจากเกินวงเงินสูงสุดต่อรายการ โปรดติดต่อฝ่ายบริการลูกค้า",
                    "exceeds_purchases_weekly_limit": "รายการถูกปฏิเสธเนื่องจากเกินวงเงินใช้จ่ายผ่านบัตรรายสัปดาห์ โปรดติดต่อฝ่ายบริการลูกค้าหรือลองอีกครั้งภายหลัง",
                    "exceeds_settlement_risk_limit": "ธุรกรรมถูกปฏิเสธเพราะยอดเกินวงเงินสูงสุดต่อธุรกรรม โปรดติดต่อฝ่ายช่วยเหลือ",
                    "exceeds_weekly_overall_limit": "รายการถูกปฏิเสธเนื่องจากเกินวงเงินใช้จ่ายผ่านบัตรรายสัปดาห์ โปรดติดต่อฝ่ายบริการลูกค้าหรือลองอีกครั้งภายหลัง",
                    "exceeds_withdrawal_amount_limit": "รายการถูกปฏิเสธเนื่องจากเกินวงเงินถอนเงินสดผ่านบัตร โปรดติดต่อฝ่ายบริการลูกค้า",
                    "exceeds_withdrawal_maximum_limit": "รายการถูกปฏิเสธเนื่องจากเกินวงเงินถอนเงินสดผ่านบัตร โปรดติดต่อฝ่ายบริการลูกค้า",
                    "exceeds_withdrawal_minimum_limit": "ยอดเงินในธุรกรรมไม่ถูกต้อง",
                    "exceeds_withdrawals_daily_limit": "รายการถูกปฏิเสธเนื่องจากเกินวงเงินถอนเงินสดผ่านบัตรรายวัน โปรดติดต่อฝ่ายบริการลูกค้าหรือลองอีกครั้งพรุ่งนี้",
                    "exceeds_withdrawals_monthly_limit": "รายการถูกปฏิเสธเนื่องจากเกินวงเงินถอนเงินสดผ่านบัตรรายเดือน โปรดติดต่อฝ่ายบริการลูกค้าหรือลองอีกครั้งภายหลัง",
                    "exceeds_withdrawals_transaction_limit": "ธุรกรรมถูกปฏิเสธเพราะยอดเกินวงเงินถอนเงินสดของบัตร โปรดติดต่อฝ่ายช่วยเหลือหรือลองอีกครั้งพรุ่งนี้",
                    "exceeds_withdrawals_weekly_limit": "รายการถูกปฏิเสธเนื่องจากเกินวงเงินถอนเงินสดผ่านบัตรรายสัปดาห์ โปรดติดต่อฝ่ายบริการลูกค้าหรือลองอีกครั้งภายหลัง",
                    "transaction_not_permitted_to_card_holder": "ไม่รองรับรายการประเภทนี้ โปรดติดต่อร้านค้า",
                    "blocked_merchant_category_code": "เราไม่สามารถทำรายการให้ร้านค้านี้ได้",
                    "blocked_merchant_id": "เราไม่สามารถทำรายการให้ร้านค้านี้ได้",
                    "blocked_merchant_name": "เราไม่สามารถทำรายการให้ร้านค้านี้ได้",
                    "blocked_terminal_id": "ดูเหมือนจะมีปัญหา โปรดลองอีกครั้ง หากยังพบข้อผิดพลาด โปรดติดต่อฝ่ายบริการลูกค้า",
                    "no_card_record": "ดูเหมือนจะมีปัญหา โปรดลองอีกครั้ง หากยังพบข้อผิดพลาด โปรดติดต่อฝ่ายบริการลูกค้า",
                    "suspected_fraud": "ดูเหมือนจะมีปัญหา โปรดลองอีกครั้ง หากยังพบข้อผิดพลาด โปรดติดต่อฝ่ายบริการลูกค้า",
                    "token_not_effective": "ดูเหมือนจะมีปัญหา โปรดลองอีกครั้ง หากยังพบข้อผิดพลาด โปรดติดต่อฝ่ายบริการลูกค้า",
                    "client_system_malfunction": "ดูเหมือนจะมีปัญหา โปรดลองอีกครั้ง หากยังพบข้อผิดพลาด โปรดติดต่อฝ่ายบริการลูกค้า",
                    "system_malfunction": "ดูเหมือนจะมีปัญหา โปรดลองอีกครั้ง หากยังพบข้อผิดพลาด โปรดติดต่อฝ่ายบริการลูกค้า",
                    "contactless_payments_switched_off": "รายการถูกปฏิเสธเนื่องจากบัตรของคุณปิดใช้งานการชำระเงินแบบไร้สัมผัสอยู่ โปรดติดต่อฝ่ายบริการลูกค้า",
                    "internet_purchase_payments_switched_off": "รายการถูกปฏิเสธเนื่องจากบัตรของคุณปิดใช้งานการซื้อสินค้าออนไลน์อยู่ โปรดติดต่อฝ่ายบริการลูกค้า",
                    "withdrawals_switched_off": "รายการถูกปฏิเสธเนื่องจากบัตรของคุณปิดใช้งานการถอนเงินสดอยู่ โปรดติดต่อฝ่ายบริการลูกค้า",
                    "purchases_switched_off": "รายการถูกปฏิเสธเนื่องจากบัตรของคุณปิดใช้งานการซื้อสินค้าอยู่ โปรดติดต่อฝ่ายบริการลูกค้า",
                    "advice_acknowledged_no_financial_liability_accepted": "เราไม่สามารถทำรายการให้ร้านค้านี้ได้",
                    "merchant_without_3ds": "เราไม่สามารถทำรายการให้ร้านค้านี้ได้"
                },
                "to": {
                    "single": "ถึง",
                    "prepaidCard": "เข้าบัตรเติมเงิน",
                    "wallet": "เข้ากระเป๋าเงิน",
                    "account": "เข้าบัญชี"
                },
                "from": {
                    "single": "จาก",
                    "prepaidCard": "จากบัตรเติมเงิน",
                    "wallet": "จากกระเป๋าเงิน",
                    "account": "จากบัญชี"
                },
                "category": {
                    "transfers": "รายการถอนเงิน",
                    "purchase": "ซื้อสินค้า",
                    "cash": "รายการถอนเงินสด",
                    "other": "อื่น ๆ",
                    "deposit": "รายการเติมเงิน"
                },
                "status": {
                    "failed": "ไม่สำเร็จ",
                    "overOnetimeFailed": "ไม่สำเร็จ (เกินวงเงินต่อรายการ)",
                    "overDailyFailed": "ไม่สำเร็จ (เกินวงเงินรายวัน)",
                    "overMonthlyFailed": "ไม่สำเร็จ (เกินวงเงินรายเดือน)",
                    "complete": "เสร็จสมบูรณ์"
                },
                "statsBlock": {
                    "title": "ธุรกรรมทั้งหมด",
                    "description": "รายจ่ายเดือน{{month}}",
                    "spent": "ใช้ไปแล้ว",
                    "in": "ในเดือน{{month}}"
                },
                "list": {
                    "emptyText": "ยังไม่มีธุรกรรม"
                },
                "single": {
                    "report": "แจ้งปัญหา"
                },
                "pendingPopover": {
                    "title": "ธุรกรรมรอดำเนินการ",
                    "cancelButtonText": "แสดงรายละเอียดธุรกรรม",
                    "text": "กำลังตรวจสอบบนบล็อกเชน อาจใช้เวลาสองสามนาที"
                }
            },
            "noDirectDeposit": {
                "warningTitle": "ไม่รองรับการฝากโดยตรง",
                "alertTitle": "เราอัปเดตสัญญาแล้ว",
                "alertDescription": "โปรดสร้างบัญชีใหม่แล้วย้ายเงินและบัตรทั้งหมดไปยังบัญชีนั้น บัญชีใหม่ปลอดภัยกว่าและรองรับการฝากโดยตรง",
                "buttonTitle": "สร้างบัญชีใหม่"
            },
            "dogsInvite": {
                "title": "เริ่มใช้บัตร DOGS ของคุณ",
                "subtitle": "เปิดบัตร DOGS และเติมเงินด้วย DOGS ได้โดยตรงที่นี่ ตั้งค่าได้รวดเร็ว เติมเงินง่าย จบในที่เดียว"
            }
        }
    },
    "welcome": {
        "title": "Tonhub",
        "titleDev": "กระเป๋าเงิน Ton Sandbox",
        "subtitle": "กระเป๋าเงิน TON ที่ใช้ง่ายและปลอดภัย",
        "subtitleDev": "กระเป๋าเงินสำหรับนักพัฒนา",
        "createWallet": "สร้างกระเป๋าเงินใหม่",
        "importWallet": "ฉันมีกระเป๋าเงินแล้ว",
        "slogan": "พบกับ Tonhub โฉมใหม่",
        "sloganDev": "นี่คือ Ton Sandbox",
        "slide_1": {
            "title": "มีการป้องกัน",
            "subtitle": "สัญญาอัจฉริยะที่เชื่อถือได้ ใช้ Touch ID หรือ Face ID ร่วมกับรหัสปลดล็อก และทำธุรกรรมทั้งหมดบนบล็อกเชนแบบกระจายศูนย์"
        },
        "slide_2": {
            "title": "พร้อมบัตรคริปโตสุดเท่",
            "subtitle": "สั่งบัตรเลย โอนเงินภายในระบบและซื้อสินค้าได้ในไม่กี่นาที\nทั้งหมดนี้ด้วยบัตร Tonhub ที่ไม่เหมือนใคร"
        },
        "slide_3": {
            "title": "รวดเร็ว",
            "subtitle": "ด้วยสถาปัตยกรรมเฉพาะของ TON ธุรกรรมจึงเสร็จภายในไม่กี่วินาที"
        }
    },
    "legal": {
        "title": "ข้อมูลทางกฎหมาย",
        "subtitle": "ฉันได้อ่านและยอมรับ",
        "create": "สร้างข้อมูลสำรอง",
        "createSubtitle": "เก็บวลีกู้คืนไว้ในที่ปลอดภัยและอย่าเปิดเผยให้ใครทราบ หากอุปกรณ์สูญหาย คุณจะเข้าถึงกระเป๋าเงินได้ด้วยวลีนี้เท่านั้น",
        "privacyPolicy": "นโยบายความเป็นส่วนตัว",
        "termsOfService": "ข้อกำหนดการให้บริการ"
    },
    "create": {
        "addNew": "สร้างกระเป๋าเงินใหม่",
        "inProgress": "กำลังสร้าง...",
        "backupTitle": "วลีกู้คืนของคุณ",
        "backupSubtitle": "จดคำทั้ง 24 คำนี้ตามลำดับที่แสดงอย่างเคร่งครัด แล้วเก็บไว้ในที่ลับ",
        "okSaved": "ตกลง ฉันเก็บไว้แล้ว",
        "copy": "คัดลอกไปยังคลิปบอร์ด"
    },
    "import": {
        "title": "ป้อนวลีกู้คืน",
        "subtitle": "กู้คืนการเข้าถึงกระเป๋าเงินด้วยคำลับ 24 คำที่คุณจดไว้ตอนสร้างกระเป๋าเงิน",
        "fullSeedPlaceholder": "ป้อนคำลับ 24 คำ",
        "fullSeedPaste": "หรือวางวลีกู้คืนทั้งหมดโดยเว้นวรรคระหว่างคำ"
    },
    "secure": {
        "title": "ปกป้องกระเป๋าเงินของคุณ",
        "titleUnprotected": "อุปกรณ์ของคุณไม่มีการป้องกัน",
        "subtitle": "การยืนยันตัวตนด้วยข้อมูลชีวมิติช่วยให้มั่นใจยิ่งขึ้นว่ามีเพียงคุณที่อนุมัติการโอนได้",
        "subtitleUnprotected": "ขอแนะนำอย่างยิ่งให้เปิดใช้รหัสปลดล็อกอุปกรณ์เพื่อปกป้องสินทรัพย์ของคุณ",
        "subtitleNoBiometrics": "ขอแนะนำอย่างยิ่งให้เปิดใช้การยืนยันตัวตนด้วยข้อมูลชีวมิติบนอุปกรณ์เพื่อปกป้องสินทรัพย์ของคุณ วิธีนี้ช่วยให้มั่นใจยิ่งขึ้นว่ามีเพียงคุณที่อนุมัติการโอนได้",
        "messageNoBiometrics": "ขอแนะนำอย่างยิ่งให้เปิดใช้การยืนยันตัวตนด้วยข้อมูลชีวมิติบนอุปกรณ์เพื่อปกป้องสินทรัพย์ของคุณ",
        "protectFaceID": "เปิดใช้ Face ID",
        "protectTouchID": "เปิดใช้ Touch ID",
        "protectBiometrics": "เปิดใช้ข้อมูลชีวมิติ",
        "protectPasscode": "เปิดใช้รหัสปลดล็อกอุปกรณ์",
        "upgradeTitle": "ต้องอัปเกรด",
        "upgradeMessage": "โปรดอนุญาตให้แอปเข้าถึงคีย์กระเป๋าเงินเพื่ออัปเกรด จะไม่มีการโอนเงินระหว่างการอัปเกรดนี้ โปรดตรวจสอบว่าคุณสำรองคีย์ไว้แล้ว",
        "allowUpgrade": "อนุญาตให้อัปเกรด",
        "backup": "สำรองคำลับ",
        "onLaterTitle": "ตั้งค่าภายหลัง",
        "onLaterMessage": "คุณตั้งค่าการป้องกันภายหลังได้ในเมนูการตั้งค่า",
        "onLaterButton": "ตั้งค่าภายหลัง",
        "onBiometricsError": "ยืนยันตัวตนด้วยข้อมูลชีวมิติไม่สำเร็จ",
        "lockAppWithAuth": "ยืนยันตัวตนเมื่อเข้าสู่แอป",
        "methodPasscode": "รหัสปลดล็อก",
        "passcodeSetupDescription": "PIN ช่วยป้องกันการเข้าถึงกระเป๋าเงินโดยไม่ได้รับอนุญาต"
    },
    "backup": {
        "title": "วลีกู้คืนของคุณ",
        "subtitle": "จดคำทั้ง 24 คำตามลำดับด้านล่าง แล้วเก็บไว้ในที่ลับและปลอดภัย"
    },
    "backupIntro": {
        "title": "สำรองข้อมูลกระเป๋าเงิน",
        "subtitle": "คุณแน่ใจหรือไม่ว่าได้เก็บคำลับทั้ง 24 คำไว้แล้ว",
        "saved": "ใช่ ฉันเก็บไว้แล้ว",
        "goToBackup": "ยัง ไปสำรองข้อมูล"
    },
    "errors": {
        "incorrectWords": {
            "title": "คำไม่ถูกต้อง",
            "message": "คุณป้อนคำลับไม่ถูกต้อง โปรดตรวจสอบให้ละเอียดแล้วลองอีกครั้ง"
        },
        "secureStorageError": {
            "title": "ที่จัดเก็บข้อมูลที่ปลอดภัยขัดข้อง",
            "message": "ขออภัย เราบันทึกข้อมูลไม่ได้"
        },
        "title": "อ๊ะ!",
        "invalidNumber": "ตัวเลขไม่ถูกต้อง โปรดตรวจสอบข้อมูลที่กรอกแล้วลองอีกครั้ง",
        "codeTooManyAttempts": "คุณลองหลายครั้งเกินไป โปรดลองอีกครั้งใน 15 นาที",
        "codeInvalid": "รหัสที่ป้อนไม่ถูกต้อง โปรดตรวจสอบรหัสแล้วลองอีกครั้ง",
        "unknown": "โฮ่ง! เกิดข้อผิดพลาดที่ไม่รู้จัก ไม่รู้จริง ๆ ว่าเกิดอะไรขึ้น ลองปิดแล้วเปิดใหม่ได้ไหม"
    },
    "confirm": {
        "logout": {
            "title": "คุณแน่ใจหรือไม่ว่าต้องการยกเลิกการเชื่อมต่อกระเป๋าเงินกับแอปนี้และลบข้อมูลทั้งหมดของคุณออกจากแอป",
            "selectedWalletMessage": "ระบบจะลบเฉพาะกระเป๋าเงินนี้ออกจากอุปกรณ์นี้ ก่อนยกเลิกการเชื่อมต่อ โปรดตรวจสอบว่าคุณเก็บวลีกู้คืนของกระเป๋าเงินนี้ไว้แล้ว",
            "message": "ระบบจะลบบัญชีทั้งหมดออกจากอุปกรณ์นี้ ก่อนดำเนินการต่อ โปรดตรวจสอบว่าคุณสำรองคำลับครบทั้ง 24 คำแล้ว"
        },
        "changeCurrency": "เปลี่ยนสกุลเงินหลักเป็น {{currency}}"
    },
    "neocrypto": {
        "buttonTitle": "ซื้อ",
        "alert": {
            "title": "ขั้นตอนการชำระเงิน",
            "message": "กรอกข้อมูลที่จำเป็น -> เลือกสกุลเงินดิจิทัล ระบุที่อยู่กระเป๋าเงินและยอดที่ต้องการซื้อ -> ไปที่หน้าชำระเงิน -> กรอกข้อมูลการเรียกเก็บเงินให้ถูกต้อง พันธมิตรของเราจะประมวลผลการชำระเงินด้วยบัตรเครดิตของคุณอย่างปลอดภัย -> ทำรายการซื้อให้เสร็จ ไม่ต้องมีบัญชี!"
        },
        "title": "ซื้อ GRAM ด้วยบัตรเครดิตในสกุล USD, EUR หรือ RUB",
        "description": "ระบบจะพาคุณไปยัง Neocrypto ผู้ให้บริการด้านการชำระเงิน ซึ่งเป็นแพลตฟอร์มแยกต่างหากของบุคคลที่สาม\n\nโปรดอ่านและยอมรับข้อกำหนดการให้บริการของ Neocrypto ก่อนใช้บริการ",
        "doNotShow": "ไม่ต้องแสดงอีกสำหรับ Neocrypto",
        "termsAndPrivacy": "ฉันได้อ่านและยอมรับ ",
        "confirm": {
            "title": "คุณแน่ใจหรือไม่ว่าต้องการปิดแบบฟอร์มนี้",
            "message": "การดำเนินการนี้จะยกเลิกการเปลี่ยนแปลงทั้งหมดของคุณ"
        }
    },
    "known": {
        "deposit": "ฝากเงิน",
        "depositOk": "รับฝากเงินแล้ว",
        "withdraw": "คำขอถอน {{coins}} GRAM",
        "withdrawAll": "ขอถอนเหรียญทั้งหมด",
        "withdrawLiquid": "ถอนเงิน",
        "withdrawCompleted": "ถอนเงินเสร็จแล้ว",
        "withdrawRequested": "ขอถอนเงินแล้ว",
        "upgrade": "อัปเกรดโค้ดเป็น {{hash}}",
        "upgradeOk": "อัปเกรดเสร็จแล้ว",
        "cashback": "รับโทเคนคืน",
        "tokenSent": "ส่งโทเคนแล้ว",
        "tokenReceived": "ได้รับโทเคนแล้ว",
        "holders": {
            "topUpTitle": "จำนวนเงินที่เติม",
            "accountTopUp": "เติม {{amount}} GRAM",
            "accountJettonTopUp": "เติมเงินเข้าบัญชี",
            "limitsChange": "เปลี่ยนวงเงิน",
            "limitsTitle": "วงเงิน",
            "limitsOneTime": "ต่อรายการ",
            "limitsDaily": "รายวัน",
            "limitsMonthly": "รายเดือน",
            "accountLimitsChange": "เปลี่ยนวงเงิน"
        }
    },
    "jetton": {
        "token": "โทเคน",
        "productButtonTitle": "โทเคน",
        "productButtonSubtitle": "{{jettonName}} และอีก {{count}} รายการ",
        "hidden": "โทเคนที่ซ่อนอยู่",
        "liquidPoolDescriptionDedust": "สภาพคล่องของ {{name0}}/{{name1}} บน DeDust DEX",
        "liquidPoolDescriptionStonFi": "สภาพคล่องของ {{name0}}/{{name1}} บน STON.fi DEX",
        "emptyBalance": "ไม่มียอดคงเหลือ",
        "jettonsNotFound": "ไม่พบโทเคน"
    },
    "connections": {
        "extensions": "ส่วนขยาย",
        "connections": "การเชื่อมต่อ"
    },
    "accounts": {
        "active": "ใช้งานอยู่",
        "noActive": "ไม่มีบัญชีที่ใช้งานอยู่",
        "disabled": "ซ่อนอยู่",
        "alertActive": "ตั้ง {{symbol}} เป็นใช้งานอยู่",
        "alertDisabled": "ซ่อน {{symbol}}",
        "description": "หากต้องการเปลี่ยนสถานะบัญชี ให้แตะปุ่มบัญชีบนหน้าหลักค้างไว้หรือแตะในเมนูนี้ ระบบจะเพิ่มบัญชีไปยังหน้าหลักหรือซ่อนบัญชี",
        "noAccounts": "คุณยังไม่มีบัญชี"
    },
    "spamFilter": {
        "minAmount": "จำนวน GRAM ขั้นต่ำ",
        "dontShowComments": "ไม่แสดงข้อความกำกับธุรกรรมสแปม",
        "minAmountDescription": "ธุรกรรมที่ต่ำกว่า {{amount}} GRAM จะถูกทำเครื่องหมายว่าเป็นสแปมโดยอัตโนมัติ",
        "applyConfig": "ใช้การตั้งค่าตัวกรองสแปมที่เลือก",
        "denyList": "กรองสแปมด้วยตนเอง",
        "denyListEmpty": "ไม่มีที่อยู่ที่ถูกบล็อก",
        "unblockConfirm": "เลิกบล็อกที่อยู่",
        "blockConfirm": "ทำเครื่องหมายที่อยู่ว่าเป็นสแปม",
        "description": "หากต้องการบล็อกที่อยู่ด้วยตนเอง ให้เปิดเมนูธุรกรรมหรือที่อยู่ แล้วเลือก “ทำเครื่องหมายที่อยู่ว่าเป็นสแปม”"
    },
    "security": {
        "title": "ความปลอดภัย",
        "passcodeSettings": {
            "setupTitle": "ตั้ง PIN",
            "confirmTitle": "ยืนยัน PIN",
            "changeTitle": "เปลี่ยน PIN",
            "resetTitle": "รีเซ็ต PIN",
            "resetDescription": "หากลืม PIN คุณรีเซ็ตได้โดยป้อนคำลับ 24 คำที่จดไว้ตอนสร้างกระเป๋าเงิน",
            "resetAction": "รีเซ็ต",
            "error": "PIN ไม่ถูกต้อง",
            "tryAgain": "ลองอีกครั้ง",
            "success": "ตั้ง PIN แล้ว",
            "enterNew": "สร้าง PIN",
            "confirmNew": "ยืนยัน PIN ใหม่",
            "enterCurrent": "ป้อน PIN ของคุณ",
            "enterPrevious": "ป้อน PIN ปัจจุบัน",
            "enterNewDescription": "การตั้ง PIN ช่วยเพิ่มความปลอดภัยอีกชั้นเมื่อใช้งานแอป",
            "changeLength": "ใช้ PIN {{length}} หลัก",
            "forgotPasscode": "ลืม PIN ใช่ไหม",
            "logoutAndReset": "ออกจากระบบและล้างข้อมูลกระเป๋าเงินทั้งหมดในเครื่อง"
        },
        "auth": {
            "biometricsPermissionCheck": {
                "title": "ต้องได้รับอนุญาต",
                "message": "โปรดอนุญาตให้แอปใช้ข้อมูลชีวมิติเพื่อยืนยันตัวตน",
                "openSettings": "เปิดการตั้งค่า",
                "authenticate": "ยืนยันตัวตนด้วยรหัสปลดล็อก"
            },
            "biometricsSetupAgain": {
                "title": "ตรวจพบข้อมูลชีวมิติใหม่",
                "message": "โปรดตั้งค่าข้อมูลชีวมิติอีกครั้งในการตั้งค่าความปลอดภัย",
                "setup": "ตั้งค่า",
                "authenticate": "ดำเนินการต่อด้วยรหัสปลดล็อก"
            },
            "biometricsReenable": {
                "title": "เปิดใช้ข้อมูลชีวมิติอีกครั้งไหม",
                "message": "ข้อมูลชีวมิติในอุปกรณ์เปลี่ยนไป ระบบจึงปิดการยืนยันตัวตนด้วยข้อมูลชีวมิติ คุณเปิดใช้อีกครั้งได้ตอนนี้",
                "enable": "เปิดใช้",
                "notNow": "ไว้ก่อน"
            },
            "biometricsCooldown": {
                "title": "พักการใช้ข้อมูลชีวมิติชั่วคราว",
                "message": "โปรดลองอีกครั้งภายหลัง หรือล็อกอุปกรณ์แล้วปลดล็อกอีกครั้งด้วยรหัสปลดล็อกอุปกรณ์เพื่อเปิดใช้ข้อมูลชีวมิติ"
            },
            "biometricsCorrupted": {
                "title": "ใช้ข้อมูลชีวมิติไม่ได้และยังไม่ได้ตั้ง PIN",
                "message": "ก่อนแตะ “กู้คืน” โปรดตรวจสอบว่าคุณมีคำลับครบทั้ง 24 คำ เมื่อแตะ “กู้คืน” คุณจะออกจากระบบและข้อมูลกระเป๋าเงินในอุปกรณ์นี้จะถูกลบ ใช้คำเหล่านั้นเพื่อกู้คืนกระเป๋าเงิน",
                "messageLogout": "เมื่อแตะ “ออกจากระบบ” กระเป๋าเงินทั้งหมดจะถูกลบออกจากอุปกรณ์นี้ โปรดตรวจสอบก่อนว่าคุณกู้คืนกระเป๋าเงินทั้งหมดได้",
                "logout": "ออกจากระบบ",
                "restore": "กู้คืน"
            },
            "canceled": {
                "title": "ยกเลิกแล้ว",
                "message": "การยืนยันตัวตนถูกยกเลิก โปรดลองอีกครั้ง"
            }
        }
    },
    "report": {
        "title": "รายงาน",
        "scam": "หลอกลวง",
        "bug": "ข้อบกพร่อง",
        "spam": "สแปม",
        "offense": "เนื้อหาไม่เหมาะสม",
        "posted": "ส่งรายงานแล้ว",
        "error": "ส่งรายงานไม่สำเร็จ",
        "message": "ข้อความ (จำเป็น)",
        "reason": "เหตุผลที่รายงาน"
    },
    "review": {
        "title": "รีวิวส่วนขยาย",
        "rating": "คะแนน",
        "review": "รีวิว (ไม่บังคับ)",
        "heading": "หัวข้อ",
        "error": "โพสต์รีวิวไม่สำเร็จ",
        "posted": "ขอบคุณสำหรับความคิดเห็น!",
        "postedDescription": "รีวิวของคุณจะเผยแพร่หลังผ่านการตรวจสอบ"
    },
    "deleteAccount": {
        "title": "คุณแน่ใจหรือไม่ว่าต้องการลบบัญชีของคุณ",
        "action": "ลบบัญชีและข้อมูลทั้งหมด",
        "logOutAndDelete": "ออกจากระบบและลบข้อมูลทั้งหมด",
        "description": "ระบบจะลบข้อมูลทั้งหมดและกระเป๋าเงินที่เลือกออกจากอุปกรณ์นี้ รวมทั้งลบบัญชีของคุณบนบล็อกเชน\nคุณต้องโอนเหรียญ GRAM ทั้งหมดไปยังกระเป๋าเงินอื่น ก่อนดำเนินการต่อ โปรดตรวจสอบว่าบัญชีของคุณมียอดมากกว่า {{amount}} GRAM เพื่อให้ทำธุรกรรมได้สำเร็จ",
        "complete": "ลบบัญชีเสร็จแล้ว",
        "error": {
            "hasNfts": "มี NFT ในกระเป๋าเงินของคุณ หากต้องการลบบัญชี โปรดส่งไปยังกระเป๋าเงินอื่น",
            "fetchingNfts": "ตรวจสอบไม่ได้ว่ามี NFT ในกระเป๋าเงินหรือไม่ ก่อนลบบัญชี โปรดตรวจสอบให้แน่ใจว่าไม่มี NFT อยู่ในกระเป๋าเงิน",
            "hasUSDTBalanceTitle": "คุณมียอด USDT ในกระเป๋าเงิน",
            "hasUSDTBalanceMessage": "หากต้องการลบบัญชี โปรดส่ง USDT ไปยังกระเป๋าเงินอื่น"
        },
        "confirm": {
            "selectedWalletTitle": "ลบกระเป๋าเงินที่เลือกหรือไม่",
            "selectedWalletMessage": "ระบบจะลบเฉพาะกระเป๋าเงินนี้ออกจากแอป และโอน GRAM ทั้งหมดในกระเป๋าเงินนี้ไปยังที่อยู่ที่คุณระบุ\nโปรดตรวจสอบที่อยู่ผู้รับให้ละเอียดก่อนดำเนินการต่อ ธุรกรรมนี้มีค่าธรรมเนียมบล็อกเชนตามอัตรามาตรฐาน",
            "title": "คุณแน่ใจหรือไม่ว่าต้องการลบบัญชีและข้อมูลทั้งหมดออกจากแอปนี้",
            "message": "ระบบจะลบบัญชีและข้อมูลทั้งหมดออกจากแอปนี้ และโอนเหรียญ GRAM ทั้งหมดไปยังที่อยู่กระเป๋าเงินที่คุณระบุ\nโปรดตรวจสอบที่อยู่ผู้รับให้ละเอียดก่อนดำเนินการต่อ ธุรกรรมนี้มีค่าธรรมเนียมบล็อกเชนตามอัตรามาตรฐาน"
        },
        "checkRecipient": "ตรวจสอบผู้รับ",
        "checkRecipientDescription": "หากต้องการปิดใช้งานบัญชี คุณต้องโอนเงินทั้งหมดไปยังกระเป๋าเงินอื่น (ที่อยู่ผู้รับ) โปรดตรวจสอบที่อยู่อย่างละเอียดก่อนดำเนินการต่อ"
    },
    "logout": {
        "title": "คุณแน่ใจหรือไม่ว่าต้องการออกจากระบบ {{name}}",
        "logoutDescription": "การเข้าถึงกระเป๋าเงินจะถูกปิด คุณเก็บวลีกู้คืนไว้แล้วหรือยัง"
    },
    "contacts": {
        "title": "ผู้ติดต่อ",
        "contact": "ผู้ติดต่อ",
        "unknown": "ไม่ทราบ",
        "contacts": "ผู้ติดต่อของฉัน",
        "name": "ชื่อ",
        "lastName": "นามสกุล",
        "company": "บริษัท",
        "add": "เพิ่มผู้ติดต่อ",
        "edit": "แก้ไข",
        "save": "บันทึก",
        "notes": "หมายเหตุ",
        "alert": {
            "name": "ชื่อไม่ถูกต้อง",
            "nameDescription": "ต้องระบุชื่อผู้ติดต่อและมีความยาวไม่เกิน 126 อักขระ",
            "notes": "ช่องข้อมูลไม่ถูกต้อง",
            "notesDescription": "ข้อมูลผู้ติดต่อแต่ละช่องต้องไม่เกิน 280 อักขระ"
        },
        "delete": "ลบผู้ติดต่อ",
        "empty": "ยังไม่มีผู้ติดต่อ",
        "description": "เพิ่มที่อยู่ในรายชื่อผู้ติดต่อได้โดยแตะธุรกรรมหรือที่อยู่ค้างไว้ ใช้ปุ่ม “เพิ่มผู้ติดต่อ” เมื่อมีปุ่มนี้ หรือเลือกที่อยู่จากธุรกรรมล่าสุดด้านล่าง",
        "contactAddress": "ที่อยู่ผู้ติดต่อ",
        "search": "ชื่อหรือที่อยู่กระเป๋าเงิน",
        "new": "ผู้ติดต่อใหม่"
    },
    "currency": {
        "USD": "ดอลลาร์สหรัฐ",
        "EUR": "ยูโร",
        "RUB": "รูเบิลรัสเซีย",
        "GBP": "ปอนด์อังกฤษ",
        "CHF": "ฟรังก์สวิส",
        "CNY": "หยวนจีน",
        "KRW": "วอนเกาหลีใต้",
        "IDR": "รูเปียห์อินโดนีเซีย",
        "INR": "รูปีอินเดีย",
        "JPY": "เยนญี่ปุ่น"
    },
    "txActions": {
        "addressShare": "แชร์ที่อยู่",
        "addressContact": "เพิ่มที่อยู่ในรายชื่อผู้ติดต่อ",
        "addressContactEdit": "แก้ไขผู้ติดต่อ",
        "addressMarkSpam": "ทำเครื่องหมายที่อยู่ว่าเป็นสแปม",
        "viewInExplorer": "ดูในตัวสำรวจบล็อกเชน",
        "txShare": "แชร์ธุรกรรม",
        "txRepeat": "ทำธุรกรรมซ้ำ",
        "view": "ดูใน Tonviewer",
        "share": {
            "address": "ที่อยู่ TON",
            "transaction": "ธุรกรรม TON"
        }
    },
    "hardwareWallet": {
        "ledger": "Ledger",
        "title": "เชื่อมต่อ Ledger",
        "description": "กระเป๋าเงินฮาร์ดแวร์ Ledger ของคุณ",
        "installationIOS": "ปลดล็อก Ledger เชื่อมต่อกับสมาร์ทโฟนผ่าน Bluetooth แล้วอนุญาตให้ Tonhub เข้าถึง",
        "installationAndroid": "ปลดล็อก Ledger เชื่อมต่อกับสมาร์ทโฟนผ่าน Bluetooth หรือสาย USB แล้วอนุญาตให้ Tonhub เข้าถึง",
        "installationGuide": "คู่มือเชื่อมต่อ Ledger กับ TON",
        "connectionDescriptionAndroid": "เชื่อมต่อ Ledger ผ่าน USB หรือ Bluetooth",
        "connectionDescriptionIOS": "เชื่อมต่อ Ledger ผ่าน Bluetooth",
        "connectionHIDDescription_1": "1. เปิดเครื่อง Ledger และปลดล็อก",
        "connectionHIDDescription_2": "2. แตะ “ดำเนินการต่อ”",
        "openTheAppDescription": "เปิดแอป TON บน Ledger",
        "unlockLedgerDescription": "ปลดล็อก Ledger",
        "chooseAccountDescription": "เลือกบัญชีที่ต้องการใช้",
        "bluetoothScanDescription_1": "1. เปิดเครื่อง Ledger และปลดล็อก",
        "bluetoothScanDescription_2": "2. ตรวจสอบว่าเปิด Bluetooth แล้ว",
        "bluetoothScanDescription_3": "3. แตะ “สแกน” เพื่อค้นหาอุปกรณ์ที่พร้อมใช้งาน แล้วเลือก Ledger Nano X ที่ต้องการ",
        "bluetoothScanDescription_3_and": "3. แตะ “สแกน” เพื่อค้นหาอุปกรณ์ที่พร้อมใช้งาน (เราต้องเข้าถึงข้อมูลตำแหน่งอุปกรณ์และได้รับอนุญาตให้ค้นหาอุปกรณ์ใกล้เคียง)",
        "bluetoothScanDescription_4_and": "4. จากนั้นเลือก Ledger Nano X ที่ต้องการ",
        "openAppVerifyAddress": "ตรวจสอบที่อยู่บัญชีที่เลือก แล้วยืนยันที่อยู่ด้วยแอป TON บน Ledger เมื่อระบบแจ้ง",
        "devices": "อุปกรณ์ของคุณ",
        "connection": "การเชื่อมต่อ",
        "actions": {
            "connect": "เชื่อมต่อ Ledger",
            "selectAccount": "เลือกบัญชี",
            "account": "บัญชี #{{account}}",
            "loadAddress": "ตรวจสอบที่อยู่",
            "connectHid": "เชื่อมต่อ Ledger ผ่าน USB",
            "connectBluetooth": "เชื่อมต่อ Ledger ผ่าน Bluetooth",
            "scanBluetooth": "สแกนอีกครั้ง",
            "confirmOnLedger": "ตรวจสอบบน Ledger",
            "sending": "รอธุรกรรม",
            "sent": "ส่งธุรกรรมแล้ว",
            "mainAddress": "ที่อยู่หลัก",
            "givePermissions": "ให้สิทธิ์"
        },
        "confirm": {
            "add": "คุณแน่ใจหรือไม่ว่าต้องการเพิ่มแอปนี้",
            "remove": "คุณแน่ใจหรือไม่ว่าต้องการนำแอปนี้ออก"
        },
        "errors": {
            "bleTitle": "Bluetooth ขัดข้อง",
            "noDevice": "ไม่พบอุปกรณ์",
            "appNotOpen": "ไม่ได้เปิดแอป TON บน Ledger",
            "openApp": "โปรดเปิดแอป TON บน Ledger",
            "turnOnBluetooth": "โปรดเปิด Bluetooth แล้วลองอีกครั้ง",
            "lostConnection": "การเชื่อมต่อกับ Ledger หลุด",
            "transactionNotFound": "ไม่พบธุรกรรม",
            "transactionRejected": "ธุรกรรมถูกปฏิเสธ",
            "transferFailed": "โอนไม่สำเร็จ",
            "permissions": "โปรดอนุญาตให้เข้าถึง Bluetooth และตำแหน่ง",
            "unknown": "ข้อผิดพลาดที่ไม่ทราบสาเหตุ",
            "reboot": "โปรดรีสตาร์ตอุปกรณ์แล้วลองอีกครั้ง",
            "turnOnLocation": "โปรดเปิดบริการตำแหน่งแล้วลองอีกครั้ง จำเป็นต้องใช้บริการนี้เพื่อค้นหาอุปกรณ์ใกล้เคียง",
            "locationServicesUnauthorized": "ไม่ได้รับสิทธิ์ใช้บริการตำแหน่ง",
            "bluetoothScanFailed": "สแกน Bluetooth ไม่สำเร็จ",
            "unsafeTransfer": "โปรดอนุญาตให้ลงนามแบบไม่แสดงรายละเอียดในแอป TON Ledger",
            "userCanceled": "ปฏิเสธบน Ledger แล้ว",
            "updateApp": "โปรดอัปเดตแอป TON ใน Ledger Live เป็นเวอร์ชันล่าสุด",
            "permissionsIos": "โปรดอนุญาตให้เข้าถึง Bluetooth"
        },
        "moreAbout": "ข้อมูลเพิ่มเติมเกี่ยวกับ Ledger",
        "verifyAddress": {
            "title": "ยืนยันที่อยู่บน Ledger",
            "message": "โปรดตรวจสอบที่อยู่ {{address}} บนอุปกรณ์ Ledger",
            "action": "ตรวจสอบ",
            "invalidAddressTitle": "ที่อยู่ไม่ถูกต้อง",
            "invalidAddressMessage": "ที่อยู่นี้ไม่ถูกต้อง โปรดตรวจสอบที่อยู่แล้วลองอีกครั้ง",
            "failed": "ตรวจสอบที่อยู่ไม่สำเร็จ",
            "failedMessage": "โปรดเชื่อมต่อ Ledger ใหม่แล้วลองอีกครั้ง",
            "verifying": "ยืนยันบน Ledger",
            "validAddressTitle": "ที่อยู่นี้ถูกต้อง"
        }
    },
    "devTools": {
        "webView": {
            "domainKey": "คีย์โดเมน",
            "createDomainKey": "สร้างคีย์โดเมน",
            "exists": "มีอยู่แล้ว",
            "missing": "ไม่มีคีย์โดเมน",
            "mainButtonApi": "API ปุ่มหลัก",
            "statusBarApi": "API แถบสถานะ",
            "toasterApi": "API ข้อความแจ้งเตือนชั่วคราว",
            "queryApi": "API การสืบค้น"
        },
        "logs": {
            "empty": "ไม่มีข้อผิดพลาดให้ส่ง",
            "result": "ส่งแล้ว: {{sent}} ไม่สำเร็จ: {{failed}}",
            "confirmClear": "คุณแน่ใจหรือไม่ว่าต้องการลบข้อผิดพลาดที่บันทึกไว้ทั้งหมด",
            "clear": "ล้างข้อผิดพลาดทั้งหมด",
            "cleared": "ล้างข้อผิดพลาดทั้งหมดแล้ว",
            "title": "บันทึกข้อผิดพลาด",
            "stored": "ข้อผิดพลาดที่จัดเก็บไว้",
            "sending": "กำลังส่ง… ({{sent}}/{{total}})",
            "sendAll": "ส่งข้อผิดพลาดทั้งหมด",
            "refresh": "รีเฟรช",
            "recent": "ข้อผิดพลาดล่าสุด"
        },
        "storage": {
            "kind": "ประเภทที่จัดเก็บ",
            "ref": "การอ้างอิงที่จัดเก็บ",
            "key": "คีย์ที่จัดเก็บ",
            "biometrics": "สถานะข้อมูลชีวมิติ",
            "unset": "ยังไม่ได้ตั้งค่า",
            "passcode": "สถานะรหัสปลดล็อก",
            "check": "ตรวจสอบสถานะที่จัดเก็บคีย์อีกครั้ง",
            "local": "พื้นที่จัดเก็บในเครื่องของ WebView",
            "openHolders": "เปิดบัญชี Holders ก่อนเพื่อตรวจสอบสถานะ",
            "object": "ออบเจ็กต์ LocalStorage",
            "readWrite": "อ่าน/เขียน LocalStorage",
            "size": "ขนาด LocalStorage",
            "count": "จำนวนคีย์",
            "noKeys": "ไม่มีคีย์"
        },
        "unavailable": "ไม่พร้อมใช้งาน",
        "available": "พร้อมใช้งาน",
        "copyPrivateKeyTitle": "คัดลอกคีย์ส่วนตัวไปยังคลิปบอร์ด",
        "copyPrivateKeyWarning": "คำเตือน! การคัดลอกคีย์ส่วนตัวไปยังคลิปบอร์ดไม่ปลอดภัย หากดำเนินการต่อ คุณต้องยอมรับความเสี่ยงเอง ใช้ตัวเลือกนี้เพื่อส่งออกไปยังกระเป๋าเงิน Phantom เท่านั้น",
        "copySolanaKey": "คัดลอกคีย์ส่วนตัว Solana",
        "clearCache": "ล้างแคชและรีเซ็ต",
        "storageStatus": "สถานะที่จัดเก็บ",
        "screenProtector": "การป้องกันหน้าจอ",
        "enabled": "เปิดอยู่",
        "disabled": "ปิดอยู่",
        "refetchCards": "ดึงข้อมูลบัตรใหม่",
        "refetchStatus": "ดึงสถานะใหม่",
        "devWebView": "WebView สำหรับนักพัฒนา",
        "exportWallets": "🔐 ส่งออกกระเป๋าเงินด้วย PGP",
        "importWallets": "📥 นำเข้ากระเป๋าเงินด้วย PGP",
        "openLedgerSignData": "เปิด LedgerSignData",
        "storeCode": "รหัสร้านค้า",
        "countryCode": "รหัสประเทศ",
        "holdersChat": "แชต AI ของ Holders",
        "greeting": "สวัสดี เป็นอย่างไรบ้าง",
        "flags": {
            "endpoint": "ปลายทาง Whales Connect",
            "resetTo": "รีเซ็ตเป็น {{endpoint}} ไหม",
            "flag": "แฟล็ก: {{key}}",
            "restart": "เริ่มแอปใหม่เพื่อใช้การเปลี่ยนแปลง",
            "reset": "รีเซ็ต",
            "defaultValue": "{{value}} (ค่าเริ่มต้น)",
            "prompt": "ค่าเริ่มต้น: {{endpoint}} เว้นว่างไว้เพื่อคืนค่าเริ่มต้น"
        },
        "ledger": {
            "notConnected": "ไม่ได้เชื่อมต่อ",
            "title": "ลงนามข้อมูลแอปด้วย Ledger",
            "dataCell": "เซลล์ข้อมูล (Base64)",
            "extCell": "เซลล์ส่วนขยาย (Base64)",
            "request": "คำขอ",
            "signature": "ลายเซ็น",
            "cell": "เซลล์",
            "timestamp": "เวลาที่บันทึก"
        },
        "pgp": {
            "noWallet": "ยังไม่ได้เลือกกระเป๋าเงิน",
            "enterKey": "โปรดป้อนคีย์สาธารณะ PGP ของผู้รับ",
            "invalidKey": "รูปแบบคีย์สาธารณะ PGP ไม่ถูกต้อง",
            "encrypted": "เข้ารหัสแล้ว!",
            "encryptFailed": "เข้ารหัสกระเป๋าเงินไม่สำเร็จ",
            "exportTitle": "ส่งออกด้วย PGP",
            "exportHint": "เข้ารหัสวลีกู้คืนของกระเป๋าเงินปัจจุบันด้วย PGP ป้อนคีย์สาธารณะของผู้รับเพื่อสร้างข้อมูลสำรองที่เข้ารหัส",
            "wallet": "กระเป๋าเงินที่จะส่งออก",
            "recipientKey": "คีย์สาธารณะ PGP ของผู้รับ",
            "encrypting": "กำลังเข้ารหัส...",
            "encrypt": "🔐 เข้ารหัส",
            "message": "ข้อความที่เข้ารหัส",
            "sendHint": "แตะเพื่อคัดลอก ส่งข้อความที่เข้ารหัสนี้ให้ผู้รับ",
            "loadFailed": "โหลดคู่คีย์ PGP ไม่สำเร็จ",
            "created": "สร้างคู่คีย์ PGP แล้ว!",
            "createFailed": "สร้างคู่คีย์ PGP ไม่สำเร็จ",
            "paste": "โปรดวางข้อความที่เข้ารหัส",
            "missingKeys": "ไม่มีคู่คีย์ให้ใช้ โปรดโหลดหรือสร้างคู่คีย์",
            "invalidMessage": "รูปแบบข้อความที่เข้ารหัสด้วย PGP ไม่ถูกต้อง",
            "walletMissing": "ไม่พบกระเป๋าเงินในข้อมูลที่ถอดรหัสแล้ว",
            "invalidPhrase": "วลีกู้คืนในข้อมูลที่เข้ารหัสไม่ถูกต้อง",
            "alreadyExists": "มีกระเป๋าเงินทั้งสองเวอร์ชันอยู่แล้ว",
            "imported": "นำเข้ากระเป๋าเงิน “{{name}}” แล้ว",
            "decryptFailed": "ถอดรหัสข้อความไม่สำเร็จ โปรดตรวจสอบว่าข้อความถูกเข้ารหัสด้วยคีย์สาธารณะของคุณ",
            "importTitle": "นำเข้าด้วย PGP",
            "importHint": "นำเข้ากระเป๋าเงินจากข้อมูลสำรองที่เข้ารหัสด้วย PGP แชร์คีย์สาธารณะกับผู้ส่ง แล้ววางข้อความที่เข้ารหัสด้านล่าง",
            "publicKey": "คีย์สาธารณะของคุณ",
            "noKeypair": "คุณยังไม่มีคู่คีย์ PGP สร้างคู่คีย์เพื่อรับข้อมูลสำรองกระเป๋าเงินที่เข้ารหัส",
            "creating": "กำลังสร้าง...",
            "create": "🔐 สร้างคู่คีย์ PGP",
            "unlockHint": "คู่คีย์ PGP ของคุณจัดเก็บไว้อย่างปลอดภัย ปลดล็อกเพื่อดูคีย์สาธารณะ",
            "unlock": "🔓 ปลดล็อกคู่คีย์ PGP",
            "share": "แชร์คีย์นี้กับผู้ส่งเพื่อให้ผู้ส่งเข้ารหัสข้อมูลสำรองให้คุณได้",
            "copyPublic": "📋 คัดลอกคีย์สาธารณะ",
            "pasteHint": "วางข้อความที่เข้ารหัสที่คุณได้รับ",
            "importing": "กำลังนำเข้า...",
            "importWallet": "📥 นำเข้ากระเป๋าเงิน",
            "complete": "✅ นำเข้าเสร็จแล้ว"
        },
        "switchNetwork": "เครือข่าย",
        "switchNetworkAlertTitle": "กำลังเปลี่ยนเป็นเครือข่าย {{network}}",
        "switchNetworkAlertMessage": "คุณแน่ใจหรือไม่ว่าต้องการเปลี่ยนเครือข่าย",
        "switchNetworkAlertAction": "สลับ",
        "copySeed": "คัดลอกวลีกู้คืน",
        "copySeedAlertTitle": "คัดลอกวลีกู้คืน 24 คำไปยังคลิปบอร์ดหรือไม่",
        "copySeedAlertMessage": "คำเตือน! การคัดลอกวลีกู้คืนที่มี 24 คำไปยังคลิปบอร์ดไม่ปลอดภัย หากดำเนินการต่อ คุณต้องยอมรับความเสี่ยงเอง",
        "copySeedAlertAction": "คัดลอก",
        "holdersOfflineApp": "แอป Holders แบบออฟไลน์"
    },
    "wallets": {
        "choose_versions": "เลือกกระเป๋าเงินที่จะเพิ่ม",
        "noVersionTitle": "เลือกเวอร์ชัน",
        "noVersionDescription": "ยังไม่ได้เลือกเวอร์ชันกระเป๋าเงิน",
        "switchToAlertTitle": "กำลังสลับไปยัง {{wallet}}",
        "switchToAlertMessage": "คุณแน่ใจหรือไม่ว่าต้องการเปลี่ยนกระเป๋าเงิน",
        "switchToAlertAction": "สลับ",
        "addNewTitle": "เพิ่มกระเป๋าเงิน",
        "addNewAlertTitle": "กำลังเพิ่มกระเป๋าเงินใหม่",
        "addNewAlertMessage": "คุณแน่ใจหรือไม่ว่าต้องการเพิ่มกระเป๋าเงินใหม่",
        "addNewAlertAction": "เพิ่ม",
        "alreadyExistsAlertTitle": "มีกระเป๋าเงินอยู่แล้ว",
        "alreadyExistsAlertMessage": "มีกระเป๋าเงินที่ใช้ที่อยู่นี้อยู่แล้ว",
        "settings": {
            "changeAvatar": "เปลี่ยนรูปโปรไฟล์",
            "selectAvatarTitle": "รูปภาพ",
            "selectColorTitle": "สีพื้นหลัง"
        }
    },
    "webView": {
        "errorWithCode": "ข้อผิดพลาด {{code}}: {{error}}",
        "checkInternetAndReload": "โปรดตรวจสอบการเชื่อมต่ออินเทอร์เน็ตแล้วลองโหลดหน้าใหม่",
        "contactSupportOrTryToReload": "ติดต่อฝ่ายช่วยเหลือหรือลองโหลดหน้าใหม่",
        "contactSupport": "ติดต่อฝ่ายช่วยเหลือ"
    },
    "appAuth": {
        "description": "เพื่อเข้าสู่แอปต่อ"
    },
    "screenCapture": {
        "title": "ภาพหน้าจอสวยดี แต่ไม่ปลอดภัยนะ",
        "description": "เราไม่แนะนำให้เก็บสำเนาดิจิทัลของวลีกู้คืนโดยไม่เข้ารหัส ซึ่งรวมถึงการบันทึกไว้ในคอมพิวเตอร์หรือบัญชีออนไลน์และการถ่ายภาพหน้าจอ",
        "action": "ตกลง ฉันยอมรับความเสี่ยง"
    },
    "onboarding": {
        "avatar": "คุณเปลี่ยนรูปโปรไฟล์และชื่อกระเป๋าเงินได้ที่นี่",
        "wallet": "คุณเพิ่มกระเป๋าเงินใหม่หรือสลับกระเป๋าเงินได้ที่นี่",
        "price": "คุณเปลี่ยนสกุลเงินหลักได้ที่นี่"
    },
    "newAddressFormat": {
        "title": "รูปแบบที่อยู่",
        "fragmentTitle": "ที่อยู่รูปแบบใหม่",
        "learnMore": "ข้อมูลเพิ่มเติมเกี่ยวกับที่อยู่ใหม่",
        "shortDescription": "การอัปเดตที่อยู่จะช่วยให้บล็อกเชน TON ปลอดภัยและเสถียรยิ่งขึ้น สินทรัพย์ทั้งหมดที่ส่งไปยังที่อยู่เดิมจะยังเข้ากระเป๋าเงินของคุณตามปกติ",
        "description_0_0": "เมื่อไม่นานมานี้ TON ",
        "description_0_link": "ได้ประกาศการอัปเดตที่อยู่",
        "description_0_1": " และขอให้กระเป๋าเงินทุกแห่งรองรับการเปลี่ยนแปลงนี้",
        "title_1": "เพราะอะไร",
        "description_1": "การอัปเดตนี้ช่วยให้นักพัฒนาแยกที่อยู่กระเป๋าเงินออกจากที่อยู่สัญญาและหลีกเลี่ยงข้อผิดพลาดขณะส่งธุรกรรม",
        "title_2": "คุณต้องทำอะไรบ้าง",
        "description_2": "แตะปุ่มในหน้าก่อนหน้าเพื่ออนุญาตให้เราแสดงที่อยู่ทั้งหมดในแอปด้วยรูปแบบใหม่ คุณกลับไปใช้รูปแบบเดิมได้ในการตั้งค่า",
        "title_3": "แล้วที่อยู่เดิมจะเป็นอย่างไร",
        "description_3": "GRAM โทเคน NFT และสินทรัพย์อื่น ๆ ทั้งหมดที่ส่งไปยังที่อยู่เดิมจะยังเข้ากระเป๋าเงินของคุณตามปกติ",
        "description_4": "ดูรายละเอียดทางเทคนิคของการอัปเกรดได้ที่",
        "action": "ใช้ {{format}}",
        "oldAddress": "ที่อยู่เดิม",
        "newAddress": "ที่อยู่ใหม่",
        "bannerTitle": "อัปเดตที่อยู่ของคุณ",
        "bannerDescription": "จาก EQ เป็น UQ"
    },
    "changelly": {
        "title": "Changelly เป็นบริการแลกเปลี่ยนสกุลเงินดิจิทัลทันทีโดยไม่รับฝากสินทรัพย์",
        "description": "คุณกำลังจะใช้บริการ Changelly ซึ่งดำเนินการโดยบุคคลอิสระที่ไม่มีส่วนเกี่ยวข้องกับ Tonhub\nคุณต้องยอมรับข้อกำหนดการใช้งานและนโยบายความเป็นส่วนตัวเพื่อดำเนินการต่อ",
        "dontShowTitle": "ไม่ต้องแสดงอีกสำหรับ Changelly",
        "bannerTitle": "การฝาก USDC",
        "bannerDescription": "รองรับ Tron, Solana, Ethereum และ Polygon แล้ว!",
        "tonhubBannerTitle": "ใช้ Changelly ใน Tonhub ได้แล้ว!",
        "tonhubBannerDescription": "ฝากจากบล็อกเชนอื่น",
        "minimumAmount": "จำนวนขั้นต่ำ: {{amount}}",
        "maximumAmount": "จำนวนสูงสุด: {{amount}}"
    },
    "order": {
        "enterAmount": "ป้อนจำนวนเงินที่จะโอน",
        "give": "จ่าย",
        "get": "รับ",
        "exchangeRate": "อัตราแลกเปลี่ยน",
        "networkServiceFee": "ค่าธรรมเนียมเครือข่ายและบริการ",
        "serviceFee": "ค่าบริการ",
        "poweredBy": "ให้บริการโดย",
        "continue": "ดำเนินการต่อ",
        "sendToDeposit": "ส่ง {{currency}} ไปยังที่อยู่รับฝาก",
        "waitingTransfer": "กำลังรอการโอน...",
        "amount": "จำนวนเงิน",
        "address": "ที่อยู่",
        "network": "เครือข่าย",
        "youSend": "คุณส่ง",
        "wallet": "กระเป๋าเงิน",
        "youGet": "คุณได้รับ",
        "closeOrder": "ปิดคำสั่ง",
        "deposit": "ฝาก",
        "underReview": "กำลังตรวจสอบ",
        "reviewDescription": "Changelly กำลังตรวจสอบการโอนของคุณ โปรดรอและอย่าส่งเงินซ้ำ",
        "waitingForTransfer": "กำลังรอการโอน",
        "chooseCrypto": "เลือกคริปโต",
        "chooseAsset": "เลือกสินทรัพย์ที่คุณต้องการรับ:",
        "orderCloseTitle": "คุณแน่ใจหรือไม่ว่าต้องการปิดคำสั่งซื้อนี้",
        "orderCloseDescription": "เมื่อปิดคำสั่งซื้อแล้ว เงินทั้งหมดที่ส่งไปยังที่อยู่ที่ระบุแล้วจะสูญหายอย่างถาวรและไม่สามารถกู้คืนได้\n\nหากพบปัญหาหรือมีคำถาม โปรดติดต่อฝ่ายช่วยเหลือของเรา",
        "orderCloseConfirm": "ใช่ ฉันตกลงปิดคำสั่ง",
        "contactSupport": "ติดต่อฝ่ายช่วยเหลือ",
        "info": {
            "title": {
                "pending": "กำลังฝากเงิน",
                "success": "ฝากเงินสำเร็จ",
                "failure": "ฝากเงินไม่สำเร็จ"
            },
            "description": {
                "pending": "ได้รับการชำระเงินแล้ว การเติมเงินจะใช้เวลา 5 นาทีถึง 10 ชั่วโมง",
                "success": "คริปโตในบัญชีของคุณ",
                "failure": "ชำระเงินไม่สำเร็จ โปรดติดต่อฝ่ายช่วยเหลือ"
            },
            "notifications": {
                "amountCopiedSuccess": "คัดลอกจำนวนเงินแล้ว",
                "payAddressCopiedSuccess": "คัดลอกที่อยู่แล้ว",
                "orderClosedSuccess": "ปิดคำสั่งแล้ว"
            },
            "status": {
                "pending": "อยู่ระหว่างโอน",
                "success": "ชำระเงินสำเร็จ",
                "failure": "ชำระเงินไม่สำเร็จ"
            }
        }
    },
    "w5": {
        "banner": {
            "title": "เพิ่มกระเป๋าเงิน W5",
            "description": "โอน USDT โดยไม่ต้องจ่ายค่าแก๊สด้วย GRAM"
        },
        "update": {
            "title": "อัปเดตกระเป๋าเงินเป็น W5",
            "subtitle_1": "โอน USDT โดยไม่ต้องจ่ายค่าแก๊สด้วย GRAM",
            "description_1": "คุณไม่จำเป็นต้องมี GRAM เพื่อส่ง USDT อีกต่อไป คุณจ่ายค่าธรรมเนียมธุรกรรมจากยอดโทเคนที่มีได้",
            "subtitle_2": "ประหยัดค่าธรรมเนียม",
            "description_2": "W5 ช่วยให้ทำรายการในธุรกรรมเดียวได้มากขึ้น 60 เท่าและประหยัดค่าธรรมเนียมได้มาก",
            "subtitle_3": "วลีกู้คืนของคุณยังคงเดิม",
            "description_3": "กระเป๋าเงิน V4 และ W5 ใช้วลีกู้คืนเดียวกัน คุณสลับเวอร์ชันได้เสมอโดยเลือกที่อยู่ที่ต้องการที่ด้านบนของหน้าหลัก",
            "switch_button": "เปลี่ยนเป็น W5"
        },
        "gaslessInfo": "เมื่อส่งโทเคนนี้ คุณไม่จำเป็นต้องใช้ GRAM จ่ายค่าแก๊ส ระบบจะหักค่าธรรมเนียมจากยอดโทเคนของคุณโดยตรง"
    },
    "browser": {
        "suggestions": {
            "tonviewer": "สำรวจ TON ด้วย Tonviewer: วิเคราะห์บล็อกเชน",
            "stonFi": "STON.fi — DEX แบบ AMM สำหรับบล็อกเชน TON",
            "domains": "ซื้อโดเมน .ton",
            "cryptoBlog": "บล็อก Crypto Penetration 🔩",
            "getgems": "Getgems — ตลาด NFT บน TON"
        },
        "listings": {
            "categories": {
                "other": "อื่น ๆ",
                "exchange": "แพลตฟอร์มซื้อขาย",
                "defi": "DeFi",
                "nft": "NFT",
                "games": "เกม",
                "social": "โซเชียล",
                "utils": "เครื่องมือ",
                "services": "บริการ"
            },
            "title": "สำหรับคุณ"
        },
        "refresh": "โหลดใหม่",
        "back": "กลับ",
        "forward": "ไปข้างหน้า",
        "share": "แชร์",
        "search": {
            "placeholder": "ค้นหา",
            "invalidUrl": "URL ไม่ถูกต้อง",
            "urlNotReachable": "เข้าถึง URL ไม่ได้",
            "suggestions": {
                "web": "ค้นหาใน {{engine}}",
                "ddg": "DuckDuckGo",
                "google": "Google"
            }
        },
        "alertModal": {
            "message": "คุณกำลังจะเปิดเว็บแอปของบุคคลที่สาม เราไม่รับผิดชอบต่อเนื้อหาหรือความปลอดภัยของแอปบุคคลที่สาม",
            "action": "เปิด"
        }
    },
    "swap": {
        "title": "DeDust.io — DEX แบบ AMM บน The Open Network",
        "description": "คุณกำลังจะใช้บริการ DeDust.io ซึ่งดำเนินการโดยบุคคลอิสระที่ไม่มีส่วนเกี่ยวข้องกับ Tonhub\nคุณต้องยอมรับข้อกำหนดการใช้งานและนโยบายความเป็นส่วนตัวเพื่อดำเนินการต่อ",
        "termsAndPrivacy": "ฉันได้อ่านและยอมรับ ",
        "dontShowTitle": "ไม่ต้องแสดงอีกสำหรับ DeDust.io"
    },
    "mandatoryAuth": {
        "title": "ตรวจสอบข้อมูลสำรอง",
        "description": "เปิดใช้การยืนยันตัวตนเมื่อเปิดกระเป๋าเงินเพื่อช่วยปกป้องข้อมูลบัตรธนาคารของคุณ",
        "alert": "จดคำลับ 24 คำในส่วน “ความปลอดภัย” ของการตั้งค่ากระเป๋าเงิน เพื่อช่วยให้คุณกู้คืนการเข้าถึงได้หากโทรศัพท์หายหรือลืม PIN",
        "confirmDescription": "ฉันจดคำลับ 24 คำของกระเป๋าเงินและเก็บไว้ในที่ปลอดภัยแล้ว",
        "action": "เปิดใช้",
        "settingsDescription": "ต้องขอให้ยืนยันตัวตนเนื่องจากแอปแสดงผลิตภัณฑ์ธนาคาร ข้อมูลสำคัญจะถูกซ่อนจนกว่าคุณจะเปิดใช้การยืนยันตัวตน"
    },
    "update": {
        "callToAction": "อัปเดต Tonhub",
        "forceTitle": "ต้องอัปเดต",
        "forceDescription": "ไม่รองรับ Tonhub เวอร์ชันนี้แล้ว อัปเดตแอปเพื่อใช้งานต่อ",
        "forceSupport": "ติดต่อฝ่ายช่วยเหลือ"
    },
    "savings": {
        "ton": "บัญชีออมทรัพย์ GRAM",
        "usdt": "บัญชีออมทรัพย์ USDT",
        "general": "บัญชีออมทรัพย์ {{symbol}}"
    },
    "spending": {
        "ton": "บัญชีสำหรับใช้จ่าย GRAM",
        "usdt": "บัญชีสำหรับใช้จ่าย USDT",
        "general": "บัญชีสำหรับใช้จ่าย {{symbol}}"
    },
    "solana": {
        "instructions": {
            "createAssociatedTokenAccount": "สร้าง ATA",
            "unknown": "คำสั่งที่ไม่รู้จัก",
            "systemTransfer": "โอน SOL",
            "createAccount": "สร้างบัญชี",
            "tokenTransfer": "โอนโทเคน",
            "depositCard": "ฝากเงินเข้าบัญชี",
            "closeCard": "ปิดบัตร",
            "updateCardLimits": "อัปเดตวงเงินบัตร",
            "executeWithdrawal": "ดำเนินการถอนเงิน",
            "cancelWithdrawal": "ยกเลิกการถอนเงิน",
            "allocateWithdrawals": "จัดสรรรายการถอนเงิน",
            "deleteCard": "ลบบัตร",
            "updateCardStateV2": "อัปเดตสถานะบัตร",
            "createRoot": "สร้างรูท",
            "issueCard": "ออกบัตร",
            "refund": "คืนเงิน",
            "syncCardBalance": "ซิงค์ยอดคงเหลือในบัตร",
            "updateCardState": "อัปเดตสถานะบัตร",
            "withdrawFromTreasure": "ถอนเงินจากคลัง",
            "addToWhitelist": "เพิ่มในรายชื่อที่อนุญาต",
            "removeFromWhitelist": "นำออกจากรายชื่อที่อนุญาต",
            "resetWhitelist": "รีเซ็ตรายชื่อที่อนุญาต",
            "changeController": "เปลี่ยนผู้ควบคุม",
            "changeGracefulPeriod": "เปลี่ยนระยะเวลาผ่อนผัน",
            "assignNewTreasureAuthority": "แต่งตั้งผู้ดูแลคลังคนใหม่",
            "setSupportAuthority": "กำหนดผู้มีอำนาจฝ่ายช่วยเหลือ",
            "setWithdrawalConfig": "ตั้งค่าการถอนเงิน",
            "fixIncorrectDeposit": "แก้ไขรายการฝากที่ไม่ถูกต้อง",
            "instruction-12": "โอน"
        },
        "banner": {
            "title": "ใช้ Solana ได้แล้ว",
            "description": "รับ เก็บ และส่ง SOL และ USDC"
        }
    },
    "iban": {
        "banner": {
            "title": "ฝากเงินผ่าน IBAN",
            "description": "ขอสิทธิ์ใช้งานก่อนใคร"
        }
    },
    "walletRequests": {
        "title": "มีคนต้องการส่งเงินให้คุณ โปรดยืนยันว่านี่คือที่อยู่ของคุณ",
        "description": "หากเจ้าของที่อยู่นี้ใช้ Tonhub คุณขอให้เจ้าของยืนยันได้ว่าที่อยู่นี้ถูกต้องและเป็นของเขาจริง",
        "request": "ขอการยืนยัน",
        "confirmed": "ยืนยันที่อยู่แล้ว!",
        "declined": "คำขอถูกปฏิเสธ",
        "expired": "คำขอหมดอายุ",
        "pending": "กำลังรอการยืนยัน..."
    },
    "aiChat": {
        "title": "ผู้ช่วย AI",
        "sessionId": "เซสชัน",
        "connecting": "กำลังเชื่อมต่อ...",
        "noConnection": "ไม่มีการเชื่อมต่อ",
        "welcomeTitle": "ยินดีต้อนรับสู่แชต AI!",
        "welcomeSubtitle": "ถามเรื่องค่าใช้จ่ายหรือขอคำแนะนำ",
        "placeholder": "พิมพ์ข้อความ...",
        "characterCount": "{{count}}/1000",
        "recoveringRequest": "กำลังกู้คืนคำขอ...",
        "clearHistory": "ล้างประวัติ",
        "reconnect": "เชื่อมต่อใหม่",
        "messageTooLong": "ข้อความยาวเกินไป ใช้ได้สูงสุด 1000 อักขระ",
        "notConnected": "ไม่ได้เชื่อมต่อกับเซิร์ฟเวอร์แชต",
        "loadingProfile": "กำลังโหลดโปรไฟล์...",
        "profileNotAvailable": "โปรไฟล์ไม่พร้อมใช้งาน โปรดตรวจสอบบัญชี Holders",
        "errors": {
            "certificateError": "ตรวจสอบใบรับรองไม่สำเร็จ ตรวจสอบการตั้งค่า SSL ของเซิร์ฟเวอร์",
            "connectionError": "การเชื่อมต่อ WebSocket ขัดข้อง",
            "sessionNotFound": "ไม่พบเซสชัน",
            "invalidUserId": "รูปแบบ ID ผู้ใช้ไม่ถูกต้อง"
        },
        "initMessage": {
            "holdersTx": "ขอรายละเอียดเพิ่มเติมเกี่ยวกับธุรกรรมนี้: {{tx}}"
        },
        "banner": {
            "title": "การเงินอัจฉริยะ",
            "description": "วิธีที่ชาญฉลาดขึ้นในการทำความเข้าใจรายจ่ายของคุณ"
        },
        "tx": {
            "transaction": "ธุรกรรม {{type}}",
            "categories": {
                "any": "ทั้งหมด",
                "culture": "วัฒนธรรม",
                "entertainment": "ความบันเทิง",
                "finance": "การเงิน",
                "groceries": "ของกินของใช้",
                "health_and_beauty": "สุขภาพและความงาม",
                "home_and_utilities": "บ้านและสาธารณูปโภค",
                "professional_services": "บริการวิชาชีพ",
                "public_administrations": "หน่วยงานภาครัฐ",
                "restaurants": "ร้านอาหาร",
                "shopping": "ช้อปปิ้ง",
                "software": "ซอฟต์แวร์",
                "transport": "การเดินทางและขนส่ง",
                "travel": "ท่องเที่ยว",
                "withdrawal": "ถอนเงิน",
                "purchase": "ซื้อสินค้า",
                "general": "ทั่วไป",
                "purchase_reversal": "รายการคืนเงิน",
                "deposit": "เงินฝาก",
                "other": "ระบบ"
            }
        }
    }
};

export default schema;
