import type { DraftSchema } from "./drafts";

const schema: DraftSchema = {
    "lang": "id",
    "common": {
        "testnetOnly": "{{service}} hanya tersedia di jaringan uji",
        "mainnetOnly": "{{service}} hanya tersedia di jaringan utama",
        "and": "dan",
        "accept": "Setujui",
        "start": "Mulai",
        "continue": "Lanjutkan",
        "continueAnyway": "Tetap lanjutkan",
        "back": "Kembali",
        "logout": "Keluar",
        "logoutFrom": "Keluar dari {{name}}",
        "cancel": "Batal",
        "balance": "Saldo",
        "totalBalance": "Total saldo",
        "walletAddress": "Alamat dompet",
        "recipientAddress": "Alamat penerima",
        "recipient": "Penerima",
        "copy": "Salin",
        "copiedAlert": "Disalin ke papan klip",
        "copied": "Disalin",
        "share": "Bagikan",
        "send": "Kirim",
        "yes": "Ya",
        "no": "Tidak",
        "amount": "Jumlah",
        "today": "Hari ini",
        "yesterday": "Kemarin",
        "comment": "Komentar",
        "products": "Produk",
        "confirm": "Konfirmasi",
        "soon": "segera",
        "in": "dalam",
        "max": "Maks.",
        "close": "Tutup",
        "delete": "Hapus",
        "apply": "Terapkan",
        "domainOrAddress": "Alamat dompet atau domain",
        "domainOrAddressOrContact": "Alamat, domain, atau nama",
        "domain": "Domain",
        "search": "Cari",
        "termsOfService": "Ketentuan Layanan",
        "privacyPolicy": "Kebijakan Privasi",
        "apy": "APY",
        "tx": "Transaksi",
        "add": "Tambah",
        "connect": "Hubungkan",
        "gotIt": "Mengerti",
        "error": "Kesalahan",
        "wallet": "Dompet",
        "wallets": "Daftar dompet",
        "cards": "Kartu",
        "later": "Nanti",
        "select": "Pilih",
        "show": "Tampilkan",
        "hide": "Sembunyikan",
        "showAll": "Tampilkan semua",
        "hideAll": "Sembunyikan semua",
        "done": "Selesai",
        "mainWallet": "Dompet utama",
        "walletName": "Nama dompet",
        "from": "Dari",
        "to": "Ke",
        "transaction": "Transaksi",
        "somethingWentWrong": "Terjadi masalah",
        "checkInternetConnection": "Periksa koneksi internet Anda",
        "reload": "Muat ulang",
        "errorOccurred": "Terjadi kesalahan: {{error}}",
        "recent": "Terbaru",
        "ok": "Oke",
        "attention": "Perhatian",
        "save": "Simpan",
        "assets": "Aset",
        "message": "Pesan",
        "messages": "Daftar pesan",
        "airdrop": "Airdrop",
        "myWallets": "Dompet saya",
        "showMore": "Tampilkan lainnya",
        "balances": "Daftar saldo",
        "loading": "Memuat…",
        "notFound": "Tidak ditemukan",
        "unverified": "Belum diverifikasi",
        "addressBook": "Buku alamat",
        "gasless": "Bayar biaya dengan token",
        "address": "Alamat",
        "poolAddress": "Alamat pool",
        "currencyChanged": "Mata uang diubah",
        "required": "wajib",
        "operation": "Operasi",
        "description": "Deskripsi",
        "openSettings": "Buka pengaturan",
        "exchanges": "Bursa",
        "directDepositAddress": "Alamat setoran langsung",
        "goBackTo": "Kembali ke {{name}}",
        "viewIn": "Lihat di {{name}}",
        "moreAbout": "Selengkapnya tentang {{name}}"
    },
    "syncStatus": {
        "connecting": "Menghubungkan",
        "updating": "Memperbarui",
        "online": "Terhubung"
    },
    "home": {
        "home": "Beranda",
        "history": "Riwayat",
        "browser": "Peramban",
        "settings": "Pengaturan"
    },
    "settings": {
        "version": "Versi {{version}}",
        "title": "Lainnya",
        "backupKeys": "Cadangkan dompet",
        "holdersAccounts": "Rekening belanja",
        "migrateOldWallets": "Migrasikan dompet lama",
        "termsOfService": "Ketentuan Layanan",
        "privacyPolicy": "Kebijakan Privasi",
        "developerTools": "Alat pengembang",
        "spamFilter": "Filter spam",
        "primaryCurrency": "Mata uang utama",
        "experimental": "Eksperimental",
        "support": {
            "title": "Bantuan",
            "telegram": "Telegram",
            "form": "Formulir bantuan",
            "holders": "Kartu dan rekening bank",
            "tonhub": "Tonhub"
        },
        "telegram": "Ikuti kanal Telegram kami",
        "rateApp": "Beri nilai aplikasi",
        "deleteAccount": "Hapus akun",
        "theme": "Tema",
        "searchEngine": "Mesin pencari",
        "deleteWallet": "Hapus dompet",
        "deleteWalletWithName": "Hapus dompet “{{name}}”",
        "disconnectWallet": "Putuskan koneksi dompet",
        "disconnectWalletWithName": "Putuskan koneksi dompet “{{name}}”",
        "language": "Bahasa"
    },
    "walletImportSelector": {
        "description": "Masukkan frasa pemulihan Anda atau hubungkan Ledger dengan aman",
        "title": "Impor dompet",
        "seed": "Masukkan kata-kata pemulihan"
    },
    "ledgerOnboarding": {
        "title": "Pengaturan keamanan",
        "description": "Sebelum menghubungkan Ledger, kami akan membuat dompet tambahan untuk menyelesaikan pengaturan keamanan.",
        "button": "Buat dompet"
    },
    "theme": {
        "title": "Tema",
        "light": "Terang",
        "dark": "Gelap",
        "system": "Ikuti sistem"
    },
    "wallet": {
        "sync": "Mengunduh data dompet",
        "balanceTitle": "Saldo Gram",
        "owner": "Pemilik",
        "mainAccount": "Akun utama",
        "actions": {
            "receive": "Terima",
            "send": "Kirim",
            "buy": "Beli",
            "swap": "Tukar",
            "deposit": "Setor",
            "payments": "Pembayaran",
            "scan": "Pindai"
        },
        "empty": {
            "message": "Belum ada transaksi",
            "receive": "Terima GRAM",
            "description": "Lakukan transaksi pertama Anda"
        },
        "pendingTransactions": "Transaksi tertunda"
    },
    "transactions": {
        "title": "Transaksi",
        "history": "Riwayat",
        "filter": {
            "holders": "Kartu",
            "ton": "Transaksi dompet",
            "any": "Semua",
            "type": "Jenis",
            "accounts": "Pengeluaran"
        }
    },
    "tx": {
        "sending": "Mengirim",
        "sent": "Terkirim",
        "received": "Diterima",
        "bounced": "Dikembalikan",
        "tokenTransfer": "Transfer token",
        "airdrop": "Airdrop",
        "tokenMint": "Pencetakan token",
        "failed": "Gagal",
        "timeout": "Waktu habis",
        "batch": "Transaksi gabungan"
    },
    "txPreview": {
        "sendAgain": "Kirim lagi",
        "blockchainFee": "Biaya jaringan",
        "blockchainFeeDescription": "Biaya ini juga disebut gas. Biaya ini diperlukan agar transaksi dapat diproses di blockchain. Besarnya biaya gas bergantung pada pekerjaan yang harus dilakukan validator untuk memasukkan transaksi ke dalam blok."
    },
    "receive": {
        "title": "Terima",
        "subtitleTon": "Hanya kirim Gram dan token di jaringan TON ke alamat ini. Jika tidak, Anda berisiko kehilangan dana.",
        "subtitleSolana": "Hanya kirim SOL dan token SPL di jaringan Solana ke alamat ini. Jika tidak, Anda berisiko kehilangan dana.",
        "share": {
            "title": "Alamat Tonhub saya",
            "button": "Bagikan detail",
            "error": "Alamat gagal dibagikan. Coba lagi atau hubungi tim dukungan."
        },
        "holdersJettonWarning": "Hanya kirim {{symbol}} ke alamat ini. Jika Anda mengirim token lain, token tersebut akan hilang.",
        "assets": "Token dan akun",
        "fromExchange": "Setor dari bursa",
        "fromAnotherWallet": "Setor dari dompet lain",
        "otherCoins": "Token lain",
        "deposit": "Setor ke"
    },
    "transfer": {
        "title": "Kirim",
        "titleAction": "Tindakan",
        "confirm": "Anda yakin ingin melanjutkan?",
        "error": {
            "invalidAddress": "Alamat tidak valid",
            "invalidAddressMessage": "Periksa alamat penerima",
            "invalidAmount": "Jumlah tidak valid",
            "invalidDomain": "Domain tidak valid",
            "invalidDomainString": "Panjang domain harus 4 hingga 126 karakter. Gunakan huruf Latin (a-z), angka (0-9), dan tanda hubung (-). Tanda hubung tidak boleh berada di awal atau akhir.",
            "sendingToYourself": "Anda tidak dapat mengirim koin ke diri sendiri",
            "zeroCoins": "Jumlah koin yang dikirim tidak boleh nol",
            "zeroCoinsAlert": "Anda mencoba mengirim nol koin",
            "notEnoughCoins": "Saldo Anda tidak cukup",
            "addressIsForTestnet": "Alamat ini untuk jaringan uji",
            "addressCantReceive": "Alamat ini tidak dapat menerima koin",
            "addressIsNotActive": "Dompet ini belum memiliki riwayat transaksi",
            "addressIsNotActiveDescription": "Artinya, belum ada transaksi yang dilakukan dari alamat dompet ini",
            "invalidTransaction": "Transaksi tidak valid",
            "invalidTransactionMessage": "Periksa detail transaksi",
            "memoRequired": "Tambahkan memo/tag agar dana tidak hilang",
            "holdersMemoRequired": "Komentar/MEMO",
            "memoChange": "Ubah memo/tag menjadi “{{memo}}”",
            "statusUnknown": "Status transaksi tidak diketahui. Periksa riwayat dompet Anda sebelum mencoba lagi agar tidak membayar dua kali.",
            "gaslessFailed": "Transaksi gagal dikirim",
            "gaslessFailedMessage": "Coba lagi atau hubungi tim dukungan",
            "gaslessFailedEstimate": "Gagal memperkirakan biaya. Coba lagi nanti atau hubungi tim dukungan.",
            "gaslessCooldown": "Anda hanya dapat membayar biaya gas dengan token setiap beberapa menit sekali. Harap tunggu atau bayar biaya transaksi dengan GRAM.",
            "gaslessCooldownTitle": "Tunggu beberapa menit sebelum transaksi berikutnya",
            "gaslessCooldownWait": "Saya akan menunggu",
            "gaslessCooldownPayTon": "Bayar gas dengan GRAM",
            "gaslessNotEnoughFunds": "Dana tidak cukup",
            "gaslessNotEnoughFundsMessage": "Jika biaya dibayar dengan token, total transfer beserta biayanya melebihi saldo Anda. Coba kirim jumlah yang lebih kecil atau hubungi tim dukungan.",
            "gaslessTryLater": "Coba lagi nanti",
            "gaslessTryLaterMessage": "Anda dapat mencoba lagi nanti atau menghubungi tim dukungan",
            "gaslessNotEnoughCoins": "Biaya pengiriman {{fee}}. Dana yang kurang: {{missing}}",
            "notEnoughJettons": "Saldo {{symbol}} tidak cukup",
            "jettonChange": "Penerima hanya menerima transfer {{symbol}}. Ganti penerima atau mata uang transfer.",
            "ledgerErrorConnectionTitle": "Ledger tidak terhubung",
            "ledgerErrorConnectionMessage": "Hubungkan Ledger Anda dan coba lagi",
            "notEnoughGasTitle": "GRAM tidak cukup untuk membayar biaya gas",
            "notEnoughGasMessage": "Tambahkan GRAM ke dompet Anda, lalu coba lagi. Anda memerlukan setidaknya {{diff}} GRAM lagi."
        },
        "changeJetton": "Beralih ke {{symbol}}",
        "sendAll": "Maks.",
        "scanQR": "Pindai kode QR",
        "sendTo": "Kirim ke",
        "fee": "Biaya blockchain: {{fee}}",
        "feeEmpty": "Biaya akan dihitung nanti",
        "feeTitle": "Biaya blockchain",
        "feeTotalTitle": "Total biaya blockchain",
        "purpose": "Tujuan transaksi",
        "comment": "Pesan (opsional)",
        "commentDescription": "Pesan ini dapat dilihat siapa saja di blockchain",
        "commentRequired": "Periksa memo/tag sebelum mengirim",
        "commentLabel": "Pesan",
        "checkComment": "Periksa sebelum mengirim",
        "confirmTitle": "Konfirmasi transaksi",
        "confirmManyTitle": "Konfirmasi {{count}} transaksi",
        "unknown": "Operasi tidak dikenal",
        "moreDetails": "Detail selengkapnya",
        "gasFee": "Biaya gas",
        "contact": "Kontak Anda",
        "firstTime": "Pertama kali mengirim",
        "requestsToSign": "{{app}} meminta tanda tangan Anda",
        "smartContract": "Operasi kontrak pintar",
        "txsSummary": "Total",
        "txsTotal": "Jumlah total",
        "gasDetails": "Rincian biaya gas",
        "jettonGas": "Gas untuk mengirim token",
        "unusualJettonsGas": "Biaya gas lebih tinggi dari biasanya",
        "unusualJettonsGasTitle": "Biaya pengiriman token sebesar {{amount}} GRAM",
        "unusualJettonsGasMessage": "Biaya transaksi token (gas) lebih tinggi dari biasanya",
        "addressNotActive": "Belum ada transaksi keluar dari dompet ini",
        "wrongJettonTitle": "Token salah",
        "wrongJettonMessage": "Anda mencoba mengirim token yang tidak Anda miliki",
        "notEnoughJettonsTitle": "Token tidak cukup",
        "notEnoughJettonsMessage": "Jumlah token yang ingin Anda kirim melebihi saldo Anda",
        "aboutFees": "Tentang biaya",
        "aboutFeesDescription": "Biaya transaksi blockchain bergantung pada kepadatan jaringan, ukuran transaksi, harga gas, dan pengaturan blockchain. Makin tinggi permintaan pemrosesan transaksi atau makin besar ukuran transaksi (pesan atau komentar), makin tinggi biayanya.",
        "gaslessTransferSwitch": "Bayar biaya gas dengan {{symbol}}",
        "solana": {
            "error": {
                "title": "Kesalahan transaksi Solana",
                "networkRequestFailed": "Kesalahan jaringan. Coba lagi nanti atau hubungi tim dukungan.",
                "connectionTimeout": "Waktu koneksi habis. Coba lagi nanti atau hubungi tim dukungan.",
                "connectionRefused": "Koneksi ditolak. Coba lagi nanti atau hubungi tim dukungan.",
                "connectionReset": "Koneksi disetel ulang. Coba lagi nanti atau hubungi tim dukungan.",
                "insufficientLamports": "Saldo SOL tidak cukup",
                "insufficientLamportsWithAmount": "Saldo SOL tidak cukup. Masih kurang {{amount}}.",
                "insufficientTokenFunds": "Saldo token tidak cukup",
                "rateLimited": "Permintaan sedang tinggi. Coba lagi nanti atau hubungi tim dukungan.",
                "signingFailed": "Gagal menandatangani transaksi",
                "insufficientFundsForRentTitle": "Saldo di bawah batas minimum",
                "insufficientFundsForRent": "SOL tidak cukup untuk mengirim ke {{address}}. Perkiraan saldo minimum: {{amount}}",
                "blockhashExpired": "Transaksi kedaluwarsa. Coba lagi.",
                "accountNotFound": "Akun penerima tidak ditemukan",
                "accountNotInitialized": "Akun penerima belum diinisialisasi di blockchain",
                "insufficientFundsForFee": "SOL tidak cukup untuk biaya transaksi",
                "customProgramError": "Kesalahan program (kode: {{code}})",
                "transactionTooLarge": "Ukuran transaksi terlalu besar",
                "duplicateTransaction": "Transaksi ini sudah diproses",
                "simulationFailed": "Simulasi transaksi gagal",
                "unknownError": "Terjadi kesalahan yang tidak diketahui"
            }
        }
    },
    "auth": {
        "phoneVerify": "Verifikasi nomor telepon",
        "phoneNumber": "Nomor telepon",
        "phoneTitle": "Nomor Anda",
        "phoneSubtitle": "Kami akan mengirimkan kode\nuntuk memverifikasi nomor Anda.",
        "codeTitle": "Masukkan kode",
        "codeSubtitle": "Kami mengirim kode verifikasi ke ",
        "codeHint": "Kode",
        "title": "Masuk ke {{name}}",
        "message": "meminta untuk terhubung ke akun dompet Anda, {{wallet}}",
        "hint": "Tidak ada dana yang akan ditransfer ke aplikasi dan aplikasi tidak akan diberi akses ke koin Anda.",
        "action": "Izinkan",
        "expired": "Permintaan autentikasi ini sudah kedaluwarsa",
        "failed": "Autentikasi gagal",
        "completed": "Permintaan autentikasi ini sudah selesai",
        "authorized": "Permintaan otorisasi disetujui",
        "authorizedDescription": "Sekarang Anda dapat kembali ke aplikasi.",
        "noExtensions": "Belum ada ekstensi",
        "noApps": "Belum ada aplikasi yang terhubung",
        "name": "Aplikasi terhubung",
        "yourWallet": "Dompet Anda",
        "revoke": {
            "title": "Anda yakin ingin mencabut akses?",
            "message": "Koneksi antara dompet dan aplikasi akan diputus. Anda dapat mencoba menghubungkannya kembali kapan saja.",
            "action": "Cabut akses"
        },
        "apps": {
            "title": "Aplikasi tepercaya",
            "delete": {
                "title": "Hapus ekstensi ini?",
                "message": "Koneksi antara dompet dan ekstensi akan diputus. Anda dapat mencoba menghubungkannya kembali kapan saja."
            },
            "description": "Aplikasi dan ekstensi yang Anda izinkan akan muncul di sini. Anda dapat mencabut aksesnya kapan saja.",
            "installExtension": "Instal dan buka ekstensi untuk aplikasi ini",
            "moreWallets": "Dompet lainnya ({{count}})",
            "connectionSecureDescription": "Tidak ada dana yang akan ditransfer ke aplikasi dan aplikasi tidak akan diberi akses ke koin Anda",
            "invalidManifest": "Kesalahan manifes aplikasi",
            "invalidManifestDescription": "Aplikasi ini gagal terhubung ke dompet Anda. Hubungi tim dukungan aplikasi tersebut.",
            "authorized": "{{name}} berhasil terhubung ke dompet Anda"
        },
        "consent": "Dengan mengetuk “Lanjutkan”, Anda menyetujui dokumen berikut:"
    },
    "install": {
        "title": "Permintaan koneksi",
        "message": "<strong>{{name}}</strong> ingin terhubung ke akun Anda",
        "action": "Instal"
    },
    "sign": {
        "title": "Permintaan tanda tangan",
        "message": "Anda diminta menandatangani pesan",
        "hint": "Dana tidak akan ditransfer ke aplikasi dan aplikasi tidak akan mendapat akses ke koin Anda.",
        "action": "Tanda tangani",
        "binary": "Pesan dengan muatan biner",
        "binaryData": "Data biner",
        "cellSchema": "Skema sel",
        "cellData": "Data sel"
    },
    "migrate": {
        "title": "Migrasikan dompet lama",
        "subtitle": "Jika Anda pernah menggunakan dompet yang sudah usang, Anda dapat memindahkan semua dana dari alamat lama secara otomatis.",
        "inProgress": "Memigrasikan dompet lama…",
        "transfer": "Mentransfer koin dari {{address}}",
        "check": "Memeriksa alamat {{address}}",
        "keyStoreTitle": "Beralih ke metode keamanan baru",
        "keyStoreSubtitle": "Untuk menjaga keamanan kunci Anda, kami telah memperbarui cara kami melindunginya. Kami memerlukan izin Anda untuk memindahkan kunci ke penyimpanan aman yang baru.",
        "failed": "Migrasi gagal"
    },
    "qr": {
        "title": "Arahkan kamera ke kode QR",
        "requestingPermission": "Meminta izin kamera…",
        "noPermission": "Izinkan akses kamera untuk memindai kode QR",
        "requestPermission": "Buka pengaturan",
        "failedToReadFromImage": "Kode QR pada gambar tidak terbaca",
        "galleryPermissionTitle": "Perlu izin",
        "galleryPermissionMessage": "Untuk memindai kode QR dari foto, aplikasi perlu mengakses galeri Anda"
    },
    "products": {
        "addNew": "Tambahkan produk baru",
        "tonConnect": {
            "errors": {
                "connection": "Kesalahan koneksi",
                "invalidKey": "Kunci dApp tidak valid",
                "invalidSession": "Sesi tidak valid",
                "invalidTestnetFlag": "Jaringan tidak valid",
                "alreadyCompleted": "Permintaan sudah selesai",
                "unknown": "Kesalahan tidak diketahui. Coba lagi atau hubungi tim dukungan."
            },
            "successAuth": "Terhubung"
        },
        "savings": "Tabungan",
        "accounts": "Token",
        "services": "Ekstensi",
        "oldWallets": {
            "title": "Dompet lama",
            "subtitle": "Ketuk untuk memigrasikan dompet lama"
        },
        "transactionRequest": {
            "title": "Permintaan transaksi diterima",
            "subtitle": "Ketuk untuk melihat permintaan",
            "groupTitle": "Permintaan transaksi",
            "wrongNetwork": "Jaringan salah",
            "wrongFrom": "Pengirim salah",
            "invalidFrom": "Alamat pengirim tidak valid",
            "noConnection": "Aplikasi tidak terhubung",
            "expired": "Permintaan kedaluwarsa",
            "invalidRequest": "Permintaan tidak valid",
            "failedToReport": "Transaksi sudah dikirim, tetapi Tonhub gagal memberi tahu aplikasi.",
            "failedToReportCanceled": "Tonhub gagal menyampaikan hasilnya ke aplikasi."
        },
        "signatureRequest": {
            "title": "Tanda tangan diminta",
            "subtitle": "Ketuk untuk melihat permintaan"
        },
        "staking": {
            "stakedUsde": "USDe yang di-staking",
            "earnings": "Penghasilan",
            "title": "Staking Gram (sebelumnya TON)",
            "usdeTitle": "Staking USDe",
            "balance": "Saldo staking",
            "subtitle": {
                "join": "Dapatkan hingga {{apy}}% dengan {{tokenName}}",
                "joined": "Dapatkan hingga {{apy}}%",
                "rewards": "Perkiraan bunga",
                "apy": "APY setoran: ~13,3",
                "devPromo": "Perbanyak koin uji Anda"
            },
            "pools": {
                "title": "Pool staking",
                "active": "Aktif",
                "best": "Terbaik",
                "alternatives": "Alternatif",
                "private": "Pool privat",
                "restrictedTitle": "Akses ke pool dibatasi",
                "restrictedMessage": "Pool staking ini hanya tersedia untuk anggota Whales Club",
                "viewClub": "Lihat Whales Club",
                "nominators": "Nominator",
                "nominatorsDescription": "Untuk semua orang",
                "club": "Klub",
                "clubDescription": "Untuk anggota Whales Club",
                "team": "Tim",
                "teamDescription": "Untuk tim Ton Whales dan 15 anggota teratas Whales Club",
                "joinClub": "Gabung",
                "joinTeam": "Gabung",
                "clubBanner": "Gabung dengan klub kami",
                "clubBannerLearnMore": "Pelajari klub kami",
                "clubBannerDescription": "Untuk anggota Whales Club kami",
                "teamBanner": "Gabung dengan tim kami",
                "teamBannerLearnMore": "Pelajari tim kami",
                "teamBannerDescription": "Untuk tim kami dan 15 anggota teratas Whales Club",
                "epnPartners": "ePN Partners",
                "epnPartnersDescription": "Bergabunglah dengan lebih dari 200.000 pengelola situs web",
                "moreAboutEPN": "Info",
                "lockups": "Pool aset terkunci",
                "lockupsDescription": "Memungkinkan pemilik aset TON yang terkunci dalam jumlah besar memperoleh penghasilan tambahan",
                "tonkeeper": "Tonkeeper",
                "tonkeeperDescription": "Dompet seluler yang mudah digunakan di jaringan TON",
                "liquid": "Staking likuid",
                "liquidDescription": "Stake GRAM dan dapatkan token wsTON sebagai gantinya",
                "rateTitle": "Kurs",
                "liquidUsde": "Staking likuid USDe",
                "liquidUsdeDescription": "Stake USDe dan dapatkan token tsUSDe sebagai gantinya",
                "ethenaPoints": "Dapatkan lebih banyak imbalan",
                "ethenaPointsDescription": "Selesaikan verifikasi untuk meningkatkan imbalan staking Anda"
            },
            "transfer": {
                "stakingWarning": "Anda bisa memulai atau menambah staking kapan saja dengan jumlah berapa pun. Perhatikan jumlah minimum: {{minAmount}}",
                "depositStakeTitle": "Staking",
                "depositStakeConfirmTitle": "Konfirmasi staking",
                "withdrawStakeTitle": "Permintaan penarikan",
                "withdrawStakeConfirmTitle": "Konfirmasi penarikan",
                "topUpTitle": "Isi saldo",
                "topUpConfirmTitle": "Konfirmasi pengisian saldo",
                "notEnoughStaked": "Jumlah koin yang Anda staking tidak cukup",
                "confirmWithdraw": "Ajukan penarikan",
                "confirmWithdrawReady": "Tarik sekarang",
                "restrictedTitle": "Akses ke pool staking ini dibatasi",
                "restrictedMessage": "Jika alamat dompet Anda tidak ada di daftar izin, dana Anda tidak akan diikutkan dalam staking. Dana akan tetap berada di saldo pool hingga ditarik.",
                "notEnoughCoinsFee": "GRAM di dompet Anda tidak cukup untuk membayar biaya. Anda memerlukan lebih dari {{amount}} GRAM di saldo utama, bukan di saldo staking.",
                "notEnoughCoins": "Saldo dompet Anda tidak cukup untuk menambah saldo staking",
                "ledgerSignText": "Staking: {{action}}"
            },
            "nextCycle": "Siklus berikutnya",
            "cycleNote": "Semua transaksi berlaku setelah siklus berakhir",
            "cycleNoteWithdraw": "Permintaan Anda akan diproses setelah siklus berakhir. Anda perlu mengonfirmasi kembali penarikan tersebut.",
            "buttonTitle": "Mulai staking",
            "balanceTitle": "Saldo staking",
            "actions": {
                "deposit": "Setor",
                "top_up": "Isi saldo",
                "withdraw": "Tarik",
                "calc": "Hitung",
                "swap": "Tukar sekarang"
            },
            "join": {
                "title": "Jadilah validator TON",
                "message": "Staking bermanfaat bagi seluruh ekosistem TON. Anda dapat ikut menjaga keamanan jaringan sekaligus memperoleh imbalan.",
                "buttonTitle": "Mulai dapatkan imbalan",
                "moreAbout": "Tentang pool staking Ton Whales",
                "earn": "Dapatkan hingga",
                "onYourTons": "dari GRAM Anda",
                "apy": "13,3%",
                "yearly": "APY",
                "cycle": "Dapatkan imbalan staking setiap 36 jam",
                "ownership": "GRAM yang Anda staking tetap menjadi milik Anda",
                "withdraw": "Tarik dan tambah saldo kapan saja",
                "successTitle": "{{amount}} GRAM telah di-staking",
                "successEtimation": "Perkiraan penghasilan tahunan Anda sebesar {{amount}} GRAM (${{price}}).",
                "successNote": "GRAM yang Anda staking akan aktif saat siklus berikutnya dimulai."
            },
            "pool": {
                "balance": "Total yang di-staking",
                "members": "Nominator",
                "profitability": "Tingkat keuntungan"
            },
            "empty": {
                "message": "Belum ada transaksi"
            },
            "pending": "tertunda",
            "withdrawStatus": {
                "pending": "Penarikan tertunda",
                "ready": "Siap ditarik",
                "withdrawNow": "Ketuk untuk menarik sekarang"
            },
            "depositStatus": {
                "pending": "Setoran tertunda"
            },
            "withdraw": "Tarik",
            "sync": "Mengunduh data staking",
            "unstake": {
                "title": "Anda yakin ingin mengajukan penarikan?",
                "message": "Jika Anda mengajukan penarikan, semua setoran yang masih tertunda juga akan dikembalikan."
            },
            "unstakeLiquid": {
                "title": "Tarik wsTON Anda",
                "message": "Anda dapat menarik dana langsung setelah siklus berakhir atau segera menukar wsTON dengan GRAM di "
            },
            "unstakeLiquidUsde": {
                "title": "Tarik tsUSDe Anda",
                "message": "Anda bisa langsung menarik dana saat masa penguncian berakhir (7 hari setelah permintaan unstaking pertama) atau langsung menukar tsUSDe ke USDe di "
            },
            "learnMore": "Info",
            "moreInfo": "Info selengkapnya",
            "calc": {
                "yearly": "Imbalan tahunan",
                "monthly": "Imbalan bulanan",
                "daily": "Imbalan harian",
                "note": "Perhitungan sudah mencakup semua biaya",
                "text": "Kalkulator penghasilan",
                "yearlyTopUp": "Keuntungan setelah isi saldo",
                "yearlyTotal": "Total imbalan setahun",
                "yearlyCurrent": "Keuntungan saat ini per tahun",
                "topUpTitle": "Imbalan tahunan Anda",
                "goToTopUp": "Buka halaman isi saldo"
            },
            "info": {
                "rate": "hingga 13,3%",
                "rateTitle": "APY",
                "frequency": "Setiap 36 jam",
                "frequencyTitle": "Frekuensi imbalan",
                "minDeposit": "Setoran minimum",
                "poolFee": "3,3%",
                "poolFeeTitle": "Biaya pool",
                "depositFee": "Biaya setoran",
                "withdrawFee": "Biaya penarikan",
                "withdrawRequestFee": "Biaya permintaan penarikan",
                "withdrawCompleteFee": "Biaya permintaan penyelesaian penarikan",
                "depositFeeDescription": "Biaya setoran GRAM. Sisanya akan dikembalikan ke dompet Anda.",
                "withdrawFeeDescription": "Jumlah GRAM yang perlu ditransfer untuk membayar biaya proses penarikan. Sisanya akan dikembalikan ke saldo dompet Anda.",
                "withdrawCompleteDescription": "Jumlah GRAM yang perlu ditransfer untuk membayar biaya penyelesaian penarikan. Sisanya akan dikembalikan ke saldo dompet Anda.",
                "blockchainFee": "Biaya blockchain",
                "cooldownTitle": "Periode instan",
                "cooldownActive": "Aktif",
                "cooldownInactive": "Tidak aktif",
                "cooldownDescription": "Selama periode ini, semua transaksi langsung berlaku",
                "cooldownAlert": "Setiap siklus staking dimulai dengan periode instan. Anda dapat langsung menarik atau menambah dana tanpa menunggu akhir siklus. Anda tidak perlu mengirim transaksi kedua untuk menarik dana, sehingga biayanya berkurang separuh. Jika periode instan aktif di kedua pool, Anda dapat memindahkan dana dari satu pool ke pool lain tanpa kehilangan keuntungan siklus tersebut.",
                "lockedAlert": "Selama siklus staking berlangsung, penarikan dan setoran berstatus tertunda. Semua transaksi berlaku setelah siklus berakhir."
            },
            "minAmountWarning": "Jumlah minimum adalah {{minAmount}} GRAM",
            "tryAgainLater": "Coba lagi nanti",
            "banner": {
                "estimatedEarnings": "Perkiraan penghasilan tahunan Anda akan berkurang sebesar {{amount}} GRAM ({{price}})",
                "estimatedEarningsDev": "Perkiraan penghasilan tahunan Anda akan berkurang",
                "message": "Anda yakin ingin berhenti staking?"
            },
            "activePools": "Pool aktif",
            "analytics": {
                "operations": "Operasi",
                "operationsDescription": "Isi saldo dan tarik dana",
                "analyticsTitle": "Analisis",
                "analyticsSubtitle": "Total keuntungan",
                "labels": {
                    "week": "1 mgg",
                    "month": "1 bln",
                    "year": "1 thn",
                    "allTime": "Semua"
                }
            }
        },
        "holders": {
            "title": "Rekening bank",
            "loadingLongerTitle": "Masalah koneksi",
            "loadingLonger": "Periksa koneksi internet Anda dan muat ulang halaman. Jika masalah berlanjut, hubungi tim dukungan.",
            "accounts": {
                "title": "Pengeluaran",
                "prepaidTitle": "Kartu prabayar",
                "account": "Rekening",
                "basicAccount": "Rekening belanja",
                "proAccount": "Rekening Pro",
                "noCards": "Tidak ada kartu",
                "prepaidCard": "Tonhub Prabayar *{{lastFourDigits}}",
                "prepaidCardDescription": "Kartu isi ulang untuk keperluan sehari-hari",
                "hiddenCards": "Kartu tersembunyi",
                "hiddenAccounts": "Rekening tersembunyi",
                "primaryName": "Rekening utama",
                "paymentName": "Rekening belanja {{accountIndex}}",
                "vestingName": "Rekening perwalian {{accountIndex}}",
                "vestingPrimaryName": "Rekening perwalian",
                "topUp": "Isi saldo rekening",
                "addNew": "Tambah rekening baru",
                "network": "Jaringan {{networkName}}"
            },
            "physicalCard": {
                "supportMessage": "Halo, saya ingin bertanya tentang pengiriman kartu fisik Holders saya."
            },
            "pageTitles": {
                "general": "Kartu Tonhub",
                "card": "Kartu Tonhub",
                "cardDetails": "Detail kartu",
                "cardCredentials": "Detail kartu",
                "cardLimits": "Limit kartu {{cardNumber}}",
                "cardLimitsDefault": "Limit kartu",
                "cardDeposit": "Isi saldo GRAM",
                "transfer": "Transfer",
                "cardSmartContract": "Kontrak pintar kartu",
                "setUpCard": "Atur kartu",
                "pin": "Ubah PIN"
            },
            "card": {
                "card": "Kartu",
                "cards": "Kartu Holders",
                "title": "Kartu Tonhub {{cardNumber}}",
                "defaultSubtitle": "Bayar dengan USDT atau GRAM di mana saja menggunakan kartu",
                "defaultTitle": "Kartu Tonhub",
                "eurSubtitle": "Tonhub EUR",
                "type": {
                    "physical": "Kartu fisik",
                    "virtual": "Virtual"
                },
                "notifications": {
                    "type": {
                        "card_ready": "Kartu diaktifkan",
                        "deposit": "Isi saldo kartu",
                        "charge": "Pembayaran",
                        "charge_failed": "Pembayaran",
                        "limits_change": {
                            "pending": "Limit sedang diubah",
                            "completed": "Limit diubah"
                        },
                        "card_withdraw": "Transfer ke dompet",
                        "contract_closed": "Kontrak ditutup",
                        "card_block": "Kartu diblokir",
                        "card_freeze": "Kartu dibekukan",
                        "card_unfreeze": "Pembekuan kartu dicabut",
                        "card_paid": "Penerbitan kartu bank"
                    },
                    "category": {
                        "deposit": "Isi saldo",
                        "card_withdraw": "Transfer",
                        "charge": "Pembelian",
                        "charge_failed": "Pembelian",
                        "other": "Lainnya"
                    },
                    "status": {
                        "charge_failed": {
                            "limit": {
                                "onetime": "Gagal (melebihi limit per transaksi)",
                                "daily": "Gagal (melebihi limit harian)",
                                "monthly": "Gagal (melebihi limit bulanan)"
                            },
                            "failed": "Gagal"
                        },
                        "completed": "Selesai"
                    }
                }
            },
            "confirm": {
                "title": "Anda yakin ingin menutup layar ini?",
                "message": "Semua perubahan Anda akan dibuang"
            },
            "enroll": {
                "poweredBy": "Berbasis TON, didukung oleh Holders",
                "description_1": "Hanya Anda yang mengelola kontrak pintar",
                "description_2": "Hanya Anda yang dapat mengakses dana Anda",
                "description_3": "Uang Anda sepenuhnya milik Anda",
                "moreInfo": "Selengkapnya tentang Holders",
                "buttonSub": "Verifikasi identitas (KYC) dan penerbitan kartu memerlukan waktu sekitar 5 menit",
                "failed": {
                    "title": "Otorisasi gagal",
                    "noAppData": "Tidak ada data aplikasi",
                    "noDomainKey": "Kunci domain tidak ada",
                    "createDomainKey": "Saat membuat kunci domain",
                    "fetchToken": "Saat mengambil token",
                    "createSignature": "Saat membuat tanda tangan"
                },
                "ledger": {
                    "confirmTitle": "Lanjutkan dengan Ledger",
                    "confirmMessage": "Tanda tangani otorisasi dan konfirmasi alamat dompet"
                }
            },
            "otpBanner": {
                "title": "Permintaan pembayaran baru",
                "accept": "Setujui",
                "decline": "Tolak",
                "expired": "Kedaluwarsa"
            },
            "banner": {
                "fewMore": "Tinggal beberapa langkah lagi",
                "ready": "Verifikasi selesai! Kartu Anda siap!",
                "readyAction": "Dapatkan sekarang",
                "emailAction": "Verifikasi email Anda",
                "kycAction": "Verifikasi identitas Anda",
                "failedAction": "Verifikasi gagal",
                "dogsTitle": "DOGS kini didukung",
                "dogsSubtitle": "Isi saldo kartu dengan mudah menggunakan DOGS"
            },
            "dogsbanner": {
                "subtitle": "Personalisasi kartu Anda dengan DOGS dan nikmati fitur tambahan saat membayar di seluruh dunia.",
                "action": "Sesuaikan kartu"
            },
            "transaction": {
                "type": {
                    "cardReady": "Kartu diaktifkan",
                    "accountReady": "Rekening diaktifkan",
                    "deposit": "Isi saldo rekening",
                    "prepaidTopUp": "Isi saldo kartu prabayar",
                    "payment": "Pembayaran",
                    "decline": "Penolakan",
                    "refund": "Pengembalian dana",
                    "limitsChanging": "Limit sedang diubah",
                    "limitsChanged": "Limit diubah",
                    "cardWithdraw": "Transfer ke dompet",
                    "contractClosed": "Kontrak ditutup",
                    "cardBlock": "Kartu diblokir",
                    "cardFreeze": "Kartu dibekukan",
                    "cardUnfreeze": "Pembekuan kartu dicabut",
                    "cardPaid": "Penerbitan kartu bank",
                    "unknown": "Tidak diketahui"
                },
                "rejectReason": {
                    "approve": "Tidak berlaku",
                    "generic": "Terjadi masalah. Coba lagi. Jika masalah berlanjut, hubungi tim dukungan.",
                    "fraud_or_ban": "Terjadi masalah. Coba lagi. Jika masalah berlanjut, hubungi tim dukungan.",
                    "not_able_to_trace_back_to_original_transaction": "Terjadi masalah. Coba lagi. Jika masalah berlanjut, hubungi tim dukungan.",
                    "do_not_honour": "Kami tidak dapat memproses transaksi untuk pedagang ini.",
                    "card_not_effective": "Transaksi ditolak karena kartu Anda diblokir. Buka blokir kartu melalui aplikasi seluler atau hubungi tim dukungan untuk melanjutkan.",
                    "expired_card": "Kartu Anda sudah kedaluwarsa. Pesan kartu baru melalui aplikasi seluler.",
                    "incorrect_pin": "Sepertinya ada masalah dengan PIN Anda. Periksa kembali dan coba lagi. Jika masalah berlanjut, hubungi tim dukungan.",
                    "cvc2_or_cvv2_incorrect": "CVV salah. Periksa kode tiga digit di bagian belakang kartu Anda dan coba lagi.",
                    "incorrect_expiry_date": "Tanggal kedaluwarsa yang Anda masukkan salah. Periksa tanggal pada kartu atau di aplikasi seluler dan coba lagi.",
                    "invalid_card_number": "Nomor kartu yang Anda masukkan salah. Periksa nomor pada kartu atau di aplikasi seluler dan coba lagi.",
                    "blocked_merchant_country_code": "Kartu Anda tidak dapat digunakan untuk bertransaksi di negara ini.",
                    "insufficient_funds": "Saldo rekening Anda tidak cukup untuk menyelesaikan transaksi ini. Isi saldo rekening dan coba lagi.",
                    "exceeds_contactless_payments_daily_limit": "Transaksi ditolak karena melebihi limit pengeluaran harian Anda. Hubungi tim dukungan atau coba lagi besok.",
                    "exceeds_contactless_payments_monthly_limit": "Transaksi ditolak karena melebihi limit pengeluaran bulanan Anda. Hubungi tim dukungan atau coba lagi nanti.",
                    "exceeds_contactless_payments_transaction_limit": "Transaksi ditolak karena melebihi jumlah maksimum per transaksi. Hubungi tim dukungan.",
                    "exceeds_contactless_payments_weekly_limit": "Transaksi ditolak karena melebihi limit pengeluaran mingguan Anda. Hubungi tim dukungan atau coba lagi nanti.",
                    "exceeds_daily_overall_limit": "Transaksi ditolak karena melebihi limit pengeluaran harian kartu Anda. Hubungi tim dukungan atau coba lagi besok.",
                    "exceeds_internet_purchase_payments_daily_limit": "Transaksi ditolak karena melebihi limit transaksi online harian Anda. Hubungi tim dukungan atau coba lagi besok.",
                    "exceeds_internet_purchase_payments_monthly_limit": "Transaksi ditolak karena melebihi limit transaksi online bulanan Anda. Hubungi tim dukungan atau coba lagi nanti.",
                    "exceeds_internet_purchase_payments_transaction_limit": "Transaksi ditolak karena melebihi jumlah maksimum per transaksi. Hubungi tim dukungan.",
                    "exceeds_internet_purchase_payments_weekly_limit": "Transaksi ditolak karena melebihi limit transaksi online mingguan Anda. Hubungi tim dukungan atau coba lagi nanti.",
                    "exceeds_monthly_overall_limit": "Transaksi ditolak karena melebihi limit pengeluaran bulanan kartu Anda. Hubungi tim dukungan atau coba lagi nanti.",
                    "exceeds_purchases_daily_limit": "Transaksi ditolak karena melebihi limit pengeluaran harian kartu Anda. Hubungi tim dukungan atau coba lagi besok.",
                    "exceeds_purchases_monthly_limit": "Transaksi ditolak karena melebihi limit pengeluaran bulanan kartu Anda. Hubungi tim dukungan atau coba lagi nanti.",
                    "exceeds_purchases_transaction_limit": "Transaksi ditolak karena melebihi jumlah maksimum per transaksi. Hubungi tim dukungan.",
                    "exceeds_purchases_weekly_limit": "Transaksi ditolak karena melebihi limit pengeluaran mingguan kartu Anda. Hubungi tim dukungan atau coba lagi nanti.",
                    "exceeds_settlement_risk_limit": "Transaksi ditolak karena melebihi jumlah maksimum per transaksi. Hubungi tim dukungan untuk mendapatkan bantuan.",
                    "exceeds_weekly_overall_limit": "Transaksi ditolak karena melebihi limit pengeluaran mingguan kartu Anda. Hubungi tim dukungan atau coba lagi nanti.",
                    "exceeds_withdrawal_amount_limit": "Transaksi ditolak karena melebihi limit tarik tunai kartu Anda. Hubungi tim dukungan.",
                    "exceeds_withdrawal_maximum_limit": "Transaksi ditolak karena melebihi limit tarik tunai kartu Anda. Hubungi tim dukungan.",
                    "exceeds_withdrawal_minimum_limit": "Jumlah transaksi salah",
                    "exceeds_withdrawals_daily_limit": "Transaksi ditolak karena melebihi limit tarik tunai harian kartu Anda. Hubungi tim dukungan atau coba lagi besok.",
                    "exceeds_withdrawals_monthly_limit": "Transaksi ditolak karena melebihi limit tarik tunai bulanan kartu Anda. Hubungi tim dukungan atau coba lagi nanti.",
                    "exceeds_withdrawals_transaction_limit": "Transaksi ditolak karena melebihi batas penarikan tunai kartu. Hubungi tim dukungan atau coba lagi besok.",
                    "exceeds_withdrawals_weekly_limit": "Transaksi ditolak karena melebihi limit tarik tunai mingguan kartu Anda. Hubungi tim dukungan atau coba lagi nanti.",
                    "transaction_not_permitted_to_card_holder": "Jenis transaksi ini tidak didukung. Hubungi pedagang.",
                    "blocked_merchant_category_code": "Kami tidak dapat memproses transaksi untuk pedagang ini.",
                    "blocked_merchant_id": "Kami tidak dapat memproses transaksi untuk pedagang ini.",
                    "blocked_merchant_name": "Kami tidak dapat memproses transaksi untuk pedagang ini.",
                    "blocked_terminal_id": "Terjadi masalah. Coba lagi. Jika masalah berlanjut, hubungi tim dukungan.",
                    "no_card_record": "Terjadi masalah. Coba lagi. Jika masalah berlanjut, hubungi tim dukungan.",
                    "suspected_fraud": "Terjadi masalah. Coba lagi. Jika masalah berlanjut, hubungi tim dukungan.",
                    "token_not_effective": "Terjadi masalah. Coba lagi. Jika masalah berlanjut, hubungi tim dukungan.",
                    "client_system_malfunction": "Terjadi masalah. Coba lagi. Jika masalah berlanjut, hubungi tim dukungan.",
                    "system_malfunction": "Terjadi masalah. Coba lagi. Jika masalah berlanjut, hubungi tim dukungan.",
                    "contactless_payments_switched_off": "Transaksi ditolak karena pembayaran nirsentuh dinonaktifkan pada kartu Anda. Hubungi tim dukungan.",
                    "internet_purchase_payments_switched_off": "Transaksi ditolak karena pembelian online dinonaktifkan pada kartu Anda. Hubungi tim dukungan.",
                    "withdrawals_switched_off": "Transaksi ditolak karena fitur tarik tunai dinonaktifkan pada kartu Anda. Hubungi tim dukungan.",
                    "purchases_switched_off": "Transaksi ditolak karena fitur pembelian dinonaktifkan pada kartu Anda. Hubungi tim dukungan.",
                    "advice_acknowledged_no_financial_liability_accepted": "Kami tidak dapat memproses transaksi untuk pedagang ini.",
                    "merchant_without_3ds": "Kami tidak dapat memproses transaksi untuk pedagang ini."
                },
                "to": {
                    "single": "Ke",
                    "prepaidCard": "Ke kartu prabayar",
                    "wallet": "Ke dompet",
                    "account": "Ke rekening"
                },
                "from": {
                    "single": "Dari",
                    "prepaidCard": "Dari kartu prabayar",
                    "wallet": "Dari dompet",
                    "account": "Dari rekening"
                },
                "category": {
                    "transfers": "Penarikan",
                    "purchase": "Pembelian",
                    "cash": "Tarik tunai",
                    "other": "Lainnya",
                    "deposit": "Isi saldo"
                },
                "status": {
                    "failed": "Gagal",
                    "overOnetimeFailed": "Gagal (melebihi limit per transaksi)",
                    "overDailyFailed": "Gagal (melebihi limit harian)",
                    "overMonthlyFailed": "Gagal (melebihi limit bulanan)",
                    "complete": "Selesai"
                },
                "statsBlock": {
                    "title": "Transaksi",
                    "description": "Pengeluaran bulan {{month}}",
                    "spent": "Dibelanjakan",
                    "in": "pada bulan {{month}}"
                },
                "list": {
                    "emptyText": "Belum ada transaksi"
                },
                "single": {
                    "report": "Laporkan masalah"
                },
                "pendingPopover": {
                    "title": "Transaksi tertunda",
                    "cancelButtonText": "Tampilkan detail transaksi",
                    "text": "Validasi di blockchain sedang berlangsung. Proses ini bisa memakan waktu beberapa menit."
                }
            },
            "noDirectDeposit": {
                "warningTitle": "Setoran langsung tidak didukung",
                "alertTitle": "Kami memperbarui kontrak",
                "alertDescription": "Buka rekening baru dan pindahkan semua dana serta kartu Anda ke sana. Rekening baru lebih aman dan mendukung setoran langsung.",
                "buttonTitle": "Buka rekening baru"
            },
            "dogsInvite": {
                "title": "Mulai dengan kartu DOGS Anda",
                "subtitle": "Ajukan kartu DOGS di sini dan langsung isi saldonya dengan DOGS. Prosesnya cepat dan mudah, semua di satu tempat."
            }
        }
    },
    "welcome": {
        "title": "Tonhub",
        "titleDev": "Dompet Ton Sandbox",
        "subtitle": "Dompet TON yang simpel dan aman",
        "subtitleDev": "Dompet untuk pengembang",
        "createWallet": "Buat dompet baru",
        "importWallet": "Saya sudah punya dompet",
        "slogan": "Inilah Tonhub yang baru",
        "sloganDev": "Inilah Ton Sandbox",
        "slide_1": {
            "title": "Terlindungi",
            "subtitle": "Kontrak pintar yang andal, Touch ID atau Face ID dengan kode sandi, dan semua transaksi di blockchain terdesentralisasi"
        },
        "slide_2": {
            "title": "Dilengkapi kartu kripto keren",
            "subtitle": "Pesan kartu sekarang. Lakukan transfer internal dan pembelian dalam hitungan menit.\nSemuanya dengan kartu unik Tonhub"
        },
        "slide_3": {
            "title": "Cepat",
            "subtitle": "Berkat arsitektur TON yang unik, transaksi hanya memerlukan beberapa detik"
        }
    },
    "legal": {
        "title": "Informasi hukum",
        "subtitle": "Saya telah membaca dan menyetujui",
        "create": "Buat cadangan",
        "createSubtitle": "Simpan frasa pemulihan Anda dengan aman dan jangan bagikan kepada siapa pun. Jika perangkat hilang, frasa ini adalah satu-satunya cara untuk mengakses dompet Anda.",
        "privacyPolicy": "Kebijakan Privasi",
        "termsOfService": "Ketentuan Layanan"
    },
    "create": {
        "addNew": "Buat dompet baru",
        "inProgress": "Membuat…",
        "backupTitle": "Frasa pemulihan Anda",
        "backupSubtitle": "Catat 24 kata ini dengan urutan yang persis sama, lalu simpan di tempat rahasia.",
        "okSaved": "Oke, sudah saya simpan",
        "copy": "Salin ke papan klip"
    },
    "import": {
        "title": "Masukkan frasa pemulihan",
        "subtitle": "Akses kembali dompet Anda dengan memasukkan 24 kata rahasia yang Anda catat saat membuat dompet.",
        "fullSeedPlaceholder": "Masukkan 24 kata rahasia",
        "fullSeedPaste": "Atau tempel seluruh frasa pemulihan dengan spasi di antara setiap kata"
    },
    "secure": {
        "title": "Lindungi dompet Anda",
        "titleUnprotected": "Perangkat Anda tidak terlindungi",
        "subtitle": "Autentikasi biometrik dapat membantu memastikan hanya Anda yang menyetujui transfer.",
        "subtitleUnprotected": "Kami sangat menyarankan Anda mengaktifkan kode sandi perangkat untuk melindungi aset Anda.",
        "subtitleNoBiometrics": "Kami sangat menyarankan Anda mengaktifkan autentikasi biometrik di perangkat untuk melindungi aset Anda. Fitur ini membantu memastikan hanya Anda yang menyetujui transfer.",
        "messageNoBiometrics": "Kami sangat menyarankan Anda mengaktifkan autentikasi biometrik di perangkat untuk melindungi aset Anda.",
        "protectFaceID": "Aktifkan Face ID",
        "protectTouchID": "Aktifkan Touch ID",
        "protectBiometrics": "Aktifkan biometrik",
        "protectPasscode": "Aktifkan kode sandi perangkat",
        "upgradeTitle": "Perlu peningkatan versi",
        "upgradeMessage": "Izinkan aplikasi mengakses kunci dompet untuk meningkatkan versi. Tidak ada dana yang akan ditransfer selama proses ini. Pastikan Anda sudah mencadangkan kunci.",
        "allowUpgrade": "Izinkan peningkatan versi",
        "backup": "Cadangkan kata-kata rahasia",
        "onLaterTitle": "Atur nanti",
        "onLaterMessage": "Anda bisa mengatur perlindungan nanti di Pengaturan",
        "onLaterButton": "Atur nanti",
        "onBiometricsError": "Autentikasi biometrik gagal",
        "lockAppWithAuth": "Verifikasi identitas saat masuk ke aplikasi",
        "methodPasscode": "kode sandi",
        "passcodeSetupDescription": "PIN membantu melindungi dompet Anda dari akses tanpa izin"
    },
    "backup": {
        "title": "Frasa pemulihan Anda",
        "subtitle": "Catat 24 kata berikut sesuai urutannya, lalu simpan di tempat yang aman dan rahasia."
    },
    "backupIntro": {
        "title": "Cadangkan dompet Anda",
        "subtitle": "Anda yakin sudah menyimpan 24 kata rahasia Anda?",
        "saved": "Ya, sudah saya simpan",
        "goToBackup": "Belum, buat cadangan"
    },
    "errors": {
        "incorrectWords": {
            "title": "Kata tidak cocok",
            "message": "Kata-kata rahasia yang Anda masukkan salah. Periksa kembali dan coba lagi."
        },
        "secureStorageError": {
            "title": "Kesalahan penyimpanan aman",
            "message": "Data tidak dapat disimpan."
        },
        "title": "Ups!",
        "invalidNumber": "Angka tidak valid. Periksa input Anda dan coba lagi.",
        "codeTooManyAttempts": "Terlalu banyak percobaan. Coba lagi dalam 15 menit.",
        "codeInvalid": "Kode yang Anda masukkan tidak valid. Periksa kodenya dan coba lagi.",
        "unknown": "Waduh, terjadi kesalahan yang tidak diketahui. Kami pun belum tahu penyebabnya. Bisa coba matikan lalu nyalakan kembali?"
    },
    "confirm": {
        "logout": {
            "title": "Anda yakin ingin memutuskan koneksi dompet dari aplikasi ini dan menghapus semua data Anda dari aplikasi?",
            "selectedWalletMessage": "Hanya dompet ini yang akan dihapus dari perangkat ini. Sebelum memutuskan koneksi, pastikan Anda sudah menyimpan frasa pemulihannya.",
            "message": "Semua akun akan dihapus dari perangkat ini. Sebelum melanjutkan, pastikan Anda sudah mencadangkan 24 kata rahasia Anda."
        },
        "changeCurrency": "Ganti mata uang utama ke {{currency}}"
    },
    "neocrypto": {
        "buttonTitle": "beli",
        "alert": {
            "title": "Cara kerja pembayaran",
            "message": "Isi kolom wajib -> Pilih aset kripto, lalu masukkan alamat dompet dan jumlah yang ingin dibeli -> Lanjutkan ke pembayaran -> Masukkan data penagihan dengan benar. Mitra kami memproses pembayaran kartu kredit Anda dengan aman -> Selesaikan pembelian. Tidak perlu akun!"
        },
        "title": "Beli GRAM dengan kartu kredit dalam USD, EUR, atau RUB",
        "description": "Anda akan diarahkan ke Neocrypto. Layanan pembayaran disediakan oleh Neocrypto, platform terpisah milik pihak ketiga.\n\nBaca dan setujui Ketentuan Layanan Neocrypto sebelum menggunakan layanannya.",
        "doNotShow": "Jangan tampilkan lagi untuk Neocrypto",
        "termsAndPrivacy": "Saya telah membaca dan menyetujui ",
        "confirm": {
            "title": "Anda yakin ingin menutup formulir ini?",
            "message": "Semua perubahan Anda akan dibuang"
        }
    },
    "known": {
        "deposit": "Setoran",
        "depositOk": "Setoran diterima",
        "withdraw": "Permintaan penarikan {{coins}} GRAM",
        "withdrawAll": "Ajukan penarikan semua koin",
        "withdrawLiquid": "Tarik",
        "withdrawCompleted": "Penarikan selesai",
        "withdrawRequested": "Penarikan diajukan",
        "upgrade": "Tingkatkan versi kode ke {{hash}}",
        "upgradeOk": "Peningkatan versi selesai",
        "cashback": "Tokenback",
        "tokenSent": "Token terkirim",
        "tokenReceived": "Token diterima",
        "holders": {
            "topUpTitle": "Jumlah isi saldo",
            "accountTopUp": "Isi saldo sebesar {{amount}} GRAM",
            "accountJettonTopUp": "Isi saldo rekening",
            "limitsChange": "Perubahan limit",
            "limitsTitle": "Limit",
            "limitsOneTime": "Per transaksi",
            "limitsDaily": "Harian",
            "limitsMonthly": "Bulanan",
            "accountLimitsChange": "Perubahan limit"
        }
    },
    "jetton": {
        "token": "token",
        "productButtonTitle": "Token",
        "productButtonSubtitle": "{{jettonName}} dan {{count}} lainnya",
        "hidden": "Token tersembunyi",
        "liquidPoolDescriptionDedust": "Likuiditas {{name0}}/{{name1}} di DeDust DEX",
        "liquidPoolDescriptionStonFi": "Likuiditas {{name0}}/{{name1}} di STON.fi DEX",
        "emptyBalance": "Saldo kosong",
        "jettonsNotFound": "Token tidak ditemukan"
    },
    "connections": {
        "extensions": "Ekstensi",
        "connections": "Koneksi"
    },
    "accounts": {
        "active": "Aktif",
        "noActive": "Tidak ada rekening aktif",
        "disabled": "Tersembunyi",
        "alertActive": "Tandai {{symbol}} sebagai aktif",
        "alertDisabled": "Sembunyikan {{symbol}}",
        "description": "Untuk menampilkan atau menyembunyikan rekening di beranda, tekan lama tombol rekening di beranda atau ketuk rekening di menu ini.",
        "noAccounts": "Anda belum memiliki rekening"
    },
    "spamFilter": {
        "minAmount": "Jumlah minimum GRAM",
        "dontShowComments": "Sembunyikan komentar pada transaksi spam",
        "minAmountDescription": "Transaksi di bawah {{amount}} GRAM akan otomatis ditandai sebagai spam",
        "applyConfig": "Terapkan pengaturan filter spam yang dipilih",
        "denyList": "Filter spam manual",
        "denyListEmpty": "Tidak ada alamat yang diblokir",
        "unblockConfirm": "Buka blokir alamat",
        "blockConfirm": "Tandai alamat sebagai spam",
        "description": "Untuk memblokir alamat secara manual, buka menu transaksi atau alamat dan pilih “Tandai alamat sebagai spam”."
    },
    "security": {
        "title": "Keamanan",
        "passcodeSettings": {
            "setupTitle": "Atur PIN",
            "confirmTitle": "Konfirmasi PIN",
            "changeTitle": "Ubah PIN",
            "resetTitle": "Atur ulang PIN",
            "resetDescription": "Jika lupa PIN, Anda dapat mengatur ulang PIN dengan memasukkan 24 kata rahasia yang Anda catat saat membuat dompet.",
            "resetAction": "Atur ulang",
            "error": "PIN salah",
            "tryAgain": "Coba lagi",
            "success": "PIN berhasil diatur",
            "enterNew": "Buat PIN",
            "confirmNew": "Konfirmasi PIN baru",
            "enterCurrent": "Masukkan PIN Anda",
            "enterPrevious": "Masukkan PIN saat ini",
            "enterNewDescription": "PIN memberikan perlindungan tambahan saat Anda menggunakan aplikasi",
            "changeLength": "Gunakan PIN {{length}} digit",
            "forgotPasscode": "Lupa PIN?",
            "logoutAndReset": "Keluar dan hapus semua data dompet di perangkat ini"
        },
        "auth": {
            "biometricsPermissionCheck": {
                "title": "Perlu izin",
                "message": "Izinkan aplikasi menggunakan biometrik untuk memverifikasi identitas Anda",
                "openSettings": "Buka pengaturan",
                "authenticate": "Verifikasi dengan kode sandi"
            },
            "biometricsSetupAgain": {
                "title": "Data biometrik baru terdeteksi",
                "message": "Atur ulang biometrik di pengaturan keamanan",
                "setup": "Atur",
                "authenticate": "Lanjutkan dengan kode sandi"
            },
            "biometricsReenable": {
                "title": "Aktifkan kembali biometrik?",
                "message": "Data biometrik pada perangkat Anda berubah sehingga autentikasi biometrik dinonaktifkan. Anda dapat mengaktifkannya kembali sekarang.",
                "enable": "Aktifkan",
                "notNow": "Nanti saja"
            },
            "biometricsCooldown": {
                "title": "Biometrik dinonaktifkan sementara",
                "message": "Coba lagi nanti atau kunci perangkat dan buka kembali dengan kode sandi perangkat untuk mengaktifkan biometrik."
            },
            "biometricsCorrupted": {
                "title": "Biometrik tidak tersedia dan PIN belum diatur",
                "message": "Sebelum mengetuk “Pulihkan”, pastikan Anda memiliki 24 kata rahasia Anda. Saat Anda mengetuk “Pulihkan”, Anda akan keluar dan data dompet di perangkat ini akan dihapus. Gunakan kata-kata tersebut untuk memulihkan dompet Anda.",
                "messageLogout": "Mengetuk “Keluar” akan menghapus semua dompet dari perangkat ini. Pastikan dahulu Anda dapat memulihkan semuanya.",
                "logout": "Keluar",
                "restore": "Pulihkan"
            },
            "canceled": {
                "title": "Dibatalkan",
                "message": "Autentikasi dibatalkan. Coba lagi."
            }
        }
    },
    "report": {
        "title": "Laporkan",
        "scam": "penipuan",
        "bug": "bug",
        "spam": "spam",
        "offense": "konten yang menyinggung",
        "posted": "Laporan Anda terkirim",
        "error": "Gagal mengirim laporan",
        "message": "Pesan (wajib)",
        "reason": "Alasan pelaporan"
    },
    "review": {
        "title": "Ulas ekstensi",
        "rating": "nilai",
        "review": "Ulasan (opsional)",
        "heading": "Judul",
        "error": "Gagal memposting ulasan",
        "posted": "Terima kasih atas masukan Anda!",
        "postedDescription": "Ulasan Anda akan diterbitkan setelah ditinjau"
    },
    "deleteAccount": {
        "title": "Anda yakin ingin menghapus akun Anda?",
        "action": "Hapus akun dan semua data",
        "logOutAndDelete": "Keluar dan hapus semua data",
        "description": "Semua data dan dompet yang dipilih akan dihapus dari perangkat ini. Akun blockchain Anda juga akan dihapus.\nAnda perlu mentransfer semua koin GRAM ke dompet lain. Sebelum melanjutkan, pastikan saldo akun Anda lebih dari {{amount}} GRAM untuk menyelesaikan transaksi.",
        "complete": "Akun telah dihapus",
        "error": {
            "hasNfts": "Masih ada NFT di dompet Anda. Untuk menghapus akun, kirim NFT tersebut ke dompet lain.",
            "fetchingNfts": "Kami tidak dapat memeriksa apakah masih ada NFT di dompet Anda. Untuk menghapus akun, pastikan tidak ada NFT di dompet ini.",
            "hasUSDTBalanceTitle": "Anda memiliki saldo USDT di dompet",
            "hasUSDTBalanceMessage": "Untuk menghapus akun, kirim USDT Anda ke dompet lain."
        },
        "confirm": {
            "selectedWalletTitle": "Hapus dompet yang dipilih?",
            "selectedWalletMessage": "Hanya dompet ini yang akan dihapus dari aplikasi. Semua GRAM di dompet ini akan ditransfer ke alamat yang Anda tentukan.\nPeriksa alamat penerima dengan teliti sebelum melanjutkan. Transaksi ini dikenai biaya standar blockchain.",
            "title": "Anda yakin ingin menghapus akun dan semua data dari aplikasi ini?",
            "message": "Akun dan semua data Anda akan dihapus dari aplikasi ini dan semua koin GRAM akan ditransfer ke alamat dompet yang Anda tentukan.\nPeriksa alamat penerima dengan teliti sebelum melanjutkan. Transaksi ini dikenai biaya standar blockchain."
        },
        "checkRecipient": "Periksa penerima",
        "checkRecipientDescription": "Untuk menonaktifkan akun, Anda harus mentransfer semua dana ke dompet lain (alamat penerima). Periksa alamat dengan teliti sebelum melanjutkan."
    },
    "logout": {
        "title": "Anda yakin ingin keluar dari {{name}}?",
        "logoutDescription": "Akses ke dompet akan dinonaktifkan. Apakah Anda sudah menyimpan frasa pemulihan Anda?"
    },
    "contacts": {
        "title": "Kontak",
        "contact": "Kontak",
        "unknown": "Tidak diketahui",
        "contacts": "Kontak saya",
        "name": "Nama depan",
        "lastName": "Nama belakang",
        "company": "Perusahaan",
        "add": "Tambah kontak",
        "edit": "Edit",
        "save": "Simpan",
        "notes": "Catatan",
        "alert": {
            "name": "Nama tidak valid",
            "nameDescription": "Nama kontak tidak boleh kosong atau lebih dari 126 karakter",
            "notes": "Kolom tidak valid",
            "notesDescription": "Setiap kolom kontak tidak boleh melebihi 280 karakter"
        },
        "delete": "Hapus kontak",
        "empty": "Belum ada kontak",
        "description": "Untuk menambahkan alamat ke kontak, tekan lama transaksi atau alamat, ketuk tombol “Tambah kontak” jika tersedia, atau pilih alamat dari transaksi terbaru di bawah.",
        "contactAddress": "Alamat kontak",
        "search": "Nama atau alamat dompet",
        "new": "Kontak baru"
    },
    "currency": {
        "USD": "Dolar AS",
        "EUR": "Euro",
        "RUB": "Rubel Rusia",
        "GBP": "Pound sterling Inggris",
        "CHF": "Franc Swiss",
        "CNY": "Yuan Tiongkok",
        "KRW": "Won Korea Selatan",
        "IDR": "Rupiah Indonesia",
        "INR": "Rupee India",
        "JPY": "Yen Jepang"
    },
    "txActions": {
        "addressShare": "Bagikan alamat",
        "addressContact": "Tambahkan alamat ke kontak",
        "addressContactEdit": "Edit kontak",
        "addressMarkSpam": "Tandai alamat sebagai spam",
        "viewInExplorer": "Lihat di penjelajah blockchain",
        "txShare": "Bagikan transaksi",
        "txRepeat": "Ulangi transaksi",
        "view": "Lihat di Tonviewer",
        "share": {
            "address": "Alamat TON",
            "transaction": "Transaksi TON"
        }
    },
    "hardwareWallet": {
        "ledger": "Ledger",
        "title": "Hubungkan Ledger",
        "description": "Dompet perangkat keras Ledger Anda",
        "installationIOS": "Buka kunci Ledger, hubungkan ke ponsel Anda melalui Bluetooth, lalu izinkan akses untuk Tonhub.",
        "installationAndroid": "Buka kunci Ledger, hubungkan ke ponsel Anda melalui Bluetooth atau kabel USB, lalu izinkan akses untuk Tonhub.",
        "installationGuide": "Panduan menghubungkan Ledger ke TON",
        "connectionDescriptionAndroid": "Hubungkan Ledger melalui USB atau Bluetooth",
        "connectionDescriptionIOS": "Hubungkan Ledger melalui Bluetooth",
        "connectionHIDDescription_1": "1. Nyalakan Ledger dan buka kuncinya",
        "connectionHIDDescription_2": "2. Ketuk “Lanjutkan”",
        "openTheAppDescription": "Buka aplikasi TON di Ledger Anda",
        "unlockLedgerDescription": "Buka kunci Ledger Anda",
        "chooseAccountDescription": "Pilih akun yang ingin digunakan",
        "bluetoothScanDescription_1": "1. Nyalakan Ledger dan buka kuncinya",
        "bluetoothScanDescription_2": "2. Pastikan Bluetooth sudah aktif",
        "bluetoothScanDescription_3": "3. Ketuk “Pindai” untuk mencari perangkat yang tersedia, lalu pilih Ledger Nano X yang sesuai",
        "bluetoothScanDescription_3_and": "3. Ketuk “Pindai” untuk mencari perangkat yang tersedia. Kami memerlukan akses ke lokasi perangkat dan izin untuk mencari perangkat di sekitar.",
        "bluetoothScanDescription_4_and": "4. Lalu pilih Ledger Nano X yang sesuai",
        "openAppVerifyAddress": "Periksa alamat akun yang Anda pilih. Saat diminta, verifikasi alamat tersebut dengan aplikasi TON di Ledger.",
        "devices": "Perangkat Anda",
        "connection": "Koneksi",
        "actions": {
            "connect": "Hubungkan Ledger",
            "selectAccount": "Pilih akun",
            "account": "Akun #{{account}}",
            "loadAddress": "Verifikasi alamat",
            "connectHid": "Hubungkan Ledger melalui USB",
            "connectBluetooth": "Hubungkan Ledger melalui Bluetooth",
            "scanBluetooth": "Pindai lagi",
            "confirmOnLedger": "Verifikasi di Ledger",
            "sending": "Menunggu transaksi",
            "sent": "Transaksi terkirim",
            "mainAddress": "Alamat utama",
            "givePermissions": "Berikan izin"
        },
        "confirm": {
            "add": "Anda yakin ingin menambahkan aplikasi ini?",
            "remove": "Anda yakin ingin menghapus aplikasi ini?"
        },
        "errors": {
            "bleTitle": "Kesalahan Bluetooth",
            "noDevice": "Perangkat tidak ditemukan",
            "appNotOpen": "Aplikasi TON belum dibuka di Ledger",
            "openApp": "Buka aplikasi TON di Ledger Anda",
            "turnOnBluetooth": "Aktifkan Bluetooth dan coba lagi",
            "lostConnection": "Koneksi ke Ledger terputus",
            "transactionNotFound": "Transaksi tidak ditemukan",
            "transactionRejected": "Transaksi ditolak",
            "transferFailed": "Transfer gagal",
            "permissions": "Izinkan akses Bluetooth dan lokasi",
            "unknown": "Kesalahan tidak diketahui",
            "reboot": "Mulai ulang perangkat Anda dan coba lagi",
            "turnOnLocation": "Aktifkan layanan lokasi dan coba lagi. Layanan ini diperlukan untuk mencari perangkat di sekitar.",
            "locationServicesUnauthorized": "Akses ke layanan lokasi tidak diizinkan",
            "bluetoothScanFailed": "Pemindaian Bluetooth gagal",
            "unsafeTransfer": "Izinkan penandatanganan buta di aplikasi TON Ledger",
            "userCanceled": "Ditolak di Ledger",
            "updateApp": "Perbarui aplikasi TON ke versi terbaru di Ledger Live",
            "permissionsIos": "Izinkan akses Bluetooth"
        },
        "moreAbout": "Selengkapnya tentang Ledger",
        "verifyAddress": {
            "title": "Konfirmasi alamat di Ledger",
            "message": "Verifikasi alamat ini di perangkat Ledger Anda: {{address}}",
            "action": "Verifikasi",
            "invalidAddressTitle": "Alamat tidak valid",
            "invalidAddressMessage": "Alamat ini tidak valid. Periksa alamat dan coba lagi.",
            "failed": "Gagal memverifikasi alamat",
            "failedMessage": "Hubungkan kembali Ledger dan coba lagi",
            "verifying": "Konfirmasi di Ledger",
            "validAddressTitle": "Alamat ini valid"
        }
    },
    "devTools": {
        "webView": {
            "domainKey": "Kunci domain",
            "createDomainKey": "Buat kunci domain",
            "exists": "Ada",
            "missing": "Kunci domain tidak ada",
            "mainButtonApi": "API tombol utama",
            "statusBarApi": "API bilah status",
            "toasterApi": "API notifikasi singkat",
            "queryApi": "API kueri"
        },
        "logs": {
            "empty": "Tidak ada kesalahan untuk dikirim",
            "result": "Terkirim: {{sent}}, gagal: {{failed}}",
            "confirmClear": "Anda yakin ingin menghapus semua kesalahan yang tersimpan?",
            "clear": "Hapus semua kesalahan",
            "cleared": "Semua kesalahan dihapus",
            "title": "Log kesalahan",
            "stored": "Kesalahan tersimpan",
            "sending": "Mengirim… ({{sent}}/{{total}})",
            "sendAll": "Kirim semua kesalahan",
            "refresh": "Segarkan",
            "recent": "Kesalahan terbaru"
        },
        "storage": {
            "kind": "Jenis penyimpanan",
            "ref": "Referensi penyimpanan",
            "key": "Kunci penyimpanan",
            "biometrics": "Status biometrik",
            "unset": "Belum diatur",
            "passcode": "Status kode sandi",
            "check": "Periksa kembali status penyimpanan kunci",
            "local": "Penyimpanan lokal WebView",
            "openHolders": "Buka rekening Holders terlebih dahulu untuk memeriksa status",
            "object": "Objek LocalStorage",
            "readWrite": "Baca/tulis LocalStorage",
            "size": "Ukuran LocalStorage",
            "count": "Jumlah kunci",
            "noKeys": "Tidak ada kunci"
        },
        "unavailable": "Tidak tersedia",
        "available": "Tersedia",
        "copyPrivateKeyTitle": "Salin kunci privat ke papan klip",
        "copyPrivateKeyWarning": "PERINGATAN! Menyalin kunci privat ke papan klip tidak aman. Jika Anda melanjutkan, risiko ditanggung sendiri. Gunakan hanya untuk mengekspor ke dompet Phantom.",
        "copySolanaKey": "Salin kunci privat Solana",
        "clearCache": "Bersihkan cache dan atur ulang",
        "storageStatus": "Status penyimpanan",
        "screenProtector": "Perlindungan layar",
        "enabled": "Aktif",
        "disabled": "Nonaktif",
        "refetchCards": "Ambil ulang data kartu",
        "refetchStatus": "Ambil ulang status",
        "devWebView": "WebView pengembang",
        "exportWallets": "🔐 Ekspor dompet dengan PGP",
        "importWallets": "📥 Impor dompet dengan PGP",
        "openLedgerSignData": "Buka LedgerSignData",
        "storeCode": "Kode toko",
        "countryCode": "Kode negara",
        "holdersChat": "Obrolan AI Holders",
        "greeting": "Halo, apa kabar?",
        "flags": {
            "endpoint": "Endpoint Whales Connect",
            "resetTo": "Atur ulang ke {{endpoint}}?",
            "flag": "Penanda: {{key}}",
            "restart": "Mulai ulang aplikasi untuk menerapkan perubahan.",
            "reset": "Atur ulang",
            "defaultValue": "{{value}} (bawaan)",
            "prompt": "Nilai bawaan: {{endpoint}}. Kosongkan untuk kembali ke nilai bawaan."
        },
        "ledger": {
            "notConnected": "Tidak terhubung",
            "title": "Tanda tangani data aplikasi dengan Ledger",
            "dataCell": "Sel data (Base64)",
            "extCell": "Sel ekstensi (Base64)",
            "request": "Permintaan",
            "signature": "Tanda tangan",
            "cell": "Sel",
            "timestamp": "Stempel waktu"
        },
        "pgp": {
            "noWallet": "Belum ada dompet yang dipilih",
            "enterKey": "Masukkan kunci publik PGP penerima",
            "invalidKey": "Format kunci publik PGP tidak valid",
            "encrypted": "Berhasil dienkripsi!",
            "encryptFailed": "Gagal mengenkripsi dompet",
            "exportTitle": "Ekspor PGP",
            "exportHint": "Enkripsi frasa pemulihan dompet Anda saat ini dengan PGP. Masukkan kunci publik penerima untuk membuat cadangan terenkripsi.",
            "wallet": "Dompet yang akan diekspor",
            "recipientKey": "Kunci publik PGP penerima",
            "encrypting": "Mengenkripsi…",
            "encrypt": "🔐 Enkripsi",
            "message": "Pesan terenkripsi",
            "sendHint": "Ketuk untuk menyalin. Kirim pesan terenkripsi ini kepada penerima.",
            "loadFailed": "Gagal memuat pasangan kunci PGP",
            "created": "Pasangan kunci PGP berhasil dibuat!",
            "createFailed": "Gagal membuat pasangan kunci PGP",
            "paste": "Tempel pesan terenkripsi",
            "missingKeys": "Tidak ada pasangan kunci. Muat atau buat pasangan kunci terlebih dahulu.",
            "invalidMessage": "Format pesan terenkripsi PGP tidak valid",
            "walletMissing": "Tidak ada dompet dalam data yang telah didekripsi",
            "invalidPhrase": "Frasa pemulihan dalam data terenkripsi tidak valid",
            "alreadyExists": "Kedua versi dompet sudah ada",
            "imported": "Dompet “{{name}}” berhasil diimpor",
            "decryptFailed": "Gagal mendekripsi pesan. Pastikan pesan dienkripsi dengan kunci publik Anda.",
            "importTitle": "Impor PGP",
            "importHint": "Impor dompet dari cadangan yang dienkripsi dengan PGP. Bagikan kunci publik Anda kepada pengirim, lalu tempel pesan terenkripsi di bawah.",
            "publicKey": "Kunci publik Anda",
            "noKeypair": "Anda belum memiliki pasangan kunci PGP. Buat pasangan kunci untuk menerima cadangan dompet terenkripsi.",
            "creating": "Membuat…",
            "create": "🔐 Buat pasangan kunci PGP",
            "unlockHint": "Pasangan kunci PGP Anda tersimpan dengan aman. Buka kuncinya untuk melihat kunci publik Anda.",
            "unlock": "🔓 Buka akses ke pasangan kunci PGP",
            "share": "Bagikan kunci publik ini kepada pengirim agar mereka dapat mengenkripsi cadangan untuk Anda.",
            "copyPublic": "📋 Salin kunci publik",
            "pasteHint": "Tempel pesan terenkripsi yang Anda terima.",
            "importing": "Mengimpor…",
            "importWallet": "📥 Impor dompet",
            "complete": "✅ Impor selesai"
        },
        "switchNetwork": "Jaringan",
        "switchNetworkAlertTitle": "Beralih ke jaringan {{network}}",
        "switchNetworkAlertMessage": "Anda yakin ingin beralih jaringan?",
        "switchNetworkAlertAction": "Beralih",
        "copySeed": "Salin frasa pemulihan",
        "copySeedAlertTitle": "Menyalin frasa pemulihan 24 kata ke papan klip",
        "copySeedAlertMessage": "PERINGATAN! Menyalin frasa pemulihan 24 kata ke papan klip tidak aman. Jika Anda melanjutkan, risiko ditanggung sendiri.",
        "copySeedAlertAction": "Salin",
        "holdersOfflineApp": "Aplikasi offline Holders"
    },
    "wallets": {
        "choose_versions": "Pilih dompet yang ingin ditambahkan",
        "noVersionTitle": "Pilih versi",
        "noVersionDescription": "Belum ada versi dompet yang dipilih",
        "switchToAlertTitle": "Beralih ke {{wallet}}",
        "switchToAlertMessage": "Anda yakin ingin beralih dompet?",
        "switchToAlertAction": "Beralih",
        "addNewTitle": "Tambah dompet",
        "addNewAlertTitle": "Menambahkan dompet baru",
        "addNewAlertMessage": "Anda yakin ingin menambahkan dompet baru?",
        "addNewAlertAction": "Tambah",
        "alreadyExistsAlertTitle": "Dompet sudah ada",
        "alreadyExistsAlertMessage": "Dompet dengan alamat ini sudah ada",
        "settings": {
            "changeAvatar": "Ubah avatar",
            "selectAvatarTitle": "Gambar",
            "selectColorTitle": "Warna latar belakang"
        }
    },
    "webView": {
        "errorWithCode": "Kesalahan {{code}}: {{error}}",
        "checkInternetAndReload": "Periksa koneksi internet Anda dan coba muat ulang halaman",
        "contactSupportOrTryToReload": "Hubungi tim dukungan atau coba muat ulang halaman",
        "contactSupport": "Hubungi tim dukungan"
    },
    "appAuth": {
        "description": "Untuk melanjutkan proses masuk ke aplikasi"
    },
    "screenCapture": {
        "title": "Tangkapan layarnya bagus, tetapi ini tidak aman",
        "description": "Kami sangat menyarankan agar Anda tidak menyimpan salinan digital frasa pemulihan yang tidak terenkripsi, baik di komputer, di akun online, maupun sebagai tangkapan layar.",
        "action": "Oke, saya terima risikonya"
    },
    "onboarding": {
        "avatar": "Di sini Anda dapat mengubah avatar dan nama dompet",
        "wallet": "Di sini Anda dapat menambahkan dompet baru atau beralih antardompet",
        "price": "Di sini Anda dapat mengubah mata uang utama"
    },
    "newAddressFormat": {
        "title": "Format alamat",
        "fragmentTitle": "Jenis alamat baru",
        "learnMore": "Tentang alamat baru",
        "shortDescription": "Pembaruan alamat akan membuat blockchain TON lebih aman dan stabil. Semua aset yang dikirim ke alamat lama tetap akan masuk ke dompet Anda.",
        "description_0_0": "Baru-baru ini, TON ",
        "description_0_link": "mengumumkan pembaruan format alamat",
        "description_0_1": " dan meminta semua dompet mendukung format baru ini.",
        "title_1": "Mengapa?",
        "description_1": "Pembaruan ini membantu pengembang membedakan alamat dompet dari alamat kontrak dan mencegah kesalahan saat mengirim transaksi.",
        "title_2": "Apa yang perlu Anda lakukan?",
        "description_2": "Ketuk tombol pada layar sebelumnya dan izinkan kami menampilkan semua alamat di aplikasi dalam format baru. Anda dapat kembali ke format lama di Pengaturan.",
        "title_3": "Bagaimana dengan alamat lama?",
        "description_3": "Semua GRAM, token, NFT, dan aset lain yang dikirim ke alamat lama tetap akan masuk ke dompet Anda.",
        "description_4": "Detail teknis pembaruan dapat dilihat di",
        "action": "Gunakan {{format}}",
        "oldAddress": "Alamat lama",
        "newAddress": "Alamat baru",
        "bannerTitle": "Perbarui alamat Anda",
        "bannerDescription": "Dari EQ ke UQ"
    },
    "changelly": {
        "title": "Changelly adalah layanan penukaran kripto instan tanpa kustodi",
        "description": "Anda akan menggunakan layanan Changelly yang dikelola pihak independen yang tidak berafiliasi dengan Tonhub.\nUntuk melanjutkan, Anda harus menyetujui Ketentuan Penggunaan dan Kebijakan Privasi.",
        "dontShowTitle": "Jangan tampilkan lagi untuk Changelly",
        "bannerTitle": "Setoran USDC",
        "bannerDescription": "Tron, Solana, Ethereum, dan Polygon kini tersedia!",
        "tonhubBannerTitle": "Changelly kini hadir di Tonhub!",
        "tonhubBannerDescription": "Setor dari blockchain lain",
        "minimumAmount": "Jumlah minimum: {{amount}}",
        "maximumAmount": "Jumlah maksimum: {{amount}}"
    },
    "order": {
        "enterAmount": "Masukkan jumlah transfer",
        "give": "Anda bayar",
        "get": "Anda terima",
        "exchangeRate": "Kurs",
        "networkServiceFee": "Biaya jaringan dan layanan",
        "serviceFee": "Biaya layanan",
        "poweredBy": "Didukung oleh",
        "continue": "Lanjutkan",
        "sendToDeposit": "Kirim {{currency}} ke alamat setoran",
        "waitingTransfer": "Menunggu transfer…",
        "amount": "Jumlah",
        "address": "Alamat",
        "network": "Jaringan",
        "youSend": "Anda kirim",
        "wallet": "Dompet",
        "youGet": "Anda terima",
        "closeOrder": "Tutup pesanan",
        "deposit": "Setor",
        "underReview": "Sedang ditinjau",
        "reviewDescription": "Changelly sedang meninjau transfer Anda. Harap tunggu dan jangan kirim dana lagi.",
        "waitingForTransfer": "Menunggu transfer",
        "chooseCrypto": "Pilih aset kripto",
        "chooseAsset": "Pilih aset yang ingin Anda terima:",
        "orderCloseTitle": "Anda yakin ingin menutup pesanan ini?",
        "orderCloseDescription": "Setelah pesanan ditutup, semua dana yang sudah dikirim ke alamat yang diberikan akan hilang selamanya dan tidak dapat dipulihkan.\n\nJika ada kendala atau pertanyaan, hubungi tim dukungan kami.",
        "orderCloseConfirm": "Ya, saya setuju untuk menutup pesanan",
        "contactSupport": "Hubungi tim dukungan",
        "info": {
            "title": {
                "pending": "Setoran sedang diproses",
                "success": "Setoran berhasil",
                "failure": "Setoran gagal"
            },
            "description": {
                "pending": "Pembayaran diterima. Pengisian saldo akan memakan waktu 5 menit hingga 10 jam.",
                "success": "Aset kripto sudah masuk ke akun Anda",
                "failure": "Pembayaran gagal. Hubungi tim dukungan."
            },
            "notifications": {
                "amountCopiedSuccess": "Jumlah berhasil disalin",
                "payAddressCopiedSuccess": "Alamat berhasil disalin",
                "orderClosedSuccess": "Pesanan berhasil ditutup"
            },
            "status": {
                "pending": "Dalam perjalanan",
                "success": "Pembayaran berhasil",
                "failure": "Pembayaran gagal"
            }
        }
    },
    "w5": {
        "banner": {
            "title": "Tambah dompet W5",
            "description": "Transfer USDT tanpa membayar gas dengan GRAM"
        },
        "update": {
            "title": "Tingkatkan dompet ke W5",
            "subtitle_1": "Transfer USDT tanpa membayar gas dengan GRAM",
            "description_1": "Anda tidak lagi memerlukan GRAM untuk mengirim USDT. Biaya transaksi dapat dibayar dari saldo token Anda.",
            "subtitle_2": "Hemat biaya",
            "description_2": "Dengan W5, Anda bisa melakukan 60 kali lebih banyak operasi dalam satu transaksi dan menghemat banyak biaya.",
            "subtitle_3": "Frasa pemulihan Anda tidak berubah",
            "description_3": "Dompet V4 dan W5 menggunakan frasa pemulihan yang sama. Anda dapat beralih versi kapan saja dengan memilih alamat yang diinginkan di bagian atas beranda.",
            "switch_button": "Beralih ke W5"
        },
        "gaslessInfo": "Anda tidak perlu GRAM untuk membayar gas saat mengirim token ini. Biaya akan langsung dipotong dari saldo token Anda."
    },
    "browser": {
        "suggestions": {
            "tonviewer": "Penjelajah TON dari Tonviewer: analisis blockchain",
            "stonFi": "STON.fi — DEX berbasis AMM untuk blockchain TON",
            "domains": "Beli domain .ton",
            "cryptoBlog": "Blog Crypto Penetration 🔩",
            "getgems": "Getgems — Pasar NFT di TON"
        },
        "listings": {
            "categories": {
                "other": "Lainnya",
                "exchange": "Bursa",
                "defi": "DeFi",
                "nft": "NFT",
                "games": "Game",
                "social": "Sosial",
                "utils": "Utilitas",
                "services": "Layanan"
            },
            "title": "Untuk Anda"
        },
        "refresh": "Muat ulang",
        "back": "Kembali",
        "forward": "Maju",
        "share": "Bagikan",
        "search": {
            "placeholder": "Cari",
            "invalidUrl": "URL tidak valid",
            "urlNotReachable": "URL tidak dapat diakses",
            "suggestions": {
                "web": "Cari di {{engine}}",
                "ddg": "DuckDuckGo",
                "google": "Google"
            }
        },
        "alertModal": {
            "message": "Anda akan membuka aplikasi web pihak ketiga. Kami tidak bertanggung jawab atas konten atau keamanan aplikasi pihak ketiga.",
            "action": "Buka"
        }
    },
    "swap": {
        "title": "DeDust.io — DEX berbasis AMM di The Open Network",
        "description": "Anda akan menggunakan layanan DeDust.io yang dikelola pihak independen yang tidak berafiliasi dengan Tonhub.\nUntuk melanjutkan, Anda harus menyetujui Ketentuan Penggunaan dan Kebijakan Privasi.",
        "termsAndPrivacy": "Saya telah membaca dan menyetujui ",
        "dontShowTitle": "Jangan tampilkan lagi untuk DeDust.io"
    },
    "mandatoryAuth": {
        "title": "Periksa cadangan Anda",
        "description": "Aktifkan verifikasi saat membuka dompet. Ini membantu menjaga keamanan data kartu bank Anda.",
        "alert": "Catat 24 kata rahasia di bagian “Keamanan” pada pengaturan dompet. Kata-kata ini membantu Anda mendapatkan kembali akses jika ponsel hilang atau Anda lupa PIN.",
        "confirmDescription": "Saya telah mencatat 24 kata rahasia dompet saya dan menyimpannya di tempat yang aman",
        "action": "Aktifkan",
        "settingsDescription": "Autentikasi wajib diaktifkan karena aplikasi menampilkan produk perbankan. Data sensitif akan disembunyikan hingga Anda mengaktifkan autentikasi."
    },
    "update": {
        "callToAction": "Perbarui Tonhub",
        "forceTitle": "Pembaruan diperlukan",
        "forceDescription": "Versi Tonhub ini tidak lagi didukung. Perbarui aplikasi untuk melanjutkan.",
        "forceSupport": "Hubungi tim dukungan"
    },
    "savings": {
        "ton": "Rekening tabungan GRAM",
        "usdt": "Rekening tabungan USDT",
        "general": "Rekening tabungan {{symbol}}"
    },
    "spending": {
        "ton": "Rekening belanja GRAM",
        "usdt": "Rekening belanja USDT",
        "general": "Rekening belanja {{symbol}}"
    },
    "solana": {
        "instructions": {
            "createAssociatedTokenAccount": "Buat ATA",
            "unknown": "Instruksi tidak diketahui",
            "systemTransfer": "Transfer SOL",
            "createAccount": "Buat akun",
            "tokenTransfer": "Transfer token",
            "depositCard": "Setoran ke rekening",
            "closeCard": "Tutup kartu",
            "updateCardLimits": "Perbarui limit kartu",
            "executeWithdrawal": "Proses penarikan",
            "cancelWithdrawal": "Batalkan penarikan",
            "allocateWithdrawals": "Alokasikan penarikan",
            "deleteCard": "Hapus kartu",
            "updateCardStateV2": "Perbarui status kartu",
            "createRoot": "Buat root",
            "issueCard": "Terbitkan kartu",
            "refund": "Pengembalian dana",
            "syncCardBalance": "Sinkronkan saldo kartu",
            "updateCardState": "Perbarui status kartu",
            "withdrawFromTreasure": "Tarik dari kas",
            "addToWhitelist": "Tambahkan ke daftar izin",
            "removeFromWhitelist": "Hapus dari daftar izin",
            "resetWhitelist": "Atur ulang daftar izin",
            "changeController": "Ganti pengendali",
            "changeGracefulPeriod": "Ubah masa tenggang",
            "assignNewTreasureAuthority": "Tetapkan pengelola kas baru",
            "setSupportAuthority": "Tetapkan penanggung jawab dukungan",
            "setWithdrawalConfig": "Atur konfigurasi penarikan",
            "fixIncorrectDeposit": "Koreksi setoran yang salah",
            "instruction-12": "Transfer"
        },
        "banner": {
            "title": "Solana kini tersedia",
            "description": "Terima, simpan, dan kirim SOL serta USDC"
        }
    },
    "iban": {
        "banner": {
            "title": "Setoran melalui IBAN",
            "description": "Dapatkan akses awal"
        }
    },
    "walletRequests": {
        "title": "Seseorang ingin mengirim dana kepada Anda. Konfirmasikan bahwa ini alamat Anda.",
        "description": "Jika pemilik alamat ini menggunakan Tonhub, Anda dapat memintanya memastikan bahwa alamat ini benar dan miliknya.",
        "request": "Minta konfirmasi",
        "confirmed": "Alamat dikonfirmasi!",
        "declined": "Permintaan ditolak",
        "expired": "Permintaan kedaluwarsa",
        "pending": "Menunggu konfirmasi…"
    },
    "aiChat": {
        "title": "Asisten AI",
        "sessionId": "Sesi",
        "connecting": "Menghubungkan…",
        "noConnection": "Tidak ada koneksi",
        "welcomeTitle": "Selamat datang di obrolan AI!",
        "welcomeSubtitle": "Tanyakan tentang pengeluaran Anda atau minta saran",
        "placeholder": "Tulis pesan…",
        "characterCount": "{{count}}/1000",
        "recoveringRequest": "Memulihkan permintaan…",
        "clearHistory": "Hapus riwayat",
        "reconnect": "Hubungkan kembali",
        "messageTooLong": "Pesan terlalu panjang. Maksimum 1000 karakter.",
        "notConnected": "Tidak terhubung ke server obrolan",
        "loadingProfile": "Memuat profil…",
        "profileNotAvailable": "Profil tidak tersedia. Periksa akun Holders Anda.",
        "errors": {
            "certificateError": "Validasi sertifikat gagal. Periksa konfigurasi SSL server.",
            "connectionError": "Kesalahan koneksi WebSocket",
            "sessionNotFound": "Sesi tidak ditemukan",
            "invalidUserId": "Format ID pengguna tidak valid"
        },
        "initMessage": {
            "holdersTx": "Ceritakan lebih lanjut tentang transaksi ini: {{tx}}"
        },
        "banner": {
            "title": "Keuangan cerdas",
            "description": "Pahami pengeluaran Anda dengan lebih baik"
        },
        "tx": {
            "transaction": "Transaksi: {{type}}",
            "categories": {
                "any": "Semua",
                "culture": "Budaya",
                "entertainment": "Hiburan",
                "finance": "Keuangan",
                "groceries": "Bahan makanan",
                "health_and_beauty": "Kesehatan dan kecantikan",
                "home_and_utilities": "Rumah dan utilitas",
                "professional_services": "Jasa profesional",
                "public_administrations": "Instansi pemerintah",
                "restaurants": "Restoran",
                "shopping": "Belanja",
                "software": "Perangkat lunak",
                "transport": "Transportasi",
                "travel": "Perjalanan",
                "withdrawal": "Penarikan",
                "purchase": "Pembelian",
                "general": "Umum",
                "purchase_reversal": "Pengembalian dana",
                "deposit": "Setoran",
                "other": "Sistem"
            }
        }
    }
};

export default schema;
