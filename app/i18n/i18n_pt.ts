import { LocalizationSchema, PrepareSchema } from "./schema";

const schema: PrepareSchema<LocalizationSchema, "" | "_plural"> = {
    "lang": "pt",
    "common": {
        "testnetOnly": "{{service}} só está disponível na rede de testes",
        "mainnetOnly": "{{service}} só está disponível na rede principal",
        "and": "e",
        "accept": "Aceitar",
        "start": "Iniciar",
        "continue": "Continuar",
        "continueAnyway": "Continuar mesmo assim",
        "back": "Voltar",
        "logout": "Sair",
        "logoutFrom": "Sair de {{name}}",
        "cancel": "Cancelar",
        "balance": "Saldo",
        "totalBalance": "Saldo total",
        "walletAddress": "Endereço da carteira",
        "recipientAddress": "Endereço do destinatário",
        "recipient": "Destinatário",
        "copy": "Copiar",
        "copiedAlert": "Copiado para a área de transferência",
        "copied": "Copiado",
        "share": "Partilhar",
        "send": "Enviar",
        "yes": "Sim",
        "no": "Não",
        "amount": "Valor",
        "today": "Hoje",
        "yesterday": "Ontem",
        "comment": "Comentário",
        "products": "Produtos",
        "confirm": "Confirmar",
        "soon": "em breve",
        "in": "em",
        "max": "Máximo",
        "close": "Fechar",
        "delete": "Eliminar",
        "apply": "Aplicar",
        "domainOrAddress": "Endereço da carteira ou domínio",
        "domainOrAddressOrContact": "Endereço, domínio ou nome",
        "domain": "Domínio",
        "search": "Pesquisar",
        "termsOfService": "Termos\u00A0de\u00A0Serviço",
        "privacyPolicy": "Política\u00A0de\u00A0Privacidade",
        "apy": "APY",
        "tx": "Transação",
        "add": "Adicionar",
        "connect": "Ligar",
        "gotIt": "Entendi",
        "error": "Erro",
        "wallet": "Carteira",
        "wallets": "Carteiras",
        "cards": "Cartões",
        "later": "Depois",
        "select": "Selecionar",
        "show": "Mostrar",
        "hide": "Ocultar",
        "showAll": "Mostrar tudo",
        "hideAll": "Ocultar tudo",
        "done": "Concluído",
        "mainWallet": "Carteira principal",
        "walletName": "Nome da carteira",
        "from": "De",
        "to": "Para",
        "transaction": "Transação",
        "somethingWentWrong": "Algo deu errado",
        "checkInternetConnection": "Verifique a sua ligação à Internet",
        "reload": "Recarregar",
        "errorOccurred": "Ocorreu um erro: {{error}}",
        "recent": "Recentes",
        "ok": "OK",
        "attention": "Atenção",
        "save": "Guardar",
        "assets": "Ativos",
        "message": "Mensagem",
        "messages": "Mensagens",
        "airdrop": "Airdrop",
        "myWallets": "Minhas carteiras",
        "showMore": "Mostrar mais",
        "balances": "Saldos",
        "loading": "A carregar...",
        "notFound": "Não encontrado",
        "unverified": "Não verificado",
        "addressBook": "Catálogo de endereços",
        "gasless": "Sem gas",
        "address": "Endereço",
        "poolAddress": "Endereço do pool",
        "currencyChanged": "Moeda alterada",
        "required": "obrigatório",
        "operation": "Operação",
        "description": "Descrição",
        "openSettings": "Abrir definições",
        "exchanges": "Plataformas de câmbio",
        "directDepositAddress": "Endereço de depósito direto",
        "goBackTo": "Voltar para {{name}}",
        "viewIn": "Ver no {{name}}",
        "moreAbout": "Mais sobre {{name}}"
    },
    "syncStatus": {
        "connecting": "A estabelecer ligação",
        "updating": "A atualizar",
        "online": "Ligado"
    },
    "home": {
        "home": "Início",
        "history": "Histórico",
        "browser": "Navegador",
        "settings": "Definições"
    },
    "settings": {
        "version": "Versão {{version}}",
        "title": "Mais",
        "backupKeys": "Criar uma cópia de segurança da carteira",
        "holdersAccounts": "Contas de despesas",
        "migrateOldWallets": "Migrar carteiras antigas",
        "termsOfService": "Termos de Serviço",
        "privacyPolicy": "Política de Privacidade",
        "developerTools": "Ferramentas de Desenvolvedor",
        "spamFilter": "Filtro de spam",
        "primaryCurrency": "Moeda principal",
        "experimental": "Experimental",
        "support": {
            "title": "Apoio",
            "telegram": "Telegram",
            "form": "Formulário de apoio",
            "holders": "Cartão bancário e contas",
            "tonhub": "Tonhub"
        },
        "telegram": "Assine nosso Telegram",
        "rateApp": "Avaliar a aplicação",
        "deleteAccount": "Eliminar conta",
        "theme": "Tema",
        "searchEngine": "Motor de busca",
        "deleteWallet": "Eliminar carteira",
        "deleteWalletWithName": "Eliminar carteira \"{{name}}\"",
        "disconnectWallet": "Desligar carteira",
        "disconnectWalletWithName": "Desligar carteira \"{{name}}\"",
        "language": "Idioma"
    },
    "walletImportSelector": {
        "description": "Introduza a sua frase de recuperação ou ligue o Ledger em segurança",
        "title": "Importar carteira",
        "seed": "Introduza as palavras de recuperação"
    },
    "ledgerOnboarding": {
        "title": "Configuração de segurança",
        "description": "Antes de ligar o Ledger, criaremos uma carteira adicional para concluir a configuração de segurança",
        "button": "Criar carteira"
    },
    "theme": {
        "title": "Tema",
        "light": "Claro",
        "dark": "Escuro",
        "system": "Sistema"
    },
    "wallet": {
        "sync": "A descarregar os dados da carteira",
        "balanceTitle": "Saldo em Gram",
        "owner": "Proprietário",
        "mainAccount": "Conta principal",
        "actions": {
            "receive": "Receber",
            "send": "Enviar",
            "buy": "Comprar",
            "swap": "Trocar",
            "deposit": "Depositar",
            "payments": "Pagamentos",
            "scan": "Ler código QR"
        },
        "empty": {
            "message": "Não tem transações",
            "receive": "Receber GRAM",
            "description": "Faça a sua primeira transação"
        },
        "pendingTransactions": "Transações pendentes"
    },
    "transactions": {
        "title": "Transações",
        "history": "Histórico",
        "filter": {
            "holders": "Cartões",
            "ton": "Transações da carteira",
            "any": "Todos",
            "type": "Tipo",
            "accounts": "Despesas"
        }
    },
    "tx": {
        "sending": "A enviar",
        "sent": "Enviado",
        "received": "Recebido",
        "bounced": "Devolvido",
        "tokenTransfer": "Transferência de token",
        "airdrop": "Airdrop",
        "tokenMint": "Cunhagem de token",
        "failed": "Falhou",
        "timeout": "Tempo esgotado",
        "batch": "Lote"
    },
    "txPreview": {
        "sendAgain": "Enviar novamente",
        "blockchainFee": "Taxa de rede",
        "blockchainFeeDescription": "Esta taxa também é conhecida como GAS. É necessária para que uma transação seja processada com sucesso na blockchain. O tamanho do GAS depende da quantidade de trabalho que os validadores precisam fazer para incluir uma transação no bloco."
    },
    "receive": {
        "title": "Receber",
        "subtitleTon": "Envie apenas Gram e tokens da rede TON para este endereço, caso contrário poderá perder os seus fundos.",
        "subtitleSolana": "Envie apenas SOL e tokens SPL da rede Solana para este endereço, caso contrário poderá perder os seus fundos.",
        "share": {
            "title": "Meu Endereço Tonhub",
            "button": "Partilhar detalhes",
            "error": "Não foi possível partilhar o endereço. Tente novamente ou contacte o apoio ao cliente"
        },
        "holdersJettonWarning": "Transfira apenas {{symbol}} para este endereço. Se enviar outro token, irá perdê-lo.",
        "assets": "Tokens e contas",
        "fromExchange": "Depósito de uma exchange",
        "fromAnotherWallet": "Depósito de outra carteira",
        "otherCoins": "Outros tokens",
        "deposit": "Depositar em"
    },
    "transfer": {
        "title": "Enviar",
        "titleAction": "Ação",
        "confirm": "Tem a certeza de que pretende prosseguir?",
        "error": {
            "invalidAddress": "Endereço inválido",
            "invalidAddressMessage": "Por favor, verifique o endereço do destinatário",
            "invalidAmount": "Quantidade inválida",
            "invalidDomain": "Domínio inválido",
            "invalidDomainString": "Mínimo 4 caracteres, máximo 126 caracteres. São permitidas letras latinas (a-z), números (0-9) e hífen (-). O hífen não pode estar no início ou no fim.",
            "sendingToYourself": "Não pode enviar moedas para si próprio",
            "zeroCoins": "Infelizmente, não pode enviar zero moedas",
            "zeroCoinsAlert": "Está a tentar enviar zero moedas",
            "notEnoughCoins": "Não tem saldo suficiente",
            "addressIsForTestnet": "Este endereço é para testnet",
            "addressCantReceive": "Este endereço não pode receber moedas",
            "addressIsNotActive": "Esta carteira não tem histórico",
            "addressIsNotActiveDescription": "Isso significa que nenhuma transação foi feita a partir deste endereço de carteira",
            "invalidTransaction": "Transação inválida",
            "invalidTransactionMessage": "Por favor, verifique os detalhes da transação",
            "memoRequired": "Adicione um memo/tag para evitar perder fundos",
            "holdersMemoRequired": "Comentário/MEMO",
            "memoChange": "Alterar memo/tag para \"{{memo}}\"",
            "statusUnknown": "Estado da transferência desconhecido. Verifique o histórico da sua carteira antes de tentar novamente para evitar pagar duas vezes.",
            "gaslessFailed": "Falha ao enviar transação",
            "gaslessFailedMessage": "Por favor, tente novamente ou contacte o apoio ao cliente",
            "gaslessFailedEstimate": "Não foi possível calcular as taxas. Tente novamente mais tarde ou contacte o apoio ao cliente",
            "gaslessCooldown": "Só pode pagar a taxa de gás na moeda do token de poucos em poucos minutos. Aguarde ou pague a taxa de transação em GRAM.",
            "gaslessCooldownTitle": "Aguarde alguns minutos antes da próxima transação",
            "gaslessCooldownWait": "Vou esperar",
            "gaslessCooldownPayTon": "Pagar gás em GRAM",
            "gaslessNotEnoughFunds": "Saldo insuficiente",
            "gaslessNotEnoughFundsMessage": "O montante da transferência sem gás, incluindo a taxa, excede o seu saldo. Tente enviar um montante inferior ou contacte o apoio ao cliente",
            "gaslessTryLater": "Tente novamente mais tarde",
            "gaslessTryLaterMessage": "Pode tentar novamente mais tarde ou contactar o apoio ao cliente",
            "gaslessNotEnoughCoins": "Taxas de envio: {{fee}}. Faltam {{missing}}",
            "notEnoughJettons": "{{symbol}} insuficiente",
            "jettonChange": "O destinatário suporta apenas transferências de {{symbol}}. Por favor, altere o destinatário ou a moeda da transferência",
            "ledgerErrorConnectionTitle": "O Ledger não está ligado",
            "ledgerErrorConnectionMessage": "Por favor, ligue o Ledger e tente novamente",
            "notEnoughGasTitle": "GRAM insuficiente para cobrir a taxa de gás",
            "notEnoughGasMessage": "Por favor, deposite pelo menos mais {{diff}} GRAM na sua carteira e tente novamente"
        },
        "changeJetton": "Mudar para {{symbol}}",
        "sendAll": "Máximo",
        "scanQR": "ler código QR",
        "sendTo": "Enviar para",
        "fee": "Taxa da blockchain: {{fee}}",
        "feeEmpty": "As taxas serão calculadas depois",
        "feeTitle": "Taxas da blockchain",
        "feeTotalTitle": "Total de taxas da blockchain",
        "purpose": "Propósito da transação",
        "comment": "Mensagem (opcional)",
        "commentDescription": "A mensagem será visível para todos na blockchain",
        "commentRequired": "Verifique o seu memo/tag antes de enviar",
        "commentLabel": "Mensagem",
        "checkComment": "Verifique antes de enviar",
        "confirmTitle": "Confirmar transação",
        "confirmManyTitle": "Confirmar {{count}} transações",
        "unknown": "Operação desconhecida",
        "moreDetails": "Mais detalhes",
        "gasFee": "Taxa de gás",
        "contact": "O seu contacto",
        "firstTime": "A enviar pela primeira vez",
        "requestsToSign": "{{app}} solicita a sua assinatura",
        "smartContract": "Operação de contrato inteligente",
        "txsSummary": "Total",
        "txsTotal": "Valor total",
        "gasDetails": "Detalhes do gás",
        "jettonGas": "Gás para enviar tokens",
        "unusualJettonsGas": "O gás está mais alto que o normal",
        "unusualJettonsGasTitle": "A taxa para enviar tokens é de {{amount}} GRAM",
        "unusualJettonsGasMessage": "A taxa de transação de tokens (Gás) é mais alta que o normal",
        "addressNotActive": "Esta carteira não teve transações de saída",
        "wrongJettonTitle": "Token errado",
        "wrongJettonMessage": "Está a tentar enviar um token que não possui",
        "notEnoughJettonsTitle": "Tokens insuficientes",
        "notEnoughJettonsMessage": "Está a tentar enviar mais tokens do que possui",
        "aboutFees": "Sobre as taxas",
        "aboutFeesDescription": "As taxas das transações na blockchain dependem de vários fatores, como o congestionamento da rede, o tamanho da transação, o preço do gás e os parâmetros de configuração da blockchain. Quanto maior for a procura de processamento de transações na blockchain ou o tamanho da transação (mensagem/comentário), maiores serão as taxas.",
        "gaslessTransferSwitch": "Pagar taxa de gás em {{symbol}}",
        "solana": {
            "error": {
                "title": "Erro na transação Solana",
                "networkRequestFailed": "Erro de rede. Por favor, tente novamente mais tarde ou contacte o apoio ao cliente",
                "connectionTimeout": "Tempo limite de ligação excedido. Por favor, tente novamente mais tarde ou contacte o apoio ao cliente",
                "connectionRefused": "Ligação recusada. Por favor, tente novamente mais tarde ou contacte o apoio ao cliente",
                "connectionReset": "Ligação interrompida. Por favor, tente novamente mais tarde ou contacte o apoio ao cliente",
                "insufficientLamports": "Fundos SOL insuficientes",
                "insufficientLamportsWithAmount": "Fundos SOL insuficientes, são necessários mais {{amount}}",
                "insufficientTokenFunds": "Fundos de token insuficientes",
                "rateLimited": "Estamos a experienciar uma elevada procura. Por favor, tente novamente mais tarde ou contacte o apoio ao cliente",
                "signingFailed": "Erro ao assinar a transação",
                "insufficientFundsForRentTitle": "Saldo inferior ao mínimo",
                "insufficientFundsForRent": "SOL insuficiente para enviar para {{address}}. Saldo mínimo estimado: {{amount}}",
                "blockhashExpired": "Transação expirada. Por favor, tente novamente",
                "accountNotFound": "Conta do destinatário não encontrada",
                "accountNotInitialized": "A conta do destinatário ainda não foi ativada na rede",
                "insufficientFundsForFee": "Fundos SOL insuficientes para a taxa de transação",
                "customProgramError": "Erro do programa (código: {{code}})",
                "transactionTooLarge": "A transação é muito grande",
                "duplicateTransaction": "Esta transação já foi processada",
                "simulationFailed": "Simulação da transação falhou",
                "unknownError": "Ocorreu um erro desconhecido"
            }
        }
    },
    "auth": {
        "phoneVerify": "Verificar telefone",
        "phoneNumber": "Número de telefone",
        "phoneTitle": "O seu número",
        "phoneSubtitle": "Enviaremos um código de verificação para\nconfirmar o seu número.",
        "codeTitle": "Introduza o código",
        "codeSubtitle": "Enviamos o código de verificação para ",
        "codeHint": "Código",
        "title": "Entrar em {{name}}",
        "message": "pede para se ligar à conta {{wallet}} da sua carteira",
        "hint": "Não serão transferidos fundos para a aplicação nem lhe será concedido acesso às suas moedas.",
        "action": "Permitir",
        "expired": "Este pedido de autenticação já expirou",
        "failed": "Falha na autenticação",
        "completed": "Este pedido de autenticação já foi concluído",
        "authorized": "Pedido de autorização aprovado",
        "authorizedDescription": "Já pode voltar à aplicação.",
        "noExtensions": "Ainda não há extensões",
        "noApps": "Ainda não há aplicações ligadas",
        "name": "Aplicações ligadas",
        "yourWallet": "A sua carteira",
        "revoke": {
            "title": "Tem a certeza de que pretende revogar o acesso desta aplicação?",
            "message": "A ligação entre a sua carteira e a aplicação será interrompida, mas pode sempre tentar voltar a ligar-se.",
            "action": "Revogar"
        },
        "apps": {
            "title": "Aplicações de confiança",
            "delete": {
                "title": "Eliminar esta extensão?",
                "message": "A ligação entre a sua carteira e a extensão será interrompida, mas pode sempre tentar voltar a ligar-se."
            },
            "description": "As aplicações ou extensões que autorizou serão apresentadas aqui. Pode revogar o acesso de qualquer aplicação ou extensão a qualquer momento.",
            "installExtension": "Instale e abra a extensão para esta aplicação",
            "moreWallets": "Mais carteiras ({{count}})",
            "connectionSecureDescription": "Não serão transferidos fundos para a aplicação nem lhe será concedido acesso às suas moedas",
            "invalidManifest": "Erro do manifesto da aplicação",
            "invalidManifestDescription": "Esta aplicação não conseguiu ligar-se à sua carteira. Contacte a equipa de apoio da aplicação.",
            "authorized": "{{name}} ligou-se à sua carteira com sucesso"
        },
        "consent": "Ao clicar em «Continuar», aceita os nossos"
    },
    "install": {
        "title": "Pedido de ligação",
        "message": "<strong>{{name}}</strong> pretende ligar-se à sua conta",
        "action": "Instalar"
    },
    "sign": {
        "title": "Pedido de assinatura",
        "message": "Pedido para assinar uma mensagem",
        "hint": "Nenhum fundo será transferido para a aplicação e nenhum acesso às suas moedas será concedido.",
        "action": "Assinar",
        "binary": "Mensagem binária",
        "binaryData": "Dados binários",
        "cellSchema": "Esquema da célula",
        "cellData": "Dados da célula"
    },
    "migrate": {
        "title": "Migrar carteiras antigas",
        "subtitle": "Se utilizou carteiras obsoletas, pode transferir automaticamente todos os fundos dos seus endereços antigos.",
        "inProgress": "A migrar carteiras antigas...",
        "transfer": "A transferir moedas de {{address}}",
        "check": "A verificar o endereço {{address}}",
        "keyStoreTitle": "Transição para um novo método de segurança",
        "keyStoreSubtitle": "Queremos que as suas chaves estejam sempre seguras, por isso atualizámos a forma como as protegemos. Precisamos da sua autorização para transferir as suas chaves para um novo espaço de armazenamento seguro.",
        "failed": "Falha na migração"
    },
    "qr": {
        "title": "Aponte a câmara para o código QR",
        "requestingPermission": "A pedir permissão para aceder à câmara...",
        "noPermission": "Permita o acesso à câmara para ler códigos QR",
        "requestPermission": "Abrir definições",
        "failedToReadFromImage": "Falha ao ler código QR da imagem",
        "galleryPermissionTitle": "Permissão Necessária",
        "galleryPermissionMessage": "Para ler códigos QR nas suas fotografias, a aplicação precisa de aceder à sua galeria"
    },
    "products": {
        "addNew": "Adicionar um produto",
        "tonConnect": {
            "errors": {
                "connection": "Erro de ligação",
                "invalidKey": "Chave dApp inválida",
                "invalidSession": "Sessão inválida",
                "invalidTestnetFlag": "Rede inválida",
                "alreadyCompleted": "Pedido já concluído",
                "unknown": "Erro desconhecido. Tente novamente ou contacte o apoio ao cliente"
            },
            "successAuth": "Ligado"
        },
        "savings": "Poupança",
        "accounts": "Tokens",
        "services": "Extensões",
        "oldWallets": {
            "title": "Carteiras antigas",
            "subtitle": "Prima para migrar carteiras antigas"
        },
        "transactionRequest": {
            "title": "Transação solicitada",
            "subtitle": "Prima para ver o pedido",
            "groupTitle": "Pedidos de transação",
            "wrongNetwork": "Rede incorreta",
            "wrongFrom": "Remetente incorreto",
            "invalidFrom": "Endereço do remetente inválido",
            "noConnection": "A aplicação não está ligada",
            "expired": "Pedido expirado",
            "invalidRequest": "Pedido inválido",
            "failedToReport": "A transação foi enviada, mas o Tonhub não conseguiu informar a aplicação.",
            "failedToReportCanceled": "O Tonhub não conseguiu comunicar o resultado à aplicação."
        },
        "signatureRequest": {
            "title": "Assinatura solicitada",
            "subtitle": "Prima para ver o pedido"
        },
        "staking": {
            "stakedUsde": "USDe em staking",
            "earnings": "Ganhos",
            "title": "Gram (antes TON) Staking",
            "usdeTitle": "Staking de USDe",
            "balance": "Saldo de Staking",
            "subtitle": {
                "join": "Ganhe até {{apy}}% com {{tokenName}}",
                "joined": "Ganhe até {{apy}}%",
                "rewards": "Juros Estimados",
                "apy": "~13.3 APY da contribuição",
                "devPromo": "Multiplique as suas moedas de teste"
            },
            "pools": {
                "title": "Pools de Staking",
                "active": "Ativas",
                "best": "Melhor",
                "alternatives": "Alternativo",
                "private": "Pools privadas",
                "restrictedTitle": "Pool restrita",
                "restrictedMessage": "Esta pool de staking está disponível apenas para membros do Clube Whales",
                "viewClub": "Ver Clube Whales",
                "nominators": "Nominadores",
                "nominatorsDescription": "Para todos",
                "club": "Clube",
                "clubDescription": "Para membros do Clube Whales",
                "team": "Equipa",
                "teamDescription": "Para membros da equipa Ton Whales e os 15 membros mais bem classificados do Clube Whales",
                "joinClub": "Participar",
                "joinTeam": "Participar",
                "clubBanner": "Junte-se ao nosso Clube",
                "clubBannerLearnMore": "Saiba mais sobre nosso clube",
                "clubBannerDescription": "Para nossos membros do Clube Whales",
                "teamBanner": "Junte-se à nossa equipa",
                "teamBannerLearnMore": "Saiba mais sobre a nossa equipa",
                "teamBannerDescription": "Para a nossa equipa e os 15 membros mais bem classificados do Clube Whales",
                "epnPartners": "Parceiros ePN",
                "epnPartnersDescription": "Junte-se a mais de 200.000 webmasters",
                "moreAboutEPN": "Informações",
                "lockups": "Pool de Lockups",
                "lockupsDescription": "Permite aos detentores de grandes montantes bloqueados em TON obter rendimentos adicionais",
                "tonkeeper": "Tonkeeper",
                "tonkeeperDescription": "Carteira móvel amigável no TON",
                "liquid": "Staking líquido",
                "liquidDescription": "Envie GRAM para staking e receba tokens wsTON em troca",
                "rateTitle": "Taxa de câmbio",
                "liquidUsde": "Staking líquido de USDe",
                "liquidUsdeDescription": "Envie USDe para staking e receba tokens tsUSDe em troca",
                "ethenaPoints": "Obtenha mais recompensas",
                "ethenaPointsDescription": "Conclua a verificação para aumentar as suas recompensas de staking",
            },
            "transfer": {
                "stakingWarning": "Você pode sempre depositar novo stake ou aumentar o existente com qualquer quantia. Note que o valor mínimo é: {{minAmount}}",
                "depositStakeTitle": "Staking",
                "depositStakeConfirmTitle": "Confirmar Staking",
                "withdrawStakeTitle": "Pedido de levantamento",
                "withdrawStakeConfirmTitle": "Confirmar levantamento",
                "topUpTitle": "Depositar",
                "topUpConfirmTitle": "Confirmar Depósito",
                "notEnoughStaked": "Infelizmente, não tem moedas suficientes em staking",
                "confirmWithdraw": "Pedir levantamento",
                "confirmWithdrawReady": "Levantar agora",
                "restrictedTitle": "Esta Pool de Staking é restrita",
                "restrictedMessage": "Se o endereço da sua carteira não estiver na lista de endereços autorizados, os seus fundos não participarão no staking, mas ficarão no saldo da pool a aguardar o levantamento",
                "notEnoughCoinsFee": "Não há GRAM suficiente na sua carteira para pagar a taxa. Precisa de ter mais de {{amount}} GRAM no saldo principal, não no saldo de staking.",
                "notEnoughCoins": "Não há fundos suficientes no saldo da sua carteira para aumentar o saldo de staking",
                "ledgerSignText": "Staking: {{action}}"
            },
            "nextCycle": "Próximo ciclo",
            "cycleNote": "Todas as transações entram em vigor quando o ciclo termina",
            "cycleNoteWithdraw": "O seu pedido será executado após o fim do ciclo. Terá de confirmar novamente o levantamento.",
            "buttonTitle": "fazer stake",
            "balanceTitle": "Saldo de Staking",
            "actions": {
                "deposit": "Depositar",
                "top_up": "Depositar",
                "withdraw": "Levantar",
                "calc": "Calcular",
                "swap": "Trocar instantaneamente"
            },
            "join": {
                "title": "Torne-se um validador TON",
                "message": "O staking é um bem público para o ecossistema TON. Pode ajudar a proteger a rede e ganhar recompensas no processo",
                "buttonTitle": "Começar a Ganhar",
                "moreAbout": "Mais sobre a Pool de Staking Ton Whales",
                "earn": "Ganhe até",
                "onYourTons": "sobre os seus GRAM",
                "apy": "13,3%",
                "yearly": "APY",
                "cycle": "Receba recompensas por staking a cada 36h",
                "ownership": "Os GRAM em staking continuam a ser seus",
                "withdraw": "Levante e deposite a qualquer momento",
                "successTitle": "Aplicou {{amount}} GRAM em staking",
                "successEtimation": "Os seus ganhos anuais estimados são de {{amount}} GRAM (${{price}}).",
                "successNote": "O seu saldo de GRAM em staking será ativado quando começar o próximo ciclo."
            },
            "pool": {
                "balance": "Stake Total",
                "members": "Nominadores",
                "profitability": "Rentabilidade"
            },
            "empty": {
                "message": "Não tem transações"
            },
            "pending": "pendente",
            "withdrawStatus": {
                "pending": "Levantamento pendente",
                "ready": "Levantamento pronto",
                "withdrawNow": "Prima para levantar agora"
            },
            "depositStatus": {
                "pending": "Depósito pendente"
            },
            "withdraw": "Levantar",
            "sync": "A descarregar dados de staking",
            "unstake": {
                "title": "Tem a certeza de que pretende pedir o levantamento?",
                "message": "Tenha em conta que, se pedir o levantamento, todos os depósitos pendentes também serão devolvidos."
            },
            "unstakeLiquid": {
                "title": "Levante os seus wsTON",
                "message": "Pode levantar fundos diretamente após o fim do ciclo ou trocar instantaneamente wsTON por GRAM em "
            },
            "unstakeLiquidUsde": {
                "title": "Levante os seus tsUSDe",
                "message": "Pode levantar os fundos logo após o fim do período de bloqueio (7 dias após o primeiro pedido de levantamento) ou trocar imediatamente tsUSDe por USDe em "
            },
            "learnMore": "Informações",
            "moreInfo": "Mais informações",
            "calc": {
                "yearly": "Recompensas anuais",
                "monthly": "Recompensas mensais",
                "daily": "Recompensas diárias",
                "note": "Calculado incluindo todas as taxas",
                "text": "Calculadora de ganhos",
                "yearlyTopUp": "Lucro após o carregamento",
                "yearlyTotal": "Recompensas totais num ano",
                "yearlyCurrent": "Lucro atual (num ano)",
                "topUpTitle": "As suas recompensas anuais",
                "goToTopUp": "Ir para o carregamento"
            },
            "info": {
                "rate": "até 13,3%",
                "rateTitle": "APY",
                "frequency": "A cada 36 horas",
                "frequencyTitle": "Frequência de Recompensa",
                "minDeposit": "Depósito mínimo",
                "poolFee": "3,3%",
                "poolFeeTitle": "Taxa da Pool",
                "depositFee": "Taxa de Depósito",
                "withdrawFee": "Taxa de levantamento",
                "withdrawRequestFee": "Taxa do pedido de levantamento",
                "withdrawCompleteFee": "Taxa do pedido de conclusão do levantamento",
                "depositFeeDescription": "Comissão pelo depósito de GRAM. O valor não utilizado voltará à sua carteira.",
                "withdrawFeeDescription": "Montante em GRAM a transferir para cobrir as taxas das ações de levantamento. O montante não utilizado será devolvido ao saldo da sua carteira",
                "withdrawCompleteDescription": "Montante em GRAM a transferir para cobrir as taxas das ações necessárias para concluir o levantamento. O montante não utilizado será devolvido ao saldo da sua carteira",
                "blockchainFee": "Taxa da blockchain",
                "cooldownTitle": "Período simplificado",
                "cooldownActive": "Ativo",
                "cooldownInactive": "Inativo",
                "cooldownDescription": "Todas as transações têm efeito instantâneo durante este período",
                "cooldownAlert": "No início de cada ciclo de staking, o Período Simplificado está ativo. Durante este período, não precisa de esperar pelo fim do ciclo para levantar fundos ou fazer um carregamento: ambas as operações são imediatas. Também não precisa de enviar uma segunda transação para levantar fundos, o que reduz a taxa de levantamento para metade. Pode transferir fundos entre pools sem perder os lucros do ciclo se o Período Simplificado estiver ativo em ambas as pools",
                "lockedAlert": "Enquanto o ciclo de staking estiver em curso, os levantamentos e depósitos ficam pendentes. Todas as transações produzem efeito no final do ciclo"
            },
            "minAmountWarning": "Valor mínimo é {{minAmount}} GRAM",
            "tryAgainLater": "Por favor, tente novamente mais tarde",
            "banner": {
                "estimatedEarnings": "Seus ganhos anuais estimados diminuirão em {{amount}}\u00A0GRAM\u00A0({{price}})",
                "estimatedEarningsDev": "Os seus ganhos anuais estimados diminuirão",
                "message": "Tem a certeza de que pretende retirar os fundos do staking?"
            },
            "activePools": "Pools ativas",
            "analytics": {
                "operations": "Operações",
                "operationsDescription": "Carregamento e levantamento",
                "analyticsTitle": "Análises",
                "analyticsSubtitle": "Lucro total",
                "labels": {
                    "week": "1S",
                    "month": "1M",
                    "year": "1A",
                    "allTime": "Todos"
                }
            }
        },
        "holders": {
            "title": "Conta bancária",
            "loadingLongerTitle": "Problemas de ligação",
            "loadingLonger": "Verifique a sua ligação à Internet e volte a carregar a página. Se o problema persistir, contacte o apoio ao cliente",
            "accounts": {
                "title": "Gastos",
                "prepaidTitle": "Cartões pré-pagos",
                "account": "Conta",
                "basicAccount": "Conta de despesas",
                "proAccount": "Conta pro",
                "noCards": "Sem cartões",
                "prepaidCard": "Cartão pré-pago Tonhub *{{lastFourDigits}}",
                "prepaidCardDescription": "Cartão recarregável para uso diário",
                "hiddenCards": "Cartões ocultos",
                "hiddenAccounts": "Contas ocultas",
                "primaryName": "Conta principal",
                "paymentName": "Conta de pagamento {{accountIndex}}",
                "vestingName": "Conta fiduciária {{accountIndex}}",
                "vestingPrimaryName": "Conta fiduciária",
                "topUp": "Carregar conta",
                "addNew": "Adicionar conta",
                "network": "Rede {{networkName}}",
            },
            "physicalCard": {
                "supportMessage": "Olá, tenho uma pergunta sobre a entrega do meu cartão físico Holders.",
            },
            "pageTitles": {
                "general": "Cartões Tonhub",
                "card": "Cartão Tonhub",
                "cardDetails": "Detalhes do Cartão",
                "cardCredentials": "Detalhes do Cartão",
                "cardLimits": "Limites do Cartão {{cardNumber}}",
                "cardLimitsDefault": "Limites do Cartão",
                "cardDeposit": "Carregar GRAM",
                "transfer": "Transferência",
                "cardSmartContract": "Contrato Inteligente do Cartão",
                "setUpCard": "Configurar o cartão",
                "pin": "Alterar PIN"
            },
            "card": {
                "card": "Cartão",
                "cards": "Cartões Holders",
                "title": "Cartão Tonhub {{cardNumber}}",
                "defaultSubtitle": "Pague com USDT ou GRAM em qualquer lugar com cartão",
                "defaultTitle": "Cartão Tonhub",
                "eurSubtitle": "Tonhub EUR",
                "type": {
                    "physical": "Cartão Físico",
                    "virtual": "Virtual"
                },
                "notifications": {
                    "type": {
                        "card_ready": "Cartão ativado",
                        "deposit": "Carregamento do cartão",
                        "charge": "Pagamento",
                        "charge_failed": "Pagamento",
                        "limits_change": {
                            "pending": "A alterar limites",
                            "completed": "Limites alterados"
                        },
                        "card_withdraw": "Transferência para carteira",
                        "contract_closed": "Contrato encerrado",
                        "card_block": "Cartão bloqueado",
                        "card_freeze": "Cartão congelado",
                        "card_unfreeze": "Cartão descongelado",
                        "card_paid": "Emissão do cartão bancário"
                    },
                    "category": {
                        "deposit": "Carregamento",
                        "card_withdraw": "Transferência",
                        "charge": "Compras",
                        "charge_failed": "Compras",
                        "other": "Outros"
                    },
                    "status": {
                        "charge_failed": {
                            "limit": {
                                "onetime": "Falhou (limite por transação excedido)",
                                "daily": "Falhou (acima do limite diário)",
                                "monthly": "Falhou (acima do limite mensal)"
                            },
                            "failed": "Falhou"
                        },
                        "completed": "Concluído"
                    }
                }
            },
            "confirm": {
                "title": "Tem a certeza de que pretende fechar este ecrã?",
                "message": "Esta ação descartará todas as suas alterações"
            },
            "enroll": {
                "poweredBy": "Baseado em TON, desenvolvido por Holders",
                "description_1": "A gestão do contrato inteligente cabe apenas a si",
                "description_2": "Ninguém além de si tem acesso aos seus fundos",
                "description_3": "O dinheiro é realmente seu",
                "moreInfo": "Mais sobre a Holders",
                "buttonSub": "KYC e emissão do cartão levam ~5 min",
                "failed": {
                    "title": "Falha na autorização",
                    "noAppData": "Sem dados da aplicação",
                    "noDomainKey": "Sem chave de domínio",
                    "createDomainKey": "Durante a criação da chave de domínio",
                    "fetchToken": "Durante a obtenção do token",
                    "createSignature": "Durante a criação da assinatura"
                },
                "ledger": {
                    "confirmTitle": "Continuar com Ledger",
                    "confirmMessage": "Assine a autorização e confirme o endereço da carteira"
                }
            },
            "otpBanner": {
                "title": "Novo pedido de pagamento",
                "accept": "Aceitar",
                "decline": "Recusar",
                "expired": "Expirado"
            },
            "banner": {
                "fewMore": "Apenas mais alguns passos",
                "ready": "Verificação concluída! O seu cartão está pronto!",
                "readyAction": "Obtenha agora",
                "emailAction": "Verifique o seu e-mail",
                "kycAction": "Verifique a sua identidade",
                "failedAction": "Verificação falhou",
                "dogsTitle": "DOGS agora suportado",
                "dogsSubtitle": "Carregue facilmente o seu cartão com DOGS",
            },
            "dogsbanner": {
                "subtitle": "Personalize o seu cartão com DOGS e pague em todo o mundo com funcionalidades adicionais.",
                "action": "Personalizar o seu cartão",
            },
            "transaction": {
                "type": {
                    "cardReady": "Cartão ativado",
                    "accountReady": "Conta ativada",
                    "deposit": "Carregamento da conta",
                    "prepaidTopUp": "Carregamento do cartão pré-pago",
                    "payment": "Pagamento",
                    "decline": "Recusa",
                    "refund": "Reembolso",
                    "limitsChanging": "Alteração de limites",
                    "limitsChanged": "Limites alterados",
                    "cardWithdraw": "Transferência para a carteira",
                    "contractClosed": "Contrato fechado",
                    "cardBlock": "Cartão bloqueado",
                    "cardFreeze": "Cartão congelado",
                    "cardUnfreeze": "Cartão descongelado",
                    "cardPaid": "Emissão de cartão bancário",
                    "unknown": "Desconhecido"
                },
                "rejectReason": {
                    "approve": "n/a",
                    "generic": "Parece haver um problema. Por favor, tente novamente. Se o erro persistir, contacte o apoio ao cliente",
                    "fraud_or_ban": "Parece haver um problema. Por favor, tente novamente. Se o erro persistir, contacte o apoio ao cliente",
                    "not_able_to_trace_back_to_original_transaction": "Parece haver um problema. Por favor, tente novamente. Se o erro persistir, contacte o apoio ao cliente",
                    "do_not_honour": "Não podemos realizar a operação para este comerciante",
                    "card_not_effective": "A transação foi recusada porque o seu cartão está bloqueado. Para continuar, desbloqueie o cartão na aplicação móvel ou contacte o apoio ao cliente",
                    "expired_card": "O seu cartão expirou. Peça um novo através da aplicação móvel",
                    "incorrect_pin": "Parece haver um problema com o seu PIN. Verifique os dados e tente novamente. Se o problema persistir, contacte o apoio ao cliente",
                    "cvc2_or_cvv2_incorrect": "O CVV não está correto. Por favor, verifique o código de três dígitos na parte de trás do seu cartão e tente novamente",
                    "incorrect_expiry_date": "A data de validade que introduziu está incorreta. Verifique a data no seu cartão ou na aplicação móvel e tente novamente",
                    "invalid_card_number": "O número do cartão que introduziu está incorreto. Verifique o número no seu cartão ou na aplicação móvel e tente novamente",
                    "blocked_merchant_country_code": "O seu cartão não pode ser utilizado para transações neste país",
                    "insufficient_funds": "Não tem saldo suficiente na sua conta para concluir esta transação. Por favor, carregue a conta e tente novamente",
                    "exceeds_contactless_payments_daily_limit": "A transação foi recusada porque excede o seu limite diário de gastos. Por favor, contacte o apoio ao cliente ou tente novamente amanhã",
                    "exceeds_contactless_payments_monthly_limit": "A transação foi recusada porque excede o seu limite mensal de gastos. Por favor, contacte o apoio ao cliente ou tente novamente mais tarde",
                    "exceeds_contactless_payments_transaction_limit": "A transação foi recusada porque excede o valor máximo da transação. Por favor, contacte o apoio ao cliente",
                    "exceeds_contactless_payments_weekly_limit": "A transação foi recusada porque excede o seu limite semanal de gastos. Por favor, contacte o apoio ao cliente ou tente novamente mais tarde",
                    "exceeds_daily_overall_limit": "A transação foi recusada porque excede o seu limite diário de gastos no cartão. Por favor, contacte o apoio ao cliente ou tente novamente amanhã",
                    "exceeds_internet_purchase_payments_daily_limit": "A transação foi recusada porque excede o seu limite diário para transações na internet. Por favor, contacte o apoio ao cliente ou tente novamente amanhã",
                    "exceeds_internet_purchase_payments_monthly_limit": "A transação foi recusada porque excede o seu limite mensal para transações na internet. Por favor, contacte o apoio ao cliente ou tente novamente mais tarde",
                    "exceeds_internet_purchase_payments_transaction_limit": "A transação foi recusada porque excede o valor máximo da transação. Por favor, contacte o apoio ao cliente",
                    "exceeds_internet_purchase_payments_weekly_limit": "A transação foi recusada porque excede o seu limite semanal para transações na internet. Por favor, contacte o apoio ao cliente ou tente novamente mais tarde",
                    "exceeds_monthly_overall_limit": "A transação foi recusada porque excede o seu limite mensal de gastos no cartão. Por favor, contacte o apoio ao cliente ou tente novamente mais tarde",
                    "exceeds_purchases_daily_limit": "A transação foi recusada porque excede o seu limite diário de gastos no cartão. Por favor, contacte o apoio ao cliente ou tente novamente amanhã",
                    "exceeds_purchases_monthly_limit": "A transação foi recusada porque excede o seu limite mensal de gastos no cartão. Por favor, contacte o apoio ao cliente ou tente novamente mais tarde",
                    "exceeds_purchases_transaction_limit": "A transação foi recusada porque excede o valor máximo da transação. Por favor, contacte o apoio ao cliente",
                    "exceeds_purchases_weekly_limit": "A transação foi recusada porque excede o seu limite semanal de gastos no cartão. Por favor, contacte o apoio ao cliente ou tente novamente mais tarde",
                    "exceeds_settlement_risk_limit": "A transação foi recusada porque excede o valor máximo da transação. Por favor, entre em contato com o suporte ao cliente para obter ajuda",
                    "exceeds_weekly_overall_limit": "A transação foi recusada porque excede o seu limite semanal de gastos no cartão. Por favor, contacte o apoio ao cliente ou tente novamente mais tarde",
                    "exceeds_withdrawal_amount_limit": "A transação foi recusada porque excede o limite de levantamento de numerário no cartão. Por favor, contacte o apoio ao cliente",
                    "exceeds_withdrawal_maximum_limit": "A transação foi recusada porque excede o limite de levantamento de numerário no cartão. Por favor, contacte o apoio ao cliente",
                    "exceeds_withdrawal_minimum_limit": "O valor da transação está incorreto",
                    "exceeds_withdrawals_daily_limit": "A transação foi recusada porque excede o limite diário de levantamento de numerário no cartão. Por favor, contacte o apoio ao cliente ou tente amanhã",
                    "exceeds_withdrawals_monthly_limit": "A transação foi recusada porque excede o limite mensal de levantamento de numerário no cartão. Por favor, contacte o apoio ao cliente ou tente mais tarde",
                    "exceeds_withdrawals_transaction_limit": "A transação foi recusada porque excede o limite de levantamento em dinheiro no cartão. Por favor, contacte o apoio ao cliente para obter assistência ou tente amanhã",
                    "exceeds_withdrawals_weekly_limit": "A transação foi recusada porque excede o limite semanal de levantamento de numerário no cartão. Por favor, contacte o apoio ao cliente ou tente mais tarde",
                    "transaction_not_permitted_to_card_holder": "Tipo de transação não suportado. Por favor, contacte o comerciante",
                    "blocked_merchant_category_code": "Não podemos realizar a operação para este comerciante",
                    "blocked_merchant_id": "Não podemos realizar a operação para este comerciante",
                    "blocked_merchant_name": "Não podemos realizar a operação para este comerciante",
                    "blocked_terminal_id": "Parece haver um problema. Por favor, tente novamente. Se o erro persistir, contacte o apoio ao cliente",
                    "no_card_record": "Parece haver um problema. Por favor, tente novamente. Se o erro persistir, contacte o apoio ao cliente",
                    "suspected_fraud": "Parece haver um problema. Por favor, tente novamente. Se o erro persistir, contacte o apoio ao cliente",
                    "token_not_effective": "Parece haver um problema. Por favor, tente novamente. Se o erro persistir, contacte o apoio ao cliente",
                    "client_system_malfunction": "Parece haver um problema. Por favor, tente novamente. Se o erro persistir, contacte o apoio ao cliente",
                    "system_malfunction": "Parece haver um problema. Por favor, tente novamente. Se o erro persistir, contacte o apoio ao cliente",
                    "contactless_payments_switched_off": "A transação foi recusada porque os pagamentos sem contacto estão atualmente desativados no seu cartão. Por favor, contacte o apoio ao cliente",
                    "internet_purchase_payments_switched_off": "A transação foi recusada porque as compras na internet estão atualmente desativadas no seu cartão. Por favor, contacte o apoio ao cliente",
                    "withdrawals_switched_off": "A transação foi recusada porque os levantamentos de numerário estão atualmente desativados no seu cartão. Por favor, contacte o apoio ao cliente",
                    "purchases_switched_off": "A transação foi recusada porque as compras estão atualmente desativadas no seu cartão. Por favor, contacte o apoio ao cliente",
                    "advice_acknowledged_no_financial_liability_accepted": "Não podemos realizar a operação para este comerciante",
                    "merchant_without_3ds": "Não podemos realizar a operação para este comerciante"
                },
                "to": {
                    "single": "Para",
                    "prepaidCard": "Para cartão pré-pago",
                    "wallet": "Para carteira",
                    "account": "Para conta"
                },
                "from": {
                    "single": "De",
                    "prepaidCard": "De cartão pré-pago",
                    "wallet": "De carteira",
                    "account": "De conta"
                },
                "category": {
                    "transfers": "Levantamentos",
                    "purchase": "Compra",
                    "cash": "Levantamentos em numerário",
                    "other": "Outro",
                    "deposit": "Carregamentos"
                },
                "status": {
                    "failed": "Falhou",
                    "overOnetimeFailed": "Falhou (acima do limite por transação)",
                    "overDailyFailed": "Falhou (acima do limite diário)",
                    "overMonthlyFailed": "Falhou (acima do limite mensal)",
                    "complete": "Concluído"
                },
                "statsBlock": {
                    "title": "Transações",
                    "description": "Gastos em {{month}}",
                    "spent": "Gasto",
                    "in": "em {{month}}"
                },
                "list": {
                    "emptyText": "Ainda não há transações"
                },
                "single": {
                    "report": "Relatar um problema"
                },
                "pendingPopover": {
                    "title": "Transação pendente",
                    "cancelButtonText": "Mostrar detalhes da transação",
                    "text": "A transação está a ser validada na blockchain. Este processo pode demorar alguns minutos"
                }
            },
            "noDirectDeposit": {
                "warningTitle": "Depósito direto não é suportado",
                "alertTitle": "Atualizamos o contrato",
                "alertDescription": "Por favor, crie uma nova conta e transfira todos os seus fundos e cartões para ela. É mais seguro e suporta depósitos diretos",
                "buttonTitle": "Criar uma nova conta"
            },
            "dogsInvite": {
                "title": "Comece a utilizar o seu cartão DOGS",
                "subtitle": "Pode abrir o seu cartão DOGS aqui e carregá-lo diretamente com DOGS. Configuração rápida e carregamento fácil, tudo num só lugar."
            }
        }
    },
    "welcome": {
        "title": "Tonhub",
        "titleDev": "Carteira Ton Sandbox",
        "subtitle": "Carteira TON simples e segura",
        "subtitleDev": "Carteira para programadores",
        "createWallet": "Obter uma nova carteira",
        "importWallet": "Já tenho uma",
        "slogan": "Este é o novo Tonhub",
        "sloganDev": "Este é o Ton Sandbox",
        "slide_1": {
            "title": "Protegida",
            "subtitle": "Contrato inteligente fiável, Touch/Face ID com código de acesso e todas as transações numa blockchain descentralizada"
        },
        "slide_2": {
            "title": "Com um cartão crypto incrível",
            "subtitle": "Peça seu cartão agora. Transferências internas e compras em minutos.\nTudo isso é um cartão Tonhub exclusivo"
        },
        "slide_3": {
            "title": "Rápida",
            "subtitle": "Graças à arquitetura única do TON, as transações acontecem em segundos"
        }
    },
    "legal": {
        "title": "Legal",
        "subtitle": "Li e aceito os seguintes documentos:",
        "create": "Criar uma cópia de segurança",
        "createSubtitle": "Mantenha a sua frase de recuperação em segurança e não a partilhe com ninguém. É a única forma de aceder à sua carteira se perder o dispositivo.",
        "privacyPolicy": "Política de Privacidade",
        "termsOfService": "Termos de Serviço"
    },
    "create": {
        "addNew": "Criar nova carteira",
        "inProgress": "A criar...",
        "backupTitle": "A sua frase de recuperação",
        "backupSubtitle": "Anote estas 24 palavras exatamente na mesma ordem e guarde-as num local secreto",
        "okSaved": "OK, guardei",
        "copy": "Copiar para área de transferência"
    },
    "import": {
        "title": "Introduza a frase de recuperação",
        "subtitle": "Para recuperar o acesso à sua carteira, introduza as 24 palavras secretas que anotou ao criá-la",
        "fullSeedPlaceholder": "Introduza as 24 palavras secretas",
        "fullSeedPaste": "Também pode colar a frase de recuperação completa, separando as palavras com espaços"
    },
    "secure": {
        "title": "Proteja a sua carteira",
        "titleUnprotected": "O seu dispositivo não está protegido",
        "subtitle": "Pode utilizar a biometria para ajudar a garantir que só o próprio utilizador autoriza transferências.",
        "subtitleUnprotected": "Recomendamos vivamente que ative um código de acesso no seu dispositivo para proteger os seus ativos.",
        "subtitleNoBiometrics": "Recomendamos vivamente que ative a biometria no seu dispositivo para proteger os seus ativos. Pode utilizar a biometria para ajudar a garantir que só o próprio utilizador autoriza transferências.",
        "messageNoBiometrics": "Recomendamos vivamente que ative a biometria no seu dispositivo para proteger os seus ativos.",
        "protectFaceID": "Ativar Face ID",
        "protectTouchID": "Ativar Touch ID",
        "protectBiometrics": "Ativar biometria",
        "protectPasscode": "Ativar o código de acesso do dispositivo",
        "upgradeTitle": "Atualização necessária",
        "upgradeMessage": "Permita que a aplicação aceda às chaves da carteira para uma atualização. Não serão transferidos fundos durante a atualização. Certifique-se de que fez uma cópia de segurança das suas chaves.",
        "allowUpgrade": "Permitir atualização",
        "backup": "Fazer uma cópia de segurança das palavras secretas",
        "onLaterTitle": "Configurar depois",
        "onLaterMessage": "Pode configurar a proteção mais tarde nas definições",
        "onLaterButton": "Configurar depois",
        "onBiometricsError": "Erro ao autenticar com biometria",
        "lockAppWithAuth": "Autenticar ao iniciar sessão na aplicação",
        "methodPasscode": "código de acesso",
        "passcodeSetupDescription": "O código PIN ajuda a proteger a sua carteira contra o acesso não autorizado"
    },
    "backup": {
        "title": "A sua frase de recuperação",
        "subtitle": "Anote estas 24 palavras pela ordem indicada abaixo e guarde-as num local secreto e seguro."
    },
    "backupIntro": {
        "title": "Faça uma cópia de segurança da sua carteira",
        "subtitle": "Tem a certeza de que guardou as suas 24 palavras secretas?",
        "saved": "Sim, guardei",
        "goToBackup": "Não, ir para a cópia de segurança"
    },
    "errors": {
        "incorrectWords": {
            "title": "Palavras incorretas",
            "message": "Introduziu palavras secretas incorretas. Verifique o que escreveu e tente novamente."
        },
        "secureStorageError": {
            "title": "Erro de armazenamento seguro",
            "message": "Infelizmente, não foi possível guardar os dados."
        },
        "title": "Ooops",
        "invalidNumber": "Não, este não é um número real. Por favor, verifique sua entrada e tente novamente.",
        "codeTooManyAttempts": "Fez demasiadas tentativas. Tente novamente dentro de 15 minutos.",
        "codeInvalid": "Não, o código inserido é inválido. Verifique o código e tente novamente.",
        "unknown": "Ups, ocorreu um erro desconhecido. Sinceramente, não faço ideia do que se está a passar. Pode experimentar desligar e voltar a ligar?"
    },
    "confirm": {
        "logout": {
            "title": "Tem a certeza de que deseja desligar a carteira desta aplicação e eliminar todos os seus dados da aplicação?",
            "selectedWalletMessage": "Apenas esta carteira será removida deste dispositivo. Antes de a desligar, confirme que guardou a frase de recuperação.",
            "message": "Esta ação eliminará todas as contas deste dispositivo. Antes de prosseguir, certifique-se de que fez uma cópia de segurança das suas 24 palavras secretas."
        },
        "changeCurrency": "Alterar moeda principal para {{currency}}"
    },
    "neocrypto": {
        "buttonTitle": "comprar",
        "alert": {
            "title": "Como funciona o checkout",
            "message": "Preencha os campos obrigatórios -> Selecione a criptomoeda e especifique o endereço da carteira e o valor a comprar -> Prossiga para o checkout -> Digite seus dados de cobrança corretamente. Seu pagamento com cartão de crédito é processado com segurança pelos nossos Parceiros -> Conclua a compra. Não é necessária conta!"
        },
        "title": "Compre GRAM com cartão de crédito em USD, EUR e RUB",
        "description": "Será redirecionado para a Neocrypto. Os serviços de pagamento são prestados pela Neocrypto, uma plataforma independente que pertence a terceiros.\n\nLeia e aceite os Termos de Serviço da Neocrypto antes de utilizar o serviço",
        "doNotShow": "Não mostrar novamente para Neocrypto",
        "termsAndPrivacy": "Li os seguintes documentos e concordo com eles: ",
        "confirm": {
            "title": "Tem a certeza de que pretende fechar este formulário?",
            "message": "Esta ação descartará todas as suas alterações"
        }
    },
    "known": {
        "deposit": "Depositar",
        "depositOk": "Depósito aceito",
        "withdraw": "Pedido de levantamento de {{coins}} GRAM",
        "withdrawAll": "Pedir o levantamento de todas as moedas",
        "withdrawLiquid": "Levantar",
        "withdrawCompleted": "Levantamento concluído",
        "withdrawRequested": "Levantamento pedido",
        "upgrade": "Atualizar código para {{hash}}",
        "upgradeOk": "Atualização concluída",
        "cashback": "Tokenback",
        "tokenSent": "Token enviado",
        "tokenReceived": "Token recebido",
        "holders": {
            "topUpTitle": "Montante do carregamento",
            "accountTopUp": "Carregamento de {{amount}} GRAM",
            "accountJettonTopUp": "Carregamento da conta",
            "limitsChange": "Alteração de limites",
            "limitsTitle": "Limites",
            "limitsOneTime": "Por transação",
            "limitsDaily": "Diário",
            "limitsMonthly": "Mensal",
            "accountLimitsChange": "Alteração de limites da conta"
        }
    },
    "jetton": {
        "token": "token",
        "productButtonTitle": "Tokens",
        "productButtonSubtitle": "{{jettonName}} e {{count}} outros",
        "hidden": "Tokens ocultos",
        "liquidPoolDescriptionDedust": "Liquidez para {{name0}}/{{name1}} na DeDust DEX",
        "liquidPoolDescriptionStonFi": "Liquidez para {{name0}}/{{name1}} na STON.fi DEX",
        "emptyBalance": "Saldo vazio",
        "jettonsNotFound": "Nenhum token encontrado"
    },
    "connections": {
        "extensions": "Extensões",
        "connections": "Ligações"
    },
    "accounts": {
        "active": "Ativo",
        "noActive": "Sem contas ativas",
        "disabled": "Oculto",
        "alertActive": "Marcar {{symbol}} como ativo",
        "alertDisabled": "Marcar {{symbol}} como oculto",
        "description": "Para alterar o estado de uma conta, mantenha premido o botão da conta no ecrã inicial ou prima-o neste menu. A conta será adicionada ao ecrã inicial ou ficará oculta.",
        "noAccounts": "Ainda não tem contas"
    },
    "spamFilter": {
        "minAmount": "Valor mínimo de GRAM",
        "dontShowComments": "Não mostrar comentários em transações spam",
        "minAmountDescription": "As transações de valor inferior a {{amount}} GRAM serão automaticamente marcadas como spam",
        "applyConfig": "Aplicar as definições selecionadas do filtro de spam",
        "denyList": "Filtro manual de spam",
        "denyListEmpty": "Sem endereços bloqueados",
        "unblockConfirm": "Desbloquear endereço",
        "blockConfirm": "Marcar endereço como spam",
        "description": "Pode adicionar o endereço à lista de endereços bloqueados manualmente ao clicar numa transação ou num endereço e selecionar a opção \"Marcar endereço como spam\" no menu de contexto"
    },
    "security": {
        "title": "Segurança",
        "passcodeSettings": {
            "setupTitle": "Configurar código PIN",
            "confirmTitle": "Confirmar código PIN",
            "changeTitle": "Alterar código PIN",
            "resetTitle": "Redefinir código PIN",
            "resetDescription": "Se se esqueceu do código PIN, pode repô-lo introduzindo as 24 palavras secretas que anotou ao criar a carteira.",
            "resetAction": "Redefinir",
            "error": "Código PIN incorreto",
            "tryAgain": "Tentar novamente",
            "success": "Código PIN configurado com sucesso",
            "enterNew": "Criar código PIN",
            "confirmNew": "Confirmar novo código PIN",
            "enterCurrent": "Introduza o seu código PIN",
            "enterPrevious": "Introduza o código PIN atual",
            "enterNewDescription": "Definir um código PIN proporciona uma camada adicional de segurança ao utilizar a aplicação",
            "changeLength": "Utilize um código PIN de {{length}} dígitos",
            "forgotPasscode": "Esqueceu o código PIN?",
            "logoutAndReset": "Sair e apagar todos os dados locais da carteira"
        },
        "auth": {
            "biometricsPermissionCheck": {
                "title": "Permissão necessária",
                "message": "Permita que a aplicação aceda à biometria para efeitos de autenticação",
                "openSettings": "Abrir definições",
                "authenticate": "Autenticar com código PIN"
            },
            "biometricsSetupAgain": {
                "title": "Nova biometria detectada",
                "message": "Por favor, volte a configurar a biometria nas definições de segurança",
                "setup": "Configurar",
                "authenticate": "Continuar com código PIN"
            },
            "biometricsReenable": {
                "title": "Ativar a biometria novamente?",
                "message": "A biometria do seu dispositivo foi alterada, pelo que a autenticação biométrica foi desativada. Pode voltar a ativá-la agora.",
                "enable": "Ativar",
                "notNow": "Agora não"
            },
            "biometricsCooldown": {
                "title": "Tempo de espera biométrico",
                "message": "Tente novamente mais tarde ou bloqueie o seu dispositivo e volte a desbloqueá-lo com o código do dispositivo para ativar a biometria"
            },
            "biometricsCorrupted": {
                "title": "Biometria indisponível e nenhum código PIN definido",
                "message": "Antes de tocar em «Restaurar», confirme que tem as suas 24 palavras secretas. Ao tocar em «Restaurar», a sessão será terminada e os dados locais da carteira serão apagados. Utilize essas palavras para restaurar a sua carteira.",
                "messageLogout": "Ao tocar em «Sair», todas as carteiras serão removidas deste dispositivo. Antes, certifique-se de que as pode restaurar.",
                "logout": "Sair",
                "restore": "Restaurar"
            },
            "canceled": {
                "title": "Cancelado",
                "message": "A autenticação foi cancelada, tente novamente"
            }
        }
    },
    "report": {
        "title": "Denunciar",
        "scam": "golpe",
        "bug": "erro",
        "spam": "spam",
        "offense": "conteúdo ofensivo",
        "posted": "A sua denúncia foi enviada",
        "error": "Erro ao enviar denúncia",
        "message": "Mensagem (obrigatória)",
        "reason": "Motivo da denúncia"
    },
    "review": {
        "title": "Avaliar extensão",
        "rating": "avaliação",
        "review": "Avaliação (opcional)",
        "heading": "Título",
        "error": "Erro ao publicar avaliação",
        "posted": "Obrigado pelo seu feedback!",
        "postedDescription": "A sua avaliação será publicada após a moderação"
    },
    "deleteAccount": {
        "title": "Tem a certeza de que pretende eliminar a conta?",
        "action": "Eliminar conta e todos os dados",
        "logOutAndDelete": "Sair e eliminar todos os dados",
        "description": "Esta ação eliminará todos os dados e a carteira atualmente selecionada deste dispositivo e sua conta na blockchain\nTem de transferir todas as suas moedas GRAM para outra carteira. Antes de prosseguir, certifique-se de ter mais de {{amount}} GRAM em sua conta para completar a transação",
        "complete": "Conta eliminada com sucesso",
        "error": {
            "hasNfts": "Tem NFT na sua carteira. Para eliminar a conta, envie-os para outra carteira.",
            "fetchingNfts": "Não foi possível verificar se existem NFT na carteira. Para eliminar a conta, certifique-se de que não existem NFT na carteira.",
            "hasUSDTBalanceTitle": "Tem saldo em USDT na sua carteira",
            "hasUSDTBalanceMessage": "Para eliminar a conta, envie os seus USDT para outra carteira."
        },
        "confirm": {
            "selectedWalletTitle": "Eliminar a carteira selecionada?",
            "selectedWalletMessage": "Apenas esta carteira será eliminada da aplicação. Todos os GRAM desta carteira serão transferidos para o endereço que indicou.\nPor favor, verifique cuidadosamente o endereço do destinatário antes de prosseguir. A taxa padrão da blockchain será cobrada por esta transação.",
            "title": "Tem a certeza de que deseja eliminar a sua conta e todos os dados desta aplicação?",
            "message": "Esta ação eliminará a sua conta e todos os dados desta aplicação e transferirá todas as suas moedas GRAM para o endereço da carteira especificado.\nPor favor, verifique cuidadosamente o endereço do destinatário antes de prosseguir. A taxa padrão da blockchain será cobrada por esta transação."
        },
        "checkRecipient": "Verificar destinatário",
        "checkRecipientDescription": "Para desativar a sua conta, tem de transferir todos os fundos para outra carteira (endereço do destinatário). Verifique cuidadosamente o endereço antes de continuar"
    },
    "logout": {
        "title": "Tem a certeza de que pretende sair de {{name}}?",
        "logoutDescription": "O acesso à carteira será desativado. Guardou a sua frase de recuperação?"
    },
    "contacts": {
        "title": "Contactos",
        "contact": "Contacto",
        "unknown": "Desconhecido",
        "contacts": "Os meus contactos",
        "name": "Nome",
        "lastName": "Apelido",
        "company": "Empresa",
        "add": "Adicionar contacto",
        "edit": "Editar",
        "save": "Guardar",
        "notes": "Notas",
        "alert": {
            "name": "Nome incorreto",
            "nameDescription": "O nome do contacto não pode estar vazio nem ter mais de 126 caracteres",
            "notes": "Campo incorreto",
            "notesDescription": "Os campos do contacto não podem ter mais de 280 caracteres"
        },
        "delete": "Eliminar contacto",
        "empty": "Ainda não há contactos",
        "description": "Pode adicionar um endereço aos seus contactos de três formas: prima sem soltar uma transação ou um endereço, use o botão «Adicionar contacto» quando disponível ou selecione um endereço nas transações recentes abaixo.",
        "contactAddress": "Endereço do contacto",
        "search": "Nome ou endereço da carteira",
        "new": "Novo contacto"
    },
    "currency": {
        "USD": "Dólar americano",
        "EUR": "Euro",
        "RUB": "Rublo russo",
        "GBP": "Libra esterlina",
        "CHF": "Franco suíço",
        "CNY": "Yuan chinês",
        "KRW": "Won sul-coreano",
        "IDR": "Rupia indonésia",
        "INR": "Rupia indiana",
        "JPY": "Iene japonês"
    },
    "txActions": {
        "addressShare": "Partilhar endereço",
        "addressContact": "Adicionar endereço aos contactos",
        "addressContactEdit": "Editar contacto",
        "addressMarkSpam": "Marcar endereço como spam",
        "viewInExplorer": "Ver no explorador",
        "txShare": "Partilhar transação",
        "txRepeat": "Repetir transação",
        "view": "Ver no Tonviewer",
        "share": {
            "address": "Endereço TON",
            "transaction": "Transação TON"
        }
    },
    "hardwareWallet": {
        "ledger": "Ledger",
        "title": "Ligar Ledger",
        "description": "A sua carteira física Ledger",
        "installationIOS": "Desbloqueie o Ledger, ligue-o ao seu telemóvel por Bluetooth e permita o acesso ao Tonhub.",
        "installationAndroid": "Desbloqueie o Ledger, ligue-o ao seu telemóvel por Bluetooth ou por cabo USB e permita o acesso ao Tonhub.",
        "installationGuide": "Guia de ligação do Ledger ao TON",
        "connectionDescriptionAndroid": "Ligue o seu Ledger por USB ou Bluetooth",
        "connectionDescriptionIOS": "Ligue o seu Ledger por Bluetooth",
        "connectionHIDDescription_1": "1. Ligue o seu Ledger e desbloqueie-o",
        "connectionHIDDescription_2": "2. Prima \"Continuar\"",
        "openTheAppDescription": "Abra a aplicação TON no seu Ledger",
        "unlockLedgerDescription": "Desbloqueie o seu Ledger",
        "chooseAccountDescription": "Selecione a conta que deseja usar",
        "bluetoothScanDescription_1": "1. Ligue seu Ledger e desbloqueie-o",
        "bluetoothScanDescription_2": "2. Certifique-se de que o Bluetooth está ativado",
        "bluetoothScanDescription_3": "3. Prima \"Procurar\" para procurar dispositivos disponíveis e selecione o Ledger Nano X adequado",
        "bluetoothScanDescription_3_and": "3. Prima \"Procurar\" para procurar dispositivos (será necessário aceder à localização do dispositivo e ter permissão para procurar dispositivos próximos)",
        "bluetoothScanDescription_4_and": "4. Em seguida, selecione o Ledger Nano X adequado",
        "openAppVerifyAddress": "Verifique o endereço da conta que selecionou e depois confirme-o na aplicação TON do Ledger quando lhe for pedido",
        "devices": "Os seus dispositivos",
        "connection": "Ligação",
        "actions": {
            "connect": "Ligar Ledger",
            "selectAccount": "Selecionar conta",
            "account": "Conta #{{account}}",
            "loadAddress": "Verificar endereço",
            "connectHid": "Ligar Ledger por USB",
            "connectBluetooth": "Ligar Ledger por Bluetooth",
            "scanBluetooth": "Procurar novamente",
            "confirmOnLedger": "Verificar no Ledger",
            "sending": "A aguardar uma transação",
            "sent": "Transação enviada",
            "mainAddress": "Endereço principal",
            "givePermissions": "Dar permissões"
        },
        "confirm": {
            "add": "Tem a certeza de que pretende adicionar esta aplicação?",
            "remove": "Tem a certeza de que pretende remover esta aplicação?"
        },
        "errors": {
            "bleTitle": "Erro de Bluetooth",
            "noDevice": "Nenhum dispositivo encontrado",
            "appNotOpen": "A aplicação TON não está aberta no Ledger",
            "openApp": "Por favor, abra a aplicação TON no seu Ledger",
            "turnOnBluetooth": "Por favor, ative o Bluetooth e tente novamente",
            "lostConnection": "Perdeu-se a ligação ao Ledger",
            "transactionNotFound": "Transação não encontrada",
            "transactionRejected": "Transação rejeitada",
            "transferFailed": "Transferência falhou",
            "permissions": "Por favor, permita o acesso ao Bluetooth e à localização",
            "unknown": "Erro desconhecido",
            "reboot": "Por favor, reinicie o seu dispositivo e tente novamente",
            "turnOnLocation": "Por favor, ative os serviços de localização e tente novamente, isso é necessário para procurar dispositivos próximos",
            "locationServicesUnauthorized": "Serviços de localização não autorizados",
            "bluetoothScanFailed": "A pesquisa por Bluetooth falhou",
            "unsafeTransfer": "Por favor, permita a assinatura cega na aplicação TON Ledger",
            "userCanceled": "Rejeitado no Ledger",
            "updateApp": "Por favor, atualize a aplicação TON no Ledger Live para a versão mais recente",
            "permissionsIos": "Por favor, permita o acesso ao Bluetooth"
        },
        "moreAbout": "Mais sobre Ledger",
        "verifyAddress": {
            "title": "Confirmar endereço no Ledger",
            "message": "Por favor, verifique o endereço: {{address}} no seu dispositivo Ledger",
            "action": "Confirmar",
            "invalidAddressTitle": "Endereço inválido",
            "invalidAddressMessage": "Este endereço não é válido. Por favor, verifique o endereço e tente novamente",
            "failed": "Falha ao verificar endereço",
            "failedMessage": "Por favor, volte a ligar o Ledger e tente novamente",
            "verifying": "Confirmar no Ledger",
            "validAddressTitle": "Este endereço é válido"
        }
    },
    "devTools": {
        "webView": {
            "domainKey": "Chave do domínio",
            "createDomainKey": "Criar chave do domínio",
            "exists": "Existe",
            "missing": "Sem chave do domínio",
            "mainButtonApi": "API do botão principal",
            "statusBarApi": "API da barra de estado",
            "toasterApi": "API de avisos flutuantes",
            "queryApi": "API de consultas",
        },
        "logs": {
            "empty": "Não há erros para enviar",
            "result": "Enviados: {{sent}}, falhas: {{failed}}",
            "confirmClear": "Tem a certeza de que pretende eliminar todos os erros guardados?",
            "clear": "Apagar todos os erros",
            "cleared": "Todos os erros foram apagados",
            "title": "Registo de erros",
            "stored": "Erros guardados",
            "sending": "A enviar… ({{sent}}/{{total}})",
            "sendAll": "Enviar todos os erros",
            "refresh": "Atualizar",
            "recent": "Erros recentes",
        },
        "storage": {
            "kind": "Tipo de armazenamento",
            "ref": "Referência de armazenamento",
            "key": "Chave de armazenamento",
            "biometrics": "Estado da biometria",
            "unset": "Não definido",
            "passcode": "Estado do PIN",
            "check": "Verificar novamente o armazenamento de chaves",
            "local": "Armazenamento local do WebView",
            "openHolders": "Abra primeiro a conta Holders para verificar o estado",
            "object": "Objeto LocalStorage",
            "readWrite": "Leitura e escrita no LocalStorage",
            "size": "Tamanho do LocalStorage",
            "count": "Número de chaves",
            "noKeys": "Sem chaves",
        },
        "unavailable": "Indisponível",
        "available": "Disponível",
        "copyPrivateKeyTitle": "Copiar chave privada para a área de transferência",
        "copyPrivateKeyWarning": "Atenção! Copiar a chave privada para a área de transferência não é seguro. Prossiga por sua conta e risco. Use esta função apenas para exportar para a carteira Phantom.",
        "copySolanaKey": "Copiar chave privada da Solana",
        "clearCache": "Limpar a cache e repor",
        "storageStatus": "Estado do armazenamento",
        "screenProtector": "Proteção do ecrã",
        "enabled": "Ativada",
        "disabled": "Desativada",
        "refetchCards": "Atualizar a lista de cartões",
        "refetchStatus": "Atualizar estado",
        "devWebView": "WebView de desenvolvimento",
        "exportWallets": "🔐 Exportar carteiras com PGP",
        "importWallets": "📥 Importar carteiras com PGP",
        "openLedgerSignData": "Abrir LedgerSignData",
        "storeCode": "Código da loja",
        "countryCode": "Código do país",
        "holdersChat": "Chat com IA da Holders",
        "greeting": "Olá, como vai?",
        "flags": {
            "endpoint": "Endereço do Whales Connect",
            "resetTo": "Repor o endereço {{endpoint}}?",
            "flag": "Sinalizador: {{key}}",
            "restart": "Reinicie a aplicação para aplicar a alteração.",
            "reset": "Repor",
            "defaultValue": "{{value}} (predefinido)",
            "prompt": "Valor predefinido: {{endpoint}}. Deixe o campo vazio para o repor.",
        },
        "ledger": {
            "notConnected": "Sem ligação",
            "title": "Assinar dados da aplicação com Ledger",
            "dataCell": "Célula de dados (Base64)",
            "extCell": "Célula de extensão (Base64)",
            "request": "Solicitar",
            "signature": "Assinatura",
            "cell": "Célula",
            "timestamp": "Marca temporal",
        },
        "pgp": {
            "noWallet": "Nenhuma carteira selecionada",
            "enterKey": "Introduza a chave pública PGP do destinatário",
            "invalidKey": "Formato de chave pública PGP inválido",
            "encrypted": "Dados encriptados",
            "encryptFailed": "Não foi possível encriptar a carteira",
            "exportTitle": "Exportar com PGP",
            "exportHint": "Encripte a frase de recuperação da carteira atual com PGP. Introduza a chave pública do destinatário para criar uma cópia de segurança encriptada.",
            "wallet": "Carteira a exportar",
            "recipientKey": "Chave pública PGP do destinatário",
            "encrypting": "A encriptar…",
            "encrypt": "🔐 Encriptar",
            "message": "Mensagem encriptada",
            "sendHint": "Toque para copiar. Envie a mensagem encriptada ao destinatário.",
            "loadFailed": "Não foi possível carregar o par de chaves PGP",
            "created": "Par de chaves PGP criado",
            "createFailed": "Não foi possível criar o par de chaves PGP",
            "paste": "Cole a mensagem encriptada",
            "missingKeys": "Não há nenhum par de chaves. Carregue ou crie um.",
            "invalidMessage": "Formato de mensagem encriptada com PGP inválido",
            "walletMissing": "Nenhuma carteira encontrada nos dados desencriptados",
            "invalidPhrase": "Frase de recuperação inválida nos dados encriptados",
            "alreadyExists": "As duas versões da carteira já existem",
            "imported": "Carteira «{{name}}» importada com sucesso",
            "decryptFailed": "Não foi possível desencriptar a mensagem. Confirme se foi encriptada com a sua chave pública.",
            "importTitle": "Importar com PGP",
            "importHint": "Importe uma carteira a partir de uma cópia de segurança encriptada com PGP. Partilhe a sua chave pública com o remetente e cole a mensagem encriptada abaixo.",
            "publicKey": "A sua chave pública",
            "noKeypair": "Ainda não tem um par de chaves PGP. Crie um para receber cópias de segurança encriptadas da carteira.",
            "creating": "A criar…",
            "create": "🔐 Criar par de chaves PGP",
            "unlockHint": "O seu par de chaves PGP está guardado em segurança. Desbloqueie-o para ver a chave pública.",
            "unlock": "🔓 Desbloquear chaves PGP",
            "share": "Partilhe esta chave com o remetente para que possa encriptar a cópia de segurança para si.",
            "copyPublic": "📋 Copiar chave pública",
            "pasteHint": "Cole a mensagem encriptada que recebeu.",
            "importing": "A importar…",
            "importWallet": "📥 Importar carteira",
            "complete": "✅ Importação concluída",
        },
        "switchNetwork": "Rede",
        "switchNetworkAlertTitle": "A mudar para a rede {{network}}",
        "switchNetworkAlertMessage": "Tem a certeza de que pretende mudar de rede?",
        "switchNetworkAlertAction": "Mudar",
        "copySeed": "Copiar a frase de recuperação",
        "copySeedAlertTitle": "A copiar a frase de recuperação de 24 palavras para a área de transferência",
        "copySeedAlertMessage": "AVISO! Não é seguro copiar a frase de recuperação de 24 palavras para a área de transferência. Prossiga por sua conta e risco.",
        "copySeedAlertAction": "Copiar",
        "holdersOfflineApp": "Aplicação Holders offline"
    },
    "wallets": {
        "choose_versions": "Escolha carteiras para adicionar",
        "noVersionTitle": "Selecione uma versão",
        "noVersionDescription": "Nenhuma versão de carteira selecionada",
        "switchToAlertTitle": "A mudar para {{wallet}}",
        "switchToAlertMessage": "Tem a certeza de que pretende mudar de carteira?",
        "switchToAlertAction": "Mudar",
        "addNewTitle": "Adicionar carteira",
        "addNewAlertTitle": "A adicionar uma nova carteira",
        "addNewAlertMessage": "Tem a certeza de que pretende adicionar uma nova carteira?",
        "addNewAlertAction": "Adicionar",
        "alreadyExistsAlertTitle": "Carteira já existe",
        "alreadyExistsAlertMessage": "Carteira com este endereço já existe",
        "settings": {
            "changeAvatar": "Alterar avatar",
            "selectAvatarTitle": "Imagem",
            "selectColorTitle": "Cor de fundo"
        }
    },
    "webView": {
        "errorWithCode": "Erro {{code}}: {{error}}",
        "checkInternetAndReload": "Por favor, verifique a sua ligação à Internet e tente voltar a carregar a página",
        "contactSupportOrTryToReload": "Contacte o apoio ao cliente ou tente voltar a carregar a página",
        "contactSupport": "Contactar o apoio ao cliente"
    },
    "appAuth": {
        "description": "Para prosseguir com o início de sessão na aplicação"
    },
    "screenCapture": {
        "title": "Excelente captura de ecrã, mas não é seguro fazê-la",
        "description": "Não recomendamos cópias digitais não encriptadas da sua frase de recuperação. Por exemplo, guardar cópias no computador ou em contas online, ou fazer capturas de ecrã",
        "action": "OK, assumo o risco"
    },
    "onboarding": {
        "avatar": "Aqui pode alterar o avatar e o nome da sua carteira",
        "wallet": "Aqui pode adicionar uma nova carteira ou alternar entre as suas carteiras",
        "price": "Aqui pode alterar a sua moeda principal"
    },
    "newAddressFormat": {
        "title": "Formato de endereço",
        "fragmentTitle": "Novo tipo de endereços",
        "learnMore": "Mais sobre novos endereços",
        "shortDescription": "A atualização do endereço tornará a blockchain TON ainda mais segura e estável. Todos os ativos enviados para o seu endereço antigo continuarão a chegar à sua carteira.",
        "description_0_0": "Recentemente, TON ",
        "description_0_link": "anunciou esta atualização",
        "description_0_1": " para endereços e solicitou que todas as carteiras a suportem.",
        "title_1": "Por quê?",
        "description_1": "A atualização permite aos programadores distinguir endereços de carteiras de endereços de contratos e evitar erros ao enviar transações.",
        "title_2": "O que precisa de fazer?",
        "description_2": "Clique no botão do ecrã anterior e autorize-nos a apresentar todos os endereços na aplicação no novo formato. Pode voltar ao formato antigo nas definições.",
        "title_3": "O que acontece com o endereço antigo?",
        "description_3": "Todos os GRAM, tokens, NFT e outros ativos enviados para o seu endereço antigo continuarão a chegar à sua carteira.",
        "description_4": "Detalhes técnicos da atualização podem ser encontrados em",
        "action": "Usar {{format}}",
        "oldAddress": "Endereço antigo",
        "newAddress": "Novo endereço",
        "bannerTitle": "Atualize o seu endereço",
        "bannerDescription": "De EQ para UQ"
    },
    "changelly": {
        "title": "Changelly é uma exchange de criptomoedas instantânea e não-custodial",
        "description": "Está prestes a utilizar um serviço da Changelly operado por uma entidade independente sem ligação ao Tonhub.\nTem de aceitar os Termos de Utilização e a Política de Privacidade para continuar",
        "dontShowTitle": "Não mostrar novamente para Changelly",
        "bannerTitle": "Depósitos USDC",
        "bannerDescription": "Tron, Solana, Ethereum, Polygon disponíveis!",
        "tonhubBannerTitle": "Changelly no Tonhub!",
        "tonhubBannerDescription": "Deposite de outras blockchains",
        "minimumAmount": "Quantidade mínima: {{amount}}",
        "maximumAmount": "Quantidade máxima: {{amount}}",
    },
    "order": {
        "enterAmount": "Insira o valor da transferência",
        "give": "Envia",
        "get": "Recebe",
        "exchangeRate": "Taxa de câmbio",
        "networkServiceFee": "Taxa de rede e serviço",
        "serviceFee": "Taxa de serviço",
        "poweredBy": "Desenvolvido por",
        "continue": "Continuar",
        "sendToDeposit": "Envie {{currency}} para o endereço de depósito",
        "waitingTransfer": "A aguardar a transferência...",
        "amount": "Valor",
        "address": "Endereço",
        "network": "Rede",
        "youSend": "Envia",
        "wallet": "Carteira",
        "youGet": "Recebe",
        "closeOrder": "Fechar pedido",
        "deposit": "Depósito",
        "underReview": "Em análise",
        "reviewDescription": "A Changelly está a analisar a sua transferência. Aguarde e não envie os fundos novamente.",
        "waitingForTransfer": "A aguardar a transferência",
        "chooseCrypto": "Escolher crypto",
        "chooseAsset": "Escolha o ativo que pretende receber:",
        "orderCloseTitle": "Tem a certeza de que pretende fechar este pedido?",
        "orderCloseDescription": "Uma vez que o pedido seja fechado, quaisquer fundos já enviados para o endereço fornecido serão permanentemente perdidos e não poderão ser recuperados.\n\nSe você está enfrentando algum problema ou tem dúvidas, entre em contato com nossa equipe de suporte.",
        "orderCloseConfirm": "Sim, concordo em fechar o pedido",
        "contactSupport": "Contactar o apoio ao cliente",
        "info": {
            "title": {
                "pending": "Depósito a caminho",
                "success": "Depósito bem-sucedido",
                "failure": "Depósito falhou"
            },
            "description": {
                "pending": "Pagamento recebido. O carregamento levará de 5 minutos a 10 horas.",
                "success": "Crypto na sua conta",
                "failure": "Pagamento falhou. Por favor, entre em contato com o suporte"
            },
            "notifications": {
                "amountCopiedSuccess": "Quantia copiada com sucesso",
                "payAddressCopiedSuccess": "Endereço copiado com sucesso",
                "orderClosedSuccess": "Pedido fechado com sucesso"
            },
            "status": {
                "pending": "A caminho",
                "success": "Pagamento bem-sucedido",
                "failure": "Pagamento falhou"
            },
        },
    },
    "w5": {
        "banner": {
            "title": "Adicionar carteira W5",
            "description": "Enviar USDT sem pagar o gás em GRAM"
        },
        "update": {
            "title": "Atualizar carteira para W5",
            "subtitle_1": "Transferências de USDT sem pagar o gás em GRAM",
            "description_1": "Já não precisa de GRAM para enviar USDT. As taxas de transação podem ser pagas com o seu saldo de tokens.",
            "subtitle_2": "Poupe nas taxas",
            "description_2": "W5 permite aumentar o número de operações em uma única transação em 60 vezes e economizar significativamente em taxas.",
            "subtitle_3": "A sua frase de recuperação mantém-se inalterada",
            "description_3": "As carteiras V4 e W5 têm a mesma frase de recuperação. Pode sempre mudar de versão selecionando o endereço pretendido na parte superior do ecrã principal.",
            "switch_button": "Mudar para W5"
        },
        "gaslessInfo": "Não é necessário usar GRAM para pagar a taxa de gás ao enviar este token. A taxa será deduzida diretamente do seu saldo de tokens."
    },
    "browser": {
        "suggestions": {
            "tonviewer": "Tonviewer: explorador e análise da blockchain TON",
            "stonFi": "STON.fi — DEX com AMM na blockchain TON",
            "domains": "Comprar domínios .ton",
            "cryptoBlog": "Blog Crypto Penetration 🔩",
            "getgems": "Getgems — mercado de NFT na TON",
        },
        "listings": {
            "categories": {
                "other": "Outros",
                "exchange": "Plataformas de câmbio",
                "defi": "DeFi",
                "nft": "NFT",
                "games": "Jogos",
                "social": "Social",
                "utils": "Utilitários",
                "services": "Serviços"
            },
            "title": "Para si"
        },
        "refresh": "Recarregar",
        "back": "Voltar",
        "forward": "Avançar",
        "share": "Partilhar",
        "search": {
            "placeholder": "Pesquisar",
            "invalidUrl": "URL inválida",
            "urlNotReachable": "URL não está acessível",
            "suggestions": {
                "web": "Pesquisar no {{engine}}",
                "ddg": "DuckDuckGo",
                "google": "Google"
            }
        },
        "alertModal": {
            "message": "Está prestes a abrir uma aplicação Web de terceiros. Não nos responsabilizamos pelo conteúdo nem pela segurança das aplicações de terceiros.",
            "action": "Abrir"
        }
    },
    "swap": {
        "title": "DeDust.io — AMM DEX na The Open Network",
        "description": "Está prestes a utilizar um serviço da DeDust.io operado por uma entidade independente sem ligação ao Tonhub.\nTem de aceitar os Termos de Utilização e a Política de Privacidade para continuar",
        "termsAndPrivacy": "Li os seguintes documentos e concordo com eles: ",
        "dontShowTitle": "Não mostrar novamente para DeDust.io"
    },
    "mandatoryAuth": {
        "title": "Verifique a sua cópia de segurança",
        "description": "Ative a verificação ao abrir a carteira. Isto ajudará a manter os dados do seu cartão bancário em segurança.",
        "alert": "Anote as 24 palavras secretas na secção Segurança das definições da carteira. Isto ajudará a recuperar o acesso se perder o telemóvel ou se se esquecer do PIN.",
        "confirmDescription": "Anotei as 24 palavras secretas da minha carteira e guardei-as num local seguro",
        "action": "Ativar",
        "settingsDescription": "É necessário um pedido de autenticação, pois a aplicação apresenta produtos bancários. Os dados sensíveis ficarão ocultos até ativar a autenticação"
    },
    "update": {
        "callToAction": "Atualizar Tonhub",
        "forceTitle": "Atualização necessária",
        "forceDescription": "Esta versão do Tonhub já não é suportada. Atualize a aplicação para continuar.",
        "forceSupport": "Contactar o apoio ao cliente"
    },
    "savings": {
        "ton": "Conta poupança GRAM",
        "usdt": "Conta poupança USDT",
        "general": "Conta poupança {{symbol}}"
    },
    "spending": {
        "ton": "Conta de gastos GRAM",
        "usdt": "Conta de gastos USDT",
        "general": "Conta de gastos {{symbol}}"
    },
    "solana": {
        "instructions": {
            "createAssociatedTokenAccount": "Criar ATA",
            "unknown": "Instrução desconhecida",
            "systemTransfer": "Transferência de SOL",
            "createAccount": "Criar conta",
            "tokenTransfer": "Transferência de token",
            "depositCard": "Depósito na conta",
            "closeCard": "Fechar cartão",
            "updateCardLimits": "Atualizar limites do cartão",
            "executeWithdrawal": "Executar levantamento",
            "cancelWithdrawal": "Cancelar levantamento",
            "allocateWithdrawals": "Alocar levantamentos",
            "deleteCard": "Eliminar cartão",
            "updateCardStateV2": "Atualizar estado do cartão",
            "createRoot": "Criar root",
            "issueCard": "Emitir cartão",
            "refund": "Reembolso",
            "syncCardBalance": "Sincronizar saldo do cartão",
            "updateCardState": "Atualizar estado do cartão",
            "withdrawFromTreasure": "Levantar do tesouro",
            "addToWhitelist": "Adicionar à lista branca",
            "removeFromWhitelist": "Remover da lista branca",
            "resetWhitelist": "Redefinir lista branca",
            "changeController": "Alterar controlador",
            "changeGracefulPeriod": "Alterar período de carência",
            "assignNewTreasureAuthority": "Atribuir nova autoridade do tesouro",
            "setSupportAuthority": "Definir autoridade de suporte",
            "setWithdrawalConfig": "Definir configuração de levantamento",
            "fixIncorrectDeposit": "Corrigir depósito incorreto",
            "instruction-12": "Transferência"
        },
        "banner": {
            "title": "Solana está disponível",
            "description": "Receba, armazene e envie SOL e USDC"
        }
    },
    "iban": {
        "banner": {
            "title": "Depósitos via IBAN",
            "description": "Obtenha acesso antecipado"
        }
    },
    "walletRequests": {
        "title": "Alguém quer enviar-lhe fundos. Confirme que este é o seu endereço",
        "description": "Se o titular deste endereço utilizar o Tonhub, pode pedir-lhe que confirme que o endereço está correto e lhe pertence",
        "request": "Solicitar confirmação",
        "confirmed": "Endereço confirmado!",
        "declined": "Pedido recusado",
        "expired": "Pedido expirado",
        "pending": "A aguardar confirmação...",
    },
    "aiChat": {
        "title": "Assistente IA",
        "sessionId": "Sessão",
        "connecting": "A estabelecer ligação...",
        "noConnection": "Sem ligação",
        "welcomeTitle": "Bem-vindo ao chat IA!",
        "welcomeSubtitle": "Pergunte sobre as suas despesas ou peça conselhos",
        "placeholder": "Escreva uma mensagem...",
        "characterCount": "{{count}}/1000",
        "recoveringRequest": "A recuperar o pedido...",
        "clearHistory": "Limpar histórico",
        "reconnect": "Reconectar",
        "messageTooLong": "Mensagem muito longa. Máximo de 1000 caracteres permitidos.",
        "notConnected": "Sem ligação ao servidor de chat",
        "loadingProfile": "A carregar o perfil...",
        "profileNotAvailable": "Perfil indisponível. Verifique a sua conta Holders.",
        "errors": {
            "certificateError": "Falha na validação do certificado. Verifique a configuração SSL do servidor.",
            "connectionError": "Erro de ligação WebSocket",
            "sessionNotFound": "Sessão não encontrada",
            "invalidUserId": "Formato de ID de utilizador inválido"
        },
        "initMessage": {
            "holdersTx": "Diga-me mais sobre esta transação: {{tx}}"
        },
        "banner": {
            "title": "Finanças inteligentes",
            "description": "Formas mais inteligentes de compreender as suas despesas"
        },
        "tx": {
            "transaction": "Transação de {{type}}",
            "categories": {
                "any": "Qualquer",
                "culture": "Cultura",
                "entertainment": "Entretenimento",
                "finance": "Finanças",
                "groceries": "Mantimentos",
                "health_and_beauty": "Saúde e beleza",
                "home_and_utilities": "Habitação e serviços básicos",
                "professional_services": "Serviços profissionais",
                "public_administrations": "Administrações públicas",
                "restaurants": "Restaurantes",
                "shopping": "Compras",
                "software": "Software",
                "transport": "Transporte",
                "travel": "Viagem",
                "withdrawal": "Levantamento",
                "purchase": "Compra",
                "general": "Geral",
                "purchase_reversal": "Reembolsos",
                "deposit": "Depósito",
                "other": "Sistema"
            }
        }
    }
};

export default schema;
