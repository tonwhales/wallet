import type { DraftSchema } from "./drafts";

const schema: DraftSchema = {
    "lang": "pt-BR",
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
        "share": "Compartilhar",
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
        "delete": "Excluir",
        "apply": "Aplicar",
        "domainOrAddress": "Endereço da carteira ou domínio",
        "domainOrAddressOrContact": "Endereço, domínio ou nome",
        "domain": "Domínio",
        "search": "Pesquisar",
        "termsOfService": "Termos de Serviço",
        "privacyPolicy": "Política de Privacidade",
        "apy": "APY",
        "tx": "Transação",
        "add": "Adicionar",
        "connect": "Conectar",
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
        "checkInternetConnection": "Verifique sua conexão com a internet",
        "reload": "Recarregar",
        "errorOccurred": "Ocorreu um erro: {{error}}",
        "recent": "Recentes",
        "ok": "OK",
        "attention": "Atenção",
        "save": "Salvar",
        "assets": "Ativos",
        "message": "Mensagem",
        "messages": "Mensagens",
        "airdrop": "Airdrop",
        "myWallets": "Minhas carteiras",
        "showMore": "Mostrar mais",
        "balances": "Saldos",
        "loading": "Carregando…",
        "notFound": "Não encontrado",
        "unverified": "Não verificado",
        "addressBook": "Catálogo de endereços",
        "gasless": "Taxa em tokens",
        "address": "Endereço",
        "poolAddress": "Endereço da pool",
        "currencyChanged": "Moeda alterada",
        "required": "obrigatório",
        "operation": "Operação",
        "description": "Descrição",
        "openSettings": "Abrir configurações",
        "exchanges": "Plataformas de câmbio",
        "directDepositAddress": "Endereço de depósito direto",
        "goBackTo": "Voltar para {{name}}",
        "viewIn": "Ver no {{name}}",
        "moreAbout": "Mais sobre {{name}}"
    },
    "syncStatus": {
        "connecting": "Conectando…",
        "updating": "Atualizando…",
        "online": "Conectado"
    },
    "home": {
        "home": "Início",
        "history": "Histórico",
        "browser": "Navegador",
        "settings": "Configurações"
    },
    "settings": {
        "version": "Versão {{version}}",
        "title": "Mais",
        "backupKeys": "Fazer backup da carteira",
        "holdersAccounts": "Contas de gastos",
        "migrateOldWallets": "Migrar carteiras antigas",
        "termsOfService": "Termos de Serviço",
        "privacyPolicy": "Política de Privacidade",
        "developerTools": "Ferramentas de Desenvolvedor",
        "spamFilter": "Filtro de spam",
        "primaryCurrency": "Moeda principal",
        "experimental": "Experimental",
        "support": {
            "title": "Suporte",
            "telegram": "Telegram",
            "form": "Formulário de suporte",
            "holders": "Cartão bancário e contas",
            "tonhub": "Tonhub"
        },
        "telegram": "Inscreva-se no nosso canal do Telegram",
        "rateApp": "Avaliar o app",
        "deleteAccount": "Excluir conta",
        "theme": "Tema",
        "searchEngine": "Mecanismo de busca",
        "deleteWallet": "Excluir carteira",
        "deleteWalletWithName": "Excluir carteira \"{{name}}\"",
        "disconnectWallet": "Desconectar carteira",
        "disconnectWalletWithName": "Desconectar carteira \"{{name}}\"",
        "language": "Idioma"
    },
    "walletImportSelector": {
        "description": "Digite sua frase de recuperação ou conecte o Ledger com segurança",
        "title": "Importar carteira",
        "seed": "Digitar palavras de recuperação"
    },
    "ledgerOnboarding": {
        "title": "Configuração de segurança",
        "description": "Antes de conectar o Ledger, vamos criar uma carteira adicional para concluir a configuração de segurança",
        "button": "Criar carteira"
    },
    "theme": {
        "title": "Tema",
        "light": "Claro",
        "dark": "Escuro",
        "system": "Sistema"
    },
    "wallet": {
        "sync": "Baixando dados da carteira",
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
            "scan": "Escanear"
        },
        "empty": {
            "message": "Não tem transações",
            "receive": "Receber GRAM",
            "description": "Faça sua primeira transação"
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
            "accounts": "Gastos"
        }
    },
    "tx": {
        "sending": "Enviando",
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
        "blockchainFeeDescription": "Essa taxa também é chamada de GAS. Ela é necessária para processar a transação na blockchain. O valor do GAS depende do trabalho que os validadores precisam realizar para incluir a transação no bloco."
    },
    "receive": {
        "title": "Receber",
        "subtitleTon": "Envie para este endereço apenas Gram e tokens da rede TON. Caso contrário, você pode perder seus fundos.",
        "subtitleSolana": "Envie para este endereço apenas SOL e tokens SPL da rede Solana. Caso contrário, você pode perder seus fundos.",
        "share": {
            "title": "Meu Endereço Tonhub",
            "button": "Compartilhar detalhes",
            "error": "Não foi possível compartilhar o endereço. Tente novamente ou fale com o suporte"
        },
        "holdersJettonWarning": "Transfira apenas {{symbol}} para este endereço. Se enviar outro token, irá perdê-lo.",
        "assets": "Tokens e contas",
        "fromExchange": "Depósito de uma exchange",
        "fromAnotherWallet": "Depositar de outra carteira",
        "otherCoins": "Outros tokens",
        "deposit": "Depositar em"
    },
    "transfer": {
        "title": "Enviar",
        "titleAction": "Ação",
        "confirm": "Tem certeza de que deseja continuar?",
        "error": {
            "invalidAddress": "Endereço inválido",
            "invalidAddressMessage": "Por favor, verifique o endereço do destinatário",
            "invalidAmount": "Valor inválido",
            "invalidDomain": "Domínio inválido",
            "invalidDomainString": "Mínimo 4 caracteres, máximo 126 caracteres. São permitidas letras latinas (a-z), números (0-9) e hífen (-). O hífen não pode estar no início ou no fim.",
            "sendingToYourself": "Você não pode enviar moedas para si mesmo",
            "zeroCoins": "Não é possível enviar zero moedas",
            "zeroCoinsAlert": "Você está tentando enviar zero moedas",
            "notEnoughCoins": "Seu saldo é insuficiente",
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
            "gaslessFailedMessage": "Tente novamente ou fale com o suporte",
            "gaslessFailedEstimate": "Não foi possível estimar as taxas. Tente novamente mais tarde ou fale com o suporte",
            "gaslessCooldown": "Você só pode pagar a taxa de gás com o token uma vez a cada poucos minutos. Aguarde ou pague a taxa de transação em GRAM.",
            "gaslessCooldownTitle": "Aguarde alguns minutos antes da próxima transação",
            "gaslessCooldownWait": "Vou esperar",
            "gaslessCooldownPayTon": "Pagar gás em GRAM",
            "gaslessNotEnoughFunds": "Saldo insuficiente",
            "gaslessNotEnoughFundsMessage": "Ao pagar a taxa em tokens, o valor da transferência mais a taxa ultrapassa seu saldo. Tente enviar um valor menor ou fale com o suporte.",
            "gaslessTryLater": "Tente novamente mais tarde",
            "gaslessTryLaterMessage": "Você pode tentar novamente mais tarde ou falar com o suporte",
            "gaslessNotEnoughCoins": "Taxas de envio: {{fee}}. Faltam {{missing}}",
            "notEnoughJettons": "{{symbol}} insuficiente",
            "jettonChange": "O destinatário suporta apenas transferências de {{symbol}}. Por favor, altere o destinatário ou a moeda da transferência",
            "ledgerErrorConnectionTitle": "O Ledger não está conectado",
            "ledgerErrorConnectionMessage": "Conecte o Ledger e tente novamente",
            "notEnoughGasTitle": "GRAM insuficiente para cobrir a taxa de gás",
            "notEnoughGasMessage": "Adicione GRAM à sua carteira (faltam pelo menos {{diff}} GRAM) e tente novamente"
        },
        "changeJetton": "Mudar para {{symbol}}",
        "sendAll": "Máximo",
        "scanQR": "escanear código QR",
        "sendTo": "Enviar para",
        "fee": "Taxa da blockchain: {{fee}}",
        "feeEmpty": "As taxas serão calculadas depois",
        "feeTitle": "Taxas da blockchain",
        "feeTotalTitle": "Total de taxas da blockchain",
        "purpose": "Propósito da transação",
        "comment": "Mensagem (opcional)",
        "commentDescription": "A mensagem será visível para todos na blockchain",
        "commentRequired": "Verifique seu memo/tag antes de enviar",
        "commentLabel": "Mensagem",
        "checkComment": "Verifique antes de enviar",
        "confirmTitle": "Confirmar transação",
        "confirmManyTitle": "Confirmar {{count}} transações",
        "unknown": "Operação desconhecida",
        "moreDetails": "Mais detalhes",
        "gasFee": "Taxa de gás",
        "contact": "Seu contato",
        "firstTime": "Enviando pela primeira vez",
        "requestsToSign": "{{app}} solicita sua assinatura",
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
        "wrongJettonMessage": "Você está tentando enviar um token que não tem",
        "notEnoughJettonsTitle": "Tokens insuficientes",
        "notEnoughJettonsMessage": "Você está tentando enviar mais tokens do que tem",
        "aboutFees": "Sobre as taxas",
        "aboutFeesDescription": "As taxas das transações na blockchain dependem de vários fatores, como o congestionamento da rede, o tamanho da transação, o preço do gás e os parâmetros de configuração da blockchain. Quanto maior a demanda por processamento na blockchain ou o tamanho da transação (mensagem ou comentário), maiores serão as taxas.",
        "gaslessTransferSwitch": "Pagar taxa de gás em {{symbol}}",
        "solana": {
            "error": {
                "title": "Erro na transação Solana",
                "networkRequestFailed": "Erro de rede. Tente novamente mais tarde ou fale com o suporte",
                "connectionTimeout": "Tempo limite de conexão excedido. Tente novamente mais tarde ou fale com o suporte",
                "connectionRefused": "Conexão recusada. Tente novamente mais tarde ou fale com o suporte",
                "connectionReset": "Conexão interrompida. Tente novamente mais tarde ou fale com o suporte",
                "insufficientLamports": "Fundos SOL insuficientes",
                "insufficientLamportsWithAmount": "Fundos SOL insuficientes, são necessários mais {{amount}}",
                "insufficientTokenFunds": "Fundos de token insuficientes",
                "rateLimited": "A demanda está alta. Tente novamente mais tarde ou fale com o suporte",
                "signingFailed": "Erro ao assinar a transação",
                "insufficientFundsForRentTitle": "Saldo inferior ao mínimo",
                "insufficientFundsForRent": "SOL insuficiente para enviar para {{address}}. Saldo mínimo estimado: {{amount}}",
                "blockhashExpired": "Transação expirada. Tente novamente",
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
        "phoneTitle": "Seu número",
        "phoneSubtitle": "Enviaremos um código de verificação para\nconfirmar seu número.",
        "codeTitle": "Digite o código",
        "codeSubtitle": "Enviamos o código de verificação para ",
        "codeHint": "Código",
        "title": "Entrar em {{name}}",
        "message": "solicita conexão com a conta {{wallet}} da sua carteira",
        "hint": "Nenhum valor será transferido para o app, e ele não terá acesso às suas moedas.",
        "action": "Permitir",
        "expired": "Esta solicitação de autenticação já expirou",
        "failed": "Falha na autenticação",
        "completed": "Esta solicitação de autenticação já foi concluída",
        "authorized": "Solicitação de autorização aprovada",
        "authorizedDescription": "Já pode voltar ao app.",
        "noExtensions": "Ainda não há extensões",
        "noApps": "Nenhum app conectado",
        "name": "Apps conectados",
        "yourWallet": "Sua carteira",
        "revoke": {
            "title": "Tem certeza de que deseja revogar o acesso deste app?",
            "message": "A conexão entre sua carteira e o app será encerrada. Você pode tentar se conectar de novo a qualquer momento.",
            "action": "Revogar"
        },
        "apps": {
            "title": "Apps confiáveis",
            "delete": {
                "title": "Excluir esta extensão?",
                "message": "A conexão entre sua carteira e a extensão será encerrada. Você pode tentar se conectar de novo a qualquer momento."
            },
            "description": "Os apps e as extensões que você autorizou aparecerão aqui. Você pode revogar o acesso de qualquer um deles a qualquer momento.",
            "installExtension": "Instale e abra a extensão deste app",
            "moreWallets": "Mais carteiras ({{count}})",
            "connectionSecureDescription": "Nenhum valor será transferido para o app, e ele não terá acesso às suas moedas",
            "invalidManifest": "Erro do manifesto do app",
            "invalidManifestDescription": "Não foi possível conectar este app à sua carteira. Fale com a equipe de suporte do app.",
            "authorized": "{{name}} se conectou à sua carteira"
        },
        "consent": "Ao tocar em “Continuar”, você aceita nossos"
    },
    "install": {
        "title": "Solicitação de conexão",
        "message": "<strong>{{name}}</strong> quer se conectar à sua conta",
        "action": "Instalar"
    },
    "sign": {
        "title": "Solicitação de assinatura",
        "message": "Solicitação para assinar uma mensagem",
        "hint": "Nenhum valor será transferido para o aplicativo e ele não terá acesso às suas moedas.",
        "action": "Assinar",
        "binary": "Mensagem binária",
        "binaryData": "Dados binários",
        "cellSchema": "Esquema da célula",
        "cellData": "Dados da célula"
    },
    "migrate": {
        "title": "Migrar carteiras antigas",
        "subtitle": "Se você usava carteiras antigas, pode transferir automaticamente todos os fundos dos seus endereços anteriores.",
        "inProgress": "Migrando carteiras antigas…",
        "transfer": "Transferindo moedas de {{address}}",
        "check": "Verificando o endereço {{address}}",
        "keyStoreTitle": "Transição para um novo método de segurança",
        "keyStoreSubtitle": "Atualizamos a forma como protegemos suas chaves para mantê-las sempre seguras. Precisamos da sua autorização para transferi-las para um novo local de armazenamento seguro.",
        "failed": "Falha na migração"
    },
    "qr": {
        "title": "Aponte a câmera para o código QR",
        "requestingPermission": "Solicitando acesso à câmera…",
        "noPermission": "Permita o acesso à câmera para escanear códigos QR",
        "requestPermission": "Abrir configurações",
        "failedToReadFromImage": "Não foi possível ler o código QR da imagem",
        "galleryPermissionTitle": "Permissão necessária",
        "galleryPermissionMessage": "Para escanear os códigos QR das suas fotos, o app precisa acessar sua galeria"
    },
    "products": {
        "addNew": "Adicionar um produto",
        "tonConnect": {
            "errors": {
                "connection": "Erro de conexão",
                "invalidKey": "Chave dApp inválida",
                "invalidSession": "Sessão inválida",
                "invalidTestnetFlag": "Rede inválida",
                "alreadyCompleted": "Solicitação já concluída",
                "unknown": "Erro desconhecido. Tente novamente ou fale com o suporte"
            },
            "successAuth": "Conectado"
        },
        "savings": "Poupança",
        "accounts": "Tokens",
        "services": "Extensões",
        "oldWallets": {
            "title": "Carteiras antigas",
            "subtitle": "Toque para migrar carteiras antigas"
        },
        "transactionRequest": {
            "title": "Transação solicitada",
            "subtitle": "Toque para ver a solicitação",
            "groupTitle": "Solicitações de transação",
            "wrongNetwork": "Rede incorreta",
            "wrongFrom": "Remetente incorreto",
            "invalidFrom": "Endereço do remetente inválido",
            "noConnection": "O app não está conectado",
            "expired": "Solicitação expirada",
            "invalidRequest": "Solicitação inválida",
            "failedToReport": "A transação foi enviada, mas o Tonhub não conseguiu avisar o app.",
            "failedToReportCanceled": "O Tonhub não conseguiu comunicar o resultado ao app."
        },
        "signatureRequest": {
            "title": "Assinatura solicitada",
            "subtitle": "Toque para ver a solicitação"
        },
        "staking": {
            "stakedUsde": "USDe em staking",
            "earnings": "Ganhos",
            "title": "Staking de Gram (antes TON)",
            "usdeTitle": "Staking de USDe",
            "balance": "Saldo em staking",
            "subtitle": {
                "join": "Ganhe até {{apy}}% com {{tokenName}}",
                "joined": "Ganhe até {{apy}}%",
                "rewards": "Juros Estimados",
                "apy": "APY do depósito: ~13,3",
                "devPromo": "Multiplique suas moedas de teste"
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
                "team": "Equipe",
                "teamDescription": "Para membros da equipe Ton Whales e os 15 membros mais bem classificados do Clube Whales",
                "joinClub": "Participar",
                "joinTeam": "Participar",
                "clubBanner": "Junte-se ao nosso Clube",
                "clubBannerLearnMore": "Saiba mais sobre nosso clube",
                "clubBannerDescription": "Para nossos membros do Clube Whales",
                "teamBanner": "Junte-se à nossa equipe",
                "teamBannerLearnMore": "Conheça nossa equipe",
                "teamBannerDescription": "Para a nossa equipe e os 15 membros mais bem classificados do Clube Whales",
                "epnPartners": "Parceiros ePN",
                "epnPartnersDescription": "Junte-se a mais de 200.000 webmasters",
                "moreAboutEPN": "Informações",
                "lockups": "Pool de Lockups",
                "lockupsDescription": "Permite aos detentores de grandes valores bloqueados em TON obter rendimentos adicionais",
                "tonkeeper": "Tonkeeper",
                "tonkeeperDescription": "Carteira para celular fácil de usar na rede TON",
                "liquid": "Staking líquido",
                "liquidDescription": "Envie GRAM para staking e receba tokens wsTON em troca",
                "rateTitle": "Taxa de câmbio",
                "liquidUsde": "Staking líquido de USDe",
                "liquidUsdeDescription": "Envie USDe para staking e receba tokens tsUSDe em troca",
                "ethenaPoints": "Obtenha mais recompensas",
                "ethenaPointsDescription": "Conclua a verificação para aumentar suas recompensas de staking"
            },
            "transfer": {
                "stakingWarning": "Você pode iniciar ou aumentar seu staking a qualquer momento, com o valor que desejar. Observe o valor mínimo: {{minAmount}}",
                "depositStakeTitle": "Staking",
                "depositStakeConfirmTitle": "Confirmar Staking",
                "withdrawStakeTitle": "Solicitação de saque",
                "withdrawStakeConfirmTitle": "Confirmar saque",
                "topUpTitle": "Depositar",
                "topUpConfirmTitle": "Confirmar Depósito",
                "notEnoughStaked": "Infelizmente, não tem moedas suficientes em staking",
                "confirmWithdraw": "Solicitar saque",
                "confirmWithdrawReady": "Sacar agora",
                "restrictedTitle": "Esta Pool de Staking é restrita",
                "restrictedMessage": "Se o endereço da sua carteira não estiver na lista de endereços autorizados, seus fundos não participarão do staking. Ficarão no saldo da pool à espera de um saque",
                "notEnoughCoinsFee": "Não há GRAM suficiente na sua carteira para pagar a taxa. Você precisa ter mais de {{amount}} GRAM no saldo principal, não no saldo em staking.",
                "notEnoughCoins": "O saldo da sua carteira não é suficiente para aumentar o saldo em staking",
                "ledgerSignText": "Staking: {{action}}"
            },
            "nextCycle": "Próximo ciclo",
            "cycleNote": "Todas as transações entram em vigor quando o ciclo termina",
            "cycleNoteWithdraw": "Sua solicitação será processada após o fim do ciclo. Será preciso confirmar o saque novamente.",
            "buttonTitle": "fazer stake",
            "balanceTitle": "Saldo em staking",
            "actions": {
                "deposit": "Depositar",
                "top_up": "Adicionar saldo",
                "withdraw": "Sacar",
                "calc": "Calcular",
                "swap": "Trocar instantaneamente"
            },
            "join": {
                "title": "Torne-se um validador TON",
                "message": "O staking beneficia todo o ecossistema TON. Você pode ajudar a proteger a rede e ganhar recompensas por isso",
                "buttonTitle": "Começar a ganhar",
                "moreAbout": "Mais sobre a Pool de Staking Ton Whales",
                "earn": "Ganhe até",
                "onYourTons": "sobre seus GRAM",
                "apy": "13,3%",
                "yearly": "APY",
                "cycle": "Receba recompensas por staking a cada 36h",
                "ownership": "Os GRAM que você coloca em staking continuam sendo seus",
                "withdraw": "Saque e deposite a qualquer momento",
                "successTitle": "Você colocou {{amount}} GRAM em staking",
                "successEtimation": "Seus ganhos anuais estimados são de {{amount}} GRAM (${{price}}).",
                "successNote": "Seu saldo de GRAM em staking será ativado no início do próximo ciclo."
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
                "pending": "Saque pendente",
                "ready": "Saque pronto",
                "withdrawNow": "Toque para sacar agora"
            },
            "depositStatus": {
                "pending": "Depósito pendente"
            },
            "withdraw": "Sacar",
            "sync": "Baixando dados de staking",
            "unstake": {
                "title": "Tem certeza de que deseja solicitar um saque?",
                "message": "Ao solicitar o saque, todos os depósitos pendentes também serão devolvidos."
            },
            "unstakeLiquid": {
                "title": "Saque seus wsTON",
                "message": "Você pode sacar os fundos assim que o ciclo terminar ou trocar wsTON por GRAM instantaneamente em "
            },
            "unstakeLiquidUsde": {
                "title": "Saque seus tsUSDe",
                "message": "Você pode sacar os fundos assim que o bloqueio terminar (7 dias após o primeiro pedido de saque) ou trocar tsUSDe por USDe na hora em "
            },
            "learnMore": "Informações",
            "moreInfo": "Mais informações",
            "calc": {
                "yearly": "Recompensas anuais",
                "monthly": "Recompensas mensais",
                "daily": "Recompensas diárias",
                "note": "Calculado incluindo todas as taxas",
                "text": "Calculadora de ganhos",
                "yearlyTopUp": "Lucro após o depósito",
                "yearlyTotal": "Recompensas totais em um ano",
                "yearlyCurrent": "Lucro atual (em um ano)",
                "topUpTitle": "Suas recompensas anuais",
                "goToTopUp": "Ir para o depósito"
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
                "withdrawFee": "Taxa de saque",
                "withdrawRequestFee": "Taxa de solicitação de saque",
                "withdrawCompleteFee": "Taxa de solicitação de conclusão do saque",
                "depositFeeDescription": "Taxa de depósito de GRAM. O valor não utilizado voltará para sua carteira.",
                "withdrawFeeDescription": "Valor em GRAM que você precisa transferir para cobrir as taxas do saque. O valor não utilizado será devolvido ao saldo da sua carteira",
                "withdrawCompleteDescription": "Valor em GRAM que você precisa transferir para cobrir as taxas necessárias para concluir o saque. O valor não utilizado será devolvido ao saldo da sua carteira",
                "blockchainFee": "Taxa da blockchain",
                "cooldownTitle": "Período simplificado",
                "cooldownActive": "Ativo",
                "cooldownInactive": "Inativo",
                "cooldownDescription": "Todas as transações têm efeito instantâneo durante este período",
                "cooldownAlert": "No início de cada ciclo de staking, o período simplificado fica ativo. Nesse período, os saques e depósitos são imediatos, sem precisar esperar o fim do ciclo. Não é preciso enviar uma segunda transação para sacar, o que reduz a taxa de saque pela metade. Você pode transferir fundos entre pools sem perder os ganhos do ciclo se o período simplificado estiver ativo nas duas pools",
                "lockedAlert": "Durante o ciclo de staking, os saques e depósitos ficam pendentes. Todas as transações entram em vigor no fim do ciclo"
            },
            "minAmountWarning": "O valor mínimo é de {{minAmount}} GRAM",
            "tryAgainLater": "Tente novamente mais tarde",
            "banner": {
                "estimatedEarnings": "Seus ganhos anuais estimados diminuirão em {{amount}} GRAM ({{price}})",
                "estimatedEarningsDev": "Seus ganhos anuais estimados diminuirão",
                "message": "Tem certeza de que deseja retirar seus fundos do staking?"
            },
            "activePools": "Pools ativas",
            "analytics": {
                "operations": "Operações",
                "operationsDescription": "Depósito e saque",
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
            "loadingLongerTitle": "Problemas de conexão",
            "loadingLonger": "Verifique sua conexão com a internet e recarregue a página. Se o problema persistir, fale com o suporte",
            "accounts": {
                "title": "Gastos",
                "prepaidTitle": "Cartões pré-pagos",
                "account": "Conta",
                "basicAccount": "Conta de gastos",
                "proAccount": "Conta pro",
                "noCards": "Sem cartões",
                "prepaidCard": "Cartão pré-pago Tonhub *{{lastFourDigits}}",
                "prepaidCardDescription": "Cartão recarregável para uso diário",
                "hiddenCards": "Cartões ocultos",
                "hiddenAccounts": "Contas ocultas",
                "primaryName": "Conta principal",
                "paymentName": "Conta de gastos {{accountIndex}}",
                "vestingName": "Conta fiduciária {{accountIndex}}",
                "vestingPrimaryName": "Conta fiduciária",
                "topUp": "Adicionar saldo à conta",
                "addNew": "Adicionar conta",
                "network": "Rede {{networkName}}"
            },
            "physicalCard": {
                "supportMessage": "Olá, tenho uma pergunta sobre a entrega do meu cartão físico Holders."
            },
            "pageTitles": {
                "general": "Cartões Tonhub",
                "card": "Cartão Tonhub",
                "cardDetails": "Detalhes do Cartão",
                "cardCredentials": "Detalhes do Cartão",
                "cardLimits": "Limites do Cartão {{cardNumber}}",
                "cardLimitsDefault": "Limites do Cartão",
                "cardDeposit": "Adicionar GRAM",
                "transfer": "Transferência",
                "cardSmartContract": "Contrato Inteligente do Cartão",
                "setUpCard": "Configurar o cartão",
                "pin": "Alterar PIN"
            },
            "card": {
                "card": "Cartão",
                "cards": "Cartões Holders",
                "title": "Cartão Tonhub {{cardNumber}}",
                "defaultSubtitle": "Pague com cartão em USDT ou GRAM em qualquer lugar",
                "defaultTitle": "Cartão Tonhub",
                "eurSubtitle": "Tonhub EUR",
                "type": {
                    "physical": "Cartão Físico",
                    "virtual": "Virtual"
                },
                "notifications": {
                    "type": {
                        "card_ready": "Cartão ativado",
                        "deposit": "Recarga do cartão",
                        "charge": "Pagamento",
                        "charge_failed": "Pagamento",
                        "limits_change": {
                            "pending": "Alterando limites",
                            "completed": "Limites alterados"
                        },
                        "card_withdraw": "Transferência para carteira",
                        "contract_closed": "Contrato encerrado",
                        "card_block": "Cartão bloqueado",
                        "card_freeze": "Cartão congelado",
                        "card_unfreeze": "Cartão descongelado",
                        "card_paid": "Emissão de cartão bancário"
                    },
                    "category": {
                        "deposit": "Recarga",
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
                "title": "Tem certeza de que deseja fechar esta tela?",
                "message": "Todas as suas alterações serão descartadas"
            },
            "enroll": {
                "poweredBy": "Baseado em TON, com tecnologia da Holders",
                "description_1": "Só você gerencia o contrato inteligente",
                "description_2": "Só você tem acesso aos seus fundos",
                "description_3": "O dinheiro é realmente seu",
                "moreInfo": "Mais sobre a Holders",
                "buttonSub": "KYC e emissão do cartão levam ~5 min",
                "failed": {
                    "title": "Falha na autorização",
                    "noAppData": "Sem dados do app",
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
                "title": "Nova solicitação de pagamento",
                "accept": "Aceitar",
                "decline": "Recusar",
                "expired": "Expirado"
            },
            "banner": {
                "fewMore": "Apenas mais alguns passos",
                "ready": "Verificação concluída! Seu cartão está pronto!",
                "readyAction": "Obtenha agora",
                "emailAction": "Verifique seu e-mail",
                "kycAction": "Verifique sua identidade",
                "failedAction": "Verificação falhou",
                "dogsTitle": "DOGS agora suportado",
                "dogsSubtitle": "Recarregue seu cartão facilmente com DOGS"
            },
            "dogsbanner": {
                "subtitle": "Personalize seu cartão com DOGS e pague no mundo todo com recursos extras.",
                "action": "Personalizar seu cartão"
            },
            "transaction": {
                "type": {
                    "cardReady": "Cartão ativado",
                    "accountReady": "Conta ativada",
                    "deposit": "Recarga da conta",
                    "prepaidTopUp": "Recarga do cartão pré-pago",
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
                    "generic": "Parece haver um problema. Tente novamente. Se o erro persistir, fale com o suporte",
                    "fraud_or_ban": "Parece haver um problema. Tente novamente. Se o erro persistir, fale com o suporte",
                    "not_able_to_trace_back_to_original_transaction": "Parece haver um problema. Tente novamente. Se o erro persistir, fale com o suporte",
                    "do_not_honour": "Não é possível realizar a operação neste estabelecimento",
                    "card_not_effective": "A transação foi recusada porque seu cartão está bloqueado. Para continuar, desbloqueie o cartão no app ou fale com o suporte",
                    "expired_card": "Seu cartão venceu. Solicite outro pelo app",
                    "incorrect_pin": "Parece haver um problema com seu PIN. Verifique os dados e tente novamente. Se o problema persistir, fale com o suporte",
                    "cvc2_or_cvv2_incorrect": "O CVV não está correto. Por favor, verifique o código de três dígitos na parte de trás do seu cartão e tente novamente",
                    "incorrect_expiry_date": "A data de validade que você digitou está incorreta. Confira a data no cartão ou no app e tente novamente",
                    "invalid_card_number": "O número do cartão que você digitou está incorreto. Confira o número no cartão ou no app e tente novamente",
                    "blocked_merchant_country_code": "Seu cartão não pode ser utilizado para transações neste país",
                    "insufficient_funds": "Seu saldo é insuficiente para concluir esta transação. Adicione fundos à conta e tente novamente",
                    "exceeds_contactless_payments_daily_limit": "A transação foi recusada porque excede seu limite diário de gastos. Fale com o suporte ou tente novamente amanhã",
                    "exceeds_contactless_payments_monthly_limit": "A transação foi recusada porque excede seu limite mensal de gastos. Fale com o suporte ou tente novamente mais tarde",
                    "exceeds_contactless_payments_transaction_limit": "A transação foi recusada porque excede o valor máximo da transação. Fale com o suporte",
                    "exceeds_contactless_payments_weekly_limit": "A transação foi recusada porque excede seu limite semanal de gastos. Fale com o suporte ou tente novamente mais tarde",
                    "exceeds_daily_overall_limit": "A transação foi recusada porque excede seu limite diário de gastos no cartão. Fale com o suporte ou tente novamente amanhã",
                    "exceeds_internet_purchase_payments_daily_limit": "A transação foi recusada porque excede seu limite diário para transações na internet. Fale com o suporte ou tente novamente amanhã",
                    "exceeds_internet_purchase_payments_monthly_limit": "A transação foi recusada porque excede seu limite mensal para transações na internet. Fale com o suporte ou tente novamente mais tarde",
                    "exceeds_internet_purchase_payments_transaction_limit": "A transação foi recusada porque excede o valor máximo da transação. Fale com o suporte",
                    "exceeds_internet_purchase_payments_weekly_limit": "A transação foi recusada porque excede seu limite semanal para transações na internet. Fale com o suporte ou tente novamente mais tarde",
                    "exceeds_monthly_overall_limit": "A transação foi recusada porque excede seu limite mensal de gastos no cartão. Fale com o suporte ou tente novamente mais tarde",
                    "exceeds_purchases_daily_limit": "A transação foi recusada porque excede seu limite diário de gastos no cartão. Fale com o suporte ou tente novamente amanhã",
                    "exceeds_purchases_monthly_limit": "A transação foi recusada porque excede seu limite mensal de gastos no cartão. Fale com o suporte ou tente novamente mais tarde",
                    "exceeds_purchases_transaction_limit": "A transação foi recusada porque excede o valor máximo da transação. Fale com o suporte",
                    "exceeds_purchases_weekly_limit": "A transação foi recusada porque excede seu limite semanal de gastos no cartão. Fale com o suporte ou tente novamente mais tarde",
                    "exceeds_settlement_risk_limit": "A transação foi recusada porque excede o valor máximo por transação. Fale com o suporte.",
                    "exceeds_weekly_overall_limit": "A transação foi recusada porque excede seu limite semanal de gastos no cartão. Fale com o suporte ou tente novamente mais tarde",
                    "exceeds_withdrawal_amount_limit": "A transação foi recusada porque excede o limite de saque em dinheiro no cartão. Fale com o suporte",
                    "exceeds_withdrawal_maximum_limit": "A transação foi recusada porque excede o limite de saque em dinheiro no cartão. Fale com o suporte",
                    "exceeds_withdrawal_minimum_limit": "O valor da transação está incorreto",
                    "exceeds_withdrawals_daily_limit": "A transação foi recusada porque excede o limite diário de saque em dinheiro no cartão. Fale com o suporte ou tente amanhã",
                    "exceeds_withdrawals_monthly_limit": "A transação foi recusada porque excede o limite mensal de saque em dinheiro no cartão. Fale com o suporte ou tente mais tarde",
                    "exceeds_withdrawals_transaction_limit": "A transação foi recusada porque excede o limite de saque em dinheiro do cartão. Fale com o suporte ou tente amanhã.",
                    "exceeds_withdrawals_weekly_limit": "A transação foi recusada porque excede o limite semanal de saque em dinheiro no cartão. Fale com o suporte ou tente mais tarde",
                    "transaction_not_permitted_to_card_holder": "Esse tipo de transação não é aceito. Entre em contato com o estabelecimento",
                    "blocked_merchant_category_code": "Não é possível realizar a operação neste estabelecimento",
                    "blocked_merchant_id": "Não é possível realizar a operação neste estabelecimento",
                    "blocked_merchant_name": "Não é possível realizar a operação neste estabelecimento",
                    "blocked_terminal_id": "Parece haver um problema. Tente novamente. Se o erro persistir, fale com o suporte",
                    "no_card_record": "Parece haver um problema. Tente novamente. Se o erro persistir, fale com o suporte",
                    "suspected_fraud": "Parece haver um problema. Tente novamente. Se o erro persistir, fale com o suporte",
                    "token_not_effective": "Parece haver um problema. Tente novamente. Se o erro persistir, fale com o suporte",
                    "client_system_malfunction": "Parece haver um problema. Tente novamente. Se o erro persistir, fale com o suporte",
                    "system_malfunction": "Parece haver um problema. Tente novamente. Se o erro persistir, fale com o suporte",
                    "contactless_payments_switched_off": "A transação foi recusada porque os pagamentos por aproximação estão desativados no seu cartão. Fale com o suporte",
                    "internet_purchase_payments_switched_off": "A transação foi recusada porque as compras na internet estão atualmente desativadas no seu cartão. Fale com o suporte",
                    "withdrawals_switched_off": "A transação foi recusada porque os saques em dinheiro estão atualmente desativados no seu cartão. Fale com o suporte",
                    "purchases_switched_off": "A transação foi recusada porque as compras estão atualmente desativadas no seu cartão. Fale com o suporte",
                    "advice_acknowledged_no_financial_liability_accepted": "Não é possível realizar a operação neste estabelecimento",
                    "merchant_without_3ds": "Não é possível realizar a operação neste estabelecimento"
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
                    "transfers": "Saques",
                    "purchase": "Compra",
                    "cash": "Saques em dinheiro",
                    "other": "Outro",
                    "deposit": "Recargas"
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
                    "text": "A transação está sendo validada na blockchain. Isso pode levar alguns minutos"
                }
            },
            "noDirectDeposit": {
                "warningTitle": "Depósito direto não é suportado",
                "alertTitle": "Atualizamos o contrato",
                "alertDescription": "Crie uma nova conta e transfira todos os seus fundos e cartões para ela. A nova conta é mais segura e aceita depósitos diretos",
                "buttonTitle": "Criar uma nova conta"
            },
            "dogsInvite": {
                "title": "Comece a usar seu cartão DOGS",
                "subtitle": "Solicite seu cartão DOGS aqui e recarregue-o diretamente com DOGS. Configuração rápida e recarga fácil, tudo em um só lugar."
            }
        }
    },
    "welcome": {
        "title": "Tonhub",
        "titleDev": "Carteira Ton Sandbox",
        "subtitle": "Carteira TON simples e segura",
        "subtitleDev": "Carteira para desenvolvedores",
        "createWallet": "Obter uma nova carteira",
        "importWallet": "Já tenho uma",
        "slogan": "Este é o novo Tonhub",
        "sloganDev": "Este é o Ton Sandbox",
        "slide_1": {
            "title": "Protegida",
            "subtitle": "Contrato inteligente confiável, Touch ID ou Face ID com código de acesso e todas as transações em uma blockchain descentralizada"
        },
        "slide_2": {
            "title": "Com um incrível cartão cripto",
            "subtitle": "Peça seu cartão agora. Faça transferências internas e compras em minutos.\nTudo isso com o cartão exclusivo da Tonhub"
        },
        "slide_3": {
            "title": "Rápida",
            "subtitle": "Graças à arquitetura única do TON, as transações acontecem em segundos"
        }
    },
    "legal": {
        "title": "Legal",
        "subtitle": "Li e aceito os seguintes documentos:",
        "create": "Criar um backup",
        "createSubtitle": "Mantenha sua frase de recuperação em segurança e não a compartilhe com ninguém. Se você perder o dispositivo, essa será a única forma de acessar sua carteira.",
        "privacyPolicy": "Política de Privacidade",
        "termsOfService": "Termos de Serviço"
    },
    "create": {
        "addNew": "Criar nova carteira",
        "inProgress": "Criando…",
        "backupTitle": "Sua frase de recuperação",
        "backupSubtitle": "Anote estas 24 palavras na mesma ordem e guarde-as em um lugar secreto",
        "okSaved": "Pronto, anotei",
        "copy": "Copiar para a área de transferência"
    },
    "import": {
        "title": "Digite a frase de recuperação",
        "subtitle": "Para recuperar o acesso à sua carteira, digite as 24 palavras secretas que você anotou ao criá-la",
        "fullSeedPlaceholder": "Digite as 24 palavras secretas",
        "fullSeedPaste": "Você também pode colar a frase de recuperação completa, com as palavras separadas por espaços"
    },
    "secure": {
        "title": "Proteja sua carteira",
        "titleUnprotected": "Seu dispositivo não está protegido",
        "subtitle": "Você pode usar a biometria para ajudar a garantir que só você autorize transferências.",
        "subtitleUnprotected": "Recomendamos fortemente que você ative o código de acesso no seu dispositivo para proteger seus ativos.",
        "subtitleNoBiometrics": "Recomendamos fortemente que você ative a biometria no seu dispositivo para proteger seus ativos. Ela ajuda a garantir que só você autorize transferências.",
        "messageNoBiometrics": "Recomendamos fortemente que você ative a biometria no seu dispositivo para proteger seus ativos.",
        "protectFaceID": "Ativar Face ID",
        "protectTouchID": "Ativar Touch ID",
        "protectBiometrics": "Ativar biometria",
        "protectPasscode": "Ativar o código de acesso do dispositivo",
        "upgradeTitle": "Atualização necessária",
        "upgradeMessage": "Permita que o app acesse as chaves da carteira para fazer uma atualização. Nenhum valor será transferido durante a atualização. Verifique se você fez um backup das suas chaves.",
        "allowUpgrade": "Permitir atualização",
        "backup": "Fazer backup das palavras secretas",
        "onLaterTitle": "Configurar depois",
        "onLaterMessage": "Você pode configurar a proteção mais tarde em Configurações",
        "onLaterButton": "Configurar depois",
        "onBiometricsError": "Erro ao autenticar com biometria",
        "lockAppWithAuth": "Exigir autenticação ao entrar no app",
        "methodPasscode": "código de acesso",
        "passcodeSetupDescription": "O PIN ajuda a proteger sua carteira contra o acesso não autorizado"
    },
    "backup": {
        "title": "Sua frase de recuperação",
        "subtitle": "Anote estas 24 palavras na ordem indicada abaixo e guarde-as em um lugar secreto e seguro."
    },
    "backupIntro": {
        "title": "Faça backup da sua carteira",
        "subtitle": "Tem certeza de que guardou suas 24 palavras secretas?",
        "saved": "Sim, guardei",
        "goToBackup": "Não, ir para o backup"
    },
    "errors": {
        "incorrectWords": {
            "title": "Palavras incorretas",
            "message": "As palavras secretas que você digitou estão incorretas. Confira o que digitou e tente novamente."
        },
        "secureStorageError": {
            "title": "Erro de armazenamento seguro",
            "message": "Não foi possível salvar os dados."
        },
        "title": "Ooops",
        "invalidNumber": "Esse número não é válido. Confira o que digitou e tente de novo.",
        "codeTooManyAttempts": "Muitas tentativas. Tente novamente em 15 minutos.",
        "codeInvalid": "O código que você digitou é inválido. Confira o código e tente novamente.",
        "unknown": "Ops, ocorreu um erro desconhecido. Não sei o que aconteceu. Você pode tentar desligar e ligar de novo?"
    },
    "confirm": {
        "logout": {
            "title": "Tem certeza de que deseja desconectar sua carteira deste aplicativo e excluir todos os seus dados do aplicativo?",
            "selectedWalletMessage": "Só esta carteira será removida deste dispositivo. Antes de desconectá-la, confirme que você salvou a frase de recuperação dela.",
            "message": "Todas as contas serão removidas deste dispositivo. Antes de continuar, confira se fez uma cópia das suas 24 palavras secretas."
        },
        "changeCurrency": "Alterar moeda principal para {{currency}}"
    },
    "neocrypto": {
        "buttonTitle": "comprar",
        "alert": {
            "title": "Como funciona o checkout",
            "message": "Preencha os campos obrigatórios -> Escolha a criptomoeda e informe o endereço da carteira e o valor da compra -> Prossiga para o pagamento -> Insira os dados de cobrança corretamente. Nossos parceiros processam o pagamento com cartão de crédito com segurança -> Conclua a compra. Não é preciso ter uma conta!"
        },
        "title": "Compre GRAM com cartão de crédito em USD, EUR ou RUB",
        "description": "Será redirecionado para a Neocrypto. Os serviços de pagamento são prestados pela Neocrypto, uma plataforma independente que pertence a terceiros.\n\nLeia e aceite os Termos de Serviço da Neocrypto antes de usar o serviço",
        "doNotShow": "Não mostrar novamente para Neocrypto",
        "termsAndPrivacy": "Li os seguintes documentos e concordo com eles: ",
        "confirm": {
            "title": "Tem certeza de que deseja fechar este formulário?",
            "message": "Todas as suas alterações serão descartadas"
        }
    },
    "known": {
        "deposit": "Depositar",
        "depositOk": "Depósito aceito",
        "withdraw": "Solicitação de saque de {{coins}} GRAM",
        "withdrawAll": "Solicitar saque de todas as moedas",
        "withdrawLiquid": "Sacar",
        "withdrawCompleted": "Saque concluído",
        "withdrawRequested": "Saque solicitado",
        "upgrade": "Atualizar código para {{hash}}",
        "upgradeOk": "Atualização concluída",
        "cashback": "Tokenback",
        "tokenSent": "Token enviado",
        "tokenReceived": "Token recebido",
        "holders": {
            "topUpTitle": "Valor da recarga",
            "accountTopUp": "Recarga de {{amount}} GRAM",
            "accountJettonTopUp": "Recarga da conta",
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
        "connections": "Conexões"
    },
    "accounts": {
        "active": "Ativo",
        "noActive": "Sem contas ativas",
        "disabled": "Oculto",
        "alertActive": "Marcar {{symbol}} como ativo",
        "alertDisabled": "Marcar {{symbol}} como oculto",
        "description": "Para mostrar ou ocultar uma conta na tela inicial, mantenha pressionado o botão da conta nessa tela ou toque nele neste menu.",
        "noAccounts": "Ainda não tem contas"
    },
    "spamFilter": {
        "minAmount": "Valor mínimo de GRAM",
        "dontShowComments": "Não mostrar comentários em transações spam",
        "minAmountDescription": "As transações de valor inferior a {{amount}} GRAM serão automaticamente marcadas como spam",
        "applyConfig": "Aplicar as configurações selecionadas do filtro de spam",
        "denyList": "Filtro manual de spam",
        "denyListEmpty": "Sem endereços bloqueados",
        "unblockConfirm": "Desbloquear endereço",
        "blockConfirm": "Marcar endereço como spam",
        "description": "Para bloquear um endereço manualmente, abra o menu de uma transação ou de um endereço e selecione “Marcar endereço como spam”."
    },
    "security": {
        "title": "Segurança",
        "passcodeSettings": {
            "setupTitle": "Configurar PIN",
            "confirmTitle": "Confirmar PIN",
            "changeTitle": "Alterar PIN",
            "resetTitle": "Redefinir PIN",
            "resetDescription": "Se você esqueceu seu PIN, pode redefini-lo digitando as 24 palavras secretas que anotou ao criar a carteira.",
            "resetAction": "Redefinir",
            "error": "PIN incorreto",
            "tryAgain": "Tentar novamente",
            "success": "PIN configurado com sucesso",
            "enterNew": "Criar PIN",
            "confirmNew": "Confirmar novo PIN",
            "enterCurrent": "Digite seu PIN",
            "enterPrevious": "Digite o PIN atual",
            "enterNewDescription": "Definir um PIN adiciona uma camada de segurança ao uso do app",
            "changeLength": "Usar PIN de {{length}} dígitos",
            "forgotPasscode": "Esqueceu o PIN?",
            "logoutAndReset": "Sair e apagar todos os dados locais da carteira"
        },
        "auth": {
            "biometricsPermissionCheck": {
                "title": "Permissão necessária",
                "message": "Permita que o app acesse a biometria para autenticação",
                "openSettings": "Abrir configurações",
                "authenticate": "Autenticar com código de acesso"
            },
            "biometricsSetupAgain": {
                "title": "Nova biometria detectada",
                "message": "Configure a biometria novamente nas configurações de segurança",
                "setup": "Configurar",
                "authenticate": "Continuar com código de acesso"
            },
            "biometricsReenable": {
                "title": "Ativar a biometria novamente?",
                "message": "A biometria do dispositivo mudou. Por isso, a autenticação biométrica foi desativada. Você pode reativá-la agora.",
                "enable": "Ativar",
                "notNow": "Agora não"
            },
            "biometricsCooldown": {
                "title": "Tempo de espera biométrico",
                "message": "Tente novamente mais tarde ou bloqueie o dispositivo e desbloqueie-o com o código do aparelho para ativar a biometria"
            },
            "biometricsCorrupted": {
                "title": "Biometria indisponível e nenhum PIN definido",
                "message": "Antes de tocar em “Restaurar”, confirme que você tem suas 24 palavras secretas. Ao tocar em “Restaurar”, você sairá da conta e os dados locais da carteira serão apagados. Use essas palavras para restaurar sua carteira.",
                "messageLogout": "Ao tocar em “Sair”, todas as carteiras serão removidas deste dispositivo. Antes, confirme que você pode restaurá-las.",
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
        "posted": "Sua denúncia foi enviada",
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
        "postedDescription": "Sua avaliação será publicada após a moderação"
    },
    "deleteAccount": {
        "title": "Tem certeza de que deseja excluir a conta?",
        "action": "Excluir conta e todos os dados",
        "logOutAndDelete": "Sair e excluir todos os dados",
        "description": "Todos os dados e a carteira selecionada serão removidos deste dispositivo, e sua conta na blockchain será excluída.\nTransfira todas as suas moedas GRAM para outra carteira. Antes de continuar, confira se há mais de {{amount}} GRAM na conta para concluir a transação.",
        "complete": "Conta excluída com sucesso",
        "error": {
            "hasNfts": "Você tem NFTs na carteira. Para excluir a conta, envie-os para outra carteira.",
            "fetchingNfts": "Não foi possível verificar se há NFTs na carteira. Para excluir a conta, certifique-se de que não há nenhum NFT nela.",
            "hasUSDTBalanceTitle": "Você tem saldo em USDT na carteira",
            "hasUSDTBalanceMessage": "Para excluir a conta, envie seus USDT para outra carteira."
        },
        "confirm": {
            "selectedWalletTitle": "Excluir a carteira selecionada?",
            "selectedWalletMessage": "Apenas esta carteira será excluída do aplicativo. Todos os GRAM desta carteira serão transferidos para o endereço informado.\nConfira com atenção o endereço do destinatário antes de continuar. A taxa padrão da blockchain será cobrada por esta transação.",
            "title": "Tem certeza de que deseja excluir sua conta e todos os dados deste aplicativo?",
            "message": "Sua conta e todos os dados serão excluídos deste aplicativo, e todas as suas moedas GRAM serão transferidas para o endereço de carteira informado.\nConfira com atenção o endereço do destinatário antes de continuar. A taxa padrão da blockchain será cobrada por esta transação."
        },
        "checkRecipient": "Verificar destinatário",
        "checkRecipientDescription": "Para desativar sua conta, transfira todos os fundos para outra carteira (endereço do destinatário). Confira o endereço com atenção antes de continuar"
    },
    "logout": {
        "title": "Tem certeza de que deseja sair de {{name}}?",
        "logoutDescription": "O acesso à carteira será desativado. Você guardou sua frase de recuperação?"
    },
    "contacts": {
        "title": "Contatos",
        "contact": "Contato",
        "unknown": "Desconhecido",
        "contacts": "Meus contatos",
        "name": "Nome",
        "lastName": "Sobrenome",
        "company": "Empresa",
        "add": "Adicionar contato",
        "edit": "Editar",
        "save": "Salvar",
        "notes": "Notas",
        "alert": {
            "name": "Nome incorreto",
            "nameDescription": "O nome do contato não pode estar vazio nem ter mais de 126 caracteres",
            "notes": "Campo incorreto",
            "notesDescription": "Os campos do contato não podem ter mais de 280 caracteres"
        },
        "delete": "Excluir contato",
        "empty": "Ainda não há contatos",
        "description": "Para adicionar um endereço aos seus contatos, pressione e segure uma transação ou um endereço, use o botão “Adicionar contato” quando disponível ou escolha um endereço nas transações recentes abaixo.",
        "contactAddress": "Endereço do contato",
        "search": "Nome ou endereço da carteira",
        "new": "Novo contato"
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
        "addressShare": "Compartilhar endereço",
        "addressContact": "Adicionar endereço aos contatos",
        "addressContactEdit": "Editar contato",
        "addressMarkSpam": "Marcar endereço como spam",
        "viewInExplorer": "Ver no explorador",
        "txShare": "Compartilhar transação",
        "txRepeat": "Repetir transação",
        "view": "Ver no Tonviewer",
        "share": {
            "address": "Endereço TON",
            "transaction": "Transação TON"
        }
    },
    "hardwareWallet": {
        "ledger": "Ledger",
        "title": "Conectar Ledger",
        "description": "Sua carteira física Ledger",
        "installationIOS": "Desbloqueie o Ledger, conecte-o ao celular por Bluetooth e permita o acesso ao Tonhub.",
        "installationAndroid": "Desbloqueie o Ledger, conecte-o ao celular por Bluetooth ou cabo USB e permita o acesso ao Tonhub.",
        "installationGuide": "Guia de conexão do Ledger à rede TON",
        "connectionDescriptionAndroid": "Conecte seu Ledger por USB ou Bluetooth",
        "connectionDescriptionIOS": "Conecte seu Ledger por Bluetooth",
        "connectionHIDDescription_1": "1. Ligue seu Ledger e desbloqueie-o",
        "connectionHIDDescription_2": "2. Toque em \"Continuar\"",
        "openTheAppDescription": "Abra o app TON no seu Ledger",
        "unlockLedgerDescription": "Desbloqueie seu Ledger",
        "chooseAccountDescription": "Selecione a conta que deseja usar",
        "bluetoothScanDescription_1": "1. Ligue seu Ledger e desbloqueie-o",
        "bluetoothScanDescription_2": "2. Certifique-se de que o Bluetooth está ativado",
        "bluetoothScanDescription_3": "3. Toque em “Procurar” para buscar dispositivos disponíveis e selecione o Ledger Nano X correto",
        "bluetoothScanDescription_3_and": "3. Toque em “Procurar” para buscar dispositivos disponíveis. Precisaremos de acesso à localização do dispositivo e de permissão para procurar dispositivos próximos",
        "bluetoothScanDescription_4_and": "4. Em seguida, selecione o Ledger Nano X adequado",
        "openAppVerifyAddress": "Confira o endereço da conta selecionada. Quando solicitado, confirme o endereço no app TON do Ledger",
        "devices": "Seus dispositivos",
        "connection": "Conexão",
        "actions": {
            "connect": "Conectar Ledger",
            "selectAccount": "Selecionar conta",
            "account": "Conta #{{account}}",
            "loadAddress": "Verificar endereço",
            "connectHid": "Conectar Ledger por USB",
            "connectBluetooth": "Conectar Ledger por Bluetooth",
            "scanBluetooth": "Procurar novamente",
            "confirmOnLedger": "Verificar no Ledger",
            "sending": "Aguardando uma transação",
            "sent": "Transação enviada",
            "mainAddress": "Endereço principal",
            "givePermissions": "Dar permissões"
        },
        "confirm": {
            "add": "Tem certeza de que deseja adicionar este app?",
            "remove": "Tem certeza de que deseja remover este app?"
        },
        "errors": {
            "bleTitle": "Erro de Bluetooth",
            "noDevice": "Nenhum dispositivo encontrado",
            "appNotOpen": "O app TON não está aberto no Ledger",
            "openApp": "Abra o app TON no seu Ledger",
            "turnOnBluetooth": "Por favor, ative o Bluetooth e tente novamente",
            "lostConnection": "A conexão com o Ledger foi perdida",
            "transactionNotFound": "Transação não encontrada",
            "transactionRejected": "Transação rejeitada",
            "transferFailed": "Transferência falhou",
            "permissions": "Por favor, permita o acesso ao Bluetooth e à localização",
            "unknown": "Erro desconhecido",
            "reboot": "Por favor, reinicie seu dispositivo e tente novamente",
            "turnOnLocation": "Ative os serviços de localização e tente novamente. Eles são necessários para procurar dispositivos próximos",
            "locationServicesUnauthorized": "Serviços de localização não autorizados",
            "bluetoothScanFailed": "A pesquisa por Bluetooth falhou",
            "unsafeTransfer": "Permita a assinatura cega no aplicativo TON Ledger",
            "userCanceled": "Rejeitado no Ledger",
            "updateApp": "Atualize o app TON para a versão mais recente no Ledger Live",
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
            "failedMessage": "Reconecte o Ledger e tente novamente",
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
            "queryApi": "API de consultas"
        },
        "logs": {
            "empty": "Não há erros para enviar",
            "result": "Enviados: {{sent}}, falhas: {{failed}}",
            "confirmClear": "Tem certeza de que deseja excluir todos os erros salvos?",
            "clear": "Apagar todos os erros",
            "cleared": "Todos os erros foram apagados",
            "title": "Registro de erros",
            "stored": "Erros salvos",
            "sending": "Enviando… ({{sent}}/{{total}})",
            "sendAll": "Enviar todos os erros",
            "refresh": "Atualizar",
            "recent": "Erros recentes"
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
            "noKeys": "Sem chaves"
        },
        "unavailable": "Indisponível",
        "available": "Disponível",
        "copyPrivateKeyTitle": "Copiar chave privada para a área de transferência",
        "copyPrivateKeyWarning": "Atenção! Copiar a chave privada para a área de transferência não é seguro. Prossiga por sua conta e risco. Use esta função apenas para exportar para a carteira Phantom.",
        "copySolanaKey": "Copiar chave privada da Solana",
        "clearCache": "Limpar o cache e redefinir",
        "storageStatus": "Estado do armazenamento",
        "screenProtector": "Proteção de tela",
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
            "resetTo": "Restaurar {{endpoint}}?",
            "flag": "Sinalizador: {{key}}",
            "restart": "Reinicie o app para aplicar a alteração.",
            "reset": "Restaurar",
            "defaultValue": "{{value}} (padrão)",
            "prompt": "Padrão: {{endpoint}}. Deixe o campo em branco para restaurar o valor padrão."
        },
        "ledger": {
            "notConnected": "Sem conexão",
            "title": "Assinar dados do app com Ledger",
            "dataCell": "Célula de dados (Base64)",
            "extCell": "Célula de extensão (Base64)",
            "request": "Solicitar",
            "signature": "Assinatura",
            "cell": "Célula",
            "timestamp": "Marca temporal"
        },
        "pgp": {
            "noWallet": "Nenhuma carteira selecionada",
            "enterKey": "Digite a chave pública PGP do destinatário",
            "invalidKey": "Formato de chave pública PGP inválido",
            "encrypted": "Criptografia concluída",
            "encryptFailed": "Não foi possível criptografar a carteira",
            "exportTitle": "Exportar com PGP",
            "exportHint": "Criptografe a frase de recuperação da carteira atual com PGP. Digite a chave pública do destinatário para criar um backup criptografado.",
            "wallet": "Carteira para exportar",
            "recipientKey": "Chave pública PGP do destinatário",
            "encrypting": "Criptografando…",
            "encrypt": "🔐 Criptografar",
            "message": "Mensagem criptografada",
            "sendHint": "Toque para copiar. Envie a mensagem criptografada ao destinatário.",
            "loadFailed": "Não foi possível carregar o par de chaves PGP",
            "created": "Par de chaves PGP criado",
            "createFailed": "Não foi possível criar o par de chaves PGP",
            "paste": "Cole a mensagem criptografada",
            "missingKeys": "Não há nenhum par de chaves. Carregue ou crie um.",
            "invalidMessage": "Formato de mensagem criptografada com PGP inválido",
            "walletMissing": "Nenhuma carteira encontrada nos dados descriptografados",
            "invalidPhrase": "Frase de recuperação inválida nos dados criptografados",
            "alreadyExists": "As duas versões da carteira já existem",
            "imported": "Carteira «{{name}}» importada com sucesso",
            "decryptFailed": "Não foi possível descriptografar a mensagem. Verifique se ela foi criptografada com sua chave pública.",
            "importTitle": "Importar com PGP",
            "importHint": "Importe uma carteira de um backup criptografado com PGP. Compartilhe sua chave pública com o remetente e cole a mensagem criptografada abaixo.",
            "publicKey": "Sua chave pública",
            "noKeypair": "Você ainda não tem um par de chaves PGP. Crie um para receber backups criptografados da carteira.",
            "creating": "Criando…",
            "create": "🔐 Criar par de chaves PGP",
            "unlockHint": "Seu par de chaves PGP está salvo em segurança. Desbloqueie-o para ver a chave pública.",
            "unlock": "🔓 Desbloquear chaves PGP",
            "share": "Compartilhe esta chave com o remetente para que ele possa criptografar o backup para você.",
            "copyPublic": "📋 Copiar chave pública",
            "pasteHint": "Cole a mensagem criptografada que recebeu.",
            "importing": "Importando…",
            "importWallet": "📥 Importar carteira",
            "complete": "✅ Importação concluída"
        },
        "switchNetwork": "Rede",
        "switchNetworkAlertTitle": "Mudando para a rede {{network}}",
        "switchNetworkAlertMessage": "Tem certeza de que deseja mudar de rede?",
        "switchNetworkAlertAction": "Mudar",
        "copySeed": "Copiar frase de recuperação",
        "copySeedAlertTitle": "Copiar a frase de recuperação de 24 palavras para a área de transferência",
        "copySeedAlertMessage": "AVISO! Não é seguro copiar a frase de recuperação de 24 palavras para a área de transferência. Prossiga por sua conta e risco.",
        "copySeedAlertAction": "Copiar",
        "holdersOfflineApp": "App Holders offline"
    },
    "wallets": {
        "choose_versions": "Escolha carteiras para adicionar",
        "noVersionTitle": "Selecione uma versão",
        "noVersionDescription": "Nenhuma versão de carteira selecionada",
        "switchToAlertTitle": "Mudando para {{wallet}}",
        "switchToAlertMessage": "Tem certeza de que deseja mudar de carteira?",
        "switchToAlertAction": "Mudar",
        "addNewTitle": "Adicionar carteira",
        "addNewAlertTitle": "Adicionando nova carteira",
        "addNewAlertMessage": "Tem certeza de que deseja adicionar uma nova carteira?",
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
        "checkInternetAndReload": "Verifique sua conexão com a internet e tente recarregar a página",
        "contactSupportOrTryToReload": "Fale com o suporte ou tente recarregar a página",
        "contactSupport": "Falar com o suporte"
    },
    "appAuth": {
        "description": "Para continuar o login no app"
    },
    "screenCapture": {
        "title": "Ótima captura de tela, mas fazer isso não é seguro",
        "description": "NÃO recomendamos manter cópias digitais sem criptografia da sua frase de recuperação. Isso inclui salvá-la no computador ou em uma conta online, ou fazer capturas de tela.",
        "action": "OK, assumo o risco"
    },
    "onboarding": {
        "avatar": "Aqui você pode mudar o avatar e o nome das suas carteiras",
        "wallet": "Aqui você pode adicionar uma nova carteira ou alternar entre suas carteiras",
        "price": "Aqui você pode mudar sua moeda principal"
    },
    "newAddressFormat": {
        "title": "Formato de endereço",
        "fragmentTitle": "Novo tipo de endereços",
        "learnMore": "Mais sobre novos endereços",
        "shortDescription": "A atualização do endereço tornará a blockchain TON ainda mais segura e estável. Todos os ativos enviados para seu endereço antigo continuarão a chegar à sua carteira.",
        "description_0_0": "Recentemente, a TON ",
        "description_0_link": "anunciou esta atualização",
        "description_0_1": " nos endereços e pediu que todas as carteiras passassem a aceitá-la.",
        "title_1": "Por quê?",
        "description_1": "A atualização permite aos desenvolvedores distinguir endereços de carteiras de endereços de contratos e evitar erros ao enviar transações.",
        "title_2": "O que precisa de fazer?",
        "description_2": "Toque no botão da tela anterior para permitir que todos os endereços do app sejam exibidos no novo formato. Você pode voltar ao formato anterior nas configurações.",
        "title_3": "O que acontece com o endereço antigo?",
        "description_3": "Todos os GRAM, tokens, NFT e outros ativos enviados para seu endereço antigo continuarão a chegar à sua carteira.",
        "description_4": "Detalhes técnicos da atualização podem ser encontrados em",
        "action": "Usar {{format}}",
        "oldAddress": "Endereço antigo",
        "newAddress": "Novo endereço",
        "bannerTitle": "Atualize seu endereço",
        "bannerDescription": "De EQ para UQ"
    },
    "changelly": {
        "title": "A Changelly é uma plataforma de troca instantânea de criptomoedas sem custódia",
        "description": "Você está prestes a usar um serviço da Changelly operado por uma entidade independente, sem vínculo com o Tonhub.\nPara continuar, aceite os Termos de Uso e a Política de Privacidade",
        "dontShowTitle": "Não mostrar novamente para Changelly",
        "bannerTitle": "Depósitos USDC",
        "bannerDescription": "Tron, Solana, Ethereum, Polygon disponíveis!",
        "tonhubBannerTitle": "Changelly no Tonhub!",
        "tonhubBannerDescription": "Deposite de outras blockchains",
        "minimumAmount": "Valor mínimo: {{amount}}",
        "maximumAmount": "Valor máximo: {{amount}}"
    },
    "order": {
        "enterAmount": "Digite o valor da transferência",
        "give": "Envia",
        "get": "Recebe",
        "exchangeRate": "Taxa de câmbio",
        "networkServiceFee": "Taxa de rede e serviço",
        "serviceFee": "Taxa de serviço",
        "poweredBy": "Desenvolvido por",
        "continue": "Continuar",
        "sendToDeposit": "Envie {{currency}} para o endereço de depósito",
        "waitingTransfer": "Aguardando a transferência…",
        "amount": "Valor",
        "address": "Endereço",
        "network": "Rede",
        "youSend": "Envia",
        "wallet": "Carteira",
        "youGet": "Recebe",
        "closeOrder": "Fechar pedido",
        "deposit": "Depósito",
        "underReview": "Em análise",
        "reviewDescription": "A Changelly está analisando sua transferência. Aguarde e não envie os fundos novamente.",
        "waitingForTransfer": "Aguardando a transferência",
        "chooseCrypto": "Escolher criptomoeda",
        "chooseAsset": "Escolha o ativo que pretende receber:",
        "orderCloseTitle": "Tem certeza de que deseja fechar este pedido?",
        "orderCloseDescription": "Ao fechar o pedido, todos os fundos já enviados ao endereço indicado serão perdidos para sempre e não poderão ser recuperados.\n\nSe tiver problemas ou dúvidas, fale com nossa equipe de suporte.",
        "orderCloseConfirm": "Sim, concordo em fechar o pedido",
        "contactSupport": "Falar com o suporte",
        "info": {
            "title": {
                "pending": "Depósito a caminho",
                "success": "Depósito bem-sucedido",
                "failure": "Falha no depósito"
            },
            "description": {
                "pending": "Pagamento recebido. A recarga levará de 5 minutos a 10 horas.",
                "success": "Criptomoedas na sua conta",
                "failure": "Falha no pagamento. Fale com o suporte."
            },
            "notifications": {
                "amountCopiedSuccess": "Valor copiado",
                "payAddressCopiedSuccess": "Endereço copiado com sucesso",
                "orderClosedSuccess": "Pedido fechado com sucesso"
            },
            "status": {
                "pending": "A caminho",
                "success": "Pagamento bem-sucedido",
                "failure": "Falha no pagamento"
            }
        }
    },
    "w5": {
        "banner": {
            "title": "Adicionar carteira W5",
            "description": "Enviar USDT sem pagar o gás em GRAM"
        },
        "update": {
            "title": "Atualizar carteira para W5",
            "subtitle_1": "Transferências de USDT sem pagar o gás em GRAM",
            "description_1": "Você não precisa mais de GRAM para enviar USDT. As taxas de transação podem ser pagas com o saldo dos seus tokens.",
            "subtitle_2": "Economize nas taxas",
            "description_2": "Com a W5, você pode fazer 60 vezes mais operações em uma única transação e economizar muito em taxas.",
            "subtitle_3": "Sua frase de recuperação não muda",
            "description_3": "As carteiras V4 e W5 usam a mesma frase de recuperação. Para mudar de versão a qualquer momento, selecione o endereço desejado na parte superior da tela inicial.",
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
            "getgems": "Getgems — mercado de NFT na TON"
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
        "share": "Compartilhar",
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
            "message": "Você está prestes a abrir um app da web de terceiros. Não nos responsabilizamos pelo conteúdo nem pela segurança dos apps de terceiros.",
            "action": "Abrir"
        }
    },
    "swap": {
        "title": "DeDust.io — AMM DEX na The Open Network",
        "description": "Você está prestes a usar um serviço da DeDust.io operado por uma entidade independente, sem vínculo com o Tonhub.\nPara continuar, aceite os Termos de Uso e a Política de Privacidade",
        "termsAndPrivacy": "Li os seguintes documentos e concordo com eles: ",
        "dontShowTitle": "Não mostrar novamente para DeDust.io"
    },
    "mandatoryAuth": {
        "title": "Verifique seu backup",
        "description": "Ative a verificação ao abrir a carteira. Isso ajuda a proteger os dados do seu cartão bancário.",
        "alert": "Anote as 24 palavras secretas da seção Segurança nas configurações da carteira. Isso ajudará você a recuperar o acesso se perder o celular ou esquecer o PIN.",
        "confirmDescription": "Anotei as 24 palavras secretas da minha carteira e guardei-as em um local seguro",
        "action": "Ativar",
        "settingsDescription": "Como o app exibe produtos bancários, é necessário solicitar autenticação. Os dados sensíveis ficarão ocultos até você ativar a autenticação"
    },
    "update": {
        "callToAction": "Atualizar Tonhub",
        "forceTitle": "Atualização necessária",
        "forceDescription": "Esta versão do Tonhub não é mais compatível. Atualize o app para continuar.",
        "forceSupport": "Falar com o suporte"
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
            "executeWithdrawal": "Executar saque",
            "cancelWithdrawal": "Cancelar saque",
            "allocateWithdrawals": "Alocar saques",
            "deleteCard": "Excluir cartão",
            "updateCardStateV2": "Atualizar estado do cartão",
            "createRoot": "Criar root",
            "issueCard": "Emitir cartão",
            "refund": "Reembolso",
            "syncCardBalance": "Sincronizar saldo do cartão",
            "updateCardState": "Atualizar estado do cartão",
            "withdrawFromTreasure": "Sacar da tesouraria",
            "addToWhitelist": "Adicionar à lista branca",
            "removeFromWhitelist": "Remover da lista branca",
            "resetWhitelist": "Redefinir lista branca",
            "changeController": "Alterar controlador",
            "changeGracefulPeriod": "Alterar período de carência",
            "assignNewTreasureAuthority": "Atribuir novo responsável pela tesouraria",
            "setSupportAuthority": "Definir responsável pelo suporte",
            "setWithdrawalConfig": "Definir configuração de saque",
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
        "title": "Alguém quer enviar fundos para você. Confirme se este é o seu endereço",
        "description": "Se o titular deste endereço usa o Tonhub, você pode pedir que ele confirme se o endereço está correto e pertence a ele",
        "request": "Solicitar confirmação",
        "confirmed": "Endereço confirmado!",
        "declined": "Solicitação recusada",
        "expired": "Solicitação expirada",
        "pending": "Aguardando confirmação…"
    },
    "aiChat": {
        "title": "Assistente IA",
        "sessionId": "Sessão",
        "connecting": "Conectando…",
        "noConnection": "Sem conexão",
        "welcomeTitle": "Bem-vindo ao chat IA!",
        "welcomeSubtitle": "Pergunte sobre suas despesas ou peça conselhos",
        "placeholder": "Escreva uma mensagem...",
        "characterCount": "{{count}}/1000",
        "recoveringRequest": "Recuperando solicitação…",
        "clearHistory": "Limpar histórico",
        "reconnect": "Reconectar",
        "messageTooLong": "Mensagem muito longa. Máximo de 1000 caracteres permitidos.",
        "notConnected": "Sem conexão com o servidor de chat",
        "loadingProfile": "Carregando perfil…",
        "profileNotAvailable": "Perfil indisponível. Verifique sua conta Holders.",
        "errors": {
            "certificateError": "Falha na validação do certificado. Verifique a configuração SSL do servidor.",
            "connectionError": "Erro de conexão WebSocket",
            "sessionNotFound": "Sessão não encontrada",
            "invalidUserId": "Formato de ID de usuário inválido"
        },
        "initMessage": {
            "holdersTx": "Diga-me mais sobre esta transação: {{tx}}"
        },
        "banner": {
            "title": "Finanças inteligentes",
            "description": "Maneiras mais inteligentes de entender seus gastos"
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
                "withdrawal": "Saque",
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
