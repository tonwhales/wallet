import { LocalizationSchema, PrepareSchema } from "./schema";

const schema: PrepareSchema<LocalizationSchema, "" | "_plural"> = {
    "lang": "es",
    "common": {
        "testnetOnly": "{{service}} solo está disponible en la red de pruebas",
        "mainnetOnly": "{{service}} solo está disponible en la red principal",
        "and": "y",
        "accept": "Aceptar",
        "start": "Comenzar",
        "continue": "Continuar",
        "continueAnyway": "Continuar de todos modos",
        "back": "Atrás",
        "logout": "Cerrar sesión",
        "logoutFrom": "Cerrar sesión de {{name}}",
        "cancel": "Cancelar",
        "balance": "Saldo",
        "totalBalance": "Saldo total",
        "walletAddress": "Dirección de la cartera",
        "recipientAddress": "Dirección del destinatario",
        "recipient": "Destinatario",
        "copy": "Copiar",
        "copiedAlert": "Copiado al portapapeles",
        "copied": "Copiado",
        "share": "Compartir",
        "send": "Enviar",
        "yes": "Sí",
        "no": "No",
        "amount": "Cantidad",
        "today": "Hoy",
        "yesterday": "Ayer",
        "comment": "Comentario",
        "products": "Productos",
        "confirm": "Confirmar",
        "soon": "pronto",
        "in": "en",
        "max": "Máximo",
        "close": "Cerrar",
        "delete": "Eliminar",
        "apply": "Aplicar",
        "domainOrAddress": "Dirección de cartera o dominio",
        "domainOrAddressOrContact": "Dirección, dominio o nombre",
        "domain": "Dominio",
        "search": "Buscar",
        "termsOfService": "Términos\u00A0De\u00A0Servicio",
        "privacyPolicy": "Política\u00A0De\u00A0Privacidad",
        "apy": "APY",
        "tx": "Transacción",
        "add": "Añadir",
        "connect": "Conectar",
        "gotIt": "Entendido",
        "error": "Error",
        "wallet": "Cartera",
        "wallets": "Carteras",
        "cards": "Tarjetas",
        "later": "Más tarde",
        "select": "Seleccionar",
        "show": "Mostrar",
        "hide": "Ocultar",
        "showAll": "Mostrar todo",
        "hideAll": "Ocultar todo",
        "done": "Hecho",
        "mainWallet": "Cartera principal",
        "walletName": "Nombre de la cartera",
        "from": "De",
        "to": "A",
        "transaction": "Transacción",
        "somethingWentWrong": "Algo salió mal",
        "checkInternetConnection": "Verifique su conexión a internet",
        "reload": "Recargar",
        "errorOccurred": "Ocurrió un error: {{error}}",
        "recent": "Recientes",
        "ok": "OK",
        "attention": "Atención",
        "save": "Guardar",
        "assets": "Activos",
        "message": "Mensaje",
        "messages": "Mensajes",
        "airdrop": "Airdrop",
        "myWallets": "Mis carteras",
        "showMore": "Mostrar más",
        "balances": "Saldos",
        "loading": "Cargando...",
        "notFound": "No encontrado",
        "unverified": "No verificado",
        "addressBook": "Libreta de direcciones",
        "gasless": "Sin gas",
        "address": "Dirección",
        "poolAddress": "Dirección del pool",
        "currencyChanged": "Moneda cambiada",
        "required": "requerido",
        "operation": "Operación",
        "description": "Descripción",
        "openSettings": "Abrir ajustes",
        "exchanges": "Plataformas de intercambio",
        "directDepositAddress": "Dirección de depósito directo",
        "goBackTo": "Volver a {{name}}",
        "viewIn": "Ver en {{name}}",
        "moreAbout": "Más sobre {{name}}"
    },
    "syncStatus": {
        "connecting": "Conectando",
        "updating": "Actualizando",
        "online": "Conectado"
    },
    "home": {
        "home": "Inicio",
        "history": "Historial",
        "browser": "Navegador",
        "settings": "Ajustes"
    },
    "settings": {
        "version": "Versión {{version}}",
        "title": "Más",
        "backupKeys": "Crear una copia de seguridad de la cartera",
        "holdersAccounts": "Cuentas de gastos",
        "migrateOldWallets": "Migrar carteras antiguas",
        "termsOfService": "Términos de Servicio",
        "privacyPolicy": "Política de privacidad",
        "developerTools": "Herramientas de desarrollador",
        "spamFilter": "Filtro de spam",
        "primaryCurrency": "Moneda principal",
        "experimental": "Experimental",
        "support": {
            "title": "Soporte",
            "telegram": "Telegram",
            "form": "Formulario de soporte",
            "holders": "Tarjeta bancaria y cuentas",
            "tonhub": "Tonhub"
        },
        "telegram": "Suscríbase a nuestro Telegram",
        "rateApp": "Valorar la aplicación",
        "deleteAccount": "Eliminar cuenta",
        "theme": "Tema",
        "searchEngine": "Motor de búsqueda",
        "deleteWallet": "Eliminar wallet",
        "deleteWalletWithName": "Eliminar wallet \"{{name}}\"",
        "disconnectWallet": "Desconectar wallet",
        "disconnectWalletWithName": "Desconectar wallet \"{{name}}\"",
        "language": "Idioma"
    },
    "walletImportSelector": {
        "description": "Introduce tu frase de recuperación o conecta Ledger de forma segura",
        "title": "Importar cartera",
        "seed": "Introduce palabras de recuperación"
    },
    "ledgerOnboarding": {
        "title": "Configuración de seguridad",
        "description": "Antes de conectar el Ledger, crearemos una cartera adicional para completar la configuración de seguridad",
        "button": "Crear cartera"
    },
    "theme": {
        "title": "Tema",
        "light": "Claro",
        "dark": "Oscuro",
        "system": "Sistema"
    },
    "wallet": {
        "sync": "Descargando datos de la cartera",
        "balanceTitle": "Saldo de Gram",
        "owner": "Propietario",
        "mainAccount": "Cuenta principal",
        "actions": {
            "receive": "Recibir",
            "send": "Enviar",
            "buy": "Comprar",
            "swap": "Intercambiar",
            "deposit": "Depositar",
            "payments": "Pagos",
            "scan": "Escanear",
        },
        "empty": {
            "message": "No tienes transacciones",
            "receive": "Recibir GRAM",
            "description": "Haz tu primera transacción"
        },
        "pendingTransactions": "Transacciones pendientes"
    },
    "transactions": {
        "title": "Transacciones",
        "history": "Historial",
        "filter": {
            "holders": "Tarjetas",
            "ton": "Transacciones de la cartera",
            "any": "Todo",
            "type": "Tipo",
            "accounts": "Gastos"
        }
    },
    "tx": {
        "sending": "Enviando",
        "sent": "Enviado",
        "received": "Recibido",
        "bounced": "Rebotado",
        "tokenTransfer": "Transferencia de token",
        "airdrop": "Airdrop",
        "tokenMint": "Acuñación de token",
        "failed": "Fallido",
        "timeout": "Tiempo agotado",
        "batch": "Lote"
    },
    "txPreview": {
        "sendAgain": "Enviar de nuevo",
        "blockchainFee": "Tarifa de red",
        "blockchainFeeDescription": "Esta tarifa también se conoce como GAS. Es necesaria para que una transacción se procese con éxito en la blockchain. El tamaño del GAS depende de la cantidad de trabajo que los validadores necesitan hacer para incluir una transacción en el bloque."
    },
    "receive": {
        "title": "Recibir",
        "subtitleTon": "Envía solo Gram y tokens en la red TON a esta dirección, o podrías perder tus fondos.",
        "subtitleSolana": "Envía solo SOL y tokens SPL en la red Solana a esta dirección, o podrías perder tus fondos.",
        "share": {
            "title": "Mi dirección de Tonhub",
            "button": "Compartir detalles",
            "error": "No se pudo compartir la dirección. Por favor, inténtelo de nuevo o contacte con el servicio de asistencia"
        },
        "holdersJettonWarning": "Transfiera a esta dirección solo {{symbol}}. Si envía otro token, lo perderá.",
        "assets": "Tokens y cuentas",
        "fromExchange": "Desde una plataforma de intercambio",
        "fromAnotherWallet": "Depositar desde otra billetera",
        "otherCoins": "Otros tokens",
        "deposit": "Depositar en"
    },
    "transfer": {
        "title": "Enviar",
        "titleAction": "Acción",
        "confirm": "¿Estás seguro de que quieres continuar?",
        "error": {
            "invalidAddress": "Dirección inválida",
            "invalidAddressMessage": "Por favor, verifique la dirección del destinatario",
            "invalidAmount": "Cantidad inválida",
            "invalidDomain": "Dominio inválido",
            "invalidDomainString": "Mínimo 4 caracteres, máximo 126 caracteres. Se permiten letras latinas (a-z), números (0-9) y un guion (-). Un guion no puede estar al principio o al final.",
            "sendingToYourself": "No puedes enviarte monedas a ti mismo",
            "zeroCoins": "Desafortunadamente, no puedes enviar cero monedas",
            "zeroCoinsAlert": "Estás intentando enviar cero monedas",
            "notEnoughCoins": "No tienes suficientes fondos en tu saldo",
            "addressIsForTestnet": "Esta dirección es para testnet",
            "addressCantReceive": "Esta dirección no puede recibir monedas",
            "addressIsNotActive": "Esta cartera no tiene historial",
            "addressIsNotActiveDescription": "Esto significa que no se han realizado transacciones desde esta dirección de cartera",
            "invalidTransaction": "Transacción inválida",
            "invalidTransactionMessage": "Por favor, verifique los detalles de la transacción",
            "memoRequired": "Añade un memo o una etiqueta para evitar perder fondos",
            "holdersMemoRequired": "Comentario/MEMO",
            "memoChange": "Cambiar memo/etiqueta a \"{{memo}}\"",
            "statusUnknown": "Se desconoce el estado de la transferencia. Revisa el historial de tu cartera antes de volver a intentarlo para evitar pagar dos veces.",
            "gaslessFailed": "No se pudo enviar la transacción",
            "gaslessFailedMessage": "Por favor, inténtalo de nuevo o contacta con el servicio de asistencia",
            "gaslessFailedEstimate": "No se pudieron estimar las tarifas. Por favor, inténtalo de nuevo más tarde o contacta con el servicio de asistencia",
            "gaslessCooldown": "Solo puedes pagar la tarifa de gas en la moneda del token una vez cada pocos minutos. Por favor, espera o paga la tarifa de transacción en GRAM.",
            "gaslessCooldownTitle": "Espera unos minutos antes de la próxima transacción",
            "gaslessCooldownWait": "Esperaré",
            "gaslessCooldownPayTon": "Pagar gas en GRAM",
            "gaslessNotEnoughFunds": "Fondos insuficientes",
            "gaslessNotEnoughFundsMessage": "El importe de la transferencia sin gas, incluida la tarifa, supera tu saldo. Intenta enviar una cantidad menor o contacta con el servicio de asistencia",
            "gaslessTryLater": "Intenta de nuevo más tarde",
            "gaslessTryLaterMessage": "Puedes intentarlo de nuevo más tarde o contactar con el servicio de asistencia",
            "gaslessNotEnoughCoins": "{{fee}} en tarifas requeridas para enviar, faltan {{missing}}",
            "notEnoughJettons": "No hay suficientes {{symbol}}",
            "jettonChange": "El destinatario solo admite transferencias de {{symbol}}. Por favor, cambia el destinatario o la moneda de transferencia",
            "ledgerErrorConnectionTitle": "Ledger no está conectado",
            "ledgerErrorConnectionMessage": "Por favor, conecte su Ledger y vuelva a intentarlo",
            "notEnoughGasTitle": "No tienes suficientes GRAM para cubrir la tarifa de gas",
            "notEnoughGasMessage": "Por favor, recarga tu cartera con GRAM (faltan al menos {{diff}} GRAM) y vuelve a intentarlo"
        },
        "changeJetton": "Cambiar a {{symbol}}",
        "sendAll": "Máximo",
        "scanQR": "escanear código QR",
        "sendTo": "Enviar a",
        "fee": "Tarifa de red: {{fee}}",
        "feeEmpty": "Las tarifas se calcularán más tarde",
        "feeTitle": "Tarifas de red",
        "feeTotalTitle": "Tarifas totales de red",
        "purpose": "Propósito de la transacción",
        "comment": "Mensaje (opcional)",
        "commentDescription": "El mensaje será visible para todos en la blockchain",
        "commentRequired": "Verifica tu memo/etiqueta antes de enviar",
        "commentLabel": "Mensaje",
        "checkComment": "Verificar antes de enviar",
        "confirmTitle": "Confirmar transacción",
        "confirmManyTitle": "Confirmar {{count}} transacciones",
        "unknown": "Operación desconocida",
        "moreDetails": "Más detalles",
        "gasFee": "Tarifa de gas",
        "contact": "Tu contacto",
        "firstTime": "Enviando por primera vez",
        "requestsToSign": "{{app}} solicita tu firma",
        "smartContract": "Operación de contrato inteligente",
        "txsSummary": "Total",
        "txsTotal": "Cantidad total",
        "gasDetails": "Detalles del gas",
        "jettonGas": "Gas para enviar tokens",
        "unusualJettonsGas": "El gas es más alto de lo habitual",
        "unusualJettonsGasTitle": "La tarifa por enviar tokens es de {{amount}} GRAM",
        "unusualJettonsGasMessage": "La tarifa de transacción de tokens (Gas) es más alta de lo habitual",
        "addressNotActive": "Esta cartera no tuvo transacciones salientes",
        "wrongJettonTitle": "Token incorrecto",
        "wrongJettonMessage": "Estás intentando enviar un token que no tienes",
        "notEnoughJettonsTitle": "No hay suficientes tokens",
        "notEnoughJettonsMessage": "Estás intentando enviar más tokens de los que tienes",
        "aboutFees": "Sobre las tarifas",
        "aboutFeesDescription": "Las tarifas para transacciones en la blockchain dependen de varios factores, como la congestión de la red, el tamaño de la transacción, el precio del gas y los parámetros de configuración de la blockchain. Cuanto mayor sea la demanda de procesamiento de transacciones en la blockchain o mayor sea el tamaño de la transacción (mensaje/comentario), mayores serán las tarifas.",
        "gaslessTransferSwitch": "Pagar tarifa de gas en {{symbol}}",
        "solana": {
            "error": {
                "title": "Error en la transacción de Solana",
                "networkRequestFailed": "Error de red, inténtelo de nuevo más tarde o contacte con soporte",
                "connectionTimeout": "Tiempo de conexión agotado, inténtelo de nuevo más tarde o contacte con soporte",
                "connectionRefused": "Conexión rechazada, inténtelo de nuevo más tarde o contacte con soporte",
                "connectionReset": "Conexión interrumpida. Inténtelo de nuevo más tarde o contacte con soporte",
                "insufficientLamports": "Fondos SOL insuficientes",
                "insufficientLamportsWithAmount": "Fondos SOL insuficientes, se necesita {{amount}} más",
                "insufficientTokenFunds": "Fondos de token insuficientes",
                "rateLimited": "Estamos experimentando una alta demanda. Inténtelo de nuevo más tarde o contacte con soporte",
                "signingFailed": "Error al firmar la transacción",
                "insufficientFundsForRentTitle": "Saldo por debajo del mínimo",
                "insufficientFundsForRent": "Fondos SOL insuficientes para enviar a {{address}}. Saldo mínimo estimado: {{amount}}",
                "blockhashExpired": "La transacción ha expirado. Inténtelo de nuevo",
                "accountNotFound": "Cuenta del destinatario no encontrada",
                "accountNotInitialized": "La cuenta del destinatario aún no ha sido activada en la red",
                "insufficientFundsForFee": "Fondos SOL insuficientes para la comisión de transacción",
                "customProgramError": "Error del programa (código: {{code}})",
                "transactionTooLarge": "La transacción es demasiado grande",
                "duplicateTransaction": "Esta transacción ya ha sido procesada",
                "simulationFailed": "La simulación de la transacción falló",
                "unknownError": "Ha ocurrido un error desconocido"
            }
        }
    },
    "auth": {
        "phoneVerify": "Verificar teléfono",
        "phoneNumber": "Número de teléfono",
        "phoneTitle": "Tu número",
        "phoneSubtitle": "Enviaremos un código de verificación para verificar\ntu número.",
        "codeTitle": "Introducir código",
        "codeSubtitle": "Enviamos un código de verificación a ",
        "codeHint": "Código",
        "title": "Iniciar sesión en {{name}}",
        "message": "solicita conectarse a tu cuenta de cartera {{wallet}}",
        "hint": "No se transferirán fondos a la aplicación y no se otorgará acceso a tus monedas.",
        "action": "Permitir",
        "expired": "Esta solicitud de autenticación ya expiró",
        "failed": "Autenticación fallida",
        "completed": "Esta solicitud de autenticación ya se completó",
        "authorized": "Solicitud de autorización aprobada",
        "authorizedDescription": "Ahora puedes volver a la aplicación.",
        "noExtensions": "Aún no hay extensiones",
        "noApps": "Aún no hay aplicaciones conectadas",
        "name": "Aplicaciones conectadas",
        "yourWallet": "Tu cartera",
        "revoke": {
            "title": "¿Estás seguro de que quieres revocar el acceso de esta aplicación?",
            "message": "Esto destruirá el enlace entre tu cartera y la aplicación, pero siempre puedes intentar conectarte de nuevo.",
            "action": "Revocar"
        },
        "apps": {
            "title": "Aplicaciones de confianza",
            "delete": {
                "title": "¿Eliminar esta extensión?",
                "message": "Esto destruirá el enlace entre tu cartera y la extensión, pero siempre puedes intentar conectarte de nuevo."
            },
            "description": "Las aplicaciones o extensiones que has autorizado se mostrarán aquí. Puedes revocar el acceso de cualquier aplicación o extensión en cualquier momento.",
            "installExtension": "Instalar y abrir extensión para esta aplicación",
            "moreWallets": "Más carteras ({{count}})",
            "connectionSecureDescription": "No se transferirán fondos a la aplicación y no se otorgará acceso a tus monedas",
            "invalidManifest": "Error de manifiesto de la app",
            "invalidManifestDescription": "Esta app falló al conectar con tu cartera. Por favor, contacta con el equipo de soporte de la app.",
            "authorized": "{{name}} se ha conectado exitosamente a tu cartera"
        },
        "consent": "Al hacer clic en «Continuar», aceptas nuestros"
    },
    "install": {
        "title": "Solicitud de conexión",
        "message": "<strong>{{name}}</strong> quiere conectarse a tu cuenta",
        "action": "Instalar"
    },
    "sign": {
        "title": "Solicitud de firma",
        "message": "Se solicita la firma de un mensaje",
        "hint": "No se transferirán fondos a la aplicación y no se otorgará acceso a tus monedas.",
        "action": "Firmar",
        "binary": "Mensaje binario",
        "binaryData": "Datos binarios",
        "cellSchema": "Esquema de celda",
        "cellData": "Datos de celda"
    },
    "migrate": {
        "title": "Migrar carteras antiguas",
        "subtitle": "Si has estado usando carteras obsoletas, puedes mover automáticamente todos los fondos de tus direcciones antiguas.",
        "inProgress": "Migrando carteras antiguas...",
        "transfer": "Transfiriendo monedas desde {{address}}",
        "check": "Verificando dirección {{address}}",
        "keyStoreTitle": "Transición a un nuevo método de seguridad",
        "keyStoreSubtitle": "Queremos que tus claves siempre estén seguras, por lo que hemos actualizado la forma en que las protegemos. Necesitamos tu permiso para transferir tus claves a un nuevo almacenamiento seguro.",
        "failed": "Migración fallida"
    },
    "qr": {
        "title": "Apunta la cámara al código QR",
        "requestingPermission": "Solicitando permisos de cámara...",
        "noPermission": "Permitir acceso a la cámara para escanear códigos QR",
        "requestPermission": "Abrir ajustes",
        "failedToReadFromImage": "No se pudo leer el código QR de la imagen",
        "galleryPermissionTitle": "Se Requiere Permiso",
        "galleryPermissionMessage": "Para escanear códigos QR de tus fotos, la aplicación necesita acceso a tu galería"
    },
    "products": {
        "addNew": "Añadir un producto",
        "tonConnect": {
            "errors": {
                "connection": "Error de conexión",
                "invalidKey": "Clave de dApp inválida",
                "invalidSession": "Sesión inválida",
                "invalidTestnetFlag": "Red inválida",
                "alreadyCompleted": "Solicitud ya completada",
                "unknown": "Error desconocido. Por favor, intente de nuevo o contacte con el servicio de asistencia"
            },
            "successAuth": "Conectado"
        },
        "savings": "Ahorros",
        "accounts": "Tokens",
        "services": "Extensiones",
        "oldWallets": {
            "title": "Carteras antiguas",
            "subtitle": "Pulsa para migrar las carteras antiguas"
        },
        "transactionRequest": {
            "title": "Solicitud de transacción",
            "subtitle": "Pulsa para ver la solicitud",
            "groupTitle": "Solicitudes de transacción",
            "wrongNetwork": "Red incorrecta",
            "wrongFrom": "Remitente incorrecto",
            "invalidFrom": "Dirección del remitente inválida",
            "noConnection": "La aplicación no está conectada",
            "expired": "Solicitud expirada",
            "invalidRequest": "Solicitud inválida",
            "failedToReport": "La transacción se envió, pero Tonhub no pudo informar a la aplicación.",
            "failedToReportCanceled": "Tonhub no pudo comunicar el resultado a la aplicación."
        },
        "signatureRequest": {
            "title": "Solicitud de firma",
            "subtitle": "Pulsa para ver la solicitud"
        },
        "staking": {
            "stakedUsde": "USDe en staking",
            "earnings": "Ganancias",
            "title": "Staking de Gram (antes TON)",
            "usdeTitle": "Staking de USDe",
            "balance": "Saldo de staking",
            "subtitle": {
                "join": "Gana hasta {{apy}} % con {{tokenName}}",
                "joined": "Gana hasta {{apy}} %",
                "rewards": "Interés estimado",
                "apy": "~13.3 APY de la contribución",
                "devPromo": "Multiplica tus monedas de prueba"
            },
            "pools": {
                "title": "Pools de staking",
                "active": "Activo",
                "best": "Mejor",
                "alternatives": "Alternativa",
                "private": "Pools privados",
                "restrictedTitle": "El pool está restringido",
                "restrictedMessage": "Este pool de staking está disponible solo para los miembros del Whales Club",
                "viewClub": "Ver Whales Club",
                "nominators": "Nominadores",
                "nominatorsDescription": "Para todos",
                "club": "Club",
                "clubDescription": "Para los miembros del Whales Club",
                "team": "Equipo",
                "teamDescription": "Para los compañeros de Ton Whales y los 15 mejores miembros del Whales Club",
                "joinClub": "Unirse",
                "joinTeam": "Unirse",
                "clubBanner": "Únete a nuestro Club",
                "clubBannerLearnMore": "Aprende sobre nuestro club",
                "clubBannerDescription": "Para nuestros miembros del Whales Club",
                "teamBanner": "Únete a nuestro Equipo",
                "teamBannerLearnMore": "Aprende sobre nuestro equipo",
                "teamBannerDescription": "Para nuestro equipo y los 15 mejores miembros del Whales Club",
                "epnPartners": "Socios de ePN",
                "epnPartnersDescription": "Únete a más de 200 000 webmasters",
                "moreAboutEPN": "Info",
                "lockups": "Pool de lockups",
                "lockupsDescription": "Permite a los titulares de grandes lockups en TON ganar ingresos adicionales",
                "tonkeeper": "Tonkeeper",
                "tonkeeperDescription": "Cartera móvil fácil de usar en TON",
                "liquid": "Staking líquido",
                "liquidDescription": "Envía GRAM a staking y obtén tokens wsTON en su lugar",
                "rateTitle": "Tasa de cambio",
                "liquidUsde": "Staking líquido de USDe",
                "liquidUsdeDescription": "Envía USDe a staking y obtén tokens tsUSDe en su lugar",
                "ethenaPoints": "Obtén más recompensas",
                "ethenaPointsDescription": "Completa la verificación para aumentar tus recompensas de staking",
            },
            "transfer": {
                "stakingWarning": "Siempre puedes depositar una nueva participación o aumentar una existente con cualquier cantidad. Ten en cuenta que la cantidad mínima es: {{minAmount}}",
                "depositStakeTitle": "Staking",
                "depositStakeConfirmTitle": "Confirmar Staking",
                "withdrawStakeTitle": "Solicitud de retirada",
                "withdrawStakeConfirmTitle": "Confirmar retirada",
                "topUpTitle": "Recargar",
                "topUpConfirmTitle": "Confirmar recarga",
                "notEnoughStaked": "Desafortunadamente, no tienes suficientes monedas en staking",
                "confirmWithdraw": "Solicitar retirada",
                "confirmWithdrawReady": "Retirar ahora",
                "restrictedTitle": "Este pool de staking está restringido",
                "restrictedMessage": "Tus fondos no participarán en el staking si la dirección de tu cartera no está en la lista de permisos, pero estarán en el saldo del pool y esperando una retirada",
                "notEnoughCoinsFee": "No hay suficientes GRAM en el saldo de tu cartera para pagar la tarifa. Ten en cuenta que necesitas más de {{amount}} GRAM en el saldo principal, no en el saldo de staking.",
                "notEnoughCoins": "No hay suficientes fondos en el saldo de tu cartera para recargar el saldo de staking",
                "ledgerSignText": "Staking: {{action}}"
            },
            "nextCycle": "Próximo ciclo",
            "cycleNote": "Todas las transacciones entran en vigor una vez que finaliza el ciclo",
            "cycleNoteWithdraw": "Tu solicitud se ejecutará después de que finalice el ciclo. La retirada deberá confirmarse nuevamente.",
            "buttonTitle": "Hacer staking",
            "balanceTitle": "Saldo de Staking",
            "actions": {
                "deposit": "Depositar",
                "top_up": "Recargar",
                "withdraw": "Retirar",
                "calc": "Calcular",
                "swap": "Intercambiar instantáneamente"
            },
            "join": {
                "title": "Conviértete en un validador de TON",
                "message": "El staking es un bien público para el ecosistema TON. Puedes ayudar a asegurar la red y ganar recompensas en el proceso",
                "buttonTitle": "Comenzar a ganar",
                "moreAbout": "Más sobre el Ton Whales Staking Pool",
                "earn": "Gana hasta",
                "onYourTons": "con tus GRAM",
                "apy": "13,3 %",
                "yearly": "APY",
                "cycle": "Obtén recompensas por staking cada 36 h",
                "ownership": "Los GRAM en staking siguen siendo tuyos",
                "withdraw": "Retirar y recargar en cualquier momento",
                "successTitle": "Has puesto {{amount}} GRAM en staking",
                "successEtimation": "Tus ganancias anuales estimadas son {{amount}}\u00A0GRAM\u00A0(${{price}}).",
                "successNote": "Tus GRAM en staking se activarán una vez que comience el próximo ciclo."
            },
            "pool": {
                "balance": "Stake total",
                "members": "Nominadores",
                "profitability": "Rentabilidad"
            },
            "empty": {
                "message": "No tienes transacciones"
            },
            "pending": "pendiente",
            "withdrawStatus": {
                "pending": "Retirada pendiente",
                "ready": "Retirada lista",
                "withdrawNow": "Pulsa para retirar ahora"
            },
            "depositStatus": {
                "pending": "Depósito pendiente"
            },
            "withdraw": "Retirar",
            "sync": "Descargando datos de staking",
            "unstake": {
                "title": "¿Estás seguro de que quieres solicitar la retirada?",
                "message": "Ten en cuenta que, al solicitar la retirada, también se devolverán todos los depósitos pendientes."
            },
            "unstakeLiquid": {
                "title": "Retira tus wsTON",
                "message": "Puedes retirar fondos directamente después de que finalice el ciclo o intercambiar instantáneamente wsTON por GRAM en "
            },
            "unstakeLiquidUsde": {
                "title": "Retira tus tsUSDe",
                "message": "Puedes retirar fondos directamente después de que finalice el período de bloqueo (7 días después de la primera solicitud de retiro) o intercambiar instantáneamente tsUSDe por USDe en "
            },
            "learnMore": "Info",
            "moreInfo": "Más info",
            "calc": {
                "yearly": "Recompensas anuales",
                "monthly": "Recompensas mensuales",
                "daily": "Recompensas diarias",
                "note": "Calculado incluyendo todas las tarifas",
                "text": "Calculadora de ganancias",
                "yearlyTopUp": "Beneficio después de la recarga",
                "yearlyTotal": "Recompensas totales en un año",
                "yearlyCurrent": "Beneficio actual (en un año)",
                "topUpTitle": "Tus recompensas anuales",
                "goToTopUp": "Ir a recargar"
            },
            "info": {
                "rate": "hasta 13,3 %",
                "rateTitle": "APY",
                "frequency": "Cada 36 horas",
                "frequencyTitle": "Frecuencia de recompensas",
                "minDeposit": "Depósito mínimo",
                "poolFee": "3,3 %",
                "poolFeeTitle": "Tarifa del pool",
                "depositFee": "Tarifa de depósito",
                "withdrawFee": "Tarifa de retirada",
                "withdrawRequestFee": "Tarifa de solicitud de retirada",
                "withdrawCompleteFee": "Comisión por solicitar la finalización de la retirada",
                "depositFeeDescription": "Comisión por depositar GRAM. El importe no utilizado volverá a tu cartera.",
                "withdrawFeeDescription": "Importe en GRAM que hay que transferir para cubrir las comisiones por las acciones de retirada. El importe no utilizado se devolverá al saldo de tu cartera",
                "withdrawCompleteDescription": "Importe en GRAM que hay que transferir para cubrir las comisiones por las acciones necesarias para completar la retirada. El importe no utilizado se devolverá al saldo de tu cartera",
                "blockchainFee": "Tarifa de blockchain",
                "cooldownTitle": "Período simplificado",
                "cooldownActive": "Activo",
                "cooldownInactive": "Inactivo",
                "cooldownDescription": "Todas las transacciones entran en vigor instantáneamente durante este período",
                "cooldownAlert": "Al comienzo de cada ciclo de staking, el Período Simplificado está activo. Durante este período no tienes que esperar a que finalice el ciclo para retirar o recargar: ambas operaciones son instantáneas y no tienes que enviar una segunda transacción para retirar, lo que reduce a la mitad la tarifa de retirada. Puedes transferir fondos de un pool a otro sin perder las ganancias del ciclo si el Período Simplificado está activo en ambos pools",
                "lockedAlert": "Mientras el ciclo de staking está en curso, las retiradas y los depósitos quedan pendientes. Todas las transacciones se hacen efectivas una vez que finaliza el ciclo"
            },
            "minAmountWarning": "La cantidad mínima es {{minAmount}} GRAM",
            "tryAgainLater": "Por favor, intenta de nuevo más tarde",
            "banner": {
                "estimatedEarnings": "Tus ganancias anuales estimadas disminuirán en {{amount}}\u00A0GRAM\u00A0({{price}})",
                "estimatedEarningsDev": "Tus ganancias anuales estimadas disminuirán",
                "message": "¿Estás seguro de que quieres retirar tus fondos del staking?"
            },
            "activePools": "Pools activos",
            "analytics": {
                "operations": "Operaciones",
                "operationsDescription": "Recargar y retirar",
                "analyticsTitle": "Analítica",
                "analyticsSubtitle": "Ganancia total",
                "labels": {
                    "week": "1S",
                    "month": "1M",
                    "year": "1A",
                    "allTime": "Todo"
                }
            }
        },
        "holders": {
            "title": "Cuenta bancaria",
            "loadingLongerTitle": "Problemas de conexión",
            "loadingLonger": "Verifica tu conexión a internet y recarga la página. Si el problema persiste, por favor, contacta con el servicio de asistencia",
            "accounts": {
                "title": "Gastos",
                "prepaidTitle": "Tarjetas prepago",
                "account": "Cuenta",
                "basicAccount": "Cuenta de gastos",
                "proAccount": "Cuenta pro",
                "noCards": "No hay tarjetas",
                "prepaidCard": "Tonhub Prepaid *{{lastFourDigits}}",
                "prepaidCardDescription": "Tarjeta recargable para uso diario",
                "hiddenCards": "Tarjetas ocultas",
                "hiddenAccounts": "Cuentas ocultas",
                "primaryName": "Cuenta principal",
                "paymentName": "Cuenta de pago {{accountIndex}}",
                "vestingName": "Cuenta fiduciaria {{accountIndex}}",
                "vestingPrimaryName": "Cuenta fiduciaria",
                "topUp": "Recargar cuenta",
                "addNew": "Añadir cuenta",
                "network": "Red {{networkName}}",
            },
            "physicalCard": {
                "supportMessage": "Hola, tengo una pregunta sobre la entrega de mi tarjeta física Holders.",
            },
            "pageTitles": {
                "general": "Tarjetas Tonhub",
                "card": "Tarjeta Tonhub",
                "cardDetails": "Detalles de la tarjeta",
                "cardCredentials": "Detalles de la tarjeta",
                "cardLimits": "Límites de la tarjeta {{cardNumber}}",
                "cardLimitsDefault": "Límites de la tarjeta",
                "cardDeposit": "Recargar GRAM",
                "transfer": "Transferir",
                "cardSmartContract": "Contrato inteligente de la tarjeta",
                "setUpCard": "Configurar la tarjeta",
                "pin": "Cambiar PIN"
            },
            "card": {
                "card": "Tarjeta",
                "cards": "Tarjetas de Holders",
                "title": "Tarjeta Tonhub {{cardNumber}}",
                "defaultSubtitle": "Paga con USDT o GRAM en todas partes con tarjeta",
                "defaultTitle": "Tarjeta Tonhub",
                "eurSubtitle": "Tonhub EUR",
                "type": {
                    "physical": "Tarjeta física",
                    "virtual": "Virtual"
                },
                "notifications": {
                    "type": {
                        "card_ready": "Tarjeta activada",
                        "deposit": "Recarga de tarjeta",
                        "charge": "Pago",
                        "charge_failed": "Pago",
                        "limits_change": {
                            "pending": "Cambiando límites",
                            "completed": "Límites cambiados"
                        },
                        "card_withdraw": "Transferencia a cartera",
                        "contract_closed": "Contrato cerrado",
                        "card_block": "Tarjeta bloqueada",
                        "card_freeze": "Tarjeta congelada",
                        "card_unfreeze": "Tarjeta descongelada",
                        "card_paid": "Emisión de tarjeta bancaria"
                    },
                    "category": {
                        "deposit": "Recargar",
                        "card_withdraw": "Transferir",
                        "charge": "Compras",
                        "charge_failed": "Compras",
                        "other": "Otro"
                    },
                    "status": {
                        "charge_failed": {
                            "limit": {
                                "onetime": "Fallido (se superó el límite por operación)",
                                "daily": "Fallido (sobre el límite diario)",
                                "monthly": "Fallido (sobre el límite mensual)"
                            },
                            "failed": "Fallido"
                        },
                        "completed": "Completado"
                    }
                }
            },
            "confirm": {
                "title": "¿Estás seguro de que quieres cerrar esta pantalla?",
                "message": "Esta acción descartará todos tus cambios"
            },
            "enroll": {
                "poweredBy": "Basado en TON, impulsado por Holders",
                "description_1": "Solo tú gestionas el contrato inteligente",
                "description_2": "Nadie excepto tú tiene acceso a tus fondos",
                "description_3": "Tú realmente posees tu dinero",
                "moreInfo": "Más sobre Holders",
                "buttonSub": "La verificación KYC y la emisión de la tarjeta tardan unos 5 min",
                "failed": {
                    "title": "No se pudo autorizar",
                    "noAppData": "No hay datos de la aplicación",
                    "noDomainKey": "No hay clave de dominio",
                    "createDomainKey": "Durante la creación de la clave de dominio",
                    "fetchToken": "Durante la obtención del token",
                    "createSignature": "Durante la creación de la firma"
                },
                "ledger": {
                    "confirmTitle": "Continuar con Ledger",
                    "confirmMessage": "Firme la autorización y confirme la dirección de la cartera"
                }
            },
            "otpBanner": {
                "title": "Nueva solicitud de pago",
                "accept": "Aceptar",
                "decline": "Rechazar",
                "expired": "Caducado"
            },
            "banner": {
                "fewMore": "Solo unos pocos pasos más",
                "ready": "¡Verificación completada! ¡Tu tarjeta está lista!",
                "readyAction": "Consíguela ahora",
                "emailAction": "Verifica tu correo electrónico",
                "kycAction": "Verifica tu identidad",
                "failedAction": "La verificación falló",
                "dogsTitle": "DOGS ahora soportado",
                "dogsSubtitle": "Carga fácilmente tu tarjeta con DOGS",
            },
            "dogsbanner": {
                "subtitle": "Personaliza tu tarjeta con DOGS y paga en todo el mundo con funciones adicionales.",
                "action": "Personalizar tu tarjeta",
            },
            "transaction": {
                "type": {
                    "cardReady": "Tarjeta activada",
                    "accountReady": "Cuenta activada",
                    "deposit": "Recarga de la cuenta",
                    "prepaidTopUp": "Recarga de la tarjeta prepago",
                    "payment": "Pago",
                    "decline": "Rechazo",
                    "refund": "Reembolso",
                    "limitsChanging": "Cambio de límites en curso",
                    "limitsChanged": "Límites modificados",
                    "cardWithdraw": "Transferencia a la cartera",
                    "contractClosed": "Contrato cerrado",
                    "cardBlock": "Tarjeta bloqueada",
                    "cardFreeze": "Tarjeta congelada",
                    "cardUnfreeze": "Tarjeta descongelada",
                    "cardPaid": "Emisión de tarjeta bancaria",
                    "unknown": "Desconocido"
                },
                "rejectReason": {
                    "approve": "No corresponde",
                    "generic": "Parece que hay un problema. Vuelve a intentarlo. Si el error persiste, ponte en contacto con el servicio de atención al cliente.",
                    "fraud_or_ban": "Parece que hay un problema. Vuelve a intentarlo. Si el error persiste, ponte en contacto con el servicio de atención al cliente.",
                    "not_able_to_trace_back_to_original_transaction": "Parece que hay un problema. Vuelve a intentarlo. Si el error persiste, ponte en contacto con el servicio de atención al cliente.",
                    "do_not_honour": "No podemos realizar esta operación para este comercio.",
                    "card_not_effective": "Se rechazó la transacción porque tu tarjeta está bloqueada. Para continuar, desbloquéala en la aplicación móvil o ponte en contacto con el servicio de atención al cliente.",
                    "expired_card": "Tu tarjeta ha caducado. Solicita otra en la aplicación móvil.",
                    "incorrect_pin": "Parece que hay un problema con tu PIN. Revisa los datos y vuelve a intentarlo. Si el problema persiste, ponte en contacto con el servicio de atención al cliente.",
                    "cvc2_or_cvv2_incorrect": "El CVV es incorrecto. Comprueba el código de tres dígitos del reverso de tu tarjeta y vuelve a intentarlo.",
                    "incorrect_expiry_date": "La fecha de caducidad que introdujiste es incorrecta. Comprueba la fecha en tu tarjeta o en la aplicación móvil y vuelve a intentarlo.",
                    "invalid_card_number": "El número de tarjeta que introdujiste es incorrecto. Comprueba el número en tu tarjeta o en la aplicación móvil y vuelve a intentarlo.",
                    "blocked_merchant_country_code": "No puedes utilizar tu tarjeta para realizar transacciones en este país.",
                    "insufficient_funds": "No tienes fondos suficientes en tu cuenta para completar esta transacción. Recarga tu cuenta y vuelve a intentarlo.",
                    "exceeds_contactless_payments_daily_limit": "Se rechazó la transacción porque supera el límite diario de gasto. Ponte en contacto con el servicio de atención al cliente o vuelve a intentarlo mañana.",
                    "exceeds_contactless_payments_monthly_limit": "Se rechazó la transacción porque supera el límite mensual de gasto. Ponte en contacto con el servicio de atención al cliente o vuelve a intentarlo más tarde.",
                    "exceeds_contactless_payments_transaction_limit": "Se rechazó la transacción porque supera el importe máximo por transacción. Ponte en contacto con el servicio de atención al cliente.",
                    "exceeds_contactless_payments_weekly_limit": "Se rechazó la transacción porque supera el límite semanal de gasto. Ponte en contacto con el servicio de atención al cliente o vuelve a intentarlo más tarde.",
                    "exceeds_daily_overall_limit": "Se rechazó la transacción porque supera el límite diario de gasto de tu tarjeta. Ponte en contacto con el servicio de atención al cliente o vuelve a intentarlo mañana.",
                    "exceeds_internet_purchase_payments_daily_limit": "Se rechazó la transacción porque supera el límite diario para transacciones por internet. Ponte en contacto con el servicio de atención al cliente o vuelve a intentarlo mañana.",
                    "exceeds_internet_purchase_payments_monthly_limit": "Se rechazó la transacción porque supera el límite mensual para transacciones por internet. Ponte en contacto con el servicio de atención al cliente o vuelve a intentarlo más tarde.",
                    "exceeds_internet_purchase_payments_transaction_limit": "Se rechazó la transacción porque supera el importe máximo por transacción. Ponte en contacto con el servicio de atención al cliente.",
                    "exceeds_internet_purchase_payments_weekly_limit": "Se rechazó la transacción porque supera el límite semanal para transacciones por internet. Ponte en contacto con el servicio de atención al cliente o vuelve a intentarlo más tarde.",
                    "exceeds_monthly_overall_limit": "Se rechazó la transacción porque supera el límite mensual de gasto de tu tarjeta. Ponte en contacto con el servicio de atención al cliente o vuelve a intentarlo más tarde.",
                    "exceeds_purchases_daily_limit": "Se rechazó la transacción porque supera el límite diario de gasto de tu tarjeta. Ponte en contacto con el servicio de atención al cliente o vuelve a intentarlo mañana.",
                    "exceeds_purchases_monthly_limit": "Se rechazó la transacción porque supera el límite mensual de gasto de tu tarjeta. Ponte en contacto con el servicio de atención al cliente o vuelve a intentarlo más tarde.",
                    "exceeds_purchases_transaction_limit": "Se rechazó la transacción porque supera el importe máximo por transacción. Ponte en contacto con el servicio de atención al cliente.",
                    "exceeds_purchases_weekly_limit": "Se rechazó la transacción porque supera el límite semanal de gasto de tu tarjeta. Ponte en contacto con el servicio de atención al cliente o vuelve a intentarlo más tarde.",
                    "exceeds_settlement_risk_limit": "La transacción se ha rechazado porque supera el importe máximo por transacción. Ponte en contacto con el servicio de asistencia",
                    "exceeds_weekly_overall_limit": "Se rechazó la transacción porque supera el límite semanal de gasto de tu tarjeta. Ponte en contacto con el servicio de atención al cliente o vuelve a intentarlo más tarde.",
                    "exceeds_withdrawal_amount_limit": "Se rechazó la transacción porque supera el límite de retirada de efectivo de tu tarjeta. Ponte en contacto con el servicio de atención al cliente.",
                    "exceeds_withdrawal_maximum_limit": "Se rechazó la transacción porque supera el límite de retirada de efectivo de tu tarjeta. Ponte en contacto con el servicio de atención al cliente.",
                    "exceeds_withdrawal_minimum_limit": "El importe de la transacción es incorrecto",
                    "exceeds_withdrawals_daily_limit": "Se rechazó la transacción porque supera el límite diario de retirada de efectivo de tu tarjeta. Ponte en contacto con el servicio de atención al cliente o vuelve a intentarlo mañana.",
                    "exceeds_withdrawals_monthly_limit": "Se rechazó la transacción porque supera el límite mensual de retirada de efectivo de tu tarjeta. Ponte en contacto con el servicio de atención al cliente o vuelve a intentarlo más tarde.",
                    "exceeds_withdrawals_transaction_limit": "La transacción se ha rechazado porque supera el límite de retirada de efectivo de la tarjeta. Ponte en contacto con el servicio de asistencia o vuelve a intentarlo mañana",
                    "exceeds_withdrawals_weekly_limit": "Se rechazó la transacción porque supera el límite semanal de retirada de efectivo de tu tarjeta. Ponte en contacto con el servicio de atención al cliente o vuelve a intentarlo más tarde.",
                    "transaction_not_permitted_to_card_holder": "No se admite este tipo de transacción. Ponte en contacto con el comercio.",
                    "blocked_merchant_category_code": "No podemos realizar esta operación para este comercio.",
                    "blocked_merchant_id": "No podemos realizar esta operación para este comercio.",
                    "blocked_merchant_name": "No podemos realizar esta operación para este comercio.",
                    "blocked_terminal_id": "Parece que hay un problema. Vuelve a intentarlo. Si el error persiste, ponte en contacto con el servicio de atención al cliente.",
                    "no_card_record": "Parece que hay un problema. Vuelve a intentarlo. Si el error persiste, ponte en contacto con el servicio de atención al cliente.",
                    "suspected_fraud": "Parece que hay un problema. Vuelve a intentarlo. Si el error persiste, ponte en contacto con el servicio de atención al cliente.",
                    "token_not_effective": "Parece que hay un problema. Vuelve a intentarlo. Si el error persiste, ponte en contacto con el servicio de atención al cliente.",
                    "client_system_malfunction": "Parece que hay un problema. Vuelve a intentarlo. Si el error persiste, ponte en contacto con el servicio de atención al cliente.",
                    "system_malfunction": "Parece que hay un problema. Vuelve a intentarlo. Si el error persiste, ponte en contacto con el servicio de atención al cliente.",
                    "contactless_payments_switched_off": "Se rechazó la transacción porque los pagos sin contacto están desactivados en tu tarjeta. Ponte en contacto con el servicio de atención al cliente.",
                    "internet_purchase_payments_switched_off": "Se rechazó la transacción porque las compras por internet están desactivadas en tu tarjeta. Ponte en contacto con el servicio de atención al cliente.",
                    "withdrawals_switched_off": "Se rechazó la transacción porque las retiradas de efectivo están desactivadas en tu tarjeta. Ponte en contacto con el servicio de atención al cliente.",
                    "purchases_switched_off": "Se rechazó la transacción porque las compras están desactivadas en tu tarjeta. Ponte en contacto con el servicio de atención al cliente.",
                    "advice_acknowledged_no_financial_liability_accepted": "No podemos realizar esta operación para este comercio.",
                    "merchant_without_3ds": "No podemos realizar esta operación para este comercio."
                },
                "to": {
                    "single": "A",
                    "prepaidCard": "A la tarjeta prepago",
                    "wallet": "A la cartera",
                    "account": "A la cuenta"
                },
                "from": {
                    "single": "Desde",
                    "prepaidCard": "Desde la tarjeta prepago",
                    "wallet": "Desde la cartera",
                    "account": "Desde la cuenta"
                },
                "category": {
                    "transfers": "Retiradas",
                    "purchase": "Compra",
                    "cash": "Retiradas de efectivo",
                    "other": "Otros",
                    "deposit": "Recargas"
                },
                "status": {
                    "failed": "Fallida",
                    "overOnetimeFailed": "Fallida (se superó el límite por transacción)",
                    "overDailyFailed": "Fallida (se superó el límite diario)",
                    "overMonthlyFailed": "Fallida (se superó el límite mensual)",
                    "complete": "Completada"
                },
                "statsBlock": {
                    "title": "Transacciones",
                    "description": "Gastos de {{month}}",
                    "spent": "Gastado",
                    "in": "en {{month}}"
                },
                "list": {
                    "emptyText": "Aún no hay transacciones"
                },
                "single": {
                    "report": "Informar de un problema"
                },
                "pendingPopover": {
                    "title": "Transacción pendiente",
                    "cancelButtonText": "Mostrar los detalles de la transacción",
                    "text": "La validación en la cadena de bloques está en curso. Puede tardar unos minutos."
                }
            },
            "noDirectDeposit": {
                "warningTitle": "El depósito directo no es compatible",
                "alertTitle": "Actualizamos el contrato",
                "alertDescription": "Por favor, crea una nueva cuenta y transfiere todos tus fondos y tarjetas a ella. Es más segura y admite depósitos directos",
                "buttonTitle": "Crear una nueva cuenta"
            },
            "dogsInvite": {
                "title": "Comienza con tu tarjeta DOGS",
                "subtitle": "Puedes abrir tu tarjeta DOGS aquí y recargarla directamente con DOGS. Configuración rápida, financiación fácil — todo en un solo lugar."
            }
        }
    },
    "welcome": {
        "title": "Tonhub",
        "titleDev": "Ton Sandbox Wallet",
        "subtitle": "Cartera TON simple y segura",
        "subtitleDev": "Cartera para desarrolladores",
        "createWallet": "Obtener una nueva cartera",
        "importWallet": "Ya tengo una",
        "slogan": "Este es el nuevo Tonhub",
        "sloganDev": "Este es Ton Sandbox",
        "slide_1": {
            "title": "Protegido",
            "subtitle": "Contrato inteligente fiable, Touch/Face ID con código de acceso y todas las transacciones en una blockchain descentralizada"
        },
        "slide_2": {
            "title": "Con una tarjeta criptográfica genial",
            "subtitle": "Pide una tarjeta ahora. Transferencias internas y compras en minutos.\nTodo esto con la tarjeta única de Tonhub"
        },
        "slide_3": {
            "title": "Rápido",
            "subtitle": "Gracias a la arquitectura única de TON, las transacciones se realizan en segundos"
        }
    },
    "legal": {
        "title": "Legal",
        "subtitle": "He leído y acepto los siguientes documentos:",
        "create": "Crear una copia de seguridad",
        "createSubtitle": "Mantén tu frase de recuperación segura y no la compartas con nadie. Es la única forma de acceder a tu cartera si el dispositivo se pierde.",
        "privacyPolicy": "Política de Privacidad",
        "termsOfService": "Términos de Servicio"
    },
    "create": {
        "addNew": "Crear una nueva cartera",
        "inProgress": "Creando...",
        "backupTitle": "Tu frase de recuperación",
        "backupSubtitle": "Escribe estas 24 palabras en el mismo orden y guárdalas en un lugar secreto",
        "okSaved": "OK, las guardé",
        "copy": "Copiar al portapapeles"
    },
    "import": {
        "title": "Introducir la frase de recuperación",
        "subtitle": "Por favor, restaura el acceso a tu cartera introduciendo las 24 palabras secretas que anotaste al crearla",
        "fullSeedPlaceholder": "Introduce las 24 palabras secretas",
        "fullSeedPaste": "También puedes pegar la frase de recuperación completa con las palabras separadas por espacios"
    },
    "secure": {
        "title": "Protege tu cartera",
        "titleUnprotected": "Tu dispositivo no está protegido",
        "subtitle": "Puedes usar la biometría como medida adicional para asegurarte de que solo tú autorices las transferencias.",
        "subtitleUnprotected": "Se recomienda encarecidamente habilitar el código de acceso en tu dispositivo para proteger tus activos.",
        "subtitleNoBiometrics": "Se recomienda encarecidamente habilitar la biometría en tu dispositivo para proteger tus activos. Puedes usar la biometría como medida adicional para asegurarte de que solo tú autorices las transferencias.",
        "messageNoBiometrics": "Se recomienda encarecidamente habilitar la biometría en tu dispositivo para proteger tus activos.",
        "protectFaceID": "Habilitar Face ID",
        "protectTouchID": "Habilitar Touch ID",
        "protectBiometrics": "Habilitar biometría",
        "protectPasscode": "Habilitar código de acceso del dispositivo",
        "upgradeTitle": "Actualización necesaria",
        "upgradeMessage": "Por favor, permite que la aplicación acceda a las claves de la cartera para una actualización. No se transferirán fondos durante esta actualización. Asegúrate de tener una copia de seguridad de tus claves.",
        "allowUpgrade": "Permitir actualización",
        "backup": "Hacer una copia de seguridad de las palabras secretas",
        "onLaterTitle": "Configurar más tarde",
        "onLaterMessage": "Puedes configurar la protección más tarde en los ajustes",
        "onLaterButton": "Configurar más tarde",
        "onBiometricsError": "Error al autenticar con biometría",
        "lockAppWithAuth": "Autenticar al iniciar sesión en la aplicación",
        "methodPasscode": "código de acceso",
        "passcodeSetupDescription": "El código PIN ayuda a proteger tu cartera de accesos no autorizados"
    },
    "backup": {
        "title": "Tu frase de recuperación",
        "subtitle": "Escribe estas 24 palabras en el orden dado a continuación y guárdalas en un lugar secreto y seguro."
    },
    "backupIntro": {
        "title": "Haz una copia de seguridad de tu cartera",
        "subtitle": "¿Estás seguro de que has guardado tus 24 palabras secretas?",
        "saved": "Sí, las guardé",
        "goToBackup": "No, ir a la copia de seguridad"
    },
    "errors": {
        "incorrectWords": {
            "title": "Palabras incorrectas",
            "message": "Has introducido palabras secretas incorrectas. Por favor, compruébalas y vuelve a intentarlo."
        },
        "secureStorageError": {
            "title": "Error de almacenamiento seguro",
            "message": "Desafortunadamente, no podemos guardar los datos."
        },
        "title": "Ooops",
        "invalidNumber": "No, este no es un número real. Por favor, verifica tu entrada y vuelve a intentarlo.",
        "codeTooManyAttempts": "Lo has intentado demasiadas veces. Por favor, vuelve a intentarlo en 15 minutos.",
        "codeInvalid": "No, el código introducido no es válido. Compruébalo y vuelve a intentarlo.",
        "unknown": "Vaya, es un error desconocido. Literalmente no tengo idea de lo que está pasando. ¿Puedes intentar apagarlo y encenderlo de nuevo?"
    },
    "confirm": {
        "logout": {
            "title": "¿Estás seguro de que quieres desconectar tu billetera de esta aplicación y eliminar todos tus datos de la aplicación?",
            "selectedWalletMessage": "Solo se eliminará esta cartera de este dispositivo. Antes de desconectarla, asegúrate de haber guardado su frase de recuperación.",
            "message": "Esta acción resultará en la eliminación de todas las cuentas de este dispositivo. Asegúrate de haber respaldado tus 24 palabras secretas antes de continuar."
        },
        "changeCurrency": "Cambiar moneda principal a {{currency}}"
    },
    "neocrypto": {
        "buttonTitle": "comprar",
        "alert": {
            "title": "Cómo funciona el pago",
            "message": "Completa los campos requeridos -> Selecciona criptomoneda y especifica la dirección de la billetera y la cantidad a comprar -> Procede al pago -> Ingresa tus datos de facturación correctamente. El pago con tarjeta de crédito es procesado de manera segura por nuestros socios -> Completa la compra. ¡No se necesita cuenta!"
        },
        "title": "Compra GRAM con tarjeta de crédito por USD, EUR y RUB",
        "description": "Serás llevado a Neocrypto. Los servicios relacionados con los pagos son proporcionados por Neocrypto, que es una plataforma separada propiedad de un tercero\n\nPor favor, lee y acepta los Términos de Servicio de Neocrypto antes de usar su servicio",
        "doNotShow": "No mostrar de nuevo para Neocrypto",
        "termsAndPrivacy": "He leído y acepto los siguientes documentos: ",
        "confirm": {
            "title": "¿Estás seguro de que quieres cerrar este formulario?",
            "message": "Esta acción descartará todos tus cambios"
        }
    },
    "known": {
        "deposit": "Depósito",
        "depositOk": "Depósito aceptado",
        "withdraw": "Solicitud de retirada de {{coins}} GRAM",
        "withdrawAll": "Solicitar retirada de todas las monedas",
        "withdrawLiquid": "Retirar",
        "withdrawCompleted": "Retirada completada",
        "withdrawRequested": "Retirada solicitada",
        "upgrade": "Actualizar código a {{hash}}",
        "upgradeOk": "Actualización completada",
        "cashback": "Tokenback",
        "tokenSent": "Token enviado",
        "tokenReceived": "Token recibido",
        "holders": {
            "topUpTitle": "Importe de recarga",
            "accountTopUp": "Recarga de cuenta de {{amount}} GRAM",
            "accountJettonTopUp": "Recarga de cuenta",
            "limitsChange": "Cambio de límites",
            "limitsTitle": "Límites",
            "limitsOneTime": "Por transacción",
            "limitsDaily": "Diario",
            "limitsMonthly": "Mensual",
            "accountLimitsChange": "Cambio de límites de cuenta"
        }
    },
    "jetton": {
        "token": "token",
        "productButtonTitle": "Tokens",
        "productButtonSubtitle": "{{jettonName}} y {{count}} otros",
        "hidden": "Tokens ocultos",
        "liquidPoolDescriptionDedust": "Liquidez para {{name0}}/{{name1}} en DeDust DEX",
        "liquidPoolDescriptionStonFi": "Liquidez para {{name0}}/{{name1}} en STON.fi DEX",
        "emptyBalance": "Saldo vacío",
        "jettonsNotFound": "No se encontraron tokens"
    },
    "connections": {
        "extensions": "Extensiones",
        "connections": "Conexiones"
    },
    "accounts": {
        "active": "Activo",
        "noActive": "No hay cuentas activas",
        "disabled": "Oculto",
        "alertActive": "Marcar {{symbol}} como activo",
        "alertDisabled": "Marcar {{symbol}} como oculto",
        "description": "Para cambiar el estado de una cuenta, mantén pulsado el botón de la cuenta en la pantalla de inicio o pulsa en este menú. La cuenta se añadirá a la pantalla de inicio o se ocultará.",
        "noAccounts": "Aún no tienes cuentas"
    },
    "spamFilter": {
        "minAmount": "Cantidad mínima de GRAM",
        "dontShowComments": "No mostrar comentarios en transacciones spam",
        "minAmountDescription": "Las transacciones de menos de {{amount}} GRAM se marcarán automáticamente como spam",
        "applyConfig": "Aplicar la configuración seleccionada del filtro de spam",
        "denyList": "Filtro de spam manual",
        "denyListEmpty": "No hay direcciones bloqueadas",
        "unblockConfirm": "Desbloquear dirección",
        "blockConfirm": "Marcar dirección como spam",
        "description": "Puedes añadir fácilmente la dirección a la lista de direcciones bloqueadas manualmente si haces clic en cualquier transacción o dirección y seleccionas la opción \"Marcar dirección como spam\" en el menú emergente"
    },
    "security": {
        "title": "Seguridad",
        "passcodeSettings": {
            "setupTitle": "Configurar código PIN",
            "confirmTitle": "Confirmar código PIN",
            "changeTitle": "Cambiar código PIN",
            "resetTitle": "Restablecer código PIN",
            "resetDescription": "Si has olvidado tu código PIN, puedes restablecerlo introduciendo las 24 palabras secretas que anotaste al crear la cartera.",
            "resetAction": "Restablecer",
            "error": "Código PIN incorrecto",
            "tryAgain": "Inténtalo de nuevo",
            "success": "Código PIN configurado con éxito",
            "enterNew": "Crear código PIN",
            "confirmNew": "Confirmar nuevo código PIN",
            "enterCurrent": "Introduce tu código PIN",
            "enterPrevious": "Introduce el código PIN actual",
            "enterNewDescription": "Configurar un código PIN proporciona una capa adicional de seguridad al usar la aplicación",
            "changeLength": "Usar código PIN de {{length}} dígitos",
            "forgotPasscode": "¿Olvidaste el código PIN?",
            "logoutAndReset": "Cerrar sesión y borrar todos los datos locales de la cartera"
        },
        "auth": {
            "biometricsPermissionCheck": {
                "title": "Permiso requerido",
                "message": "Por favor, permite que la aplicación acceda a la biometría para la autenticación",
                "openSettings": "Abrir ajustes",
                "authenticate": "Autenticar con código de acceso"
            },
            "biometricsSetupAgain": {
                "title": "Nueva biometría detectada",
                "message": "Por favor, vuelve a configurar la biometría en los ajustes de seguridad",
                "setup": "Configurar",
                "authenticate": "Continuar con código de acceso"
            },
            "biometricsReenable": {
                "title": "¿Activar la biometría de nuevo?",
                "message": "La biometría de tu dispositivo ha cambiado, por lo que se desactivó la autenticación biométrica. Puedes volver a activarla ahora.",
                "enable": "Activar",
                "notNow": "Ahora no"
            },
            "biometricsCooldown": {
                "title": "Tiempo de espera para volver a usar la biometría",
                "message": "Por favor, intenta de nuevo más tarde, o bloquea tu dispositivo y desbloquéalo nuevamente con el código de acceso del dispositivo para habilitar la biometría"
            },
            "biometricsCorrupted": {
                "title": "Biometría no disponible y código PIN sin configurar",
                "message": "Antes de tocar \"Restaurar\", comprueba que tienes tus 24 palabras secretas. Al tocar \"Restaurar\", se cerrará tu sesión y se borrarán los datos locales de la cartera. Usa esas palabras para restaurar tu cartera.",
                "messageLogout": "Si tocas «Cerrar sesión», se eliminarán todas las carteras de este dispositivo. Asegúrate antes de poder restaurarlas.",
                "logout": "Cerrar sesión",
                "restore": "Restaurar"
            },
            "canceled": {
                "title": "Cancelado",
                "message": "La autenticación fue cancelada. Por favor, inténtalo de nuevo"
            }
        }
    },
    "report": {
        "title": "Denunciar",
        "scam": "estafa",
        "bug": "error",
        "spam": "spam",
        "offense": "contenido ofensivo",
        "posted": "Se ha enviado tu denuncia",
        "error": "Error al enviar la denuncia",
        "message": "Mensaje (requerido)",
        "reason": "Motivo de la denuncia"
    },
    "review": {
        "title": "Valorar la extensión",
        "rating": "valoración",
        "review": "Reseña (opcional)",
        "heading": "Título",
        "error": "Error al publicar la reseña",
        "posted": "¡Gracias por tus comentarios!",
        "postedDescription": "Tu reseña será publicada después de la moderación"
    },
    "deleteAccount": {
        "title": "¿Estás seguro de que quieres eliminar la cuenta?",
        "action": "Eliminar cuenta y todos los datos",
        "logOutAndDelete": "Cerrar sesión y eliminar todos los datos",
        "description": "Esta acción eliminará todos los datos y la billetera actualmente seleccionada de este dispositivo y tu cuenta en la blockchain\nNecesitas transferir todas tus monedas GRAM a otra billetera. Antes de continuar, asegúrate de tener más de {{amount}} GRAM en tu cuenta para completar la transacción",
        "complete": "Eliminación de cuenta completada",
        "error": {
            "hasNfts": "Tienes NFTs en tu cartera. Para eliminar la cuenta, por favor, envíalos a otra cartera.",
            "fetchingNfts": "No se pudo determinar si hay NFTs en la cartera. Para eliminar la cuenta, asegúrate de que no haya NFTs en ella.",
            "hasUSDTBalanceTitle": "Tienes saldo de USDT en tu cartera",
            "hasUSDTBalanceMessage": "Para eliminar la cuenta, por favor, envía tus USDT a otra cartera."
        },
        "confirm": {
            "selectedWalletTitle": "¿Eliminar la cartera seleccionada?",
            "selectedWalletMessage": "Solo se eliminará esta cartera de la aplicación. Todos los GRAM de esta cartera se transferirán a la dirección que has indicado.\nPor favor, verifica cuidadosamente la dirección del destinatario antes de continuar. Se cobrará una tarifa estándar de blockchain por esta transacción.",
            "title": "¿Estás seguro de que quieres eliminar tu cuenta y todos los datos de esta aplicación?",
            "message": "Esta acción eliminará tu cuenta y todos los datos de esta aplicación y transferirá todas tus monedas GRAM a la dirección de la billetera que especificaste.\nPor favor, verifica cuidadosamente la dirección del destinatario antes de continuar. Se cobrará una tarifa estándar de blockchain por esta transacción."
        },
        "checkRecipient": "Verificar destinatario",
        "checkRecipientDescription": "Para hacer que tu cuenta sea inactiva, debes transferir todos los fondos a otra cartera (dirección del destinatario). Por favor, verifica cuidadosamente la dirección antes de continuar"
    },
    "browser": {
        "suggestions": {
            "tonviewer": "Tonviewer: explorador y análisis de la blockchain de TON",
            "stonFi": "STON.fi: DEX con AMM en la blockchain de TON",
            "domains": "Comprar dominios .ton",
            "cryptoBlog": "Blog de Crypto Penetration 🔩",
            "getgems": "Getgems: mercado de NFT en TON",
        },
        "listings": {
            "categories": {
                "other": "Otro",
                "exchange": "Plataformas de intercambio",
                "defi": "DeFi",
                "nft": "NFT",
                "games": "Juegos",
                "social": "Social",
                "utils": "Utilidades",
                "services": "Servicios"
            },
            "title": "Para ti"
        },
        "refresh": "Recargar",
        "back": "Atrás",
        "forward": "Adelante",
        "share": "Compartir",
        "search": {
            "placeholder": "Buscar",
            "invalidUrl": "URL inválida",
            "urlNotReachable": "URL no accesible",
            "suggestions": {
                "web": "Buscar en {{engine}}",
                "ddg": "DuckDuckGo",
                "google": "Google"
            }
        },
        "alertModal": {
            "message": "Estás a punto de abrir una aplicación web de terceros. No somos responsables del contenido o la seguridad de las aplicaciones de terceros.",
            "action": "Abrir"
        }
    },
    "swap": {
        "title": "DeDust.io — AMM DEX en The Open Network",
        "description": "Estás a punto de usar un servicio de DeDust.io operado por una parte independiente no afiliada a Tonhub.\nDebes aceptar los Términos de Uso y la Política de Privacidad para continuar",
        "termsAndPrivacy": "He leído y acepto los siguientes documentos: ",
        "dontShowTitle": "No mostrar de nuevo para DeDust.io"
    },
    "mandatoryAuth": {
        "title": "Comprueba tu copia de seguridad",
        "description": "Habilita la verificación al abrir una cartera. Esto ayudará a mantener seguros los detalles de tu tarjeta bancaria.",
        "alert": "Anota las 24 palabras secretas que aparecen en la sección Seguridad de los ajustes de tu cartera. Esto te ayudará a recuperar el acceso si pierdes el teléfono u olvidas el PIN.",
        "confirmDescription": "Escribí las 24 palabras secretas de mi cartera y las guardé en un lugar seguro",
        "action": "Habilitar",
        "settingsDescription": "Se requiere una solicitud de autenticación, ya que la aplicación muestra productos bancarios. Los datos sensibles estarán ocultos hasta que actives la autenticación"
    },
    "update": {
        "callToAction": "Actualizar Tonhub",
        "forceTitle": "Actualización requerida",
        "forceDescription": "Esta versión de Tonhub ya no es compatible. Actualiza la aplicación para continuar.",
        "forceSupport": "Contactar con soporte"
    },
    "logout": {
        "title": "¿Estás seguro de que quieres cerrar sesión de {{name}}?",
        "logoutDescription": "El acceso a la cartera será deshabilitado. ¿Has guardado tu frase de recuperación?"
    },
    "contacts": {
        "title": "Contactos",
        "contact": "Contacto",
        "unknown": "Desconocido",
        "contacts": "Mis contactos",
        "name": "Nombre",
        "lastName": "Apellido",
        "company": "Empresa",
        "add": "Añadir contacto",
        "edit": "Editar",
        "save": "Guardar",
        "notes": "Notas",
        "alert": {
            "name": "Nombre incorrecto",
            "nameDescription": "El nombre del contacto no puede estar vacío o tener más de 126 caracteres",
            "notes": "Campo incorrecto",
            "notesDescription": "Los campos del contacto no pueden tener más de 280 caracteres"
        },
        "delete": "Eliminar contacto",
        "empty": "No hay contactos aún",
        "description": "Puedes añadir una dirección a tus contactos manteniendo pulsada una transacción o una dirección, usando el botón «Añadir contacto» cuando esté disponible o seleccionando una dirección de las transacciones recientes que aparecen a continuación.",
        "contactAddress": "Dirección del contacto",
        "search": "Nombre o dirección de cartera",
        "new": "Nuevo contacto"
    },
    "currency": {
        "USD": "Dólar estadounidense",
        "EUR": "Euro",
        "RUB": "Rublo ruso",
        "GBP": "Libras británicas",
        "CHF": "Franco suizo",
        "CNY": "Yuan chino",
        "KRW": "Won surcoreano",
        "IDR": "Rupia indonesia",
        "INR": "Rupia india",
        "JPY": "Yen japonés"
    },
    "txActions": {
        "addressShare": "Compartir dirección",
        "addressContact": "Añadir dirección a los contactos",
        "addressContactEdit": "Editar contacto",
        "addressMarkSpam": "Marcar dirección como spam",
        "viewInExplorer": "Ver en el explorador",
        "txShare": "Compartir transacción",
        "txRepeat": "Repetir transacción",
        "view": "Ver en Tonviewer",
        "share": {
            "address": "Dirección TON",
            "transaction": "Transacción TON"
        }
    },
    "hardwareWallet": {
        "ledger": "Ledger",
        "title": "Conectar Ledger",
        "description": "Tu cartera de hardware Ledger",
        "installationIOS": "Desbloquea Ledger, conéctalo a tu smartphone vía Bluetooth y permite el acceso a Tonhub.",
        "installationAndroid": "Desbloquea Ledger, conéctalo a tu smartphone vía Bluetooth o cable USB y permite el acceso a Tonhub.",
        "installationGuide": "Guía de conexión de Ledger TON",
        "connectionDescriptionAndroid": "Conecta tu Ledger vía USB o Bluetooth",
        "connectionDescriptionIOS": "Conecta tu Ledger vía Bluetooth",
        "connectionHIDDescription_1": "1. Enciende tu Ledger y desbloquéalo",
        "connectionHIDDescription_2": "2. Pulsa \"Continuar\"",
        "openTheAppDescription": "Abre la aplicación TON en tu Ledger",
        "unlockLedgerDescription": "Desbloquea tu Ledger",
        "chooseAccountDescription": "Selecciona la cuenta que deseas usar",
        "bluetoothScanDescription_1": "1. Enciende tu Ledger y desbloquéalo",
        "bluetoothScanDescription_2": "2. Asegúrate de tener el Bluetooth habilitado",
        "bluetoothScanDescription_3": "3. Pulsa \"Escanear\" para buscar dispositivos disponibles y selecciona el Ledger Nano X adecuado",
        "bluetoothScanDescription_3_and": "3. Pulsa \"Escanear\" para buscar dispositivos disponibles (necesitaremos acceso a los datos de ubicación del dispositivo y permiso para buscar dispositivos cercanos)",
        "bluetoothScanDescription_4_and": "4. Luego selecciona el Ledger Nano X adecuado",
        "openAppVerifyAddress": "Verifica la dirección de la cuenta que has seleccionado y luego verifica la dirección con la aplicación Ledger Ton cuando se te solicite",
        "devices": "Tus dispositivos",
        "connection": "Conexión",
        "actions": {
            "connect": "Conectar Ledger",
            "selectAccount": "Seleccionar cuenta",
            "account": "Cuenta #{{account}}",
            "loadAddress": "Verificar dirección",
            "connectHid": "Conectar Ledger vía USB",
            "connectBluetooth": "Conectar Ledger vía Bluetooth",
            "scanBluetooth": "Escanear de nuevo",
            "confirmOnLedger": "Verificar en Ledger",
            "sending": "Esperando transacción",
            "sent": "Transacción enviada",
            "mainAddress": "Dirección principal",
            "givePermissions": "Dar permisos"
        },
        "confirm": {
            "add": "¿Estás seguro de que quieres añadir esta aplicación?",
            "remove": "¿Estás seguro de que quieres eliminar esta aplicación?"
        },
        "errors": {
            "bleTitle": "Error de Bluetooth",
            "noDevice": "No se encontró ningún dispositivo",
            "appNotOpen": "La aplicación TON no está abierta en Ledger",
            "openApp": "Por favor, abre la aplicación TON en tu Ledger",
            "turnOnBluetooth": "Por favor, enciende el Bluetooth y vuelve a intentarlo",
            "lostConnection": "Conexión perdida con Ledger",
            "transactionNotFound": "Transacción no encontrada",
            "transactionRejected": "Transacción rechazada",
            "transferFailed": "Transferencia fallida",
            "permissions": "Por favor, permite el acceso a Bluetooth y ubicación",
            "unknown": "Error desconocido",
            "reboot": "Por favor, reinicia tu dispositivo y vuelve a intentarlo",
            "turnOnLocation": "Por favor, enciende los servicios de ubicación y vuelve a intentarlo. Esto es necesario para escanear dispositivos cercanos",
            "locationServicesUnauthorized": "Servicios de ubicación no autorizados",
            "bluetoothScanFailed": "Escaneo de Bluetooth fallido",
            "unsafeTransfer": "Por favor, permite la firma ciega en la aplicación TON Ledger",
            "userCanceled": "Rechazado en Ledger",
            "updateApp": "Por favor, actualice la aplicación TON en Ledger Live a la última versión",
            "permissionsIos": "Por favor, permite el acceso a Bluetooth"
        },
        "moreAbout": "Más sobre Ledger",
        "verifyAddress": {
            "title": "Confirmar dirección en Ledger",
            "message": "Por favor, confirme la dirección: {{address}} en su dispositivo Ledger",
            "action": "Confirmar",
            "invalidAddressTitle": "Dirección inválida",
            "invalidAddressMessage": "Esta dirección no es válida. Por favor, verifique la dirección y vuelva a intentarlo",
            "failed": "Error al confirmar la dirección",
            "failedMessage": "Por favor, reconecte Ledger y vuelva a intentarlo",
            "verifying": "Confirmar en Ledger",
            "validAddressTitle": "Esta dirección es válida"
        }
    },
    "devTools": {
        "webView": {
            "domainKey": "Clave del dominio",
            "createDomainKey": "Crear clave del dominio",
            "exists": "Existe",
            "missing": "Sin clave del dominio",
            "mainButtonApi": "API del botón principal",
            "statusBarApi": "API de la barra de estado",
            "toasterApi": "API de avisos emergentes",
            "queryApi": "API de consultas",
        },
        "logs": {
            "empty": "No hay errores para enviar",
            "result": "Enviados: {{sent}}, fallidos: {{failed}}",
            "confirmClear": "¿Estás seguro de que quieres eliminar todos los errores guardados?",
            "clear": "Borrar todos los errores",
            "cleared": "Se han borrado todos los errores",
            "title": "Registro de errores",
            "stored": "Errores guardados",
            "sending": "Enviando… ({{sent}}/{{total}})",
            "sendAll": "Enviar todos los errores",
            "refresh": "Actualizar",
            "recent": "Errores recientes",
        },
        "storage": {
            "kind": "Tipo de almacenamiento",
            "ref": "Referencia de almacenamiento",
            "key": "Clave de almacenamiento",
            "biometrics": "Estado de la biometría",
            "unset": "Sin configurar",
            "passcode": "Estado del PIN",
            "check": "Volver a comprobar el almacén de claves",
            "local": "Almacenamiento local de WebView",
            "openHolders": "Abre primero la cuenta de Holders para comprobar el estado",
            "object": "Objeto LocalStorage",
            "readWrite": "Lectura y escritura en LocalStorage",
            "size": "Tamaño de LocalStorage",
            "count": "Número de claves",
            "noKeys": "Sin claves",
        },
        "unavailable": "No disponible",
        "available": "Disponible",
        "copyPrivateKeyTitle": "Copiar la clave privada al portapapeles",
        "copyPrivateKeyWarning": "¡Atención! Copiar la clave privada al portapapeles no es seguro. Continúa bajo tu propia responsabilidad. Usa esta función solo para exportar a la cartera Phantom.",
        "copySolanaKey": "Copiar la clave privada de Solana",
        "clearCache": "Borrar caché y restablecer",
        "storageStatus": "Estado del almacenamiento",
        "screenProtector": "Protección de pantalla",
        "enabled": "Activada",
        "disabled": "Desactivada",
        "refetchCards": "Volver a cargar las tarjetas",
        "refetchStatus": "Actualizar estado",
        "devWebView": "WebView de desarrollo",
        "exportWallets": "🔐 Exportar carteras con PGP",
        "importWallets": "📥 Importar carteras con PGP",
        "openLedgerSignData": "Abrir LedgerSignData",
        "storeCode": "Código de la tienda",
        "countryCode": "Código del país",
        "holdersChat": "Chat con IA de Holders",
        "greeting": "Hola, ¿cómo estás?",
        "flags": {
            "endpoint": "Dirección de Whales Connect",
            "resetTo": "¿Restablecer a {{endpoint}}?",
            "flag": "Indicador: {{key}}",
            "restart": "Reinicia la aplicación para aplicar el cambio.",
            "reset": "Restablecer",
            "defaultValue": "{{value}} (por defecto)",
            "prompt": "Valor predeterminado: {{endpoint}}. Deja el campo en blanco para restaurarlo.",
        },
        "ledger": {
            "notConnected": "Sin conexión",
            "title": "Firmar datos de la app con Ledger",
            "dataCell": "Celda de datos (Base64)",
            "extCell": "Celda de extensión (Base64)",
            "request": "Solicitar",
            "signature": "Firma",
            "cell": "Celda",
            "timestamp": "Marca de tiempo",
        },
        "pgp": {
            "noWallet": "No se ha seleccionado una cartera",
            "enterKey": "Introduce la clave pública PGP del destinatario",
            "invalidKey": "Formato de clave pública PGP no válido",
            "encrypted": "Datos cifrados",
            "encryptFailed": "No se pudo cifrar la cartera",
            "exportTitle": "Exportar con PGP",
            "exportHint": "Cifra la frase de recuperación de tu cartera actual con PGP. Introduce la clave pública del destinatario para crear una copia de seguridad cifrada.",
            "wallet": "Cartera para exportar",
            "recipientKey": "Clave pública PGP del destinatario",
            "encrypting": "Cifrando…",
            "encrypt": "🔐 Cifrar",
            "message": "Mensaje cifrado",
            "sendHint": "Toca para copiar. Envía el mensaje cifrado al destinatario.",
            "loadFailed": "No se pudo cargar el par de claves PGP",
            "created": "Par de claves PGP creado",
            "createFailed": "No se pudo crear el par de claves PGP",
            "paste": "Pega el mensaje cifrado",
            "missingKeys": "No hay un par de claves. Carga o crea uno.",
            "invalidMessage": "Formato de mensaje cifrado con PGP no válido",
            "walletMissing": "No se encontró ninguna cartera en los datos descifrados",
            "invalidPhrase": "La frase de recuperación de los datos cifrados no es válida",
            "alreadyExists": "Ya existen ambas versiones de la cartera",
            "imported": "Se ha importado la cartera «{{name}}»",
            "decryptFailed": "No se pudo descifrar el mensaje. Comprueba que se haya cifrado con tu clave pública.",
            "importTitle": "Importar con PGP",
            "importHint": "Importa una cartera desde una copia de seguridad cifrada con PGP. Comparte tu clave pública con el remitente y pega el mensaje cifrado a continuación.",
            "publicKey": "Tu clave pública",
            "noKeypair": "Todavía no tienes un par de claves PGP. Crea uno para recibir copias de seguridad cifradas de la cartera.",
            "creating": "Creando…",
            "create": "🔐 Crear par de claves PGP",
            "unlockHint": "Tu par de claves PGP está guardado de forma segura. Desbloquéalo para ver tu clave pública.",
            "unlock": "🔓 Desbloquear claves PGP",
            "share": "Comparte esta clave con el remitente para que pueda cifrar la copia de seguridad para ti.",
            "copyPublic": "📋 Copiar clave pública",
            "pasteHint": "Pega el mensaje cifrado que has recibido.",
            "importing": "Importando…",
            "importWallet": "📥 Importar cartera",
            "complete": "✅ Importación completada",
        },
        "switchNetwork": "Red",
        "switchNetworkAlertTitle": "Cambiando a la red {{network}}",
        "switchNetworkAlertMessage": "¿Estás seguro de que quieres cambiar de red?",
        "switchNetworkAlertAction": "Cambiar",
        "copySeed": "Copiar la frase de recuperación",
        "copySeedAlertTitle": "Copia de la frase de recuperación de 24 palabras al portapapeles",
        "copySeedAlertMessage": "¡ADVERTENCIA! Copiar la frase de recuperación de 24 palabras al portapapeles no es seguro. Procede bajo tu propio riesgo.",
        "copySeedAlertAction": "Copiar",
        "holdersOfflineApp": "Aplicación Offline de Holders"
    },
    "wallets": {
        "choose_versions": "Elige carteras para añadir",
        "noVersionTitle": "Selecciona una versión",
        "noVersionDescription": "No se ha seleccionado ninguna versión de cartera",
        "switchToAlertTitle": "Cambiando a {{wallet}}",
        "switchToAlertMessage": "¿Estás seguro de que quieres cambiar de cartera?",
        "switchToAlertAction": "Cambiar",
        "addNewTitle": "Añadir cartera",
        "addNewAlertTitle": "Añadiendo nueva cartera",
        "addNewAlertMessage": "¿Estás seguro de que quieres añadir una nueva cartera?",
        "addNewAlertAction": "Añadir",
        "alreadyExistsAlertTitle": "La cartera ya existe",
        "alreadyExistsAlertMessage": "La cartera con esta dirección ya existe",
        "settings": {
            "changeAvatar": "Cambiar avatar",
            "selectAvatarTitle": "Imagen",
            "selectColorTitle": "Color de fondo"
        }
    },
    "webView": {
        "errorWithCode": "Error {{code}}: {{error}}",
        "checkInternetAndReload": "Por favor, verifica la conexión a internet y vuelve a cargar la página",
        "contactSupportOrTryToReload": "Contacta con el servicio de asistencia o intenta recargar la página",
        "contactSupport": "Contactar con el servicio de asistencia"
    },
    "appAuth": {
        "description": "Para continuar iniciando sesión en la aplicación"
    },
    "screenCapture": {
        "title": "Wow, captura de pantalla genial, pero no es seguro",
        "description": "No se recomiendan las copias digitales sin cifrar de tu frase de recuperación. Algunos ejemplos son guardar copias en el ordenador o en cuentas en línea, o hacer capturas de pantalla",
        "action": "OK, estoy asumiendo el riesgo"
    },
    "onboarding": {
        "avatar": "Aquí es donde puedes cambiar el avatar y el nombre de tus carteras",
        "wallet": "Aquí puedes añadir una cartera nueva o cambiar de una cartera a otra",
        "price": "Aquí es donde puedes cambiar tu moneda principal"
    },
    "newAddressFormat": {
        "title": "Formato de dirección",
        "fragmentTitle": "Nuevo tipo de direcciones",
        "learnMore": "Más sobre las nuevas direcciones",
        "shortDescription": "La actualización de la dirección hará que la blockchain TON sea aún más segura y estable. Todos los activos enviados a tu antigua dirección seguirán llegando a tu cartera.",
        "description_0_0": "Recientemente, TON ",
        "description_0_link": "anunció esta actualización",
        "description_0_1": " a las direcciones y pidió a todas las carteras que la admitieran.",
        "title_1": "¿Por qué?",
        "description_1": "La actualización permite a los desarrolladores distinguir entre direcciones de cartera y de contrato y evitar errores al enviar transacciones.",
        "title_2": "¿Qué necesitas hacer?",
        "description_2": "Haz clic en el botón en la pantalla anterior y autorízanos a mostrar todas las direcciones en la aplicación en el nuevo formato. Podrás volver al formato antiguo en los ajustes.",
        "title_3": "¿Qué pasa con la antigua dirección?",
        "description_3": "Todos los GRAM, tokens, NFTs y otros activos enviados a tu antigua dirección seguirán llegando a tu cartera.",
        "description_4": "Los detalles técnicos de la actualización se pueden encontrar en",
        "action": "Usar {{format}}",
        "oldAddress": "Dirección antigua",
        "newAddress": "Nueva dirección",
        "bannerTitle": "Actualiza tu dirección",
        "bannerDescription": "De EQ a UQ"
    },
    "changelly": {
        "title": "Changelly es un intercambio de criptomonedas instantáneo y no custodial",
        "description": "Estás a punto de usar un servicio de Changelly operado por una parte independiente no afiliada a Tonhub.\nDebes aceptar los Términos de Uso y la Política de Privacidad para continuar",
        "dontShowTitle": "No mostrar de nuevo para Changelly",
        "bannerTitle": "Depósitos USDC",
        "bannerDescription": "¡Disponibles Tron, Solana, Ethereum, Polygon!",
        "tonhubBannerTitle": "¡Changelly en Tonhub!",
        "tonhubBannerDescription": "Deposita desde otras blockchains",
        "minimumAmount": "Cantidad mínima: {{amount}}",
        "maximumAmount": "Cantidad máxima: {{amount}}",
    },
    "order": {
        "enterAmount": "Introduce el importe que quieres transferir",
        "give": "Envías",
        "get": "Recibes",
        "exchangeRate": "Tipo de cambio",
        "networkServiceFee": "Comisión de red y servicio",
        "serviceFee": "Comisión de servicio",
        "poweredBy": "Desarrollado por",
        "continue": "Continuar",
        "sendToDeposit": "Envía {{currency}} a la dirección de depósito",
        "waitingTransfer": "Esperando transferencia...",
        "amount": "Cantidad",
        "address": "Dirección",
        "network": "Red",
        "youSend": "Envías",
        "wallet": "Cartera",
        "youGet": "Recibes",
        "closeOrder": "Cerrar orden",
        "deposit": "Depósito",
        "underReview": "En revisión",
        "reviewDescription": "Changelly está revisando tu transferencia. Espera y no vuelvas a enviar fondos.",
        "waitingForTransfer": "Esperando transferencia",
        "chooseCrypto": "Elegir cripto",
        "chooseAsset": "Elige el activo que quieres recibir:",
        "orderCloseTitle": "¿Estás seguro de que quieres cerrar esta orden?",
        "orderCloseDescription": "Una vez que se cierre la orden, cualquier fondo ya enviado a la dirección proporcionada se perderá permanentemente y no podrá ser recuperado.\n\nSi estás experimentando algún problema o tienes preguntas, por favor contacta a nuestro equipo de soporte.",
        "orderCloseConfirm": "Sí, acepto cerrar la orden",
        "contactSupport": "Contactar con el servicio de asistencia",
        "info": {
            "title": {
                "pending": "Depósito en camino",
                "success": "Depósito exitoso",
                "failure": "Depósito fallido"
            },
            "description": {
                "pending": "Pago recibido. La recarga tomará de 5 minutos a 10 horas.",
                "success": "Crypto en tu cuenta",
                "failure": "Pago fallido. Por favor contacta al soporte"
            },
            "notifications": {
                "amountCopiedSuccess": "Cantidad copiada exitosamente",
                "payAddressCopiedSuccess": "Dirección copiada exitosamente",
                "orderClosedSuccess": "Orden cerrada exitosamente"
            },
            "status": {
                "pending": "En camino",
                "success": "Pago exitoso",
                "failure": "Pago fallido"
            },
        },
    },
    "w5": {
        "banner": {
            "title": "Añadir cartera W5",
            "description": "Transferir USDT sin gas"
        },
        "update": {
            "title": "Actualizar cartera a W5",
            "subtitle_1": "Transferencias de USDT sin gas",
            "description_1": "Ya no necesitas GRAM para enviar USDT. Las tarifas de transacción pueden cubrirse con tu saldo de tokens.",
            "subtitle_2": "Ahorra en tarifas",
            "description_2": "W5 permite multiplicar por 60 el número de operaciones en una sola transacción y ahorrar considerablemente en comisiones.",
            "subtitle_3": "Tu frase de recuperación no cambia",
            "description_3": "Las carteras V4 y W5 tienen la misma frase de recuperación. Siempre puedes cambiar de versión seleccionando la dirección deseada en la parte superior de la pantalla principal.",
            "switch_button": "Cambiar a W5"
        },
        "gaslessInfo": "No se requiere GRAM para pagar la tarifa de gas al enviar este token. La tarifa se deducirá directamente de tu saldo de tokens."
    },
    "savings": {
        "ton": "Cuenta de ahorro GRAM",
        "usdt": "Cuenta de ahorro USDT",
        "general": "Cuenta de ahorro {{symbol}}"
    },
    "spending": {
        "ton": "Cuenta de gasto GRAM",
        "usdt": "Cuenta de gasto USDT",
        "general": "Cuenta de gasto {{symbol}}"
    },
    "solana": {
        "instructions": {
            "createAssociatedTokenAccount": "Crear ATA",
            "unknown": "Instrucción desconocida",
            "systemTransfer": "Transferencia de SOL",
            "createAccount": "Crear cuenta",
            "tokenTransfer": "Transferencia de token",
            "depositCard": "Depositar en cuenta",
            "closeCard": "Cerrar tarjeta",
            "updateCardLimits": "Actualizar límites de tarjeta",
            "executeWithdrawal": "Ejecutar retirada",
            "cancelWithdrawal": "Cancelar retirada",
            "allocateWithdrawals": "Asignar retiros",
            "deleteCard": "Eliminar tarjeta",
            "updateCardStateV2": "Actualizar estado de tarjeta",
            "createRoot": "Crear root",
            "issueCard": "Emitir tarjeta",
            "refund": "Reembolso",
            "syncCardBalance": "Sincronizar saldo de tarjeta",
            "updateCardState": "Actualizar estado de tarjeta",
            "withdrawFromTreasure": "Retirar del tesoro",
            "addToWhitelist": "Añadir a la lista blanca",
            "removeFromWhitelist": "Eliminar de la lista blanca",
            "resetWhitelist": "Restablecer lista blanca",
            "changeController": "Cambiar controlador",
            "changeGracefulPeriod": "Cambiar período de gracia",
            "assignNewTreasureAuthority": "Asignar nueva autoridad del tesoro",
            "setSupportAuthority": "Establecer autoridad de soporte",
            "setWithdrawalConfig": "Establecer configuración de retirada",
            "fixIncorrectDeposit": "Corregir depósito incorrecto",
            "instruction-12": "Transferencia"
        },
        "banner": {
            "title": "Solana está disponible",
            "description": "Recibe, almacena y envía SOL y USDC"
        }
    },
    "iban": {
        "banner": {
            "title": "Depósitos vía IBAN",
            "description": "Obtén acceso anticipado"
        }
    },
    "walletRequests": {
        "title": "Alguien quiere enviarte fondos. Confirma que esta es tu dirección",
        "description": "Si el propietario de esta dirección usa Tonhub, puedes solicitarle que verifique que esta es la dirección correcta y le pertenece",
        "request": "Solicitar confirmación",
        "confirmed": "¡Dirección confirmada!",
        "declined": "Solicitud rechazada",
        "expired": "Solicitud expirada",
        "pending": "Esperando confirmación...",
    },
    "aiChat": {
        "title": "Asistente IA",
        "sessionId": "Sesión",
        "connecting": "Conectando...",
        "noConnection": "Sin conexión",
        "welcomeTitle": "¡Bienvenido al chat IA!",
        "welcomeSubtitle": "Pregunta sobre tus gastos o solicita consejos",
        "placeholder": "Escribe un mensaje...",
        "characterCount": "{{count}}/1000",
        "recoveringRequest": "Recuperando solicitud...",
        "clearHistory": "Limpiar historial",
        "reconnect": "Reconectar",
        "messageTooLong": "Mensaje demasiado largo. Máximo 1000 caracteres permitidos.",
        "notConnected": "No conectado al servidor de chat",
        "loadingProfile": "Cargando perfil...",
        "profileNotAvailable": "Perfil no disponible. Verifique su cuenta de Holders.",
        "errors": {
            "certificateError": "Error de validación de certificado. Verifica la configuración SSL del servidor.",
            "connectionError": "Error de conexión WebSocket",
            "sessionNotFound": "Sesión no encontrada",
            "invalidUserId": "Formato de ID de usuario inválido"
        },
        "initMessage": {
            "holdersTx": "Cuéntame más sobre esta transacción: {{tx}}"
        },
        "banner": {
            "title": "Finanzas inteligentes",
            "description": "Maneras más inteligentes para entender tus gastos"
        },
        "tx": {
            "transaction": "Transacción de {{type}}",
            "categories": {
                "any": "Cualquiera",
                "culture": "Cultura",
                "entertainment": "Entretenimiento",
                "finance": "Finanzas",
                "groceries": "Comestibles",
                "health_and_beauty": "Salud y belleza",
                "home_and_utilities": "Hogar y servicios públicos",
                "professional_services": "Servicios profesionales",
                "public_administrations": "Administraciones públicas",
                "restaurants": "Restaurantes",
                "shopping": "Compras",
                "software": "Software",
                "transport": "Transporte",
                "travel": "Viaje",
                "withdrawal": "Retirada",
                "purchase": "Compra",
                "general": "General",
                "purchase_reversal": "Reembolsos",
                "deposit": "Depósito",
                "other": "Sistema"
            }
        }
    }
};

export default schema;
