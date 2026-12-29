import type { DraftSchema } from "./drafts";

const schema: DraftSchema = {
    "lang": "es-419",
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
        "walletAddress": "Dirección de la billetera",
        "recipientAddress": "Dirección del destinatario",
        "recipient": "Destinatario",
        "copy": "Copiar",
        "copiedAlert": "Copiado al portapapeles",
        "copied": "Copiado",
        "share": "Compartir",
        "send": "Enviar",
        "yes": "Sí",
        "no": "No",
        "amount": "Monto",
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
        "domainOrAddress": "Dirección de billetera o dominio",
        "domainOrAddressOrContact": "Dirección, dominio o nombre",
        "domain": "Dominio",
        "search": "Buscar",
        "termsOfService": "Términos de servicio",
        "privacyPolicy": "Política de privacidad",
        "apy": "APY",
        "tx": "Transacción",
        "add": "Agregar",
        "connect": "Conectar",
        "gotIt": "Entendido",
        "error": "Error",
        "wallet": "Billetera",
        "wallets": "Billeteras",
        "cards": "Tarjetas",
        "later": "Más tarde",
        "select": "Seleccionar",
        "show": "Mostrar",
        "hide": "Ocultar",
        "showAll": "Mostrar todo",
        "hideAll": "Ocultar todo",
        "done": "Hecho",
        "mainWallet": "Billetera principal",
        "walletName": "Nombre de la billetera",
        "from": "De",
        "to": "A",
        "transaction": "Transacción",
        "somethingWentWrong": "Algo salió mal",
        "checkInternetConnection": "Revisa tu conexión a internet",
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
        "myWallets": "Mis billeteras",
        "showMore": "Mostrar más",
        "balances": "Saldos",
        "loading": "Cargando...",
        "notFound": "No encontrado",
        "unverified": "No verificado",
        "addressBook": "Libreta de direcciones",
        "gasless": "Tarifa en tokens",
        "address": "Dirección",
        "poolAddress": "Dirección del pool",
        "currencyChanged": "Moneda cambiada",
        "required": "requerido",
        "operation": "Operación",
        "description": "Descripción",
        "openSettings": "Abrir configuración",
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
        "settings": "Configuración"
    },
    "settings": {
        "version": "Versión {{version}}",
        "title": "Más",
        "backupKeys": "Respaldar billetera",
        "holdersAccounts": "Cuentas de gastos",
        "migrateOldWallets": "Migrar billeteras antiguas",
        "termsOfService": "Términos de servicio",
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
        "rateApp": "Calificar la aplicación",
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
        "description": "Ingresa tu frase de recuperación o conecta Ledger de forma segura",
        "title": "Importar billetera",
        "seed": "Ingresar palabras de recuperación"
    },
    "ledgerOnboarding": {
        "title": "Configuración de seguridad",
        "description": "Antes de conectar tu Ledger, crearemos una billetera adicional para completar la configuración de seguridad",
        "button": "Crear billetera"
    },
    "theme": {
        "title": "Tema",
        "light": "Claro",
        "dark": "Oscuro",
        "system": "Sistema"
    },
    "wallet": {
        "sync": "Descargando datos de la billetera",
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
            "scan": "Escanear"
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
            "ton": "Transacciones de la billetera",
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
            "error": "No se pudo compartir la dirección. Vuelve a intentarlo o comunícate con soporte"
        },
        "holdersJettonWarning": "Envía solo {{symbol}} a esta dirección. Si envías otro token, lo perderás.",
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
            "invalidAddressMessage": "Verifica la dirección del destinatario",
            "invalidAmount": "Monto no válido",
            "invalidDomain": "Dominio inválido",
            "invalidDomainString": "Mínimo 4 caracteres, máximo 126 caracteres. Se permiten letras latinas (a-z), números (0-9) y un guion (-). Un guion no puede estar al principio o al final.",
            "sendingToYourself": "No puedes enviarte monedas a ti mismo",
            "zeroCoins": "No puedes enviar cero monedas",
            "zeroCoinsAlert": "Estás intentando enviar cero monedas",
            "notEnoughCoins": "No tienes suficientes fondos en tu saldo",
            "addressIsForTestnet": "Esta dirección es para testnet",
            "addressCantReceive": "Esta dirección no puede recibir monedas",
            "addressIsNotActive": "Esta billetera no tiene historial",
            "addressIsNotActiveDescription": "Esto significa que no se han realizado transacciones desde esta dirección de billetera",
            "invalidTransaction": "Transacción inválida",
            "invalidTransactionMessage": "Revisa los detalles de la transacción",
            "memoRequired": "Agrega un memo o una etiqueta para evitar perder fondos",
            "holdersMemoRequired": "Comentario/MEMO",
            "memoChange": "Cambiar memo/etiqueta a \"{{memo}}\"",
            "statusUnknown": "Se desconoce el estado de la transferencia. Revisa el historial de tu billetera antes de volver a intentarlo para evitar pagar dos veces.",
            "gaslessFailed": "No se pudo enviar la transacción",
            "gaslessFailedMessage": "Por favor, inténtalo de nuevo o comunícate con soporte",
            "gaslessFailedEstimate": "No se pudieron estimar las tarifas. Por favor, inténtalo de nuevo más tarde o comunícate con soporte",
            "gaslessCooldown": "Solo puedes pagar la tarifa de gas en la moneda del token una vez cada pocos minutos. Por favor, espera o paga la tarifa de transacción en GRAM.",
            "gaslessCooldownTitle": "Espera unos minutos antes de la próxima transacción",
            "gaslessCooldownWait": "Esperaré",
            "gaslessCooldownPayTon": "Pagar gas en GRAM",
            "gaslessNotEnoughFunds": "Fondos insuficientes",
            "gaslessNotEnoughFundsMessage": "Al pagar la tarifa en tokens, el monto del envío más la tarifa supera tu saldo. Intenta enviar menos o comunícate con soporte.",
            "gaslessTryLater": "Intenta de nuevo más tarde",
            "gaslessTryLaterMessage": "Puedes intentarlo de nuevo más tarde o comunicarte con soporte",
            "gaslessNotEnoughCoins": "{{fee}} en tarifas requeridas para enviar, faltan {{missing}}",
            "notEnoughJettons": "No hay suficientes {{symbol}}",
            "jettonChange": "El destinatario solo admite transferencias de {{symbol}}. Por favor, cambia el destinatario o la moneda de transferencia",
            "ledgerErrorConnectionTitle": "Ledger no está conectado",
            "ledgerErrorConnectionMessage": "Conecta tu Ledger y vuelve a intentarlo",
            "notEnoughGasTitle": "No tienes suficientes GRAM para cubrir la tarifa de gas",
            "notEnoughGasMessage": "Recarga tu billetera con GRAM (faltan al menos {{diff}} GRAM) y vuelve a intentarlo"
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
        "txsTotal": "Monto total",
        "gasDetails": "Detalles del gas",
        "jettonGas": "Gas para enviar tokens",
        "unusualJettonsGas": "El gas es más alto de lo habitual",
        "unusualJettonsGasTitle": "La tarifa por enviar tokens es de {{amount}} GRAM",
        "unusualJettonsGasMessage": "La tarifa de transacción de tokens (Gas) es más alta de lo habitual",
        "addressNotActive": "Esta billetera no ha enviado ninguna transacción",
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
                "networkRequestFailed": "Error de red. Vuelve a intentarlo más tarde o comunícate con soporte",
                "connectionTimeout": "Se agotó el tiempo de conexión. Vuelve a intentarlo más tarde o comunícate con soporte",
                "connectionRefused": "Se rechazó la conexión. Vuelve a intentarlo más tarde o comunícate con soporte",
                "connectionReset": "Se interrumpió la conexión. Vuelve a intentarlo más tarde o comunícate con soporte",
                "insufficientLamports": "Fondos SOL insuficientes",
                "insufficientLamportsWithAmount": "Fondos SOL insuficientes, se necesita {{amount}} más",
                "insufficientTokenFunds": "Fondos de token insuficientes",
                "rateLimited": "Hay mucha demanda. Vuelve a intentarlo más tarde o comunícate con soporte",
                "signingFailed": "Error al firmar la transacción",
                "insufficientFundsForRentTitle": "Saldo por debajo del mínimo",
                "insufficientFundsForRent": "Fondos SOL insuficientes para enviar a {{address}}. Saldo mínimo estimado: {{amount}}",
                "blockhashExpired": "La transacción venció. Vuelve a intentarlo",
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
        "codeTitle": "Ingresar código",
        "codeSubtitle": "Enviamos un código de verificación a ",
        "codeHint": "Código",
        "title": "Iniciar sesión en {{name}}",
        "message": "solicita conectarse a la cuenta {{wallet}} de tu billetera",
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
        "yourWallet": "Tu billetera",
        "revoke": {
            "title": "¿Estás seguro de que quieres revocar el acceso de esta aplicación?",
            "message": "Se desvinculará tu billetera de la aplicación. Siempre puedes intentar conectarla de nuevo.",
            "action": "Revocar"
        },
        "apps": {
            "title": "Aplicaciones de confianza",
            "delete": {
                "title": "¿Eliminar esta extensión?",
                "message": "Se desvinculará tu billetera de la extensión. Siempre puedes intentar conectarla de nuevo."
            },
            "description": "Las aplicaciones o extensiones que has autorizado se mostrarán aquí. Puedes revocar el acceso de cualquier aplicación o extensión en cualquier momento.",
            "installExtension": "Instalar y abrir extensión para esta aplicación",
            "moreWallets": "Más billeteras ({{count}})",
            "connectionSecureDescription": "No se transferirán fondos a la aplicación y no se otorgará acceso a tus monedas",
            "invalidManifest": "Error de manifiesto de la app",
            "invalidManifestDescription": "La aplicación no pudo conectarse a tu billetera. Comunícate con su equipo de soporte.",
            "authorized": "{{name}} se conectó a tu billetera"
        },
        "consent": "Al tocar «Continuar», aceptas nuestros"
    },
    "install": {
        "title": "Solicitud de conexión",
        "message": "<strong>{{name}}</strong> quiere conectarse a tu cuenta",
        "action": "Instalar"
    },
    "sign": {
        "title": "Solicitud de firma",
        "message": "Se solicita la firma de un mensaje",
        "hint": "No se transferirán fondos a la aplicación ni tendrá acceso a tus monedas.",
        "action": "Firmar",
        "binary": "Mensaje binario",
        "binaryData": "Datos binarios",
        "cellSchema": "Esquema de celda",
        "cellData": "Datos de celda"
    },
    "migrate": {
        "title": "Migrar billeteras antiguas",
        "subtitle": "Si usabas billeteras antiguas, puedes trasladar automáticamente todos los fondos de tus direcciones anteriores.",
        "inProgress": "Migrando billeteras antiguas...",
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
        "requestPermission": "Abrir configuración",
        "failedToReadFromImage": "No se pudo leer el código QR de la imagen",
        "galleryPermissionTitle": "Se requiere permiso",
        "galleryPermissionMessage": "Para escanear códigos QR de tus fotos, la aplicación necesita acceso a tu galería"
    },
    "products": {
        "addNew": "Agregar un producto",
        "tonConnect": {
            "errors": {
                "connection": "Error de conexión",
                "invalidKey": "Clave de dApp inválida",
                "invalidSession": "Sesión inválida",
                "invalidTestnetFlag": "Red inválida",
                "alreadyCompleted": "Solicitud ya completada",
                "unknown": "Error desconocido. Vuelve a intentarlo o comunícate con soporte"
            },
            "successAuth": "Conectado"
        },
        "savings": "Ahorros",
        "accounts": "Tokens",
        "services": "Extensiones",
        "oldWallets": {
            "title": "Billeteras antiguas",
            "subtitle": "Toca para migrar las billeteras antiguas"
        },
        "transactionRequest": {
            "title": "Solicitud de transacción",
            "subtitle": "Toca para ver la solicitud",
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
            "subtitle": "Toca para ver la solicitud"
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
                "apy": "APY del depósito: ~13.3",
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
                "epnPartnersDescription": "Únete a más de 200,000 webmasters",
                "moreAboutEPN": "Info",
                "lockups": "Pool de lockups",
                "lockupsDescription": "Permite a los titulares de grandes lockups en TON ganar ingresos adicionales",
                "tonkeeper": "Tonkeeper",
                "tonkeeperDescription": "Billetera móvil fácil de usar en TON",
                "liquid": "Staking líquido",
                "liquidDescription": "Envía GRAM a staking y obtén tokens wsTON en su lugar",
                "rateTitle": "Tasa de cambio",
                "liquidUsde": "Staking líquido de USDe",
                "liquidUsdeDescription": "Envía USDe a staking y obtén tokens tsUSDe en su lugar",
                "ethenaPoints": "Obtén más recompensas",
                "ethenaPointsDescription": "Completa la verificación para aumentar tus recompensas de staking"
            },
            "transfer": {
                "stakingWarning": "Siempre puedes iniciar o aumentar tu staking con el monto que elijas. Ten en cuenta el mínimo: {{minAmount}}",
                "depositStakeTitle": "Staking",
                "depositStakeConfirmTitle": "Confirmar Staking",
                "withdrawStakeTitle": "Solicitud de retiro",
                "withdrawStakeConfirmTitle": "Confirmar retiro",
                "topUpTitle": "Recargar",
                "topUpConfirmTitle": "Confirmar recarga",
                "notEnoughStaked": "Desafortunadamente, no tienes suficientes monedas en staking",
                "confirmWithdraw": "Solicitar retiro",
                "confirmWithdrawReady": "Retirar ahora",
                "restrictedTitle": "Este pool de staking está restringido",
                "restrictedMessage": "Si la dirección de tu billetera no está en la lista de permitidos, tus fondos no participarán en el staking. Quedarán en el saldo del pool a la espera de un retiro",
                "notEnoughCoinsFee": "No hay suficientes GRAM en el saldo de tu billetera para pagar la tarifa. Ten en cuenta que necesitas más de {{amount}} GRAM en el saldo principal, no en el saldo de staking.",
                "notEnoughCoins": "No hay suficientes fondos en el saldo de tu billetera para recargar el saldo de staking",
                "ledgerSignText": "Staking: {{action}}"
            },
            "nextCycle": "Próximo ciclo",
            "cycleNote": "Todas las transacciones entran en vigor una vez que finaliza el ciclo",
            "cycleNoteWithdraw": "Tu solicitud se ejecutará al terminar el ciclo. Deberás volver a confirmar el retiro.",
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
                "successEtimation": "Tus ganancias anuales estimadas son {{amount}} GRAM (${{price}}).",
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
                "pending": "Retiro pendiente",
                "ready": "Retiro listo",
                "withdrawNow": "Toca para retirar ahora"
            },
            "depositStatus": {
                "pending": "Depósito pendiente"
            },
            "withdraw": "Retirar",
            "sync": "Descargando datos de staking",
            "unstake": {
                "title": "¿Estás seguro de que quieres solicitar un retiro?",
                "message": "Ten en cuenta que, al solicitar el retiro, también se devolverán todos los depósitos pendientes."
            },
            "unstakeLiquid": {
                "title": "Retira tus wsTON",
                "message": "Puedes retirar fondos directamente después de que finalice el ciclo o intercambiar instantáneamente wsTON por GRAM en "
            },
            "unstakeLiquidUsde": {
                "title": "Retira tus tsUSDe",
                "message": "Puedes retirar los fondos al finalizar el bloqueo (7 días después de la primera solicitud de retiro) o cambiar tsUSDe por USDe al instante en "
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
                "withdrawFee": "Tarifa de retiro",
                "withdrawRequestFee": "Tarifa de solicitud de retiro",
                "withdrawCompleteFee": "Comisión por solicitar que se complete el retiro",
                "depositFeeDescription": "Comisión por depositar GRAM. El monto no utilizado volverá a tu billetera.",
                "withdrawFeeDescription": "Monto en GRAM que debes transferir para cubrir las comisiones del retiro. El monto que no se use se devolverá al saldo de tu billetera",
                "withdrawCompleteDescription": "Monto en GRAM que debes transferir para cubrir las comisiones necesarias para completar el retiro. El monto que no se use se devolverá al saldo de tu billetera",
                "blockchainFee": "Tarifa de blockchain",
                "cooldownTitle": "Período simplificado",
                "cooldownActive": "Activo",
                "cooldownInactive": "Inactivo",
                "cooldownDescription": "Todas las transacciones entran en vigor instantáneamente durante este período",
                "cooldownAlert": "Al comienzo de cada ciclo de staking, el Período Simplificado está activo. Durante este período no tienes que esperar a que finalice el ciclo para retirar o recargar: ambas operaciones son instantáneas y no tienes que enviar una segunda transacción para retirar, lo que reduce a la mitad la tarifa de retiro. Puedes transferir fondos de un pool a otro sin perder las ganancias del ciclo si el Período Simplificado está activo en ambos pools",
                "lockedAlert": "Mientras el ciclo de staking está en curso, los retiros y los depósitos quedan pendientes. Todas las transacciones se hacen efectivas una vez que finaliza el ciclo"
            },
            "minAmountWarning": "El monto mínimo es de {{minAmount}} GRAM",
            "tryAgainLater": "Por favor, intenta de nuevo más tarde",
            "banner": {
                "estimatedEarnings": "Tus ganancias anuales estimadas disminuirán en {{amount}} GRAM ({{price}})",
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
            "loadingLonger": "Verifica tu conexión a internet y recarga la página. Si el problema persiste, por favor, comunícate con soporte",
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
                "paymentName": "Cuenta de gastos {{accountIndex}}",
                "vestingName": "Cuenta fiduciaria {{accountIndex}}",
                "vestingPrimaryName": "Cuenta fiduciaria",
                "topUp": "Recargar cuenta",
                "addNew": "Agregar cuenta",
                "network": "Red {{networkName}}"
            },
            "physicalCard": {
                "supportMessage": "Hola, tengo una pregunta sobre la entrega de mi tarjeta física Holders."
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
                "defaultSubtitle": "Paga con tarjeta en USDT o GRAM en cualquier lugar",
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
                        "card_withdraw": "Transferencia a billetera",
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
                    "confirmMessage": "Firma la autorización y confirma la dirección de la billetera"
                }
            },
            "otpBanner": {
                "title": "Nueva solicitud de pago",
                "accept": "Aceptar",
                "decline": "Rechazar",
                "expired": "Vencido"
            },
            "banner": {
                "fewMore": "Solo unos pocos pasos más",
                "ready": "¡Verificación completada! ¡Tu tarjeta está lista!",
                "readyAction": "Consíguela ahora",
                "emailAction": "Verifica tu correo electrónico",
                "kycAction": "Verifica tu identidad",
                "failedAction": "La verificación falló",
                "dogsTitle": "DOGS ahora soportado",
                "dogsSubtitle": "Carga fácilmente tu tarjeta con DOGS"
            },
            "dogsbanner": {
                "subtitle": "Personaliza tu tarjeta con DOGS y paga en todo el mundo con funciones adicionales.",
                "action": "Personalizar tu tarjeta"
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
                    "cardWithdraw": "Transferencia a la billetera",
                    "contractClosed": "Contrato cerrado",
                    "cardBlock": "Tarjeta bloqueada",
                    "cardFreeze": "Tarjeta congelada",
                    "cardUnfreeze": "Tarjeta descongelada",
                    "cardPaid": "Emisión de tarjeta bancaria",
                    "unknown": "Desconocido"
                },
                "rejectReason": {
                    "approve": "No corresponde",
                    "generic": "Parece que hay un problema. Vuelve a intentarlo. Si el error persiste, comunícate con atención al cliente.",
                    "fraud_or_ban": "Parece que hay un problema. Vuelve a intentarlo. Si el error persiste, comunícate con atención al cliente.",
                    "not_able_to_trace_back_to_original_transaction": "Parece que hay un problema. Vuelve a intentarlo. Si el error persiste, comunícate con atención al cliente.",
                    "do_not_honour": "No podemos realizar esta operación para este comercio.",
                    "card_not_effective": "Se rechazó la transacción porque tu tarjeta está bloqueada. Para continuar, desbloquéala en la aplicación móvil o comunícate con atención al cliente.",
                    "expired_card": "Tu tarjeta venció. Solicita otra en la aplicación móvil.",
                    "incorrect_pin": "Parece que hay un problema con tu PIN. Revisa los datos y vuelve a intentarlo. Si el problema persiste, comunícate con atención al cliente.",
                    "cvc2_or_cvv2_incorrect": "El CVV es incorrecto. Comprueba el código de tres dígitos del reverso de tu tarjeta y vuelve a intentarlo.",
                    "incorrect_expiry_date": "La fecha de vencimiento que ingresaste es incorrecta. Revísala en tu tarjeta o en la aplicación móvil y vuelve a intentarlo.",
                    "invalid_card_number": "El número de tarjeta que ingresaste es incorrecto. Revísalo en tu tarjeta o en la aplicación móvil y vuelve a intentarlo.",
                    "blocked_merchant_country_code": "No puedes utilizar tu tarjeta para realizar transacciones en este país.",
                    "insufficient_funds": "No tienes fondos suficientes en tu cuenta para completar esta transacción. Recarga tu cuenta y vuelve a intentarlo.",
                    "exceeds_contactless_payments_daily_limit": "Se rechazó la transacción porque supera el límite diario de gasto. Comunícate con atención al cliente o vuelve a intentarlo mañana.",
                    "exceeds_contactless_payments_monthly_limit": "Se rechazó la transacción porque supera el límite mensual de gasto. Comunícate con atención al cliente o vuelve a intentarlo más tarde.",
                    "exceeds_contactless_payments_transaction_limit": "Se rechazó la transacción porque supera el monto máximo por transacción. Comunícate con atención al cliente.",
                    "exceeds_contactless_payments_weekly_limit": "Se rechazó la transacción porque supera el límite semanal de gasto. Comunícate con atención al cliente o vuelve a intentarlo más tarde.",
                    "exceeds_daily_overall_limit": "Se rechazó la transacción porque supera el límite diario de gasto de tu tarjeta. Comunícate con atención al cliente o vuelve a intentarlo mañana.",
                    "exceeds_internet_purchase_payments_daily_limit": "Se rechazó la transacción porque supera el límite diario para transacciones por internet. Comunícate con atención al cliente o vuelve a intentarlo mañana.",
                    "exceeds_internet_purchase_payments_monthly_limit": "Se rechazó la transacción porque supera el límite mensual para transacciones por internet. Comunícate con atención al cliente o vuelve a intentarlo más tarde.",
                    "exceeds_internet_purchase_payments_transaction_limit": "Se rechazó la transacción porque supera el monto máximo por transacción. Comunícate con atención al cliente.",
                    "exceeds_internet_purchase_payments_weekly_limit": "Se rechazó la transacción porque supera el límite semanal para transacciones por internet. Comunícate con atención al cliente o vuelve a intentarlo más tarde.",
                    "exceeds_monthly_overall_limit": "Se rechazó la transacción porque supera el límite mensual de gasto de tu tarjeta. Comunícate con atención al cliente o vuelve a intentarlo más tarde.",
                    "exceeds_purchases_daily_limit": "Se rechazó la transacción porque supera el límite diario de gasto de tu tarjeta. Comunícate con atención al cliente o vuelve a intentarlo mañana.",
                    "exceeds_purchases_monthly_limit": "Se rechazó la transacción porque supera el límite mensual de gasto de tu tarjeta. Comunícate con atención al cliente o vuelve a intentarlo más tarde.",
                    "exceeds_purchases_transaction_limit": "Se rechazó la transacción porque supera el monto máximo por transacción. Comunícate con atención al cliente.",
                    "exceeds_purchases_weekly_limit": "Se rechazó la transacción porque supera el límite semanal de gasto de tu tarjeta. Comunícate con atención al cliente o vuelve a intentarlo más tarde.",
                    "exceeds_settlement_risk_limit": "La transacción se rechazó porque supera el monto máximo por transacción. Contacta a soporte.",
                    "exceeds_weekly_overall_limit": "Se rechazó la transacción porque supera el límite semanal de gasto de tu tarjeta. Comunícate con atención al cliente o vuelve a intentarlo más tarde.",
                    "exceeds_withdrawal_amount_limit": "Se rechazó la transacción porque supera el límite de retiro de efectivo de tu tarjeta. Comunícate con atención al cliente.",
                    "exceeds_withdrawal_maximum_limit": "Se rechazó la transacción porque supera el límite de retiro de efectivo de tu tarjeta. Comunícate con atención al cliente.",
                    "exceeds_withdrawal_minimum_limit": "El monto de la transacción es incorrecto",
                    "exceeds_withdrawals_daily_limit": "Se rechazó la transacción porque supera el límite diario de retiro de efectivo de tu tarjeta. Comunícate con atención al cliente o vuelve a intentarlo mañana.",
                    "exceeds_withdrawals_monthly_limit": "Se rechazó la transacción porque supera el límite mensual de retiro de efectivo de tu tarjeta. Comunícate con atención al cliente o vuelve a intentarlo más tarde.",
                    "exceeds_withdrawals_transaction_limit": "La transacción se rechazó porque supera el límite de retiro de efectivo de la tarjeta. Contacta a soporte o inténtalo mañana.",
                    "exceeds_withdrawals_weekly_limit": "Se rechazó la transacción porque supera el límite semanal de retiro de efectivo de tu tarjeta. Comunícate con atención al cliente o vuelve a intentarlo más tarde.",
                    "transaction_not_permitted_to_card_holder": "No se admite este tipo de transacción. Ponte en contacto con el comercio.",
                    "blocked_merchant_category_code": "No podemos realizar esta operación para este comercio.",
                    "blocked_merchant_id": "No podemos realizar esta operación para este comercio.",
                    "blocked_merchant_name": "No podemos realizar esta operación para este comercio.",
                    "blocked_terminal_id": "Parece que hay un problema. Vuelve a intentarlo. Si el error persiste, comunícate con atención al cliente.",
                    "no_card_record": "Parece que hay un problema. Vuelve a intentarlo. Si el error persiste, comunícate con atención al cliente.",
                    "suspected_fraud": "Parece que hay un problema. Vuelve a intentarlo. Si el error persiste, comunícate con atención al cliente.",
                    "token_not_effective": "Parece que hay un problema. Vuelve a intentarlo. Si el error persiste, comunícate con atención al cliente.",
                    "client_system_malfunction": "Parece que hay un problema. Vuelve a intentarlo. Si el error persiste, comunícate con atención al cliente.",
                    "system_malfunction": "Parece que hay un problema. Vuelve a intentarlo. Si el error persiste, comunícate con atención al cliente.",
                    "contactless_payments_switched_off": "Se rechazó la transacción porque los pagos sin contacto están desactivados en tu tarjeta. Comunícate con atención al cliente.",
                    "internet_purchase_payments_switched_off": "Se rechazó la transacción porque las compras por internet están desactivadas en tu tarjeta. Comunícate con atención al cliente.",
                    "withdrawals_switched_off": "Se rechazó la transacción porque los retiros de efectivo están desactivados en tu tarjeta. Comunícate con atención al cliente.",
                    "purchases_switched_off": "Se rechazó la transacción porque las compras están desactivadas en tu tarjeta. Comunícate con atención al cliente.",
                    "advice_acknowledged_no_financial_liability_accepted": "No podemos realizar esta operación para este comercio.",
                    "merchant_without_3ds": "No podemos realizar esta operación para este comercio."
                },
                "to": {
                    "single": "A",
                    "prepaidCard": "A la tarjeta prepago",
                    "wallet": "A la billetera",
                    "account": "A la cuenta"
                },
                "from": {
                    "single": "Desde",
                    "prepaidCard": "Desde la tarjeta prepago",
                    "wallet": "Desde la billetera",
                    "account": "Desde la cuenta"
                },
                "category": {
                    "transfers": "Retiros",
                    "purchase": "Compra",
                    "cash": "Retiros de efectivo",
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
                    "report": "Reportar un problema"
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
                "subtitle": "Aquí puedes obtener tu tarjeta DOGS y recargarla directamente con DOGS. Configúrala y agrega fondos fácilmente, todo en un solo lugar."
            }
        }
    },
    "welcome": {
        "title": "Tonhub",
        "titleDev": "Billetera Ton Sandbox",
        "subtitle": "Billetera TON sencilla y segura",
        "subtitleDev": "Billetera para desarrolladores",
        "createWallet": "Obtener una nueva billetera",
        "importWallet": "Ya tengo una",
        "slogan": "Este es el nuevo Tonhub",
        "sloganDev": "Este es Ton Sandbox",
        "slide_1": {
            "title": "Protegido",
            "subtitle": "Contrato inteligente fiable, Touch/Face ID con código de acceso y todas las transacciones en una blockchain descentralizada"
        },
        "slide_2": {
            "title": "Con una tarjeta criptográfica genial",
            "subtitle": "Pide tu tarjeta ahora. Haz transferencias internas y compras en minutos.\nTodo esto con la tarjeta única de Tonhub"
        },
        "slide_3": {
            "title": "Rápido",
            "subtitle": "Gracias a la arquitectura única de TON, las transacciones se realizan en segundos"
        }
    },
    "legal": {
        "title": "Legal",
        "subtitle": "He leído y acepto los siguientes documentos:",
        "create": "Crear un respaldo",
        "createSubtitle": "Guarda tu frase de recuperación en un lugar seguro y no la compartas con nadie. Si pierdes tu dispositivo, será la única forma de acceder a tu billetera.",
        "privacyPolicy": "Política de Privacidad",
        "termsOfService": "Términos de servicio"
    },
    "create": {
        "addNew": "Crear una nueva billetera",
        "inProgress": "Creando...",
        "backupTitle": "Tu frase de recuperación",
        "backupSubtitle": "Escribe estas 24 palabras en el mismo orden y guárdalas en un lugar secreto",
        "okSaved": "OK, las guardé",
        "copy": "Copiar al portapapeles"
    },
    "import": {
        "title": "Ingresar la frase de recuperación",
        "subtitle": "Para recuperar el acceso a tu billetera, ingresa las 24 palabras secretas que anotaste al crearla",
        "fullSeedPlaceholder": "Ingresa las 24 palabras secretas",
        "fullSeedPaste": "También puedes pegar la frase de recuperación completa con las palabras separadas por espacios"
    },
    "secure": {
        "title": "Protege tu billetera",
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
        "upgradeMessage": "Permite que la aplicación acceda a las claves de la billetera para actualizarla. No se transferirán fondos durante la actualización. Asegúrate de tener un respaldo de tus claves.",
        "allowUpgrade": "Permitir actualización",
        "backup": "Respaldar las palabras secretas",
        "onLaterTitle": "Configurar más tarde",
        "onLaterMessage": "Puedes activar la protección más tarde en Configuración",
        "onLaterButton": "Configurar más tarde",
        "onBiometricsError": "Error al autenticar con biometría",
        "lockAppWithAuth": "Autenticar al iniciar sesión en la aplicación",
        "methodPasscode": "código de acceso",
        "passcodeSetupDescription": "El PIN ayuda a proteger tu billetera de accesos no autorizados"
    },
    "backup": {
        "title": "Tu frase de recuperación",
        "subtitle": "Escribe estas 24 palabras en el orden dado a continuación y guárdalas en un lugar secreto y seguro."
    },
    "backupIntro": {
        "title": "Respalda tu billetera",
        "subtitle": "¿Estás seguro de que guardaste tus 24 palabras secretas?",
        "saved": "Sí, las guardé",
        "goToBackup": "No, ir al respaldo"
    },
    "errors": {
        "incorrectWords": {
            "title": "Palabras incorrectas",
            "message": "Las palabras secretas que ingresaste son incorrectas. Revísalas y vuelve a intentarlo."
        },
        "secureStorageError": {
            "title": "Error de almacenamiento seguro",
            "message": "Desafortunadamente, no podemos guardar los datos."
        },
        "title": "Ooops",
        "invalidNumber": "No es un número válido. Revisa lo que ingresaste e inténtalo de nuevo.",
        "codeTooManyAttempts": "Lo has intentado demasiadas veces. Por favor, vuelve a intentarlo en 15 minutos.",
        "codeInvalid": "El código que ingresaste no es válido. Revísalo y vuelve a intentarlo.",
        "unknown": "Vaya, es un error desconocido. Literalmente no tengo idea de lo que está pasando. ¿Puedes intentar apagarlo y encenderlo de nuevo?"
    },
    "confirm": {
        "logout": {
            "title": "¿Estás seguro de que quieres desconectar tu billetera de esta aplicación y eliminar todos tus datos de la aplicación?",
            "selectedWalletMessage": "Solo se eliminará esta billetera de este dispositivo. Antes de desconectarla, asegúrate de haber guardado su frase de recuperación.",
            "message": "Se eliminarán todas las cuentas de este dispositivo. Antes de continuar, asegúrate de tener una copia de tus 24 palabras secretas."
        },
        "changeCurrency": "Cambiar moneda principal a {{currency}}"
    },
    "neocrypto": {
        "buttonTitle": "comprar",
        "alert": {
            "title": "Cómo funciona el pago",
            "message": "Completa los campos obligatorios -> Elige la criptomoneda e indica la dirección de la billetera y el monto de compra -> Continúa al pago -> Ingresa correctamente tus datos de facturación. Nuestros socios procesan de forma segura el pago con tarjeta de crédito -> Completa la compra. ¡No necesitas una cuenta!"
        },
        "title": "Compra GRAM con tarjeta de crédito en USD, EUR o RUB",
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
        "withdraw": "Solicitud de retiro de {{coins}} GRAM",
        "withdrawAll": "Solicitar retiro de todas las monedas",
        "withdrawLiquid": "Retirar",
        "withdrawCompleted": "Retiro completado",
        "withdrawRequested": "Retiro solicitado",
        "upgrade": "Actualizar código a {{hash}}",
        "upgradeOk": "Actualización completada",
        "cashback": "Tokenback",
        "tokenSent": "Token enviado",
        "tokenReceived": "Token recibido",
        "holders": {
            "topUpTitle": "Monto de recarga",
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
        "description": "Para mostrar u ocultar una cuenta en la pantalla de inicio, mantén presionado el botón de la cuenta en esa pantalla o tócala en este menú.",
        "noAccounts": "Aún no tienes cuentas"
    },
    "spamFilter": {
        "minAmount": "Monto mínimo en GRAM",
        "dontShowComments": "No mostrar comentarios en transacciones spam",
        "minAmountDescription": "Las transacciones de menos de {{amount}} GRAM se marcarán automáticamente como spam",
        "applyConfig": "Aplicar la configuración seleccionada del filtro de spam",
        "denyList": "Filtro de spam manual",
        "denyListEmpty": "No hay direcciones bloqueadas",
        "unblockConfirm": "Desbloquear dirección",
        "blockConfirm": "Marcar dirección como spam",
        "description": "Para bloquear una dirección manualmente, abre el menú de una transacción o dirección y selecciona «Marcar dirección como spam»."
    },
    "security": {
        "title": "Seguridad",
        "passcodeSettings": {
            "setupTitle": "Configurar PIN",
            "confirmTitle": "Confirmar PIN",
            "changeTitle": "Cambiar PIN",
            "resetTitle": "Restablecer PIN",
            "resetDescription": "Si olvidaste tu PIN, puedes restablecerlo con las 24 palabras secretas que anotaste al crear la billetera.",
            "resetAction": "Restablecer",
            "error": "PIN incorrecto",
            "tryAgain": "Inténtalo de nuevo",
            "success": "PIN configurado con éxito",
            "enterNew": "Crear PIN",
            "confirmNew": "Confirmar nuevo PIN",
            "enterCurrent": "Ingresa tu PIN",
            "enterPrevious": "Ingresa el PIN actual",
            "enterNewDescription": "Configurar un PIN proporciona una capa adicional de seguridad al usar la aplicación",
            "changeLength": "Usar PIN de {{length}} dígitos",
            "forgotPasscode": "¿Olvidaste el PIN?",
            "logoutAndReset": "Cerrar sesión y borrar todos los datos locales de la billetera"
        },
        "auth": {
            "biometricsPermissionCheck": {
                "title": "Permiso requerido",
                "message": "Por favor, permite que la aplicación acceda a la biometría para la autenticación",
                "openSettings": "Abrir configuración",
                "authenticate": "Autenticar con código de acceso"
            },
            "biometricsSetupAgain": {
                "title": "Nueva biometría detectada",
                "message": "Vuelve a configurar la biometría en la sección de seguridad de Configuración",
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
                "title": "Biometría no disponible y PIN sin configurar",
                "message": "Antes de tocar «Restaurar», asegúrate de tener tus 24 palabras secretas. Al tocar «Restaurar», se cerrará tu sesión y se borrarán los datos locales de la billetera. Usa esas palabras para restaurar tu billetera.",
                "messageLogout": "Si tocas «Cerrar sesión», se eliminarán todas las billeteras de este dispositivo. Primero asegúrate de poder restaurarlas.",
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
        "title": "Reportar",
        "scam": "estafa",
        "bug": "error",
        "spam": "spam",
        "offense": "contenido ofensivo",
        "posted": "Se envió tu reporte",
        "error": "Error al enviar el reporte",
        "message": "Mensaje (requerido)",
        "reason": "Motivo del reporte"
    },
    "review": {
        "title": "Calificar la extensión",
        "rating": "calificación",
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
        "description": "Se eliminarán todos los datos y la billetera seleccionada de este dispositivo, así como tu cuenta en la blockchain.\nDebes transferir todas tus monedas GRAM a otra billetera. Antes de continuar, asegúrate de tener más de {{amount}} GRAM en tu cuenta para completar la transacción.",
        "complete": "Eliminación de cuenta completada",
        "error": {
            "hasNfts": "Tienes NFT en tu billetera. Para eliminar tu cuenta, envíalos a otra billetera.",
            "fetchingNfts": "No se pudo determinar si hay NFT en tu billetera. Para eliminar la cuenta, asegúrate de que no quede ninguno.",
            "hasUSDTBalanceTitle": "Tienes saldo de USDT en tu billetera",
            "hasUSDTBalanceMessage": "Para eliminar la cuenta, por favor, envía tus USDT a otra billetera."
        },
        "confirm": {
            "selectedWalletTitle": "¿Eliminar la billetera seleccionada?",
            "selectedWalletMessage": "Solo se eliminará esta billetera de la aplicación. Todos los GRAM de esta billetera se transferirán a la dirección que indicaste.\nRevisa con cuidado la dirección del destinatario antes de continuar. Se cobrará la comisión estándar de la blockchain por esta transacción.",
            "title": "¿Estás seguro de que quieres eliminar tu cuenta y todos los datos de esta aplicación?",
            "message": "Se eliminarán tu cuenta y todos los datos de esta aplicación y se transferirán todas tus monedas GRAM a la dirección de billetera que indicaste.\nRevisa con cuidado la dirección del destinatario antes de continuar. Se cobrará la comisión estándar de la blockchain por esta transacción."
        },
        "checkRecipient": "Verificar destinatario",
        "checkRecipientDescription": "Para desactivar tu cuenta, debes transferir todos los fondos a otra billetera (dirección del destinatario). Verifica con cuidado la dirección antes de continuar"
    },
    "logout": {
        "title": "¿Estás seguro de que quieres cerrar sesión de {{name}}?",
        "logoutDescription": "Se deshabilitará el acceso a la billetera. ¿Guardaste tu frase de recuperación?"
    },
    "contacts": {
        "title": "Contactos",
        "contact": "Contacto",
        "unknown": "Desconocido",
        "contacts": "Mis contactos",
        "name": "Nombre",
        "lastName": "Apellido",
        "company": "Empresa",
        "add": "Agregar contacto",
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
        "description": "Para agregar una dirección a tus contactos, mantén presionada una transacción o dirección, usa el botón «Agregar contacto» cuando esté disponible o elige una dirección de las transacciones recientes que aparecen abajo.",
        "contactAddress": "Dirección del contacto",
        "search": "Nombre o dirección de billetera",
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
        "addressContact": "Agregar dirección a los contactos",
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
        "description": "Tu billetera de hardware Ledger",
        "installationIOS": "Desbloquea Ledger, conéctalo a tu smartphone vía Bluetooth y permite el acceso a Tonhub.",
        "installationAndroid": "Desbloquea Ledger, conéctalo a tu smartphone vía Bluetooth o cable USB y permite el acceso a Tonhub.",
        "installationGuide": "Guía para conectar Ledger a TON",
        "connectionDescriptionAndroid": "Conecta tu Ledger vía USB o Bluetooth",
        "connectionDescriptionIOS": "Conecta tu Ledger vía Bluetooth",
        "connectionHIDDescription_1": "1. Enciende tu Ledger y desbloquéalo",
        "connectionHIDDescription_2": "2. Toca \"Continuar\"",
        "openTheAppDescription": "Abre la aplicación TON en tu Ledger",
        "unlockLedgerDescription": "Desbloquea tu Ledger",
        "chooseAccountDescription": "Selecciona la cuenta que deseas usar",
        "bluetoothScanDescription_1": "1. Enciende tu Ledger y desbloquéalo",
        "bluetoothScanDescription_2": "2. Asegúrate de tener el Bluetooth habilitado",
        "bluetoothScanDescription_3": "3. Toca \"Escanear\" para buscar dispositivos disponibles y selecciona el Ledger Nano X adecuado",
        "bluetoothScanDescription_3_and": "3. Toca \"Escanear\" para buscar dispositivos disponibles (necesitaremos acceso a los datos de ubicación del dispositivo y permiso para buscar dispositivos cercanos)",
        "bluetoothScanDescription_4_and": "4. Luego selecciona el Ledger Nano X adecuado",
        "openAppVerifyAddress": "Verifica la dirección de la cuenta que seleccionaste y confírmala en la app TON de Ledger cuando se te solicite",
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
            "add": "¿Estás seguro de que quieres agregar esta aplicación?",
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
            "unsafeTransfer": "Permite la firma a ciegas en la aplicación TON Ledger",
            "userCanceled": "Rechazado en Ledger",
            "updateApp": "Actualiza la aplicación TON a la última versión en Ledger Live",
            "permissionsIos": "Por favor, permite el acceso a Bluetooth"
        },
        "moreAbout": "Más sobre Ledger",
        "verifyAddress": {
            "title": "Confirmar dirección en Ledger",
            "message": "Confirma la dirección {{address}} en tu dispositivo Ledger",
            "action": "Confirmar",
            "invalidAddressTitle": "Dirección inválida",
            "invalidAddressMessage": "La dirección no es válida. Verifícala y vuelve a intentarlo",
            "failed": "Error al confirmar la dirección",
            "failedMessage": "Vuelve a conectar el Ledger e inténtalo de nuevo",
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
            "queryApi": "API de consultas"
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
            "recent": "Errores recientes"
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
            "noKeys": "Sin claves"
        },
        "unavailable": "No disponible",
        "available": "Disponible",
        "copyPrivateKeyTitle": "Copiar la clave privada al portapapeles",
        "copyPrivateKeyWarning": "¡Atención! Copiar la clave privada al portapapeles no es seguro. Continúa bajo tu propia responsabilidad. Usa esta función solo para exportar a la billetera Phantom.",
        "copySolanaKey": "Copiar la clave privada de Solana",
        "clearCache": "Borrar caché y restablecer",
        "storageStatus": "Estado del almacenamiento",
        "screenProtector": "Protección de pantalla",
        "enabled": "Activada",
        "disabled": "Desactivada",
        "refetchCards": "Volver a cargar las tarjetas",
        "refetchStatus": "Actualizar estado",
        "devWebView": "WebView de desarrollo",
        "exportWallets": "🔐 Exportar billeteras con PGP",
        "importWallets": "📥 Importar billeteras con PGP",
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
            "prompt": "Valor predeterminado: {{endpoint}}. Deja el campo en blanco para restaurarlo."
        },
        "ledger": {
            "notConnected": "Sin conexión",
            "title": "Firmar datos de la app con Ledger",
            "dataCell": "Celda de datos (Base64)",
            "extCell": "Celda de extensión (Base64)",
            "request": "Solicitar",
            "signature": "Firma",
            "cell": "Celda",
            "timestamp": "Marca de tiempo"
        },
        "pgp": {
            "noWallet": "No se ha seleccionado una billetera",
            "enterKey": "Ingresa la clave pública PGP del destinatario",
            "invalidKey": "Formato de clave pública PGP no válido",
            "encrypted": "Cifrado completado",
            "encryptFailed": "No se pudo cifrar la billetera",
            "exportTitle": "Exportar con PGP",
            "exportHint": "Cifra la frase de recuperación de tu billetera actual con PGP. Ingresa la clave pública del destinatario para crear un respaldo cifrado.",
            "wallet": "Billetera para exportar",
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
            "walletMissing": "No se encontró ninguna billetera en los datos descifrados",
            "invalidPhrase": "La frase de recuperación de los datos cifrados no es válida",
            "alreadyExists": "Ya existen ambas versiones de la billetera",
            "imported": "Se ha importado la billetera «{{name}}»",
            "decryptFailed": "No se pudo descifrar el mensaje. Comprueba que se haya cifrado con tu clave pública.",
            "importTitle": "Importar con PGP",
            "importHint": "Importa una billetera desde un respaldo cifrado con PGP. Comparte tu clave pública con el remitente y pega el mensaje cifrado a continuación.",
            "publicKey": "Tu clave pública",
            "noKeypair": "Aún no tienes un par de claves PGP. Crea uno para recibir respaldos cifrados de la billetera.",
            "creating": "Creando…",
            "create": "🔐 Crear par de claves PGP",
            "unlockHint": "Tu par de claves PGP está guardado de forma segura. Desbloquéalo para ver tu clave pública.",
            "unlock": "🔓 Desbloquear claves PGP",
            "share": "Comparte esta clave con el remitente para que pueda cifrar el respaldo para ti.",
            "copyPublic": "📋 Copiar clave pública",
            "pasteHint": "Pega el mensaje cifrado que has recibido.",
            "importing": "Importando…",
            "importWallet": "📥 Importar billetera",
            "complete": "✅ Importación completada"
        },
        "switchNetwork": "Red",
        "switchNetworkAlertTitle": "Cambiando a la red {{network}}",
        "switchNetworkAlertMessage": "¿Estás seguro de que quieres cambiar de red?",
        "switchNetworkAlertAction": "Cambiar",
        "copySeed": "Copiar frase de recuperación",
        "copySeedAlertTitle": "Copiar la frase de recuperación de 24 palabras al portapapeles",
        "copySeedAlertMessage": "¡ADVERTENCIA! Copiar la frase de recuperación de 24 palabras al portapapeles no es seguro. Procede bajo tu propio riesgo.",
        "copySeedAlertAction": "Copiar",
        "holdersOfflineApp": "Aplicación Offline de Holders"
    },
    "wallets": {
        "choose_versions": "Elige billeteras para agregar",
        "noVersionTitle": "Selecciona una versión",
        "noVersionDescription": "No se ha seleccionado ninguna versión de billetera",
        "switchToAlertTitle": "Cambiando a {{wallet}}",
        "switchToAlertMessage": "¿Estás seguro de que quieres cambiar de billetera?",
        "switchToAlertAction": "Cambiar",
        "addNewTitle": "Agregar billetera",
        "addNewAlertTitle": "Agregando una billetera nueva",
        "addNewAlertMessage": "¿Estás seguro de que quieres agregar una nueva billetera?",
        "addNewAlertAction": "Agregar",
        "alreadyExistsAlertTitle": "La billetera ya existe",
        "alreadyExistsAlertMessage": "La billetera con esta dirección ya existe",
        "settings": {
            "changeAvatar": "Cambiar avatar",
            "selectAvatarTitle": "Imagen",
            "selectColorTitle": "Color de fondo"
        }
    },
    "webView": {
        "errorWithCode": "Error {{code}}: {{error}}",
        "checkInternetAndReload": "Por favor, verifica la conexión a internet y vuelve a cargar la página",
        "contactSupportOrTryToReload": "Comunícate con soporte o intenta volver a cargar la página",
        "contactSupport": "Contactar a soporte"
    },
    "appAuth": {
        "description": "Para continuar iniciando sesión en la aplicación"
    },
    "screenCapture": {
        "title": "¡Buena captura de pantalla! Pero no es seguro hacerla",
        "description": "NO recomendamos guardar copias digitales sin cifrar de tu frase de recuperación. Esto incluye guardarla en una computadora o en una cuenta en línea, o tomar capturas de pantalla.",
        "action": "Entendido, asumo el riesgo"
    },
    "onboarding": {
        "avatar": "Aquí es donde puedes cambiar el avatar y el nombre de tus billeteras",
        "wallet": "Aquí puedes agregar una billetera nueva o cambiar de una billetera a otra",
        "price": "Aquí es donde puedes cambiar tu moneda principal"
    },
    "newAddressFormat": {
        "title": "Formato de dirección",
        "fragmentTitle": "Nuevo tipo de direcciones",
        "learnMore": "Más sobre las nuevas direcciones",
        "shortDescription": "La actualización de la dirección hará que la blockchain TON sea aún más segura y estable. Todos los activos enviados a tu antigua dirección seguirán llegando a tu billetera.",
        "description_0_0": "Recientemente, TON ",
        "description_0_link": "anunció esta actualización",
        "description_0_1": " a las direcciones y pidió a todas las billeteras que la admitieran.",
        "title_1": "¿Por qué?",
        "description_1": "La actualización permite a los desarrolladores distinguir entre direcciones de billetera y de contrato y evitar errores al enviar transacciones.",
        "title_2": "¿Qué necesitas hacer?",
        "description_2": "Toca el botón de la pantalla anterior y autorízanos a mostrar todas las direcciones de la aplicación en el nuevo formato. Puedes volver al formato anterior en Configuración.",
        "title_3": "¿Qué pasa con la antigua dirección?",
        "description_3": "Todos los GRAM, tokens, NFTs y otros activos enviados a tu antigua dirección seguirán llegando a tu billetera.",
        "description_4": "Los detalles técnicos de la actualización se pueden encontrar en",
        "action": "Usar {{format}}",
        "oldAddress": "Dirección antigua",
        "newAddress": "Nueva dirección",
        "bannerTitle": "Actualiza tu dirección",
        "bannerDescription": "De EQ a UQ"
    },
    "changelly": {
        "title": "Changelly es una plataforma de intercambio instantáneo de criptomonedas sin custodia",
        "description": "Estás a punto de usar un servicio de Changelly operado por una parte independiente no afiliada a Tonhub.\nDebes aceptar los Términos de Uso y la Política de Privacidad para continuar",
        "dontShowTitle": "No mostrar de nuevo para Changelly",
        "bannerTitle": "Depósitos USDC",
        "bannerDescription": "¡Disponibles Tron, Solana, Ethereum, Polygon!",
        "tonhubBannerTitle": "¡Changelly en Tonhub!",
        "tonhubBannerDescription": "Deposita desde otras blockchains",
        "minimumAmount": "Monto mínimo: {{amount}}",
        "maximumAmount": "Monto máximo: {{amount}}"
    },
    "order": {
        "enterAmount": "Ingresa el monto que quieres transferir",
        "give": "Envías",
        "get": "Recibes",
        "exchangeRate": "Tipo de cambio",
        "networkServiceFee": "Comisión de red y servicio",
        "serviceFee": "Comisión de servicio",
        "poweredBy": "Desarrollado por",
        "continue": "Continuar",
        "sendToDeposit": "Envía {{currency}} a la dirección de depósito",
        "waitingTransfer": "Esperando transferencia...",
        "amount": "Monto",
        "address": "Dirección",
        "network": "Red",
        "youSend": "Envías",
        "wallet": "Billetera",
        "youGet": "Recibes",
        "closeOrder": "Cerrar orden",
        "deposit": "Depósito",
        "underReview": "En revisión",
        "reviewDescription": "Changelly está revisando tu transferencia. Espera y no vuelvas a enviar fondos.",
        "waitingForTransfer": "Esperando transferencia",
        "chooseCrypto": "Elegir cripto",
        "chooseAsset": "Elige el activo que quieres recibir:",
        "orderCloseTitle": "¿Estás seguro de que quieres cerrar esta orden?",
        "orderCloseDescription": "Al cerrar la orden, se perderán para siempre los fondos que ya hayas enviado a la dirección indicada y no podrás recuperarlos.\n\nSi tienes problemas o preguntas, contacta a nuestro equipo de soporte.",
        "orderCloseConfirm": "Sí, acepto cerrar la orden",
        "contactSupport": "Contactar a soporte",
        "info": {
            "title": {
                "pending": "Depósito en camino",
                "success": "Depósito exitoso",
                "failure": "Falló el depósito"
            },
            "description": {
                "pending": "Pago recibido. La recarga tardará de 5 minutos a 10 horas.",
                "success": "Criptomonedas en tu cuenta",
                "failure": "Falló el pago. Contacta a soporte."
            },
            "notifications": {
                "amountCopiedSuccess": "Monto copiado",
                "payAddressCopiedSuccess": "Dirección copiada",
                "orderClosedSuccess": "Orden cerrada exitosamente"
            },
            "status": {
                "pending": "En camino",
                "success": "Pago exitoso",
                "failure": "Falló el pago"
            }
        }
    },
    "w5": {
        "banner": {
            "title": "Agregar billetera W5",
            "description": "Enviar USDT sin pagar gas en GRAM"
        },
        "update": {
            "title": "Actualizar billetera a W5",
            "subtitle_1": "Transferencias de USDT sin pagar gas en GRAM",
            "description_1": "Ya no necesitas GRAM para enviar USDT. Las tarifas de transacción pueden cubrirse con tu saldo de tokens.",
            "subtitle_2": "Ahorra en tarifas",
            "description_2": "Con W5 puedes hacer 60 veces más operaciones en una sola transacción y ahorrar mucho en comisiones.",
            "subtitle_3": "Tu frase de recuperación no cambia",
            "description_3": "Las billeteras V4 y W5 tienen la misma frase de recuperación. Siempre puedes cambiar de versión seleccionando la dirección deseada en la parte superior de la pantalla principal.",
            "switch_button": "Cambiar a W5"
        },
        "gaslessInfo": "No se requiere GRAM para pagar la tarifa de gas al enviar este token. La tarifa se deducirá directamente de tu saldo de tokens."
    },
    "browser": {
        "suggestions": {
            "tonviewer": "Tonviewer: explorador y análisis de la blockchain de TON",
            "stonFi": "STON.fi: DEX con AMM en la blockchain de TON",
            "domains": "Comprar dominios .ton",
            "cryptoBlog": "Blog de Crypto Penetration 🔩",
            "getgems": "Getgems: mercado de NFT en TON"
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
        "title": "Revisa tu respaldo",
        "description": "Activa la verificación al abrir una billetera. Esto ayudará a proteger los datos de tu tarjeta bancaria.",
        "alert": "Anota las 24 palabras secretas de la sección Seguridad en la configuración de tu billetera. Esto te ayudará a recuperar el acceso si pierdes el teléfono u olvidas el PIN.",
        "confirmDescription": "Anoté las 24 palabras secretas de mi billetera y las guardé en un lugar seguro",
        "action": "Habilitar",
        "settingsDescription": "Se requiere una solicitud de autenticación, ya que la aplicación muestra productos bancarios. Los datos sensibles estarán ocultos hasta que actives la autenticación"
    },
    "update": {
        "callToAction": "Actualizar Tonhub",
        "forceTitle": "Actualización requerida",
        "forceDescription": "Esta versión de Tonhub ya no es compatible. Actualiza la aplicación para continuar.",
        "forceSupport": "Contactar a soporte"
    },
    "savings": {
        "ton": "Cuenta de ahorro GRAM",
        "usdt": "Cuenta de ahorro USDT",
        "general": "Cuenta de ahorro {{symbol}}"
    },
    "spending": {
        "ton": "Cuenta de gastos GRAM",
        "usdt": "Cuenta de gastos USDT",
        "general": "Cuenta de gastos {{symbol}}"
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
            "executeWithdrawal": "Ejecutar retiro",
            "cancelWithdrawal": "Cancelar retiro",
            "allocateWithdrawals": "Asignar retiros",
            "deleteCard": "Eliminar tarjeta",
            "updateCardStateV2": "Actualizar estado de tarjeta",
            "createRoot": "Crear root",
            "issueCard": "Emitir tarjeta",
            "refund": "Reembolso",
            "syncCardBalance": "Sincronizar saldo de tarjeta",
            "updateCardState": "Actualizar estado de tarjeta",
            "withdrawFromTreasure": "Retirar de la tesorería",
            "addToWhitelist": "Agregar a la lista blanca",
            "removeFromWhitelist": "Eliminar de la lista blanca",
            "resetWhitelist": "Restablecer lista blanca",
            "changeController": "Cambiar controlador",
            "changeGracefulPeriod": "Cambiar período de gracia",
            "assignNewTreasureAuthority": "Asignar un nuevo responsable de tesorería",
            "setSupportAuthority": "Designar responsable de soporte",
            "setWithdrawalConfig": "Establecer configuración de retiro",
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
        "pending": "Esperando confirmación..."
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
        "profileNotAvailable": "Perfil no disponible. Revisa tu cuenta de Holders.",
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
                "withdrawal": "Retiro",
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
