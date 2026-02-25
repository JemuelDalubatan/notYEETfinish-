// Demo accounts database
const accounts = {
    '1234567890': {
        pin: '1234',
        name: 'John Doe',
        balance: 5000,
        transactions: []
    },
    '9876543210': {
        pin: '5678',
        name: 'Jane Smith',
        balance: 10000,
        transactions: []
    }
};

let currentAccount = null;
let sessionTimeout = null;
let aiEnabled = true;
let displayCurrency = 'USD'; // Default display currency
let currentClientLanguage = 'en';

// Client translations
const clientTranslations = {
    en: {
        // Main Menu
        welcome: 'Welcome',
        account: 'Account',
        availableBalance: 'Available Balance',
        virtualWithdrawal: 'Virtual Withdrawal',
        virtualDeposit: 'Virtual Deposit',
        transfer: 'Transfer',
        history: 'History',
        currencyExchange: 'Currency Exchange',
        changePin: 'Change PIN',
        logout: 'Logout',
        
        // Welcome Screen
        welcomeTitle: 'Welcome to SecureBank Virtual ATM',
        welcomeSubtitle: 'Virtual ATM Simulator',
        welcomeDescription: 'Experience modern banking with AI-powered security and virtual transactions',
        aiPoweredBanking: 'AI-Powered Banking',
        virtualTransactions: 'Virtual Transactions',
        virtualTransactionsDesc: 'Practice banking operations in a safe, simulated environment',
        aiSecurity: 'AI Security',
        aiSecurityDesc: 'Advanced behavioral analysis and fraud detection',
        currencyExchangeFeature: 'Currency Exchange',
        currencyExchangeDesc: 'Real-time exchange rates with AI market insights',
        financialInsights: 'Financial Insights',
        financialInsightsDesc: 'Personalized recommendations powered by AI',
        importantNotice: 'Important Notice',
        termsAndConditions: 'Terms and Conditions',
        educationalPurpose: 'Educational Purpose',
        educationalPurposeDesc: 'This is a demonstration ATM for learning purposes only',
        virtualCurrency: 'Virtual Currency',
        virtualCurrencyDesc: 'All transactions use simulated money - no real funds involved',
        noRealBanking: 'No Real Banking',
        noRealBankingDesc: 'This is not connected to any real bank or financial institution',
        dataStorage: 'Data Storage',
        dataStorageDesc: 'All data is stored locally in your browser',
        aiFeatures: 'AI Features',
        aiFeaturesDesc: 'AI security and insights are simulated for demonstration',
        demoAccounts: 'Demo Accounts',
        demoAccountsDesc: 'Use provided demo accounts to explore features',
        disclaimer: 'Disclaimer',
        disclaimerText: 'By proceeding, you acknowledge this is a virtual simulation for educational purposes only',
        acceptTermsLabel: 'I accept the terms and conditions',
        continueToATM: 'Continue to ATM',
        
        // Login Screen
        accountNumber: 'Account Number',
        accountNumberPlaceholder: 'Enter account number',
        pin: 'PIN',
        pinPlaceholder: 'Enter 4-digit PIN',
        loginButton: 'Login',
        demoAccountsTitle: 'Demo Accounts Available',
        viewIntroTerms: 'View Introduction & Terms',
        
        // Withdraw Screen
        virtualWithdrawalTitle: 'Virtual Withdrawal',
        withdrawInfoBanner: 'Select currency and amount to withdraw',
        withdrawalCurrency: 'Withdrawal Currency',
        customAmount: 'Custom Amount',
        processWithdrawal: 'Process Virtual Withdrawal',
        cancel: 'Cancel',
        
        // Deposit Screen
        virtualDepositTitle: 'Virtual Deposit',
        depositInfoBanner: 'Select currency and amount to deposit',
        depositCurrency: 'Deposit Currency',
        enterAmount: 'Enter Amount',
        processDeposit: 'Process Virtual Deposit',
        
        // Transfer Screen
        transferMoney: 'Transfer Money',
        toAccountNumber: 'To Account Number',
        toAccountPlaceholder: 'Enter recipient account',
        amount: 'Amount',
        amountPlaceholder: 'Enter amount',
        transferButton: 'Transfer',
        
        // History Screen
        transactionHistory: 'Transaction History',
        noTransactionsYet: 'No transactions yet',
        downloadReceipt: 'Download Receipt',
        back: 'Back',
        aiVerified: 'AI Verified',
        monitored: 'Monitored',
        flagged: 'Flagged',
        balance: 'Balance',
        
        // Currency Screen
        currencyExchangeMarket: 'Currency Exchange Market',
        marketNews: 'Live Market News',
        currencyConverter: 'Currency Converter',
        fromCurrency: 'From Currency',
        toCurrency: 'To Currency',
        convertButton: 'Convert',
        topMovers: 'Top Currency Movers',
        marketSentiment: 'Market Sentiment',
        rising: 'Rising',
        falling: 'Falling',
        avgChange: 'Avg Change',
        conversionResult: 'Conversion Result',
        aiRecommendation: 'AI Recommendation',
        potentialSavings: 'Potential savings',
        
        // PIN Change Screen
        changePinTitle: 'Change PIN',
        currentPin: 'Current PIN',
        currentPinPlaceholder: 'Enter current PIN',
        newPin: 'New PIN',
        newPinPlaceholder: 'Enter new 4-digit PIN',
        confirmNewPin: 'Confirm New PIN',
        confirmPinPlaceholder: 'Re-enter new PIN',
        changePinButton: 'Change PIN',
        
        // Notification Messages
        loginSuccess: '✅ Login successful! AI Security Active',
        logoutSuccess: 'Logged out successfully - Security session cleared',
        insufficientFunds: 'Insufficient funds!',
        transactionSuccess: '✅ Transaction completed successfully',
        invalidAmount: 'Please enter a valid amount',
        invalidAccount: 'Invalid account number',
        pinChanged: 'PIN changed successfully!',
        languageChanged: 'Language changed successfully',
        pleaseEnterValid: 'Please enter a valid amount',
        maximumWithdrawal: 'Maximum withdrawal is $1,000 USD equivalent',
        maximumDeposit: 'Maximum deposit is $10,000 USD equivalent',
        cannotTransferSame: 'Cannot transfer to same account',
        pleaseEnterAccountAndAmount: 'Please enter account number and amount',
        pleaseFillAllFields: 'Please fill all fields',
        currentPinIncorrect: 'Current PIN is incorrect',
        pinMust4Digits: 'PIN must be 4 digits',
        pinsDoNotMatch: 'New PINs do not match',
        pleaseAcceptTerms: 'Please accept the terms and conditions to continue',
        welcomeToATM: 'Welcome to SecureBank Virtual ATM! 🏦',
        receiptDownloaded: 'Receipt downloaded successfully!',
        currencyConverted: '✅ Currency converted successfully',
        pleaseSelectDifferent: 'Please select different currencies',
        loadingRates: 'Loading exchange rates... Please wait',
        conversionFailed: 'Conversion failed. Rates not available for selected currencies.',
        pleaseEnterAccountAndPin: 'Please enter account number and PIN',
        invalidAccountOrPin: 'Invalid account number or PIN',
        
        // Confirmation Dialog Messages
        withdrawConfirm: 'Withdraw',
        depositConfirm: 'Deposit',
        transferConfirm: 'Digital Transfer Confirmation',
        proceedAnyway: 'Proceed anyway?',
        cancelTransaction: 'Cancel',
        
        // Dynamic Message Templates
        withdrawProcessed: 'Virtual withdrawal processed',
        depositProcessed: 'Virtual deposit processed',
        transferCompleted: 'Digital transfer completed',
        amountLabel: 'Amount',
        deductedLabel: 'Deducted',
        addedLabel: 'Added',
        equivalentLabel: 'Equivalent',
        rateLabel: 'Rate',
        balanceUpdated: 'Your digital balance has been updated',
        youWillWithdraw: 'You will withdraw',
        willBeDeducted: 'will be deducted',
        youWillDeposit: 'You will deposit',
        willBeAdded: 'will be added',
        fromLabel: 'From',
        toLabel: 'To',
        
        // Receipt Text
        receiptBankHeader: 'SecureBank ATM',
        receiptVirtualPortal: 'Virtual ATM Web Portal',
        receiptDigitalSim: 'Digital Banking Simulation',
        receiptAccount: 'Account',
        receiptName: 'Name',
        receiptDate: 'Date',
        receiptCurrentBalance: 'Current Balance',
        receiptRecentTransactions: 'Recent Transactions',
        receiptNoTransactions: 'No transactions found',
        receiptID: 'Receipt ID',
        receiptGenerated: 'Generated',
        receiptThankYou: 'Thank you for using SecureBank Virtual ATM',
        receiptAIPowered: 'AI-Powered Digital Banking • Secure • Reliable',
        
        // AI and Security Messages
        aiFraudAlert: 'AI Fraud Alert',
        unusualPattern: 'Unusual transaction pattern detected',
        riskScore: 'Risk Score',
        securityAlert: 'Unusual Behavior Detected',
        suspiciousActivity: 'Suspicious Login Behavior',
        highRisk: 'HIGH RISK',
        mediumRisk: 'MEDIUM RISK',
        lowRisk: 'LOW RISK',
        pasteDetected: 'Paste behavior detected - Security risk identified',
        unusualBehavior: 'Unusual login behavior detected',
        liveExchangeRate: 'Live Exchange Rate'
    },
    es: {
        // Main Menu
        welcome: 'Bienvenido',
        account: 'Cuenta',
        availableBalance: 'Saldo Disponible',
        virtualWithdrawal: 'Retiro Virtual',
        virtualDeposit: 'Depósito Virtual',
        transfer: 'Transferir',
        history: 'Historial',
        currencyExchange: 'Cambio de Moneda',
        changePin: 'Cambiar PIN',
        logout: 'Cerrar Sesión',
        
        // Welcome Screen
        welcomeTitle: 'Bienvenido al Cajero Virtual de SecureBank',
        welcomeSubtitle: 'Simulador de Cajero Virtual',
        welcomeDescription: 'Experimente la banca moderna con seguridad impulsada por IA y transacciones virtuales',
        aiPoweredBanking: 'Banca Impulsada por IA',
        virtualTransactions: 'Transacciones Virtuales',
        virtualTransactionsDesc: 'Practique operaciones bancarias en un entorno seguro y simulado',
        aiSecurity: 'Seguridad IA',
        aiSecurityDesc: 'Análisis de comportamiento avanzado y detección de fraude',
        currencyExchangeFeature: 'Cambio de Moneda',
        currencyExchangeDesc: 'Tasas de cambio en tiempo real con información de mercado IA',
        financialInsights: 'Información Financiera',
        financialInsightsDesc: 'Recomendaciones personalizadas impulsadas por IA',
        importantNotice: 'Aviso Importante',
        termsAndConditions: 'Términos y Condiciones',
        educationalPurpose: 'Propósito Educativo',
        educationalPurposeDesc: 'Este es un cajero automático de demostración solo con fines de aprendizaje',
        virtualCurrency: 'Moneda Virtual',
        virtualCurrencyDesc: 'Todas las transacciones usan dinero simulado - no hay fondos reales involucrados',
        noRealBanking: 'Sin Banca Real',
        noRealBankingDesc: 'Esto no está conectado a ningún banco o institución financiera real',
        dataStorage: 'Almacenamiento de Datos',
        dataStorageDesc: 'Todos los datos se almacenan localmente en su navegador',
        aiFeatures: 'Características IA',
        aiFeaturesDesc: 'La seguridad e información IA son simuladas para demostración',
        demoAccounts: 'Cuentas de Demostración',
        demoAccountsDesc: 'Use las cuentas de demostración proporcionadas para explorar las características',
        disclaimer: 'Descargo de Responsabilidad',
        disclaimerText: 'Al continuar, usted reconoce que esto es una simulación virtual solo con fines educativos',
        acceptTermsLabel: 'Acepto los términos y condiciones',
        continueToATM: 'Continuar al Cajero',
        
        // Login Screen
        accountNumber: 'Número de Cuenta',
        accountNumberPlaceholder: 'Ingrese número de cuenta',
        pin: 'PIN',
        pinPlaceholder: 'Ingrese PIN de 4 dígitos',
        loginButton: 'Iniciar Sesión',
        demoAccountsTitle: 'Cuentas de Demostración Disponibles',
        viewIntroTerms: 'Ver Introducción y Términos',
        
        // Withdraw Screen
        virtualWithdrawalTitle: 'Retiro Virtual',
        withdrawInfoBanner: 'Seleccione moneda y monto a retirar',
        withdrawalCurrency: 'Moneda de Retiro',
        customAmount: 'Monto Personalizado',
        processWithdrawal: 'Procesar Retiro Virtual',
        cancel: 'Cancelar',
        
        // Deposit Screen
        virtualDepositTitle: 'Depósito Virtual',
        depositInfoBanner: 'Seleccione moneda y monto a depositar',
        depositCurrency: 'Moneda de Depósito',
        enterAmount: 'Ingrese Monto',
        processDeposit: 'Procesar Depósito Virtual',
        
        // Transfer Screen
        transferMoney: 'Transferir Dinero',
        toAccountNumber: 'A Número de Cuenta',
        toAccountPlaceholder: 'Ingrese cuenta del destinatario',
        amount: 'Monto',
        amountPlaceholder: 'Ingrese monto',
        transferButton: 'Transferir',
        
        // History Screen
        transactionHistory: 'Historial de Transacciones',
        noTransactionsYet: 'Aún no hay transacciones',
        downloadReceipt: 'Descargar Recibo',
        back: 'Volver',
        aiVerified: 'Verificado por IA',
        monitored: 'Monitoreado',
        flagged: 'Marcado',
        balance: 'Saldo',
        
        // Currency Screen
        currencyExchangeMarket: 'Mercado de Cambio de Moneda',
        marketNews: 'Noticias del Mercado en Vivo',
        currencyConverter: 'Convertidor de Moneda',
        fromCurrency: 'De Moneda',
        toCurrency: 'A Moneda',
        convertButton: 'Convertir',
        topMovers: 'Principales Movimientos de Moneda',
        marketSentiment: 'Sentimiento del Mercado',
        rising: 'Subiendo',
        falling: 'Bajando',
        avgChange: 'Cambio Promedio',
        conversionResult: 'Resultado de Conversión',
        aiRecommendation: 'Recomendación IA',
        potentialSavings: 'Ahorros potenciales',
        
        // PIN Change Screen
        changePinTitle: 'Cambiar PIN',
        currentPin: 'PIN Actual',
        currentPinPlaceholder: 'Ingrese PIN actual',
        newPin: 'Nuevo PIN',
        newPinPlaceholder: 'Ingrese nuevo PIN de 4 dígitos',
        confirmNewPin: 'Confirmar Nuevo PIN',
        confirmPinPlaceholder: 'Reingrese nuevo PIN',
        changePinButton: 'Cambiar PIN',
        
        // Notification Messages
        loginSuccess: '✅ ¡Inicio de sesión exitoso! Seguridad AI Activa',
        logoutSuccess: 'Sesión cerrada exitosamente - Sesión de seguridad borrada',
        insufficientFunds: '¡Fondos insuficientes!',
        transactionSuccess: '✅ Transacción completada exitosamente',
        invalidAmount: 'Por favor ingrese un monto válido',
        invalidAccount: 'Número de cuenta inválido',
        pinChanged: '¡PIN cambiado exitosamente!',
        languageChanged: 'Idioma cambiado exitosamente',
        pleaseEnterValid: 'Por favor ingrese un monto válido',
        maximumWithdrawal: 'El retiro máximo es $1,000 USD equivalente',
        maximumDeposit: 'El depósito máximo es $10,000 USD equivalente',
        cannotTransferSame: 'No se puede transferir a la misma cuenta',
        pleaseEnterAccountAndAmount: 'Por favor ingrese número de cuenta y monto',
        pleaseFillAllFields: 'Por favor complete todos los campos',
        currentPinIncorrect: 'El PIN actual es incorrecto',
        pinMust4Digits: 'El PIN debe tener 4 dígitos',
        pinsDoNotMatch: 'Los nuevos PINs no coinciden',
        pleaseAcceptTerms: 'Por favor acepte los términos y condiciones para continuar',
        welcomeToATM: '¡Bienvenido al Cajero Virtual de SecureBank! 🏦',
        receiptDownloaded: '¡Recibo descargado exitosamente!',
        currencyConverted: '✅ Moneda convertida exitosamente',
        pleaseSelectDifferent: 'Por favor seleccione monedas diferentes',
        loadingRates: 'Cargando tasas de cambio... Por favor espere',
        conversionFailed: 'Conversión fallida. Tasas no disponibles para las monedas seleccionadas.',
        pleaseEnterAccountAndPin: 'Por favor ingrese número de cuenta y PIN',
        invalidAccountOrPin: 'Número de cuenta o PIN inválido',
        
        // Confirmation Dialog Messages
        withdrawConfirm: 'Retirar',
        depositConfirm: 'Depositar',
        transferConfirm: 'Confirmación de Transferencia Digital',
        proceedAnyway: '¿Proceder de todos modos?',
        cancelTransaction: 'Cancelar',
        
        // Dynamic Message Templates
        withdrawProcessed: 'Retiro virtual procesado',
        depositProcessed: 'Depósito virtual procesado',
        transferCompleted: 'Transferencia digital completada',
        amountLabel: 'Monto',
        deductedLabel: 'Deducido',
        addedLabel: 'Agregado',
        equivalentLabel: 'Equivalente',
        rateLabel: 'Tasa',
        balanceUpdated: 'Su saldo digital ha sido actualizado',
        youWillWithdraw: 'Usted retirará',
        willBeDeducted: 'será deducido',
        youWillDeposit: 'Usted depositará',
        willBeAdded: 'será agregado',
        fromLabel: 'De',
        toLabel: 'Para',
        
        // Receipt Text
        receiptBankHeader: 'Cajero SecureBank',
        receiptVirtualPortal: 'Portal Web de Cajero Virtual',
        receiptDigitalSim: 'Simulación de Banca Digital',
        receiptAccount: 'Cuenta',
        receiptName: 'Nombre',
        receiptDate: 'Fecha',
        receiptCurrentBalance: 'Saldo Actual',
        receiptRecentTransactions: 'Transacciones Recientes',
        receiptNoTransactions: 'No se encontraron transacciones',
        receiptID: 'ID de Recibo',
        receiptGenerated: 'Generado',
        receiptThankYou: 'Gracias por usar el Cajero Virtual de SecureBank',
        receiptAIPowered: 'Banca Digital Impulsada por IA • Segura • Confiable',
        
        // AI and Security Messages
        aiFraudAlert: 'Alerta de Fraude IA',
        unusualPattern: 'Patrón de transacción inusual detectado',
        riskScore: 'Puntuación de Riesgo',
        securityAlert: 'Comportamiento Inusual Detectado',
        suspiciousActivity: 'Comportamiento de Inicio de Sesión Sospechoso',
        highRisk: 'RIESGO ALTO',
        mediumRisk: 'RIESGO MEDIO',
        lowRisk: 'RIESGO BAJO',
        pasteDetected: 'Comportamiento de pegado detectado - Riesgo de seguridad identificado',
        unusualBehavior: 'Comportamiento de inicio de sesión inusual detectado',
        liveExchangeRate: 'Tasa de Cambio en Vivo'
    },
    fr: {
        // Main Menu
        welcome: 'Bienvenue',
        account: 'Compte',
        availableBalance: 'Solde Disponible',
        virtualWithdrawal: 'Retrait Virtuel',
        virtualDeposit: 'Dépôt Virtuel',
        transfer: 'Transférer',
        history: 'Historique',
        currencyExchange: 'Change de Devises',
        changePin: 'Changer le PIN',
        logout: 'Déconnexion',
        
        // Welcome Screen
        welcomeTitle: 'Bienvenue au Guichet Virtuel SecureBank',
        welcomeSubtitle: 'Simulateur de Guichet Virtuel',
        welcomeDescription: 'Découvrez la banque moderne avec sécurité IA et transactions virtuelles',
        aiPoweredBanking: 'Banque Alimentée par IA',
        virtualTransactions: 'Transactions Virtuelles',
        virtualTransactionsDesc: 'Pratiquez les opérations bancaires dans un environnement sûr et simulé',
        aiSecurity: 'Sécurité IA',
        aiSecurityDesc: 'Analyse comportementale avancée et détection de fraude',
        currencyExchangeFeature: 'Change de Devises',
        currencyExchangeDesc: 'Taux de change en temps réel avec informations de marché IA',
        financialInsights: 'Informations Financières',
        financialInsightsDesc: 'Recommandations personnalisées alimentées par IA',
        importantNotice: 'Avis Important',
        termsAndConditions: 'Termes et Conditions',
        educationalPurpose: 'But Éducatif',
        educationalPurposeDesc: 'Ceci est un guichet de démonstration à des fins d\'apprentissage uniquement',
        virtualCurrency: 'Monnaie Virtuelle',
        virtualCurrencyDesc: 'Toutes les transactions utilisent de l\'argent simulé - aucun fonds réel impliqué',
        noRealBanking: 'Pas de Banque Réelle',
        noRealBankingDesc: 'Ceci n\'est connecté à aucune banque ou institution financière réelle',
        dataStorage: 'Stockage de Données',
        dataStorageDesc: 'Toutes les données sont stockées localement dans votre navigateur',
        aiFeatures: 'Fonctionnalités IA',
        aiFeaturesDesc: 'La sécurité et les informations IA sont simulées pour la démonstration',
        demoAccounts: 'Comptes de Démonstration',
        demoAccountsDesc: 'Utilisez les comptes de démonstration fournis pour explorer les fonctionnalités',
        disclaimer: 'Avertissement',
        disclaimerText: 'En continuant, vous reconnaissez qu\'il s\'agit d\'une simulation virtuelle à des fins éducatives uniquement',
        acceptTermsLabel: 'J\'accepte les termes et conditions',
        continueToATM: 'Continuer au Guichet',
        
        // Login Screen
        accountNumber: 'Numéro de Compte',
        accountNumberPlaceholder: 'Entrez le numéro de compte',
        pin: 'PIN',
        pinPlaceholder: 'Entrez le PIN à 4 chiffres',
        loginButton: 'Connexion',
        demoAccountsTitle: 'Comptes de Démonstration Disponibles',
        viewIntroTerms: 'Voir Introduction et Termes',
        
        // Withdraw Screen
        virtualWithdrawalTitle: 'Retrait Virtuel',
        withdrawInfoBanner: 'Sélectionnez la devise et le montant à retirer',
        withdrawalCurrency: 'Devise de Retrait',
        customAmount: 'Montant Personnalisé',
        processWithdrawal: 'Traiter le Retrait Virtuel',
        cancel: 'Annuler',
        
        // Deposit Screen
        virtualDepositTitle: 'Dépôt Virtuel',
        depositInfoBanner: 'Sélectionnez la devise et le montant à déposer',
        depositCurrency: 'Devise de Dépôt',
        enterAmount: 'Entrez le Montant',
        processDeposit: 'Traiter le Dépôt Virtuel',
        
        // Transfer Screen
        transferMoney: 'Transférer de l\'Argent',
        toAccountNumber: 'Vers Numéro de Compte',
        toAccountPlaceholder: 'Entrez le compte du destinataire',
        amount: 'Montant',
        amountPlaceholder: 'Entrez le montant',
        transferButton: 'Transférer',
        
        // History Screen
        transactionHistory: 'Historique des Transactions',
        noTransactionsYet: 'Pas encore de transactions',
        downloadReceipt: 'Télécharger le Reçu',
        back: 'Retour',
        aiVerified: 'Vérifié par IA',
        monitored: 'Surveillé',
        flagged: 'Signalé',
        balance: 'Solde',
        
        // Currency Screen
        currencyExchangeMarket: 'Marché des Changes',
        marketNews: 'Actualités du Marché en Direct',
        currencyConverter: 'Convertisseur de Devises',
        fromCurrency: 'De la Devise',
        toCurrency: 'Vers la Devise',
        convertButton: 'Convertir',
        topMovers: 'Principaux Mouvements de Devises',
        marketSentiment: 'Sentiment du Marché',
        rising: 'En Hausse',
        falling: 'En Baisse',
        avgChange: 'Changement Moyen',
        conversionResult: 'Résultat de Conversion',
        aiRecommendation: 'Recommandation IA',
        potentialSavings: 'Économies potentielles',
        
        // PIN Change Screen
        changePinTitle: 'Changer le PIN',
        currentPin: 'PIN Actuel',
        currentPinPlaceholder: 'Entrez le PIN actuel',
        newPin: 'Nouveau PIN',
        newPinPlaceholder: 'Entrez le nouveau PIN à 4 chiffres',
        confirmNewPin: 'Confirmer le Nouveau PIN',
        confirmPinPlaceholder: 'Réentrez le nouveau PIN',
        changePinButton: 'Changer le PIN',
        
        // Notification Messages
        loginSuccess: '✅ Connexion réussie! Sécurité AI Active',
        logoutSuccess: 'Déconnexion réussie - Session de sécurité effacée',
        insufficientFunds: 'Fonds insuffisants!',
        transactionSuccess: '✅ Transaction terminée avec succès',
        invalidAmount: 'Veuillez entrer un montant valide',
        invalidAccount: 'Numéro de compte invalide',
        pinChanged: 'PIN changé avec succès!',
        languageChanged: 'Langue changée avec succès',
        pleaseEnterValid: 'Veuillez entrer un montant valide',
        maximumWithdrawal: 'Le retrait maximum est de 1 000 $ USD équivalent',
        maximumDeposit: 'Le dépôt maximum est de 10 000 $ USD équivalent',
        cannotTransferSame: 'Impossible de transférer vers le même compte',
        pleaseEnterAccountAndAmount: 'Veuillez entrer le numéro de compte et le montant',
        pleaseFillAllFields: 'Veuillez remplir tous les champs',
        currentPinIncorrect: 'Le PIN actuel est incorrect',
        pinMust4Digits: 'Le PIN doit comporter 4 chiffres',
        pinsDoNotMatch: 'Les nouveaux PINs ne correspondent pas',
        pleaseAcceptTerms: 'Veuillez accepter les termes et conditions pour continuer',
        welcomeToATM: 'Bienvenue au Guichet Virtuel SecureBank! 🏦',
        receiptDownloaded: 'Reçu téléchargé avec succès!',
        currencyConverted: '✅ Devise convertie avec succès',
        pleaseSelectDifferent: 'Veuillez sélectionner des devises différentes',
        loadingRates: 'Chargement des taux de change... Veuillez patienter',
        conversionFailed: 'Échec de la conversion. Taux non disponibles pour les devises sélectionnées.',
        pleaseEnterAccountAndPin: 'Veuillez entrer le numéro de compte et le PIN',
        invalidAccountOrPin: 'Numéro de compte ou PIN invalide',
        
        // Confirmation Dialog Messages
        withdrawConfirm: 'Retirer',
        depositConfirm: 'Déposer',
        transferConfirm: 'Confirmation de Transfert Numérique',
        proceedAnyway: 'Continuer quand même?',
        cancelTransaction: 'Annuler',
        
        // Dynamic Message Templates
        withdrawProcessed: 'Retrait virtuel traité',
        depositProcessed: 'Dépôt virtuel traité',
        transferCompleted: 'Transfert numérique terminé',
        amountLabel: 'Montant',
        deductedLabel: 'Déduit',
        addedLabel: 'Ajouté',
        equivalentLabel: 'Équivalent',
        rateLabel: 'Taux',
        balanceUpdated: 'Votre solde numérique a été mis à jour',
        youWillWithdraw: 'Vous allez retirer',
        willBeDeducted: 'sera déduit',
        youWillDeposit: 'Vous allez déposer',
        willBeAdded: 'sera ajouté',
        fromLabel: 'De',
        toLabel: 'À',
        
        // Receipt Text
        receiptBankHeader: 'Guichet SecureBank',
        receiptVirtualPortal: 'Portail Web de Guichet Virtuel',
        receiptDigitalSim: 'Simulation de Banque Numérique',
        receiptAccount: 'Compte',
        receiptName: 'Nom',
        receiptDate: 'Date',
        receiptCurrentBalance: 'Solde Actuel',
        receiptRecentTransactions: 'Transactions Récentes',
        receiptNoTransactions: 'Aucune transaction trouvée',
        receiptID: 'ID de Reçu',
        receiptGenerated: 'Généré',
        receiptThankYou: 'Merci d\'utiliser le Guichet Virtuel SecureBank',
        receiptAIPowered: 'Banque Numérique Alimentée par IA • Sécurisée • Fiable',
        
        // AI and Security Messages
        aiFraudAlert: 'Alerte de Fraude IA',
        unusualPattern: 'Modèle de transaction inhabituel détecté',
        riskScore: 'Score de Risque',
        securityAlert: 'Comportement Inhabituel Détecté',
        suspiciousActivity: 'Comportement de Connexion Suspect',
        highRisk: 'RISQUE ÉLEVÉ',
        mediumRisk: 'RISQUE MOYEN',
        lowRisk: 'RISQUE FAIBLE',
        pasteDetected: 'Comportement de collage détecté - Risque de sécurité identifié',
        unusualBehavior: 'Comportement de connexion inhabituel détecté',
        liveExchangeRate: 'Taux de Change en Direct'
    },
    zh: {
        // Main Menu
        welcome: '欢迎',
        account: '账户',
        availableBalance: '可用余额',
        virtualWithdrawal: '虚拟取款',
        virtualDeposit: '虚拟存款',
        transfer: '转账',
        history: '历史记录',
        currencyExchange: '货币兑换',
        changePin: '更改PIN',
        logout: '登出',
        
        // Welcome Screen
        welcomeTitle: '欢迎使用SecureBank虚拟ATM',
        welcomeSubtitle: '虚拟ATM模拟器',
        welcomeDescription: '体验具有AI安全和虚拟交易的现代银行业务',
        aiPoweredBanking: 'AI驱动的银行业务',
        virtualTransactions: '虚拟交易',
        virtualTransactionsDesc: '在安全的模拟环境中练习银行操作',
        aiSecurity: 'AI安全',
        aiSecurityDesc: '先进的行为分析和欺诈检测',
        currencyExchangeFeature: '货币兑换',
        currencyExchangeDesc: '实时汇率与AI市场洞察',
        financialInsights: '财务洞察',
        financialInsightsDesc: 'AI驱动的个性化建议',
        importantNotice: '重要通知',
        termsAndConditions: '条款和条件',
        educationalPurpose: '教育目的',
        educationalPurposeDesc: '这是一个仅用于学习目的的演示ATM',
        virtualCurrency: '虚拟货币',
        virtualCurrencyDesc: '所有交易使用模拟货币 - 不涉及真实资金',
        noRealBanking: '非真实银行',
        noRealBankingDesc: '这不连接到任何真实的银行或金融机构',
        dataStorage: '数据存储',
        dataStorageDesc: '所有数据都存储在您的浏览器本地',
        aiFeatures: 'AI功能',
        aiFeaturesDesc: 'AI安全和洞察是为演示而模拟的',
        demoAccounts: '演示账户',
        demoAccountsDesc: '使用提供的演示账户探索功能',
        disclaimer: '免责声明',
        disclaimerText: '继续操作即表示您承认这仅是用于教育目的的虚拟模拟',
        acceptTermsLabel: '我接受条款和条件',
        continueToATM: '继续到ATM',
        
        // Login Screen
        accountNumber: '账号',
        accountNumberPlaceholder: '输入账号',
        pin: 'PIN码',
        pinPlaceholder: '输入4位PIN码',
        loginButton: '登录',
        demoAccountsTitle: '可用演示账户',
        viewIntroTerms: '查看介绍和条款',
        
        // Withdraw Screen
        virtualWithdrawalTitle: '虚拟取款',
        withdrawInfoBanner: '选择货币和取款金额',
        withdrawalCurrency: '取款货币',
        customAmount: '自定义金额',
        processWithdrawal: '处理虚拟取款',
        cancel: '取消',
        
        // Deposit Screen
        virtualDepositTitle: '虚拟存款',
        depositInfoBanner: '选择货币和存款金额',
        depositCurrency: '存款货币',
        enterAmount: '输入金额',
        processDeposit: '处理虚拟存款',
        
        // Transfer Screen
        transferMoney: '转账',
        toAccountNumber: '到账号',
        toAccountPlaceholder: '输入收款人账号',
        amount: '金额',
        amountPlaceholder: '输入金额',
        transferButton: '转账',
        
        // History Screen
        transactionHistory: '交易历史',
        noTransactionsYet: '暂无交易',
        downloadReceipt: '下载收据',
        back: '返回',
        aiVerified: 'AI已验证',
        monitored: '已监控',
        flagged: '已标记',
        balance: '余额',
        
        // Currency Screen
        currencyExchangeMarket: '货币兑换市场',
        marketNews: '实时市场新闻',
        currencyConverter: '货币转换器',
        fromCurrency: '从货币',
        toCurrency: '到货币',
        convertButton: '转换',
        topMovers: '主要货币变动',
        marketSentiment: '市场情绪',
        rising: '上涨',
        falling: '下跌',
        avgChange: '平均变化',
        conversionResult: '转换结果',
        aiRecommendation: 'AI建议',
        potentialSavings: '潜在节省',
        
        // PIN Change Screen
        changePinTitle: '更改PIN',
        currentPin: '当前PIN',
        currentPinPlaceholder: '输入当前PIN',
        newPin: '新PIN',
        newPinPlaceholder: '输入新的4位PIN',
        confirmNewPin: '确认新PIN',
        confirmPinPlaceholder: '重新输入新PIN',
        changePinButton: '更改PIN',
        
        // Notification Messages
        loginSuccess: '✅ 登录成功！AI安全已激活',
        logoutSuccess: '成功登出 - 安全会话已清除',
        insufficientFunds: '余额不足！',
        transactionSuccess: '✅ 交易成功完成',
        invalidAmount: '请输入有效金额',
        invalidAccount: '无效的账号',
        pinChanged: 'PIN更改成功！',
        languageChanged: '语言更改成功',
        pleaseEnterValid: '请输入有效金额',
        maximumWithdrawal: '最大取款金额为1,000美元等值',
        maximumDeposit: '最大存款金额为10,000美元等值',
        cannotTransferSame: '不能转账到同一账户',
        pleaseEnterAccountAndAmount: '请输入账号和金额',
        pleaseFillAllFields: '请填写所有字段',
        currentPinIncorrect: '当前PIN不正确',
        pinMust4Digits: 'PIN必须是4位数字',
        pinsDoNotMatch: '新PIN不匹配',
        pleaseAcceptTerms: '请接受条款和条件以继续',
        welcomeToATM: '欢迎使用SecureBank虚拟ATM！🏦',
        receiptDownloaded: '收据下载成功！',
        currencyConverted: '✅ 货币转换成功',
        pleaseSelectDifferent: '请选择不同的货币',
        loadingRates: '正在加载汇率...请稍候',
        conversionFailed: '转换失败。所选货币的汇率不可用。',
        pleaseEnterAccountAndPin: '请输入账号和PIN',
        invalidAccountOrPin: '账号或PIN无效',
        
        // Confirmation Dialog Messages
        withdrawConfirm: '取款',
        depositConfirm: '存款',
        transferConfirm: '数字转账确认',
        proceedAnyway: '仍要继续？',
        cancelTransaction: '取消',
        
        // Dynamic Message Templates
        withdrawProcessed: '虚拟取款已处理',
        depositProcessed: '虚拟存款已处理',
        transferCompleted: '数字转账已完成',
        amountLabel: '金额',
        deductedLabel: '已扣除',
        addedLabel: '已添加',
        equivalentLabel: '等值',
        rateLabel: '汇率',
        balanceUpdated: '您的数字余额已更新',
        youWillWithdraw: '您将取款',
        willBeDeducted: '将被扣除',
        youWillDeposit: '您将存款',
        willBeAdded: '将被添加',
        fromLabel: '从',
        toLabel: '到',
        
        // Receipt Text
        receiptBankHeader: 'SecureBank ATM',
        receiptVirtualPortal: '虚拟ATM网络门户',
        receiptDigitalSim: '数字银行模拟',
        receiptAccount: '账户',
        receiptName: '姓名',
        receiptDate: '日期',
        receiptCurrentBalance: '当前余额',
        receiptRecentTransactions: '最近交易',
        receiptNoTransactions: '未找到交易',
        receiptID: '收据ID',
        receiptGenerated: '生成时间',
        receiptThankYou: '感谢使用SecureBank虚拟ATM',
        receiptAIPowered: 'AI驱动的数字银行 • 安全 • 可靠',
        
        // AI and Security Messages
        aiFraudAlert: 'AI欺诈警报',
        unusualPattern: '检测到异常交易模式',
        riskScore: '风险评分',
        securityAlert: '检测到异常行为',
        suspiciousActivity: '可疑登录行为',
        highRisk: '高风险',
        mediumRisk: '中等风险',
        lowRisk: '低风险',
        pasteDetected: '检测到粘贴行为 - 已识别安全风险',
        unusualBehavior: '检测到异常登录行为',
        liveExchangeRate: '实时汇率'
    },
    ja: {
        // Main Menu
        welcome: 'ようこそ',
        account: 'アカウント',
        availableBalance: '利用可能残高',
        virtualWithdrawal: '仮想出金',
        virtualDeposit: '仮想入金',
        transfer: '振込',
        history: '履歴',
        currencyExchange: '通貨両替',
        changePin: 'PIN変更',
        logout: 'ログアウト',
        
        // Welcome Screen
        welcomeTitle: 'SecureBank仮想ATMへようこそ',
        welcomeSubtitle: '仮想ATMシミュレーター',
        welcomeDescription: 'AIセキュリティと仮想取引を備えた最新の銀行業務を体験',
        aiPoweredBanking: 'AI駆動バンキング',
        virtualTransactions: '仮想取引',
        virtualTransactionsDesc: '安全なシミュレーション環境で銀行業務を練習',
        aiSecurity: 'AIセキュリティ',
        aiSecurityDesc: '高度な行動分析と不正検出',
        currencyExchangeFeature: '通貨両替',
        currencyExchangeDesc: 'AIマーケットインサイト付きリアルタイム為替レート',
        financialInsights: '財務インサイト',
        financialInsightsDesc: 'AIによるパーソナライズされた推奨事項',
        importantNotice: '重要なお知らせ',
        termsAndConditions: '利用規約',
        educationalPurpose: '教育目的',
        educationalPurposeDesc: 'これは学習目的のみのデモATMです',
        virtualCurrency: '仮想通貨',
        virtualCurrencyDesc: 'すべての取引はシミュレートされたお金を使用 - 実際の資金は含まれません',
        noRealBanking: '実際の銀行業務なし',
        noRealBankingDesc: 'これは実際の銀行や金融機関に接続されていません',
        dataStorage: 'データストレージ',
        dataStorageDesc: 'すべてのデータはブラウザにローカルに保存されます',
        aiFeatures: 'AI機能',
        aiFeaturesDesc: 'AIセキュリティとインサイトはデモ用にシミュレートされています',
        demoAccounts: 'デモアカウント',
        demoAccountsDesc: '提供されたデモアカウントを使用して機能を探索',
        disclaimer: '免責事項',
        disclaimerText: '続行することで、これが教育目的のみの仮想シミュレーションであることを認めます',
        acceptTermsLabel: '利用規約に同意します',
        continueToATM: 'ATMに進む',
        
        // Login Screen
        accountNumber: 'アカウント番号',
        accountNumberPlaceholder: 'アカウント番号を入力',
        pin: 'PIN',
        pinPlaceholder: '4桁のPINを入力',
        loginButton: 'ログイン',
        demoAccountsTitle: '利用可能なデモアカウント',
        viewIntroTerms: '紹介と規約を表示',
        
        // Withdraw Screen
        virtualWithdrawalTitle: '仮想出金',
        withdrawInfoBanner: '通貨と出金額を選択',
        withdrawalCurrency: '出金通貨',
        customAmount: 'カスタム金額',
        processWithdrawal: '仮想出金を処理',
        cancel: 'キャンセル',
        
        // Deposit Screen
        virtualDepositTitle: '仮想入金',
        depositInfoBanner: '通貨と入金額を選択',
        depositCurrency: '入金通貨',
        enterAmount: '金額を入力',
        processDeposit: '仮想入金を処理',
        
        // Transfer Screen
        transferMoney: '送金',
        toAccountNumber: '宛先アカウント番号',
        toAccountPlaceholder: '受取人のアカウントを入力',
        amount: '金額',
        amountPlaceholder: '金額を入力',
        transferButton: '振込',
        
        // History Screen
        transactionHistory: '取引履歴',
        noTransactionsYet: 'まだ取引がありません',
        downloadReceipt: '領収書をダウンロード',
        back: '戻る',
        aiVerified: 'AI検証済み',
        monitored: '監視中',
        flagged: 'フラグ付き',
        balance: '残高',
        
        // Currency Screen
        currencyExchangeMarket: '通貨両替市場',
        marketNews: 'ライブマーケットニュース',
        currencyConverter: '通貨コンバーター',
        fromCurrency: '元の通貨',
        toCurrency: '先の通貨',
        convertButton: '変換',
        topMovers: '主要通貨の動き',
        marketSentiment: '市場センチメント',
        rising: '上昇',
        falling: '下落',
        avgChange: '平均変化',
        conversionResult: '変換結果',
        aiRecommendation: 'AI推奨',
        potentialSavings: '潜在的な節約',
        
        // PIN Change Screen
        changePinTitle: 'PIN変更',
        currentPin: '現在のPIN',
        currentPinPlaceholder: '現在のPINを入力',
        newPin: '新しいPIN',
        newPinPlaceholder: '新しい4桁のPINを入力',
        confirmNewPin: '新しいPINを確認',
        confirmPinPlaceholder: '新しいPINを再入力',
        changePinButton: 'PINを変更',
        
        // Notification Messages
        loginSuccess: '✅ ログイン成功！AIセキュリティ有効',
        logoutSuccess: 'ログアウト成功 - セキュリティセッションをクリア',
        insufficientFunds: '残高不足！',
        transactionSuccess: '✅ 取引が正常に完了しました',
        invalidAmount: '有効な金額を入力してください',
        invalidAccount: '無効なアカウント番号',
        pinChanged: 'PINが正常に変更されました！',
        languageChanged: '言語が正常に変更されました',
        pleaseEnterValid: '有効な金額を入力してください',
        maximumWithdrawal: '最大出金額は1,000米ドル相当です',
        maximumDeposit: '最大入金額は10,000米ドル相当です',
        cannotTransferSame: '同じアカウントに振込できません',
        pleaseEnterAccountAndAmount: 'アカウント番号と金額を入力してください',
        pleaseFillAllFields: 'すべてのフィールドを入力してください',
        currentPinIncorrect: '現在のPINが正しくありません',
        pinMust4Digits: 'PINは4桁である必要があります',
        pinsDoNotMatch: '新しいPINが一致しません',
        pleaseAcceptTerms: '続行するには利用規約に同意してください',
        welcomeToATM: 'SecureBank仮想ATMへようこそ！🏦',
        receiptDownloaded: '領収書のダウンロードに成功しました！',
        currencyConverted: '✅ 通貨変換に成功しました',
        pleaseSelectDifferent: '異なる通貨を選択してください',
        loadingRates: '為替レートを読み込み中...お待ちください',
        conversionFailed: '変換に失敗しました。選択した通貨のレートが利用できません。',
        pleaseEnterAccountAndPin: 'アカウント番号とPINを入力してください',
        invalidAccountOrPin: 'アカウント番号またはPINが無効です',
        
        // Confirmation Dialog Messages
        withdrawConfirm: '出金',
        depositConfirm: '入金',
        transferConfirm: 'デジタル振込確認',
        proceedAnyway: 'とにかく続行しますか？',
        cancelTransaction: 'キャンセル',
        
        // Dynamic Message Templates
        withdrawProcessed: '仮想出金が処理されました',
        depositProcessed: '仮想入金が処理されました',
        transferCompleted: 'デジタル振込が完了しました',
        amountLabel: '金額',
        deductedLabel: '差し引かれました',
        addedLabel: '追加されました',
        equivalentLabel: '相当',
        rateLabel: 'レート',
        balanceUpdated: 'デジタル残高が更新されました',
        youWillWithdraw: '出金します',
        willBeDeducted: '差し引かれます',
        youWillDeposit: '入金します',
        willBeAdded: '追加されます',
        fromLabel: 'から',
        toLabel: 'へ',
        
        // Receipt Text
        receiptBankHeader: 'SecureBank ATM',
        receiptVirtualPortal: '仮想ATMウェブポータル',
        receiptDigitalSim: 'デジタルバンキングシミュレーション',
        receiptAccount: 'アカウント',
        receiptName: '名前',
        receiptDate: '日付',
        receiptCurrentBalance: '現在の残高',
        receiptRecentTransactions: '最近の取引',
        receiptNoTransactions: '取引が見つかりません',
        receiptID: '領収書ID',
        receiptGenerated: '生成日時',
        receiptThankYou: 'SecureBank仮想ATMをご利用いただきありがとうございます',
        receiptAIPowered: 'AI駆動デジタルバンキング • 安全 • 信頼性',
        
        // AI and Security Messages
        aiFraudAlert: 'AI不正警告',
        unusualPattern: '異常な取引パターンが検出されました',
        riskScore: 'リスクスコア',
        securityAlert: '異常な動作が検出されました',
        suspiciousActivity: '疑わしいログイン動作',
        highRisk: '高リスク',
        mediumRisk: '中リスク',
        lowRisk: '低リスク',
        pasteDetected: 'ペースト動作が検出されました - セキュリティリスクが特定されました',
        unusualBehavior: '異常なログイン動作が検出されました',
        liveExchangeRate: 'ライブ為替レート'
    },
    tl: {
        // Main Menu
        welcome: 'Maligayang pagdating',
        account: 'Account',
        availableBalance: 'Available na Balanse',
        virtualWithdrawal: 'Virtual na Pag-withdraw',
        virtualDeposit: 'Virtual na Deposito',
        transfer: 'Maglipat',
        history: 'Kasaysayan',
        currencyExchange: 'Palitan ng Pera',
        changePin: 'Baguhin ang PIN',
        logout: 'Mag-logout',
        
        // Welcome Screen
        welcomeTitle: 'Maligayang pagdating sa SecureBank Virtual ATM',
        welcomeSubtitle: 'Virtual ATM Simulator',
        welcomeDescription: 'Maranasan ang modernong banking na may AI-powered na seguridad at virtual na transaksyon',
        aiPoweredBanking: 'AI-Powered na Banking',
        virtualTransactions: 'Virtual na Transaksyon',
        virtualTransactionsDesc: 'Magsanay ng banking operations sa ligtas at simulated na kapaligiran',
        aiSecurity: 'AI Seguridad',
        aiSecurityDesc: 'Advanced na behavioral analysis at fraud detection',
        currencyExchangeFeature: 'Palitan ng Pera',
        currencyExchangeDesc: 'Real-time na exchange rates na may AI market insights',
        financialInsights: 'Financial Insights',
        financialInsightsDesc: 'Personalized na rekomendasyon na powered ng AI',
        importantNotice: 'Mahalagang Paalala',
        termsAndConditions: 'Mga Tuntunin at Kondisyon',
        educationalPurpose: 'Layuning Pang-edukasyon',
        educationalPurposeDesc: 'Ito ay demonstration ATM para sa pag-aaral lamang',
        virtualCurrency: 'Virtual na Pera',
        virtualCurrencyDesc: 'Lahat ng transaksyon ay gumagamit ng simulated na pera - walang tunay na pondo',
        noRealBanking: 'Walang Tunay na Banking',
        noRealBankingDesc: 'Hindi ito konektado sa anumang tunay na bangko o institusyong pinansyal',
        dataStorage: 'Imbakan ng Data',
        dataStorageDesc: 'Lahat ng data ay naka-imbak locally sa iyong browser',
        aiFeatures: 'Mga Feature ng AI',
        aiFeaturesDesc: 'Ang AI security at insights ay simulated para sa demonstration',
        demoAccounts: 'Demo Accounts',
        demoAccountsDesc: 'Gamitin ang mga ibinigay na demo accounts upang tuklasin ang mga feature',
        disclaimer: 'Disclaimer',
        disclaimerText: 'Sa pagpapatuloy, kinikilala mo na ito ay virtual simulation para sa layuning pang-edukasyon lamang',
        acceptTermsLabel: 'Tinatanggap ko ang mga tuntunin at kondisyon',
        continueToATM: 'Magpatuloy sa ATM',
        
        // Login Screen
        accountNumber: 'Account Number',
        accountNumberPlaceholder: 'Ilagay ang account number',
        pin: 'PIN',
        pinPlaceholder: 'Ilagay ang 4-digit na PIN',
        loginButton: 'Mag-login',
        demoAccountsTitle: 'Available na Demo Accounts',
        viewIntroTerms: 'Tingnan ang Panimula at Tuntunin',
        
        // Withdraw Screen
        virtualWithdrawalTitle: 'Virtual na Pag-withdraw',
        withdrawInfoBanner: 'Pumili ng pera at halaga na i-withdraw',
        withdrawalCurrency: 'Pera ng Withdrawal',
        customAmount: 'Custom na Halaga',
        processWithdrawal: 'Iproseso ang Virtual na Withdrawal',
        cancel: 'Kanselahin',
        
        // Deposit Screen
        virtualDepositTitle: 'Virtual na Deposito',
        depositInfoBanner: 'Pumili ng pera at halaga na i-deposito',
        depositCurrency: 'Pera ng Deposito',
        enterAmount: 'Ilagay ang Halaga',
        processDeposit: 'Iproseso ang Virtual na Deposito',
        
        // Transfer Screen
        transferMoney: 'Maglipat ng Pera',
        toAccountNumber: 'Sa Account Number',
        toAccountPlaceholder: 'Ilagay ang account ng tatanggap',
        amount: 'Halaga',
        amountPlaceholder: 'Ilagay ang halaga',
        transferButton: 'Maglipat',
        
        // History Screen
        transactionHistory: 'Kasaysayan ng Transaksyon',
        noTransactionsYet: 'Wala pang mga transaksyon',
        downloadReceipt: 'I-download ang Resibo',
        back: 'Bumalik',
        aiVerified: 'Na-verify ng AI',
        monitored: 'Sinusubaybayan',
        flagged: 'Naka-flag',
        balance: 'Balanse',
        
        // Currency Screen
        currencyExchangeMarket: 'Merkado ng Palitan ng Pera',
        marketNews: 'Live na Balita ng Merkado',
        currencyConverter: 'Converter ng Pera',
        fromCurrency: 'Mula sa Pera',
        toCurrency: 'Papunta sa Pera',
        convertButton: 'I-convert',
        topMovers: 'Nangungunang Paggalaw ng Pera',
        marketSentiment: 'Sentimento ng Merkado',
        rising: 'Tumataas',
        falling: 'Bumababa',
        avgChange: 'Average na Pagbabago',
        conversionResult: 'Resulta ng Conversion',
        aiRecommendation: 'Rekomendasyon ng AI',
        potentialSavings: 'Potensyal na tipid',
        
        // PIN Change Screen
        changePinTitle: 'Baguhin ang PIN',
        currentPin: 'Kasalukuyang PIN',
        currentPinPlaceholder: 'Ilagay ang kasalukuyang PIN',
        newPin: 'Bagong PIN',
        newPinPlaceholder: 'Ilagay ang bagong 4-digit na PIN',
        confirmNewPin: 'Kumpirmahin ang Bagong PIN',
        confirmPinPlaceholder: 'Ilagay muli ang bagong PIN',
        changePinButton: 'Baguhin ang PIN',
        
        // Notification Messages
        loginSuccess: '✅ Matagumpay ang pag-login! AI Security Active',
        logoutSuccess: 'Matagumpay na nag-logout - Security session na-clear',
        insufficientFunds: 'Kulang ang pondo!',
        transactionSuccess: '✅ Matagumpay na nakumpleto ang transaksyon',
        invalidAmount: 'Mangyaring maglagay ng wastong halaga',
        invalidAccount: 'Hindi wastong account number',
        pinChanged: 'Matagumpay na nabago ang PIN!',
        languageChanged: 'Matagumpay na nabago ang wika',
        pleaseEnterValid: 'Mangyaring maglagay ng wastong halaga',
        maximumWithdrawal: 'Ang maximum na withdrawal ay $1,000 USD equivalent',
        maximumDeposit: 'Ang maximum na deposito ay $10,000 USD equivalent',
        cannotTransferSame: 'Hindi maaaring maglipat sa parehong account',
        pleaseEnterAccountAndAmount: 'Mangyaring maglagay ng account number at halaga',
        pleaseFillAllFields: 'Mangyaring punan ang lahat ng field',
        currentPinIncorrect: 'Ang kasalukuyang PIN ay mali',
        pinMust4Digits: 'Ang PIN ay dapat 4 digits',
        pinsDoNotMatch: 'Ang mga bagong PIN ay hindi tugma',
        pleaseAcceptTerms: 'Mangyaring tanggapin ang mga tuntunin at kondisyon upang magpatuloy',
        welcomeToATM: 'Maligayang pagdating sa SecureBank Virtual ATM! 🏦',
        receiptDownloaded: 'Matagumpay na na-download ang resibo!',
        currencyConverted: '✅ Matagumpay na na-convert ang pera',
        pleaseSelectDifferent: 'Mangyaring pumili ng ibang pera',
        loadingRates: 'Nilo-load ang exchange rates... Mangyaring maghintay',
        conversionFailed: 'Nabigo ang conversion. Ang rates ay hindi available para sa mga napiling pera.',
        pleaseEnterAccountAndPin: 'Mangyaring maglagay ng account number at PIN',
        invalidAccountOrPin: 'Hindi wastong account number o PIN',
        
        // Confirmation Dialog Messages
        withdrawConfirm: 'Mag-withdraw',
        depositConfirm: 'Mag-deposito',
        transferConfirm: 'Kumpirmasyon ng Digital Transfer',
        proceedAnyway: 'Magpatuloy pa rin?',
        cancelTransaction: 'Kanselahin',
        
        // Dynamic Message Templates
        withdrawProcessed: 'Naproseso ang virtual withdrawal',
        depositProcessed: 'Naproseso ang virtual deposit',
        transferCompleted: 'Nakumpleto ang digital transfer',
        amountLabel: 'Halaga',
        deductedLabel: 'Nabawas',
        addedLabel: 'Naidagdag',
        equivalentLabel: 'Katumbas',
        rateLabel: 'Rate',
        balanceUpdated: 'Ang iyong digital balance ay na-update na',
        youWillWithdraw: 'Mag-wi-withdraw ka ng',
        willBeDeducted: 'ay ibabawas',
        youWillDeposit: 'Mag-de-deposito ka ng',
        willBeAdded: 'ay idadagdag',
        fromLabel: 'Mula',
        toLabel: 'Para',
        
        // Receipt Text
        receiptBankHeader: 'SecureBank ATM',
        receiptVirtualPortal: 'Virtual ATM Web Portal',
        receiptDigitalSim: 'Digital Banking Simulation',
        receiptAccount: 'Account',
        receiptName: 'Pangalan',
        receiptDate: 'Petsa',
        receiptCurrentBalance: 'Kasalukuyang Balanse',
        receiptRecentTransactions: 'Kamakailang Transaksyon',
        receiptNoTransactions: 'Walang nahanap na transaksyon',
        receiptID: 'Receipt ID',
        receiptGenerated: 'Ginawa',
        receiptThankYou: 'Salamat sa paggamit ng SecureBank Virtual ATM',
        receiptAIPowered: 'AI-Powered Digital Banking • Secure • Reliable',
        
        // AI and Security Messages
        aiFraudAlert: 'AI Fraud Alert',
        unusualPattern: 'Nakita ang kakaibang pattern ng transaksyon',
        riskScore: 'Risk Score',
        securityAlert: 'Nakita ang Kakaibang Kilos',
        suspiciousActivity: 'Kahina-hinalang Kilos sa Pag-login',
        highRisk: 'MATAAS NA PANGANIB',
        mediumRisk: 'KATAMTAMANG PANGANIB',
        lowRisk: 'MABABANG PANGANIB',
        pasteDetected: 'Nakita ang paste behavior - Natukoy ang security risk',
        unusualBehavior: 'Nakita ang kakaibang kilos sa pag-login',
        liveExchangeRate: 'Live na Exchange Rate'
    }
};

// Get client translation
function tc(key) {
    return clientTranslations[currentClientLanguage][key] || clientTranslations.en[key] || key;
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadFromStorage();
    
    // Apply translations
    applyTranslations();
    
    // Check if terms were accepted, otherwise show welcome screen
    checkTermsAcceptance();
    
    // Setup terms acceptance checkbox handler
    const acceptTermsCheckbox = document.getElementById('acceptTerms');
    const proceedBtn = document.getElementById('proceedBtn');
    
    console.log('🔍 Checkbox setup:', { 
        checkbox: acceptTermsCheckbox, 
        button: proceedBtn,
        checkboxChecked: acceptTermsCheckbox?.checked,
        buttonDisabled: proceedBtn?.disabled
    });
    
    if (acceptTermsCheckbox && proceedBtn) {
        // Enable button if checkbox is already checked (on page load)
        proceedBtn.disabled = !acceptTermsCheckbox.checked;
        
        // Add change event listener
        acceptTermsCheckbox.addEventListener('change', function() {
            console.log('✅ Checkbox changed! Checked:', this.checked);
            proceedBtn.disabled = !this.checked;
            console.log('🔘 Button disabled:', proceedBtn.disabled);
        });
        
        // Add click event listener for debugging
        acceptTermsCheckbox.addEventListener('click', function(e) {
            console.log('🖱️ Checkbox clicked!', e);
        });
        
        proceedBtn.addEventListener('click', function(e) {
            console.log('🖱️ Button clicked!', e, 'Disabled:', this.disabled);
        });
    }
    
    // Update currency rates every 5 minutes
    setInterval(() => {
        if (currentAccount) {
            updateBalanceDisplay();
        }
    }, 300000);
});

// Load data from localStorage
function loadFromStorage() {
    const saved = localStorage.getItem('atmAccounts');
    if (saved) {
        Object.assign(accounts, JSON.parse(saved));
    }
}

// Save data to localStorage
function saveToStorage() {
    localStorage.setItem('atmAccounts', JSON.stringify(accounts));
}

// Show notification
function showNotification(message, type = 'info') {
    const notification = document.getElementById('notification');
    notification.textContent = message;
    notification.className = `notification ${type}`;
    notification.classList.add('show');
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// Show screen
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
    
    if (screenId === 'historyScreen') {
        displayTransactions();
    }
    
    if (screenId === 'mainMenu') {
        resetSessionTimeout();
        updateAIInsights();
    }
    
    if (screenId === 'currencyScreen') {
        displayCurrencyMarket();
    }
    
    if (screenId === 'withdrawScreen') {
        // Initialize withdraw currency selector
        document.getElementById('withdrawCurrency').value = 'USD';
        updateWithdrawCurrency();
    }
    
    if (screenId === 'depositScreen') {
        // Initialize deposit currency selector
        document.getElementById('depositCurrency').value = 'USD';
        updateDepositCurrency();
    }
    
    if (screenId === 'loginScreen') {
        // Reset biometrics when returning to login screen
        if (biometrics && typeof biometrics.resetLoginSession === 'function') {
            biometrics.resetLoginSession();
            console.log('🔄 Biometrics reset on login screen');
        }
    }
    
    // Apply translations after screen change to maintain selected language
    if (typeof applyTranslations === 'function') {
        applyTranslations();
    }
}

// Update currency info for transaction screens
function updateCurrencyInfo(type) {
    const selectedCurrency = document.getElementById('displayCurrency')?.value || 'USD';
    const infoBoxId = type === 'withdraw' ? 'withdrawCurrencyInfo' : 'depositCurrencyInfo';
    const infoBox = document.getElementById(infoBoxId);
    
    if (selectedCurrency !== 'USD') {
        const rate = currencyConverter.exchangeRates[selectedCurrency];
        const currencyInfo = currencyConverter.currencies[selectedCurrency];
        infoBox.innerHTML = `
            ${currencyInfo.flag} <strong>Currency Conversion Active</strong><br>
            1 USD = ${rate.toFixed(4)} ${selectedCurrency} | Live rate updated
        `;
        infoBox.style.display = 'block';
    } else {
        infoBox.style.display = 'none';
    }
}

// Update withdraw preview
function updateWithdrawPreview() {
    const amount = parseFloat(document.getElementById('withdrawAmount').value);
    const preview = document.getElementById('withdrawPreview');
    const selectedCurrency = document.getElementById('withdrawCurrency').value;
    
    if (amount && amount > 0) {
        if (selectedCurrency === 'USD') {
            preview.innerHTML = `${tc('youWillWithdraw')} <strong>$${amount.toFixed(2)} USD</strong>`;
            preview.classList.add('show');
        } else {
            const converted = currencyConverter.convert(amount, selectedCurrency, 'USD');
            if (converted) {
                const currencyInfo = currencyConverter.currencies[selectedCurrency];
                preview.innerHTML = `${currencyInfo.symbol}${amount.toFixed(2)} ${selectedCurrency} = <strong>$${converted.amount.toFixed(2)} USD</strong> ${tc('willBeDeducted')}`;
                preview.classList.add('show');
            }
        }
    } else {
        preview.classList.remove('show');
    }
}

// Update deposit preview
function updateDepositPreview() {
    const amount = parseFloat(document.getElementById('depositAmount').value);
    const preview = document.getElementById('depositPreview');
    const selectedCurrency = document.getElementById('depositCurrency').value;
    
    if (amount && amount > 0) {
        if (selectedCurrency === 'USD') {
            preview.innerHTML = `${tc('youWillDeposit')} <strong>$${amount.toFixed(2)} USD</strong>`;
            preview.classList.add('show');
        } else {
            const converted = currencyConverter.convert(amount, selectedCurrency, 'USD');
            if (converted) {
                const currencyInfo = currencyConverter.currencies[selectedCurrency];
                preview.innerHTML = `${currencyInfo.symbol}${amount.toFixed(2)} ${selectedCurrency} = <strong>$${converted.amount.toFixed(2)} USD</strong> ${tc('willBeAdded')}`;
                preview.classList.add('show');
            }
        }
    } else {
        preview.classList.remove('show');
    }
}

// Currency Market Display
function displayCurrencyMarket() {
    // Check if converter is ready
    if (!currencyConverter || !currencyConverter.marketTrends || currencyConverter.marketTrends.length === 0) {
        const newsContainer = document.getElementById('marketNews');
        const moversContainer = document.getElementById('topMovers');
        
        newsContainer.innerHTML = `
            <h3>📰 ${tc('loadingMarketData')}</h3>
            <p style="text-align: center; padding: 20px; color: #666;">
                ${tc('initializingRates')}
            </p>
        `;
        
        moversContainer.innerHTML = `
            <h3>🔥 ${tc('loadingTopMovers')}</h3>
            <p style="text-align: center; padding: 20px; color: #666;">
                ${tc('pleaseWait')}
            </p>
        `;
        
        // Force initialization and retry
        if (currencyConverter && typeof currencyConverter.useSimulatedRates === 'function') {
            currencyConverter.useSimulatedRates();
        }
        
        setTimeout(displayCurrencyMarket, 500);
        return;
    }
    
    try {
        // Display market news
        const topMovers = currencyConverter.getTopMovers(5);
        const marketSummary = currencyConverter.getMarketSummary();
        
        const newsContainer = document.getElementById('marketNews');
        newsContainer.innerHTML = `
            <h3>📰 ${tc('marketNews')}</h3>
            <div class="market-summary">
                <h4>${tc('marketSentiment')}: ${marketSummary.sentiment}</h4>
                <div class="market-stats">
                    <div class="market-stat">
                        <span class="stat-value">${marketSummary.upCount}</span>
                        <span class="stat-label">📈 ${tc('rising')}</span>
                    </div>
                    <div class="market-stat">
                        <span class="stat-value">${marketSummary.downCount}</span>
                        <span class="stat-label">📉 ${tc('falling')}</span>
                    </div>
                    <div class="market-stat">
                        <span class="stat-value">${marketSummary.avgChange}%</span>
                        <span class="stat-label">${tc('avgChange')}</span>
                    </div>
                </div>
            </div>
            ${topMovers.slice(0, 3).map(mover => `
                <div class="news-item">
                    <div class="news-text">${mover.news}</div>
                    <div class="news-badge ${mover.trend}">
                        ${mover.trend === 'up' ? '📈' : '📉'} ${Math.abs(mover.change).toFixed(2)}%
                    </div>
                </div>
            `).join('')}
        `;
        
        // Display top movers
        const moversContainer = document.getElementById('topMovers');
        moversContainer.innerHTML = `
            <h3>🔥 ${tc('topMovers')}</h3>
            ${topMovers.map(mover => {
                const currencyInfo = currencyConverter.currencies[mover.currency];
                return `
                    <div class="mover-item">
                        <div class="mover-info">
                            <div class="mover-flag">${currencyInfo.flag}</div>
                            <div class="mover-details">
                                <h4>${currencyInfo.name} (${mover.currency})</h4>
                                <p>${mover.prediction}</p>
                            </div>
                        </div>
                        <div class="mover-change">
                            <div class="change-value ${mover.change > 0 ? 'positive' : 'negative'}">
                                ${mover.change > 0 ? '+' : ''}${mover.change.toFixed(2)}%
                            </div>
                            <div class="change-icon">${mover.trend === 'up' ? '📈' : '📉'}</div>
                        </div>
                    </div>
                `;
            }).join('')}
        `;
    } catch (error) {
        console.error('Error displaying currency market:', error);
        showNotification(tc('errorLoadingMarket'), 'error');
    }
}

// Convert Currency
function convertCurrency() {
    const amount = parseFloat(document.getElementById('convertAmount').value);
    const fromCurrency = document.getElementById('fromCurrency').value;
    const toCurrency = document.getElementById('toCurrency').value;
    
    if (!amount || amount <= 0) {
        showNotification(tc('pleaseEnterValid'), 'error');
        return;
    }
    
    if (fromCurrency === toCurrency) {
        showNotification(tc('pleaseSelectDifferent'), 'error');
        return;
    }
    
    // Check if converter is ready
    if (!currencyConverter || !currencyConverter.exchangeRates || Object.keys(currencyConverter.exchangeRates).length === 0) {
        showNotification(tc('loadingRates'), 'info');
        setTimeout(convertCurrency, 1000);
        return;
    }
    
    const result = currencyConverter.convert(amount, fromCurrency, toCurrency);
    
    if (!result) {
        showNotification(tc('conversionFailed'), 'error');
        return;
    }
    
    const recommendation = currencyConverter.getExchangeRecommendation(fromCurrency, toCurrency, amount);
    
    const resultContainer = document.getElementById('conversionResult');
    resultContainer.innerHTML = `
        <div class="result-amount">
            ${currencyConverter.formatCurrency(result.amount, toCurrency)}
        </div>
        <div class="result-rate">
            1 ${fromCurrency} = ${result.rate.toFixed(4)} ${toCurrency}
        </div>
        <div class="result-recommendation">
            <strong>🤖 ${tc('aiRecommendation')}:</strong><br>
            ${recommendation.recommendation}<br>
            <small>${tc('potentialSavings')}: ${currencyConverter.formatCurrency(recommendation.potentialSavings, toCurrency)}</small>
        </div>
    `;
    resultContainer.classList.add('show');
    
    showNotification(tc('currencyConverted'), 'success');
}

// Swap currencies
function swapCurrencies() {
    const fromSelect = document.getElementById('fromCurrency');
    const toSelect = document.getElementById('toCurrency');
    
    const temp = fromSelect.value;
    fromSelect.value = toSelect.value;
    toSelect.value = temp;
    
    // Auto-convert if amount is entered
    const amount = document.getElementById('convertAmount').value;
    if (amount && amount > 0) {
        convertCurrency();
    }
}

// AI Dashboard Functions
function toggleAIDashboard() {
    const dashboard = document.getElementById('aiDashboard');
    dashboard.classList.toggle('active');
    
    if (dashboard.classList.contains('active') && currentAccount) {
        updateAISecurityDashboard();
    }
}

function closeAIDashboard() {
    document.getElementById('aiDashboard').classList.remove('active');
}

function updateAISecurityDashboard() {
    const analysis = biometrics.calculateRiskScore();
    
    // Update risk score display
    const scoreElement = document.getElementById('riskScoreValue');
    const circleElement = document.getElementById('riskScoreCircle');
    const levelElement = document.getElementById('riskLevel');
    
    scoreElement.textContent = Math.round(analysis.riskScore);
    levelElement.textContent = `${analysis.riskLevel} RISK - ${analysis.recommendation}`;
    
    // Update circle color based on risk
    circleElement.className = 'score-circle';
    levelElement.className = 'risk-level';
    
    if (analysis.riskLevel === 'LOW') {
        levelElement.classList.add('low');
    } else if (analysis.riskLevel === 'MEDIUM') {
        circleElement.classList.add('medium-risk');
        levelElement.classList.add('medium');
    } else {
        circleElement.classList.add('high-risk');
        levelElement.classList.add('high');
    }
    
    // Display detailed insights
    const insightsContainer = document.getElementById('aiInsights');
    
    let pasteWarning = '';
    if (analysis.typingAnalysis.pasteDetected) {
        pasteWarning = `
            <div class="insight-item" style="border-left-color: #e74c3c;">
                <h5>⚠️ Paste Behavior Detected</h5>
                <p>Copy-paste detected instead of typing - this is suspicious behavior that may indicate credential theft or bot activity.</p>
            </div>
        `;
    }
    
    insightsContainer.innerHTML = `
        ${pasteWarning}
        <div class="insight-item">
            <h5>🎯 Typing Pattern Analysis</h5>
            <p>Confidence: ${analysis.typingAnalysis.confidence} | Score: ${Math.round(analysis.typingAnalysis.score)}/100</p>
            ${analysis.typingAnalysis.pasteDetected ? '<p style="color: #e74c3c; font-weight: 600;">⚠️ Paste detected - High risk</p>' : ''}
        </div>
        <div class="insight-item">
            <h5>🖱️ Mouse Behavior Analysis</h5>
            <p>Confidence: ${analysis.mouseAnalysis.confidence} | Score: ${Math.round(analysis.mouseAnalysis.score)}/100</p>
        </div>
        <div class="insight-item">
            <h5>🔒 Security Recommendation</h5>
            <p>${analysis.recommendation}</p>
        </div>
    `;
}

function updateAIInsights() {
    if (!currentAccount) return;
    
    const account = accounts[currentAccount];
    const insights = aiAssistant.generateInsights(account);
    const container = document.getElementById('aiInsightsCard');
    
    if (insights.length === 0) {
        container.style.display = 'none';
        return;
    }
    
    container.style.display = 'block';
    container.innerHTML = `
        <h4>🤖 ${tc('aiFinancialInsights')}</h4>
        ${insights.map(insight => `
            <div class="insight-card ${insight.type}">
                <div class="icon">${insight.icon}</div>
                <div class="content">
                    <h5>${insight.title}</h5>
                    <p>${insight.message}</p>
                </div>
            </div>
        `).join('')}
    `;
}

// Session timeout (2 minutes)
function resetSessionTimeout() {
    if (sessionTimeout) clearTimeout(sessionTimeout);
    
    sessionTimeout = setTimeout(() => {
        showNotification('Session expired due to inactivity', 'info');
        setTimeout(logout, 2000);
    }, 120000); // 2 minutes
}

// Custom Security Alert
function showSecurityAlert(title, message, details, onProceed, onCancel) {
    const overlay = document.getElementById('securityAlertOverlay');
    const titleElement = document.getElementById('alertTitle');
    const messageElement = document.getElementById('alertMessage');
    const detailsElement = document.getElementById('alertDetails');
    const proceedBtn = document.getElementById('alertProceedBtn');
    const cancelBtn = document.getElementById('alertCancelBtn');
    
    titleElement.textContent = title;
    messageElement.innerHTML = message;
    detailsElement.innerHTML = details;
    
    overlay.classList.add('active');
    
    // Remove old event listeners
    const newProceedBtn = proceedBtn.cloneNode(true);
    const newCancelBtn = cancelBtn.cloneNode(true);
    proceedBtn.parentNode.replaceChild(newProceedBtn, proceedBtn);
    cancelBtn.parentNode.replaceChild(newCancelBtn, cancelBtn);
    
    // Add new event listeners
    document.getElementById('alertProceedBtn').addEventListener('click', () => {
        overlay.classList.remove('active');
        if (onProceed) onProceed();
    });
    
    document.getElementById('alertCancelBtn').addEventListener('click', () => {
        overlay.classList.remove('active');
        if (onCancel) onCancel();
    });
}

// Login
function login() {
    const accountNumber = document.getElementById('accountNumber').value;
    const pin = document.getElementById('pinInput').value;
    
    if (!accountNumber || !pin) {
        showNotification(tc('pleaseEnterAccountAndPin'), 'error');
        return;
    }
    
    // AI Behavioral Analysis
    const behaviorAnalysis = biometrics.calculateRiskScore();
    
    // Check for paste behavior
    if (behaviorAnalysis.typingAnalysis.pasteDetected) {
        showNotification('⚠️ Paste behavior detected - Security risk identified', 'error');
        
        const message = `
            <p><strong>Paste behavior detected instead of typing.</strong></p>
            <p>This is suspicious and may indicate:</p>
            <p>• Stolen credentials</p>
            <p>• Bot/automated access</p>
            <p>• Security compromise</p>
        `;
        
        const details = `<strong>Risk Score:</strong> ${Math.round(behaviorAnalysis.riskScore)}/100 (HIGH RISK)`;
        
        showSecurityAlert(
            'Suspicious Login Behavior',
            message,
            details,
            () => attemptLogin(accountNumber, pin, behaviorAnalysis), // Proceed
            () => { /* Cancel - do nothing */ } // Cancel
        );
        return;
    }
    
    if (accounts[accountNumber] && accounts[accountNumber].pin === pin) {
        // Check behavioral risk
        if (behaviorAnalysis.riskScore > 70) {
            const message = `
                <p><strong>Unusual login behavior detected.</strong></p>
                <p>Your interaction patterns differ from normal behavior.</p>
            `;
            
            const details = `<strong>Risk Score:</strong> ${Math.round(behaviorAnalysis.riskScore)}/100`;
            
            showSecurityAlert(
                'Unusual Behavior Detected',
                message,
                details,
                () => completeLogin(accountNumber), // Proceed
                () => { /* Cancel - do nothing */ } // Cancel
            );
        } else {
            completeLogin(accountNumber);
        }
    } else {
        showNotification(tc('invalidAccountOrPin'), 'error');
    }
}

function attemptLogin(accountNumber, pin, behaviorAnalysis) {
    if (accounts[accountNumber] && accounts[accountNumber].pin === pin) {
        completeLogin(accountNumber);
    } else {
        showNotification(tc('invalidAccountOrPin'), 'error');
    }
}

function completeLogin(accountNumber) {
    currentAccount = accountNumber;
    document.getElementById('userName').textContent = accounts[accountNumber].name;
    document.getElementById('userAccount').textContent = accountNumber;
    updateBalanceDisplay();
    showScreen('mainMenu');
    
    // Apply translations after showing main menu
    applyTranslations();
    
    showNotification(tc('loginSuccess'), 'success');
    resetSessionTimeout();
    // Don't reset biometrics here - keep paste detection data
    console.log('Login complete - biometrics preserved');
    
    // Save session to localStorage so user stays logged in when switching views
    localStorage.setItem('currentSession', JSON.stringify({
        accountNumber: accountNumber,
        timestamp: Date.now()
    }));
    
    // Show toggle switch after login
    const toggleContainer = document.querySelector('.view-toggle-container');
    if (toggleContainer) {
        toggleContainer.classList.add('visible');
    }
    
    // Clear inputs
    document.getElementById('accountNumber').value = '';
    document.getElementById('pinInput').value = '';
}

// Logout
function logout() {
    if (sessionTimeout) clearTimeout(sessionTimeout);
    currentAccount = null;
    
    // Clear session from localStorage
    localStorage.removeItem('currentSession');
    
    // Fully reset all biometrics data
    biometrics.resetLoginSession();
    
    // Close AI dashboard if open
    document.getElementById('aiDashboard').classList.remove('active');
    
    // Hide toggle switch on logout
    const toggleContainer = document.querySelector('.view-toggle-container');
    if (toggleContainer) {
        toggleContainer.classList.remove('visible');
    }
    
    showScreen('loginScreen');
    showNotification(tc('logoutSuccess'), 'info');
    
    console.log('🔓 Logout complete - All biometrics data cleared');
}

// Update balance display
function updateBalanceDisplay() {
    if (!currentAccount || !accounts[currentAccount]) return;
    
    const balance = accounts[currentAccount].balance;
    const formatted = `$${balance.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;
    document.getElementById('balanceDisplay').textContent = formatted;
}

// Update withdraw currency
function updateWithdrawCurrency() {
    const selectedCurrency = document.getElementById('withdrawCurrency').value;
    const currencyInfo = currencyConverter.currencies[selectedCurrency];
    const rate = currencyConverter.exchangeRates[selectedCurrency];
    
    // Update label
    document.getElementById('withdrawAmountLabel').textContent = `Custom Amount (${selectedCurrency})`;
    
    // Update quick amount buttons
    const quickAmounts = [20, 50, 100, 200, 500];
    const buttonsContainer = document.getElementById('withdrawQuickAmounts');
    
    if (selectedCurrency === 'USD') {
        buttonsContainer.innerHTML = quickAmounts.map(amt => 
            `<button class="amount-btn" onclick="withdrawInCurrency(${amt})">$${amt}</button>`
        ).join('');
    } else {
        const convertedAmounts = quickAmounts.map(amt => {
            const converted = currencyConverter.convert(amt, 'USD', selectedCurrency);
            return Math.round(converted.amount);
        });
        
        buttonsContainer.innerHTML = convertedAmounts.map((amt, idx) => 
            `<button class="amount-btn" onclick="withdrawInCurrency(${quickAmounts[idx]})">${currencyInfo.symbol}${amt}</button>`
        ).join('');
    }
    
    // Update info box
    const infoBox = document.getElementById('withdrawCurrencyInfo');
    if (selectedCurrency !== 'USD') {
        infoBox.innerHTML = `
            ${currencyInfo.flag} <strong>Live Exchange Rate</strong><br>
            1 USD = ${rate.toFixed(4)} ${selectedCurrency} | Updated in real-time
        `;
        infoBox.style.display = 'block';
    } else {
        infoBox.style.display = 'none';
    }
    
    // Clear preview
    document.getElementById('withdrawAmount').value = '';
    document.getElementById('withdrawPreview').classList.remove('show');
}

// Update deposit currency
function updateDepositCurrency() {
    const selectedCurrency = document.getElementById('depositCurrency').value;
    const currencyInfo = currencyConverter.currencies[selectedCurrency];
    const rate = currencyConverter.exchangeRates[selectedCurrency];
    
    // Update label
    document.getElementById('depositAmountLabel').textContent = `Enter Amount (${selectedCurrency})`;
    
    // Update info box
    const infoBox = document.getElementById('depositCurrencyInfo');
    if (selectedCurrency !== 'USD') {
        infoBox.innerHTML = `
            ${currencyInfo.flag} <strong>Live Exchange Rate</strong><br>
            1 USD = ${rate.toFixed(4)} ${selectedCurrency} | Updated in real-time
        `;
        infoBox.style.display = 'block';
    } else {
        infoBox.style.display = 'none';
    }
    
    // Clear preview
    document.getElementById('depositAmount').value = '';
    document.getElementById('depositPreview').classList.remove('show');
}

// Add transaction
function addTransaction(type, amount, toAccount = null, anomalyAnalysis = null) {
    const transaction = {
        id: Date.now(),
        type: type,
        amount: amount,
        balance: accounts[currentAccount].balance,
        date: new Date().toISOString(),
        toAccount: toAccount,
        anomalyScore: anomalyAnalysis ? anomalyAnalysis.anomalyScore : 0,
        aiVerified: anomalyAnalysis ? anomalyAnalysis.anomalyScore < 30 : true
    };
    
    accounts[currentAccount].transactions.unshift(transaction);
    saveToStorage();
}

// Withdraw in selected currency
function withdrawInCurrency(usdAmount) {
    const selectedCurrency = document.getElementById('withdrawCurrency').value;

    if (selectedCurrency === 'USD') {
        withdraw(usdAmount);
    } else {
        // Convert and show confirmation
        const converted = currencyConverter.convert(usdAmount, 'USD', selectedCurrency);
        const currencyInfo = currencyConverter.currencies[selectedCurrency];

        const message = `💳 ${tc('withdrawConfirm')} ${currencyConverter.formatCurrency(converted.amount, selectedCurrency)}?\n\n` +
            `${tc('equivalentLabel')}: ${usdAmount.toFixed(2)} USD\n` +
            `${tc('rateLabel')}: 1 USD = ${converted.rate.toFixed(4)} ${selectedCurrency}\n\n` +
            `${tc('balanceDeductedUSD')}`;

        if (confirm(message)) {
            withdraw(usdAmount, selectedCurrency, converted.amount);
        }
    }
}


// Withdraw
function withdraw(amount, displayCurrency = null, displayAmount = null) {
    // AI Anomaly Detection
    const anomalyAnalysis = anomalyDetector.analyzeTransaction(
        currentAccount, 
        'Withdrawal', 
        amount
    );
    
    // Check for anomalies
    if (anomalyAnalysis.isAnomaly && anomalyAnalysis.anomalyScore > 70) {
        showNotification(`🚨 ${tc('aiFraudAlert')}: ${anomalyAnalysis.details}`, 'error');
        
        setTimeout(() => {
            if (confirm(`${tc('aiDetectedUnusual')} (${tc('riskLabel')}: ${anomalyAnalysis.anomalyScore}/100).\n\n${anomalyAnalysis.recommendation}\n\n${tc('proceedAnyway')}?`)) {
                performWithdrawal(amount, anomalyAnalysis, displayCurrency, displayAmount);
            } else {
                showScreen('mainMenu');
            }
        }, 500);
        return;
    }
    
    performWithdrawal(amount, anomalyAnalysis, displayCurrency, displayAmount);
}

function performWithdrawal(amount, anomalyAnalysis, displayCurrency = null, displayAmount = null) {
    if (accounts[currentAccount].balance < amount) {
        showNotification(tc('insufficientFunds'), 'error');
        return;
    }
    
    accounts[currentAccount].balance -= amount;
    addTransaction('Virtual Withdrawal', -amount, null, anomalyAnalysis);
    updateBalanceDisplay();
    
    const anomalyBadge = anomalyAnalysis.anomalyScore < 30 ? `✅ ${tc('safe')}` : 
                         anomalyAnalysis.anomalyScore < 60 ? `⚠️ ${tc('monitored')}` : `🚨 ${tc('flagged')}`;
    
    let message = `✅ ${tc('withdrawProcessed')} ${anomalyBadge}\n\n`;
    
    if (displayCurrency && displayAmount) {
        const currencyInfo = currencyConverter.currencies[displayCurrency];
        message += `${tc('amountLabel')}: ${currencyInfo.symbol}${displayAmount.toFixed(2)} ${displayCurrency}\n`;
        message += `${tc('deductedLabel')}: $${amount.toFixed(2)} USD\n\n`;
    } else {
        message += `${tc('amountLabel')}: $${amount.toFixed(2)} USD\n\n`;
    }
    
    message += `💳 ${tc('balanceUpdated')}`;
    
    showNotification(message, 'success');
    showScreen('mainMenu');
}

function withdrawCustom() {
    const amount = parseFloat(document.getElementById('withdrawAmount').value);
    const selectedCurrency = document.getElementById('withdrawCurrency').value;
    
    if (!amount || amount <= 0) {
        showNotification('Please enter a valid amount', 'error');
        return;
    }
    
    // Convert to USD if needed
    let usdAmount = amount;
    let displayAmount = amount;
    
    if (selectedCurrency !== 'USD') {
        const converted = currencyConverter.convert(amount, selectedCurrency, 'USD');
        usdAmount = converted.amount;
        displayAmount = amount;
    }
    
    if (usdAmount > 1000) {
        showNotification('Maximum withdrawal is $1,000 USD equivalent', 'error');
        return;
    }
    
    withdraw(usdAmount, selectedCurrency, displayAmount);
    document.getElementById('withdrawAmount').value = '';
}

// Deposit
function deposit() {
    const amount = parseFloat(document.getElementById('depositAmount').value);
    const selectedCurrency = document.getElementById('depositCurrency').value;
    
    if (!amount || amount <= 0) {
        showNotification(tc('pleaseEnterValid'), 'error');
        return;
    }
    
    // Convert to USD if needed
    let usdAmount = amount;
    let displayAmount = amount;
    
    if (selectedCurrency !== 'USD') {
        const converted = currencyConverter.convert(amount, selectedCurrency, 'USD');
        usdAmount = converted.amount;
        displayAmount = amount;
    }
    
    if (usdAmount > 10000) {
        showNotification(tc('maximumDeposit'), 'error');
        return;
    }
    
    const currencyInfo = currencyConverter.currencies[selectedCurrency];
    const message = `💳 ${tc('depositConfirm')} ${currencyInfo.symbol}${displayAmount.toFixed(2)} ${selectedCurrency}?\n\n` +
        (selectedCurrency !== 'USD' ? `${tc('equivalentLabel')}: $${usdAmount.toFixed(2)} USD\n` : '') +
        `${tc('balanceUpdatedInstantly')}`;
    
    if (confirm(message)) {
        performDeposit(usdAmount, selectedCurrency, displayAmount);
    }
}

function performDeposit(amount, displayCurrency = null, displayAmount = null) {
    // AI Anomaly Detection for deposits
    const anomalyAnalysis = anomalyDetector.analyzeTransaction(
        currentAccount, 
        'Deposit', 
        amount
    );
    
    accounts[currentAccount].balance += amount;
    addTransaction('Virtual Deposit', amount, null, anomalyAnalysis);
    updateBalanceDisplay();
    
    const anomalyBadge = anomalyAnalysis.anomalyScore < 30 ? '✅' : '⚠️';
    
    let message = `${anomalyBadge} ${tc('depositProcessed')}\n\n`;
    
    if (displayCurrency && displayAmount && displayCurrency !== 'USD') {
        const currencyInfo = currencyConverter.currencies[displayCurrency];
        message += `${tc('amountLabel')}: ${currencyInfo.symbol}${displayAmount.toFixed(2)} ${displayCurrency}\n`;
        message += `${tc('addedLabel')}: $${amount.toFixed(2)} USD\n\n`;
    } else {
        message += `${tc('amountLabel')}: $${amount.toFixed(2)} USD\n\n`;
    }
    
    message += `💳 ${tc('balanceUpdated')}`;
    
    showNotification(message, 'success');
    document.getElementById('depositAmount').value = '';
    showScreen('mainMenu');
}

// Transfer
function transfer() {
    const toAccount = document.getElementById('transferAccount').value;
    const amount = parseFloat(document.getElementById('transferAmount').value);
    
    if (!toAccount || !amount) {
        showNotification(tc('pleaseEnterAccountAndAmount'), 'error');
        return;
    }
    
    if (!accounts[toAccount]) {
        showNotification(tc('invalidAccount'), 'error');
        return;
    }
    
    if (toAccount === currentAccount) {
        showNotification(tc('cannotTransferSame'), 'error');
        return;
    }
    
    if (amount <= 0) {
        showNotification(tc('pleaseEnterValid'), 'error');
        return;
    }
    
    if (accounts[currentAccount].balance < amount) {
        showNotification(tc('insufficientFunds'), 'error');
        return;
    }
    
    // AI Anomaly Detection for transfers
    const anomalyAnalysis = anomalyDetector.analyzeTransaction(
        currentAccount, 
        'Transfer', 
        amount
    );
    
    if (anomalyAnalysis.isAnomaly && anomalyAnalysis.anomalyScore > 60) {
        showNotification(`🚨 ${tc('aiAlert')}: ${anomalyAnalysis.details}`, 'error');
        
        setTimeout(() => {
            if (confirm(`${tc('unusualTransferDetected')} (${tc('riskLabel')}: ${anomalyAnalysis.anomalyScore}/100).\n\n${tc('proceedQuestion')}?`)) {
                performTransfer(toAccount, amount, anomalyAnalysis);
            }
        }, 500);
        return;
    }
    
    performTransfer(toAccount, amount, anomalyAnalysis);
}

function performTransfer(toAccount, amount, anomalyAnalysis) {
    const toAccountName = accounts[toAccount].name;
    const message = `💳 ${tc('transferConfirm')}:\n\n` +
        `${tc('fromLabel')}: ${accounts[currentAccount].name}\n` +
        `${tc('toLabel')}: ${toAccountName}\n` +
        `${tc('amountLabel')}: $${amount.toFixed(2)}\n\n` +
        `${tc('virtualTransactionNote')}\n\n` +
        `${tc('proceedWithTransfer')}?`;
    
    if (!confirm(message)) {
        showScreen('transferScreen');
        return;
    }
    
    // Perform transfer
    accounts[currentAccount].balance -= amount;
    accounts[toAccount].balance += amount;
    
    addTransaction('Digital Transfer Out', -amount, toAccount, anomalyAnalysis);
    accounts[toAccount].transactions.unshift({
        id: Date.now(),
        type: 'Digital Transfer In',
        amount: amount,
        balance: accounts[toAccount].balance,
        date: new Date().toISOString(),
        fromAccount: currentAccount,
        anomalyScore: anomalyAnalysis.anomalyScore
    });
    
    updateBalanceDisplay();
    showNotification(`✅ ${tc('transferCompleted')}: $${amount.toFixed(2)} ${tc('toLabel')} ${toAccountName}`, 'success');
    document.getElementById('transferAccount').value = '';
    document.getElementById('transferAmount').value = '';
    showScreen('mainMenu');
}

// Change PIN
function changePin() {
    const currentPin = document.getElementById('currentPin').value;
    const newPin = document.getElementById('newPin').value;
    const confirmPin = document.getElementById('confirmPin').value;
    
    if (!currentPin || !newPin || !confirmPin) {
        showNotification(tc('pleaseFillAllFields'), 'error');
        return;
    }
    
    if (accounts[currentAccount].pin !== currentPin) {
        showNotification(tc('currentPinIncorrect'), 'error');
        return;
    }
    
    if (newPin.length !== 4 || !/^\d+$/.test(newPin)) {
        showNotification(tc('pinMust4Digits'), 'error');
        return;
    }
    
    if (newPin !== confirmPin) {
        showNotification(tc('pinsDoNotMatch'), 'error');
        return;
    }
    
    accounts[currentAccount].pin = newPin;
    saveToStorage();
    showNotification(tc('pinChanged'), 'success');
    document.getElementById('currentPin').value = '';
    document.getElementById('newPin').value = '';
    document.getElementById('confirmPin').value = '';
    showScreen('mainMenu');
}

// Display transactions
function displayTransactions() {
    const listElement = document.getElementById('transactionList');
    const transactions = accounts[currentAccount].transactions;

    if (transactions.length === 0) {
        listElement.innerHTML = `<p style="text-align: center; padding: 20px; color: #95a5a6;">${tc('noTransactionsYet')}</p>`;
        return;
    }

    listElement.innerHTML = transactions.slice(0, 20).map(t => {
        const date = new Date(t.date);
        const isPositive = t.amount > 0;
        const extraInfo = t.toAccount ? ` ${tc('toLabel')} ${t.toAccount}` : (t.fromAccount ? ` ${tc('fromLabel')} ${t.fromAccount}` : '');

        // AI Badge
        let aiBadge = '';
        if (t.anomalyScore !== undefined) {
            if (t.anomalyScore < 30) {
                aiBadge = `<span class="anomaly-badge safe">✓ ${tc('aiVerified')}</span>`;
            } else if (t.anomalyScore < 60) {
                aiBadge = `<span class="anomaly-badge warning">⚠ ${tc('monitored')}</span>`;
            } else {
                aiBadge = `<span class="anomaly-badge danger">🚨 ${tc('flagged')}</span>`;
            }
        }

        return `
            <div class="transaction-item">
                <div>
                    <div class="transaction-type">${t.type}${extraInfo} ${aiBadge}</div>
                    <div class="transaction-date">${date.toLocaleString()}</div>
                </div>
                <div style="text-align: right;">
                    <div class="transaction-amount ${isPositive ? 'positive' : 'negative'}">
                        ${isPositive ? '+' : ''}${Math.abs(t.amount).toFixed(2)}
                    </div>
                    <div class="transaction-date">${tc('balance')}: ${t.balance.toFixed(2)}</div>
                </div>
            </div>
        `;
    }).join('');
}


// Download receipt
function downloadReceipt() {
    const transactions = accounts[currentAccount].transactions.slice(0, 20);
    const account = accounts[currentAccount];

    // Generate receipt content
    let receiptHTML = `
        <div class="receipt-bank-header">
            <h1>🏦 ${tc('receiptBankHeader')}</h1>
            <p>${tc('receiptVirtualPortal')}</p>
            <p>${tc('receiptDigitalSim')}</p>
        </div>

        <div class="receipt-info">
            <div class="receipt-info-row">
                <span><strong>${tc('receiptAccount')}:</strong></span>
                <span>${currentAccount}</span>
            </div>
            <div class="receipt-info-row">
                <span><strong>${tc('receiptName')}:</strong></span>
                <span>${account.name}</span>
            </div>
            <div class="receipt-info-row">
                <span><strong>${tc('receiptDate')}:</strong></span>
                <span>${new Date().toLocaleString()}</span>
            </div>
            <div class="receipt-info-row border-top border-bottom">
                <span><strong>${tc('receiptCurrentBalance')}:</strong></span>
                <span><strong>$${account.balance.toFixed(2)}</strong></span>
            </div>
        </div>

        <div class="receipt-transactions">
            <h3 style="text-align: center; margin-bottom: 20px;">${tc('receiptRecentTransactions')}</h3>
    `;

    if (transactions.length === 0) {
        receiptHTML += `
            <div style="text-align: center; padding: 20px; color: #666;">
                ${tc('receiptNoTransactions')}
            </div>
        `;
    } else {
        transactions.forEach(t => {
            const date = new Date(t.date);
            const isPositive = t.amount > 0;
            const extraInfo = t.toAccount ? ` to ${t.toAccount}` : (t.fromAccount ? ` from ${t.fromAccount}` : '');

            // AI Badge
            let aiBadge = '';
            if (t.anomalyScore !== undefined) {
                if (t.anomalyScore < 30) {
                    aiBadge = `<span style="color: #27ae60; font-size: 0.8rem;">✓ ${tc('aiVerified')}</span>`;
                } else if (t.anomalyScore < 60) {
                    aiBadge = `<span style="color: #f39c12; font-size: 0.8rem;">⚠ ${tc('monitored')}</span>`;
                } else {
                    aiBadge = `<span style="color: #e74c3c; font-size: 0.8rem;">🚨 ${tc('flagged')}</span>`;
                }
            }

            receiptHTML += `
                <div class="receipt-transaction-item">
                    <div class="receipt-transaction-header">
                        <span class="receipt-transaction-type">${t.type}${extraInfo}</span>
                        <span class="receipt-transaction-amount ${isPositive ? 'positive' : 'negative'}">
                            ${isPositive ? '+' : ''}$${Math.abs(t.amount).toFixed(2)}
                        </span>
                    </div>
                    <div class="receipt-transaction-details">
                        <span>${date.toLocaleString()}</span>
                        <span>${tc('balance')}: $${t.balance.toFixed(2)}</span>
                    </div>
                    ${aiBadge ? `<div style="margin-top: 5px;">${aiBadge}</div>` : ''}
                </div>
            `;
        });
    }

    receiptHTML += `
        </div>

        <div class="receipt-info" style="margin-top: 30px;">
            <div class="receipt-info-row border-top">
                <span><strong>${tc('receiptID')}:</strong></span>
                <span>RCP-${Date.now()}</span>
            </div>
            <div class="receipt-info-row">
                <span><strong>${tc('receiptGenerated')}:</strong></span>
                <span>${new Date().toLocaleString()}</span>
            </div>
        </div>

        <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 2px solid #333; font-size: 0.9rem; color: #666;">
            <p><strong>${tc('receiptThankYou')}</strong></p>
            <p>${tc('receiptAIPowered')}</p>
        </div>
    `;

    // Show the modal
    document.getElementById('receiptContent').innerHTML = receiptHTML;
    document.getElementById('receiptModalOverlay').classList.add('active');
}


// Add event listeners for Enter key
document.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const activeScreen = document.querySelector('.screen.active');
        if (activeScreen.id === 'loginScreen') {
            login();
        }
    }
});
// Close receipt modal
function closeReceiptModal() {
    document.getElementById('receiptModalOverlay').classList.remove('active');
}

// Print receipt
function printReceipt() {
    window.print();
}

// Download receipt as file
function downloadReceiptFile() {
    const transactions = accounts[currentAccount].transactions.slice(0, 20);
    const account = accounts[currentAccount];
    
    let receipt = `SecureBank ATM Receipt\n`;
    receipt += `=================================\n`;
    receipt += `Account: ${currentAccount}\n`;
    receipt += `Name: ${account.name}\n`;
    receipt += `Date: ${new Date().toLocaleString()}\n`;
    receipt += `Current Balance: $${account.balance.toFixed(2)}\n`;
    receipt += `=================================\n\n`;
    receipt += `Recent Transactions:\n\n`;
    
    transactions.forEach(t => {
        const date = new Date(t.date);
        receipt += `${date.toLocaleString()}\n`;
        receipt += `${t.type}: ${t.amount > 0 ? '+' : ''}$${t.amount.toFixed(2)}\n`;
        receipt += `Balance: $${t.balance.toFixed(2)}\n`;
        receipt += `---------------------------------\n`;
    });
    
    receipt += `\nReceipt ID: RCP-${Date.now()}\n`;
    receipt += `Generated: ${new Date().toLocaleString()}\n\n`;
    receipt += `Thank you for using SecureBank Virtual ATM\n`;
    receipt += `AI-Powered Digital Banking • Secure • Reliable\n`;
    
    const blob = new Blob([receipt], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `SecureBank_Receipt_${currentAccount}_${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    
    showNotification('Receipt downloaded successfully!', 'success');
    closeReceiptModal();
}

// Proceed to login screen
function proceedToLogin() {
    const acceptTerms = document.getElementById('acceptTerms');
    
    if (!acceptTerms.checked) {
        showNotification(tc('pleaseAcceptTerms'), 'error');
        return;
    }
    
    // Show login screen (don't save to localStorage so welcome screen shows every time)
    showScreen('loginScreen');
    showNotification(tc('welcomeToATM'), 'info');
}

// Check if terms were already accepted
function checkTermsAcceptance() {
    // Check if user is already logged in (has a session)
    const wasLoggedIn = localStorage.getItem('currentSession');
    
    if (wasLoggedIn) {
        // User was logged in, restore their session
        const sessionData = JSON.parse(wasLoggedIn);
        currentAccount = sessionData.accountNumber;
        
        // Verify account still exists
        if (accounts[currentAccount]) {
            document.getElementById('userName').textContent = accounts[currentAccount].name;
            document.getElementById('userAccount').textContent = currentAccount;
            updateBalanceDisplay();
            showScreen('mainMenu');
            resetSessionTimeout();
            
            // Show toggle switch for logged in user
            const toggleContainer = document.querySelector('.view-toggle-container');
            if (toggleContainer) {
                toggleContainer.classList.add('visible');
            }
        } else {
            // Account doesn't exist anymore, clear session and show welcome
            localStorage.removeItem('currentSession');
            showScreen('welcomeScreen');
        }
    } else {
        // No active session, show welcome screen
        showScreen('welcomeScreen');
    }
}

// Show welcome screen (for returning users who want to see it again)
function showWelcomeScreen() {
    // Uncheck the terms checkbox
    const acceptTerms = document.getElementById('acceptTerms');
    if (acceptTerms) {
        acceptTerms.checked = false;
    }
    
    // Disable the proceed button
    const proceedBtn = document.getElementById('proceedBtn');
    if (proceedBtn) {
        proceedBtn.disabled = true;
    }
    
    showScreen('welcomeScreen');
}

// Toggle between client and staff views
function toggleView() {
    window.location.href = 'staff-view.html';
}

// Unified language system - cycles through all languages
const languages = [
    { code: 'en', name: 'English' },
    { code: 'es', name: 'Español' },
    { code: 'fr', name: 'Français' },
    { code: 'zh', name: '中文' },
    { code: 'ja', name: '日本語' },
    { code: 'tl', name: 'Tagalog' }
];

function cycleLanguage() {
    console.log('🌐 cycleLanguage() called! Current language:', currentClientLanguage);
    
    // Find current language index
    const currentIndex = languages.findIndex(lang => lang.code === currentClientLanguage);
    
    // Get next language (cycle back to start if at end)
    const nextIndex = (currentIndex + 1) % languages.length;
    const nextLang = languages[nextIndex];
    
    console.log('🌐 Changing from', currentClientLanguage, 'to:', nextLang.code, nextLang.name);
    
    // Update language
    currentClientLanguage = nextLang.code;
    
    // Save to localStorage (shared between client and staff)
    localStorage.setItem('globalLanguage', nextLang.code);
    localStorage.setItem('clientLanguage', nextLang.code); // For compatibility
    
    // Update all language buttons
    updateLanguageButtons();
    
    // Apply translations to current page
    applyTranslations();
    
    // Show notification
    showNotification(tc('languageChanged'), 'success');
}

function updateLanguageButtons() {
    const currentLang = languages.find(lang => lang.code === currentClientLanguage);
    const buttonText = `🌐 ${currentLang.name}`;
    
    // Update all language buttons
    const buttons = [
        document.getElementById('globalLanguageBtn'),
        document.getElementById('welcomeLanguageBtn'),
        document.getElementById('loginLanguageBtn')
    ];
    
    buttons.forEach(btn => {
        if (btn) btn.textContent = buttonText;
    });
}

// Legacy function for compatibility
function changeClientLanguage() {
    cycleLanguage();
}

// Apply translations on page load
function applyTranslations() {
    // Load saved language preference
    const savedLanguage = localStorage.getItem('globalLanguage') || localStorage.getItem('clientLanguage');
    if (savedLanguage) {
        currentClientLanguage = savedLanguage;
        const languageSelect = document.getElementById('clientLanguage');
        if (languageSelect) {
            languageSelect.value = savedLanguage;
        currentClientLanguage = savedLanguage;
    }
    
    // Update language buttons
    updateLanguageButtons();
    
    // Apply translations to all elements with data-translate attribute
    document.querySelectorAll('[data-translate]').forEach(element => {
        const key = element.getAttribute('data-translate');
        element.textContent = tc(key);
    });
}
