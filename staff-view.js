// Staff View JavaScript
let fraudAlerts = [];
let pinResetRequests = [];
let currentLanguage = 'en';

// Translations
const translations = {
    en: {
        totalAccounts: 'Total Accounts',
        fraudAlerts: 'Fraud Alerts',
        pinResets: 'PIN Reset Requests',
        todayTransactions: "Today's Transactions",
        noFraudAlerts: 'No fraud alerts at this time',
        noPinResets: 'No pending PIN reset requests',
        noTransactions: 'No transactions yet',
        accountLocked: 'Account Locked',
        accountUnlocked: 'Account Unlocked',
        highRisk: 'HIGH RISK',
        mediumRisk: 'MEDIUM RISK',
        lockAccount: '🔒 Lock Account',
        unlockAccount: '🔓 Unlock Account',
        dismiss: '✓ Dismiss',
        approve: '✓ Approve',
        deny: '✗ Deny'
    },
    es: {
        totalAccounts: 'Cuentas Totales',
        fraudAlerts: 'Alertas de Fraude',
        pinResets: 'Solicitudes de Restablecimiento de PIN',
        todayTransactions: 'Transacciones de Hoy',
        noFraudAlerts: 'No hay alertas de fraude en este momento',
        noPinResets: 'No hay solicitudes de restablecimiento de PIN pendientes',
        noTransactions: 'Aún no hay transacciones',
        accountLocked: 'Cuenta Bloqueada',
        accountUnlocked: 'Cuenta Desbloqueada',
        highRisk: 'RIESGO ALTO',
        mediumRisk: 'RIESGO MEDIO',
        lockAccount: '🔒 Bloquear Cuenta',
        unlockAccount: '🔓 Desbloquear Cuenta',
        dismiss: '✓ Descartar',
        approve: '✓ Aprobar',
        deny: '✗ Denegar'
    },
    fr: {
        totalAccounts: 'Comptes Totaux',
        fraudAlerts: 'Alertes de Fraude',
        pinResets: 'Demandes de Réinitialisation de PIN',
        todayTransactions: "Transactions d'Aujourd'hui",
        noFraudAlerts: 'Aucune alerte de fraude pour le moment',
        noPinResets: 'Aucune demande de réinitialisation de PIN en attente',
        noTransactions: 'Pas encore de transactions',
        accountLocked: 'Compte Verrouillé',
        accountUnlocked: 'Compte Déverrouillé',
        highRisk: 'RISQUE ÉLEVÉ',
        mediumRisk: 'RISQUE MOYEN',
        lockAccount: '🔒 Verrouiller le Compte',
        unlockAccount: '🔓 Déverrouiller le Compte',
        dismiss: '✓ Ignorer',
        approve: '✓ Approuver',
        deny: '✗ Refuser'
    },
    zh: {
        totalAccounts: '总账户数',
        fraudAlerts: '欺诈警报',
        pinResets: 'PIN重置请求',
        todayTransactions: '今日交易',
        noFraudAlerts: '目前没有欺诈警报',
        noPinResets: '没有待处理的PIN重置请求',
        noTransactions: '暂无交易',
        accountLocked: '账户已锁定',
        accountUnlocked: '账户已解锁',
        highRisk: '高风险',
        mediumRisk: '中等风险',
        lockAccount: '🔒 锁定账户',
        unlockAccount: '🔓 解锁账户',
        dismiss: '✓ 忽略',
        approve: '✓ 批准',
        deny: '✗ 拒绝'
    },
    ja: {
        totalAccounts: '総アカウント数',
        fraudAlerts: '不正警告',
        pinResets: 'PINリセット要求',
        todayTransactions: '本日の取引',
        noFraudAlerts: '現在、不正警告はありません',
        noPinResets: '保留中のPINリセット要求はありません',
        noTransactions: 'まだ取引がありません',
        accountLocked: 'アカウントがロックされました',
        accountUnlocked: 'アカウントのロックが解除されました',
        highRisk: '高リスク',
        mediumRisk: '中リスク',
        lockAccount: '🔒 アカウントをロック',
        unlockAccount: '🔓 アカウントのロックを解除',
        dismiss: '✓ 却下',
        approve: '✓ 承認',
        deny: '✗ 拒否'
    },
    tl: {
        totalAccounts: 'Kabuuang Mga Account',
        fraudAlerts: 'Mga Alerto sa Pandaraya',
        pinResets: 'Mga Kahilingan sa Pag-reset ng PIN',
        todayTransactions: 'Mga Transaksyon Ngayong Araw',
        noFraudAlerts: 'Walang mga alerto sa pandaraya sa ngayon',
        noPinResets: 'Walang nakabinbing mga kahilingan sa pag-reset ng PIN',
        noTransactions: 'Wala pang mga transaksyon',
        accountLocked: 'Naka-lock ang Account',
        accountUnlocked: 'Na-unlock ang Account',
        highRisk: 'MATAAS NA PANGANIB',
        mediumRisk: 'KATAMTAMANG PANGANIB',
        lockAccount: '🔒 I-lock ang Account',
        unlockAccount: '🔓 I-unlock ang Account',
        dismiss: '✓ Tanggalin',
        approve: '✓ Aprubahan',
        deny: '✗ Tanggihan'
    }
};

// Get translation
function t(key) {
    return translations[currentLanguage][key] || translations.en[key] || key;
}

// Initialize staff dashboard
document.addEventListener('DOMContentLoaded', () => {
    // Load global language preference
    const savedLanguage = localStorage.getItem('globalLanguage');
    if (savedLanguage) {
        currentLanguage = savedLanguage;
        const lang = staffLanguages.find(l => l.code === savedLanguage);
        if (lang) {
            const btn = document.getElementById('staffLanguageBtn');
            if (btn) btn.textContent = `🌐 ${lang.name}`;
        }
    }
    
    loadStaffData();
    displayAccounts();
    displayTransactions();
    displayFraudAlerts();
    displayPinResets();
    updateStats();
    displayCurrencyInsights();
    generateAdvancedAIRecommendations();
    
    // Show toggle switch on staff view (always visible)
    const toggleContainer = document.querySelector('.view-toggle-container');
    if (toggleContainer) {
        toggleContainer.classList.add('visible');
    }
    
    // Listen for localStorage changes (from client view)
    window.addEventListener('storage', (e) => {
        if (e.key === 'pinResetRequests') {
            console.log('🔔 New PIN reset request detected!');
            loadStaffData();
            displayPinResets();
            updateStats();
            
            // Show notification
            const newRequests = JSON.parse(e.newValue || '[]');
            const oldRequests = JSON.parse(e.oldValue || '[]');
            if (newRequests.length > oldRequests.length) {
                // New request added
                const latestRequest = newRequests[newRequests.length - 1];
                showStaffNotification(`🔐 New PIN reset request from ${latestRequest.accountName}`, 'info');
            }
        }
    });
    
    // Also check for updates periodically (fallback for same-tab updates)
    let lastPinResetCount = pinResetRequests.length;
    setInterval(() => {
        const savedResets = localStorage.getItem('pinResetRequests');
        if (savedResets) {
            const currentRequests = JSON.parse(savedResets);
            if (currentRequests.length > lastPinResetCount) {
                console.log('🔔 New PIN reset request detected (polling)!');
                pinResetRequests = currentRequests;
                displayPinResets();
                updateStats();
                
                const latestRequest = currentRequests[currentRequests.length - 1];
                showStaffNotification(`🔐 New PIN reset request from ${latestRequest.accountName}`, 'info');
            }
            lastPinResetCount = currentRequests.length;
        }
    }, 2000); // Check every 2 seconds
    
    // Simulate real-time updates
    setInterval(() => {
        checkForAlerts();
        updateStats();
        displayCurrencyInsights();
    }, 5000);
});

// Load staff data from localStorage
function loadStaffData() {
    const saved = localStorage.getItem('atmAccounts');
    if (saved) {
        Object.assign(accounts, JSON.parse(saved));
    }
    
    // Load fraud alerts
    const savedAlerts = localStorage.getItem('fraudAlerts');
    if (savedAlerts) {
        fraudAlerts = JSON.parse(savedAlerts);
    }
    
    // Load PIN reset requests
    const savedResets = localStorage.getItem('pinResetRequests');
    if (savedResets) {
        pinResetRequests = JSON.parse(savedResets);
    }
}

// Show staff notification
function showStaffNotification(message, type = 'info') {
    // Create notification element if it doesn't exist
    let notification = document.getElementById('staffNotification');
    if (!notification) {
        notification = document.createElement('div');
        notification.id = 'staffNotification';
        notification.className = 'staff-notification';
        document.body.appendChild(notification);
    }
    
    notification.textContent = message;
    notification.className = `staff-notification ${type}`;
    notification.classList.add('show');
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 4000);
}

// Update dashboard stats
function updateStats() {
    document.getElementById('totalAccounts').textContent = Object.keys(accounts).length;
    document.getElementById('fraudAlerts').textContent = fraudAlerts.length;
    document.getElementById('pinResets').textContent = pinResetRequests.length;
    
    // Count today's transactions
    let todayCount = 0;
    Object.values(accounts).forEach(account => {
        if (account.transactions) {
            const today = new Date().toDateString();
            todayCount += account.transactions.filter(t => {
                const tDate = new Date(t.date).toDateString();
                return tDate === today;
            }).length;
        }
    });
    document.getElementById('totalTransactions').textContent = todayCount;
    
    // Update badge counts
    document.getElementById('alertCount').textContent = fraudAlerts.length;
    document.getElementById('resetCount').textContent = pinResetRequests.length;
}

// Display all accounts
function displayAccounts() {
    const container = document.getElementById('accountsList');
    
    if (Object.keys(accounts).length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">👥</div>
                <p>No accounts found</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = Object.entries(accounts).map(([accountNum, account]) => {
        const isLocked = account.isLocked || false;
        return `
            <div class="account-item ${isLocked ? 'locked' : ''}" onclick="viewAccountDetails('${accountNum}')">
                <div class="account-header-row">
                    <span class="account-number">Account: ${accountNum}</span>
                    <span class="account-status ${isLocked ? 'locked' : 'active'}">
                        ${isLocked ? '🔒 Locked' : '✅ Active'}
                    </span>
                </div>
                <div class="account-name">${account.name}</div>
                <div class="account-balance">Balance: $${account.balance.toFixed(2)}</div>
            </div>
        `;
    }).join('');
}

// Display recent transactions
function displayTransactions() {
    const container = document.getElementById('transactionsList');
    let allTransactions = [];
    
    // Collect all transactions from all accounts
    Object.entries(accounts).forEach(([accountNum, account]) => {
        if (account.transactions && account.transactions.length > 0) {
            account.transactions.forEach(t => {
                allTransactions.push({
                    ...t,
                    accountNumber: accountNum
                });
            });
        }
    });
    
    // Sort by date (newest first)
    allTransactions.sort((a, b) => new Date(b.date) - new Date(a.date));
    
    // Take only the 10 most recent
    allTransactions = allTransactions.slice(0, 10);
    
    if (allTransactions.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">📝</div>
                <p>${t('noTransactions')}</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = allTransactions.map(t => {
        const isPositive = t.amount > 0;
        return `
            <div class="transaction-item">
                <div class="transaction-left">
                    <div class="transaction-type">${t.type}</div>
                    <div class="transaction-account">Account: ${t.accountNumber}</div>
                </div>
                <div class="transaction-amount ${isPositive ? 'positive' : 'negative'}">
                    ${isPositive ? '+' : ''}$${Math.abs(t.amount).toFixed(2)}
                </div>
            </div>
        `;
    }).join('');
}

// Check for fraud alerts
function checkForAlerts() {
    Object.entries(accounts).forEach(([accountNum, account]) => {
        if (account.transactions && account.transactions.length > 0) {
            account.transactions.forEach(t => {
                // Check if transaction has high anomaly score and not already alerted
                if (t.anomalyScore > 60 && !fraudAlerts.find(a => a.transactionId === t.id)) {
                    fraudAlerts.push({
                        id: Date.now(),
                        accountNumber: accountNum,
                        accountName: account.name,
                        transactionId: t.id,
                        type: t.type,
                        amount: t.amount,
                        anomalyScore: t.anomalyScore,
                        timestamp: new Date().toISOString()
                    });
                    
                    // Save to localStorage
                    localStorage.setItem('fraudAlerts', JSON.stringify(fraudAlerts));
                    
                    // Add AI recommendation
                    addAIRecommendation(
                        'High Risk Transaction Detected',
                        `Account ${accountNum} (${account.name}) has a suspicious transaction of $${Math.abs(t.amount).toFixed(2)}. Risk score: ${t.anomalyScore}/100. Recommend immediate review.`
                    );
                }
            });
        }
    });
    
    displayFraudAlerts();
}

// Display fraud alerts
function displayFraudAlerts() {
    const container = document.getElementById('fraudAlertsList');

    if (fraudAlerts.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">✅</div>
                <p>${t('noFraudAlerts')}</p>
            </div>
        `;
        return;
    }

    container.innerHTML = fraudAlerts.map(alert => {
        const riskLevel = alert.anomalyScore > 80 ? 'high' : 'medium';
        const riskText = riskLevel === 'high' ? t('highRisk') : t('mediumRisk');
        return `
            <div class="alert-item ${riskLevel === 'high' ? 'high-risk' : ''}">
                <div class="alert-header-row">
                    <span class="alert-account">Account: ${alert.accountNumber}</span>
                    <span class="risk-badge ${riskLevel}">${riskText}</span>
                </div>
                <div class="alert-details">
                    <strong>${alert.accountName}</strong><br>
                    ${alert.type}: ${Math.abs(alert.amount).toFixed(2)}<br>
                    Risk Score: ${alert.anomalyScore}/100
                </div>
                <div class="alert-actions">
                    <button class="btn-action btn-lock" onclick="lockAccount('${alert.accountNumber}', ${alert.id})">
                        ${t('lockAccount')}
                    </button>
                    <button class="btn-action btn-dismiss" onclick="dismissAlert(${alert.id})">
                        ${t('dismiss')}
                    </button>
                </div>
            </div>
        `;
    }).join('');
}


// Display PIN reset requests
function displayPinResets() {
    const container = document.getElementById('pinResetsList');
    
    if (pinResetRequests.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">📋</div>
                <p>${t('noPinResets')}</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = pinResetRequests.map(request => {
        return `
            <div class="request-item">
                <div class="request-header-row">
                    <span class="request-account">Account: ${request.accountNumber}</span>
                    <span class="request-time">${new Date(request.timestamp).toLocaleString()}</span>
                </div>
                <div class="request-reason">
                    <strong>${request.accountName || 'Unknown'}</strong><br>
                    Requested New PIN: <strong>${request.requestedPin}</strong><br>
                    Status: <span style="color: #f39c12;">Pending Approval</span>
                </div>
                <div class="request-actions">
                    <button class="btn-action btn-approve" onclick="approvePinReset(${request.id})">
                        ${t('approve')}
                    </button>
                    <button class="btn-action btn-deny" onclick="denyPinReset(${request.id})">
                        ${t('deny')}
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

// Lock account
function lockAccount(accountNumber, alertId) {
    if (accounts[accountNumber]) {
        accounts[accountNumber].isLocked = true;
        saveToStorage();
        
        // Dismiss the alert
        dismissAlert(alertId);
        
        // Refresh displays
        displayAccounts();
        
        // Add AI recommendation
        addAIRecommendation(
            'Account Locked',
            `Account ${accountNumber} has been locked due to suspicious activity. Customer will need to contact support to unlock.`
        );
        
        alert(`Account ${accountNumber} has been locked successfully.`);
    }
}

// Dismiss alert
function dismissAlert(alertId) {
    fraudAlerts = fraudAlerts.filter(a => a.id !== alertId);
    localStorage.setItem('fraudAlerts', JSON.stringify(fraudAlerts));
    displayFraudAlerts();
    updateStats();
}

// Approve PIN reset
function approvePinReset(requestId) {
    const request = pinResetRequests.find(r => r.id === requestId);
    if (request && accounts[request.accountNumber]) {
        // Use the requested PIN from the client
        const newPin = request.requestedPin;
        
        // Update the PIN in accounts
        accounts[request.accountNumber].pin = newPin;
        
        // Save to localStorage
        localStorage.setItem('atmAccounts', JSON.stringify(accounts));
        
        alert(`PIN Reset Approved!\n\nAccount: ${request.accountNumber}\nNew PIN: ${newPin}\n\nThe customer's PIN has been changed successfully.`);
        
        // Remove request
        pinResetRequests = pinResetRequests.filter(r => r.id !== requestId);
        localStorage.setItem('pinResetRequests', JSON.stringify(pinResetRequests));
        
        displayPinResets();
        updateStats();
        
        addAIRecommendation(
            'PIN Reset Approved',
            `PIN changed for account ${request.accountNumber}. Customer can now login with their new PIN.`
        );
    }
}

// Deny PIN reset
function denyPinReset(requestId) {
    pinResetRequests = pinResetRequests.filter(r => r.id !== requestId);
    localStorage.setItem('pinResetRequests', JSON.stringify(pinResetRequests));
    displayPinResets();
    updateStats();
}

// View account details
function viewAccountDetails(accountNumber) {
    const account = accounts[accountNumber];
    if (!account) return;
    
    const modal = document.getElementById('accountModal');
    const modalBody = document.getElementById('accountModalBody');
    
    const isLocked = account.isLocked || false;
    const transactions = account.transactions || [];
    
    modalBody.innerHTML = `
        <div style="margin-bottom: 20px;">
            <h4>Account Information</h4>
            <p><strong>Account Number:</strong> ${accountNumber}</p>
            <p><strong>Name:</strong> ${account.name}</p>
            <p><strong>Balance:</strong> $${account.balance.toFixed(2)}</p>
            <p><strong>Status:</strong> <span class="account-status ${isLocked ? 'locked' : 'active'}">${isLocked ? '🔒 Locked' : '✅ Active'}</span></p>
        </div>
        
        <div style="margin-bottom: 20px;">
            <h4>Actions</h4>
            <button class="btn-action ${isLocked ? 'btn-approve' : 'btn-lock'}" onclick="${isLocked ? 'unlockAccount' : 'lockAccountFromModal'}('${accountNumber}')">
                ${isLocked ? '🔓 Unlock Account' : '🔒 Lock Account'}
            </button>
        </div>
        
        <div>
            <h4>Recent Transactions (${transactions.length})</h4>
            ${transactions.length === 0 ? '<p>No transactions</p>' : `
                <div style="max-height: 300px; overflow-y: auto;">
                    ${transactions.slice(0, 10).map(t => `
                        <div class="transaction-item">
                            <div class="transaction-left">
                                <div class="transaction-type">${t.type}</div>
                                <div class="transaction-account">${new Date(t.date).toLocaleString()}</div>
                            </div>
                            <div class="transaction-amount ${t.amount > 0 ? 'positive' : 'negative'}">
                                ${t.amount > 0 ? '+' : ''}$${Math.abs(t.amount).toFixed(2)}
                            </div>
                        </div>
                    `).join('')}
                </div>
            `}
        </div>
    `;
    
    modal.classList.add('active');
}

// Lock account from modal
function lockAccountFromModal(accountNumber) {
    if (accounts[accountNumber]) {
        accounts[accountNumber].isLocked = true;
        saveToStorage();
        closeAccountModal();
        displayAccounts();
        alert(`Account ${accountNumber} has been locked.`);
    }
}

// Unlock account
function unlockAccount(accountNumber) {
    if (accounts[accountNumber]) {
        accounts[accountNumber].isLocked = false;
        accounts[accountNumber].failedLoginAttempts = 0;
        saveToStorage();
        closeAccountModal();
        displayAccounts();
        
        addAIRecommendation(
            'Account Unlocked',
            `Account ${accountNumber} has been unlocked. Monitor for any suspicious activity.`
        );
        
        alert(`Account ${accountNumber} has been unlocked.`);
    }
}

// Close account modal
function closeAccountModal() {
    document.getElementById('accountModal').classList.remove('active');
}

// Refresh accounts
function refreshAccounts(event) {
    loadStaffData();
    displayAccounts();
    displayTransactions();
    displayFraudAlerts();
    displayPinResets();
    updateStats();
    
    // Show refresh animation
    if (event && event.target) {
        const btn = event.target;
        btn.style.transform = 'rotate(360deg)';
        setTimeout(() => {
            btn.style.transform = 'rotate(0deg)';
        }, 500);
    }
}

// Add AI recommendation
function addAIRecommendation(title, message) {
    const container = document.getElementById('aiRecommendations');
    
    const aiMessage = document.createElement('div');
    aiMessage.className = 'ai-message';
    aiMessage.innerHTML = `
        <div class="ai-icon">🤖</div>
        <div class="ai-text">
            <strong>${title}</strong>
            <p>${message}</p>
        </div>
    `;
    
    container.insertBefore(aiMessage, container.firstChild);
    
    // Keep only last 5 recommendations
    while (container.children.length > 5) {
        container.removeChild(container.lastChild);
    }
}

// Save to localStorage (from script.js)
function saveToStorage() {
    localStorage.setItem('atmAccounts', JSON.stringify(accounts));
}

// Toggle between client and staff views
function toggleView() {
    window.location.href = 'index.html';
}

// Unified language system for staff view
const staffLanguages = [
    { code: 'en', name: 'English' },
    { code: 'es', name: 'Español' },
    { code: 'fr', name: 'Français' },
    { code: 'zh', name: '中文' },
    { code: 'ja', name: '日本語' },
    { code: 'tl', name: 'Tagalog' }
];

function cycleStaffLanguage() {
    // Find current language index
    const currentIndex = staffLanguages.findIndex(lang => lang.code === currentLanguage);
    
    // Get next language (cycle back to start if at end)
    const nextIndex = (currentIndex + 1) % staffLanguages.length;
    const nextLang = staffLanguages[nextIndex];
    
    // Update language
    currentLanguage = nextLang.code;
    
    // Save to localStorage (shared with client view)
    localStorage.setItem('globalLanguage', nextLang.code);
    
    // Update button text
    const btn = document.getElementById('staffLanguageBtn');
    if (btn) btn.textContent = `🌐 ${nextLang.name}`;
    
    // Update all text elements
    document.querySelector('.stat-label').textContent = t('totalAccounts');
    
    // Refresh displays with new language
    displayFraudAlerts();
    displayPinResets();
    displayAccounts();
    displayTransactions();
    
    addAIRecommendation(
        t('languageChanged') || 'Language Changed',
        `Interface language changed to ${nextLang.name}`
    );
}

// Legacy function for compatibility
function changeLanguage() {
    cycleStaffLanguage();
}

// Display currency insights
function displayCurrencyInsights() {
    const container = document.getElementById('currencyInsights');
    
    if (!currencyConverter || !currencyConverter.marketTrends) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">💱</div>
                <p>Loading currency data...</p>
            </div>
        `;
        return;
    }
    
    try {
        const topMovers = currencyConverter.getTopMovers(3);
        const marketSummary = currencyConverter.getMarketSummary();
        
        container.innerHTML = `
            <div class="currency-summary">
                <h4>Market Sentiment: ${marketSummary.sentiment}</h4>
                <div class="currency-stats">
                    <div class="currency-stat">
                        <span class="stat-icon">📈</span>
                        <span class="stat-text">${marketSummary.upCount} Rising</span>
                    </div>
                    <div class="currency-stat">
                        <span class="stat-icon">📉</span>
                        <span class="stat-text">${marketSummary.downCount} Falling</span>
                    </div>
                </div>
            </div>
            
            <div class="top-currencies">
                <h4>🔥 Top Movers</h4>
                ${topMovers.map(mover => {
                    const currencyInfo = currencyConverter.currencies[mover.currency];
                    return `
                        <div class="currency-mover">
                            <div class="currency-info">
                                <span class="currency-flag">${currencyInfo.flag}</span>
                                <span class="currency-name">${mover.currency}</span>
                            </div>
                            <div class="currency-change ${mover.change > 0 ? 'positive' : 'negative'}">
                                ${mover.change > 0 ? '+' : ''}${mover.change.toFixed(2)}%
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
            
            <div class="ai-currency-tip">
                <strong>💡 AI Tip:</strong> ${generateCurrencyTip(topMovers, marketSummary)}
            </div>
        `;
    } catch (error) {
        console.error('Error displaying currency insights:', error);
    }
}

// Generate currency tip
function generateCurrencyTip(topMovers, marketSummary) {
    if (marketSummary.sentiment === 'Bullish') {
        return 'Strong market performance. Consider informing customers about favorable exchange rates for international transactions.';
    } else if (marketSummary.sentiment === 'Bearish') {
        return 'Market volatility detected. Advise customers to monitor exchange rates before large currency conversions.';
    } else {
        const topMover = topMovers[0];
        if (topMover.change > 2) {
            return `${topMover.currency} is surging (+${topMover.change.toFixed(2)}%). Good time for customers to exchange to this currency.`;
        } else if (topMover.change < -2) {
            return `${topMover.currency} is declining (${topMover.change.toFixed(2)}%). Customers may want to wait before converting to this currency.`;
        }
        return 'Market is stable. Normal exchange rates apply for all currencies.';
    }
}

// Generate advanced AI recommendations
function generateAdvancedAIRecommendations() {
    // Analyze account health
    Object.entries(accounts).forEach(([accountNum, account]) => {
        if (account.transactions && account.transactions.length > 0) {
            // Check for spending patterns
            const recentTransactions = account.transactions.slice(0, 10);
            const withdrawals = recentTransactions.filter(t => t.amount < 0);
            const deposits = recentTransactions.filter(t => t.amount > 0);
            
            // Low balance warning
            if (account.balance < 100 && withdrawals.length > deposits.length) {
                addAIRecommendation(
                    'Low Balance Alert',
                    `Account ${accountNum} (${account.name}) has low balance ($${account.balance.toFixed(2)}) with frequent withdrawals. Consider reaching out to customer.`
                );
            }
            
            // High activity pattern
            if (recentTransactions.length >= 10) {
                const last24h = recentTransactions.filter(t => {
                    const tDate = new Date(t.date);
                    const now = new Date();
                    return (now - tDate) < 86400000; // 24 hours
                });
                
                if (last24h.length >= 5) {
                    addAIRecommendation(
                        'High Activity Detected',
                        `Account ${accountNum} has ${last24h.length} transactions in the last 24 hours. Monitor for unusual patterns.`
                    );
                }
            }
            
            // Large transaction pattern
            const largeTransactions = recentTransactions.filter(t => Math.abs(t.amount) > 500);
            if (largeTransactions.length >= 3) {
                addAIRecommendation(
                    'Large Transaction Pattern',
                    `Account ${accountNum} has multiple large transactions (>$500). Verify customer identity if needed.`
                );
            }
        }
    });
}
