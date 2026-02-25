// Additional improvements for ATM simulation
// This file contains updated functions for deposit, transfer, and performDeposit

// Updated deposit function with limits and confirmation
function depositUpdated() {
    const amount = parseFloat(document.getElementById('depositAmount').value);
    const selectedCurrency = document.getElementById('depositCurrency').value;
    
    if (!amount || amount <= 0) {
        showNotification('❌ Please enter a valid amount greater than zero', 'error');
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
    
    // Check limits
    if (usdAmount < TRANSACTION_LIMITS.deposit.min) {
        showNotification(`❌ Minimum deposit is $${TRANSACTION_LIMITS.deposit.min} USD equivalent`, 'error');
        return;
    }
    
    if (usdAmount > TRANSACTION_LIMITS.deposit.max) {
        showNotification(`❌ Maximum deposit is $${TRANSACTION_LIMITS.deposit.max} USD equivalent`, 'error');
        return;
    }
    
    // Show confirmation before processing
    showTransactionConfirmation('deposit', displayAmount, selectedCurrency, () => {
        performDeposit(usdAmount, selectedCurrency, displayAmount);
    }, usdAmount);
}

// Updated performDeposit to show "Another Transaction" screen
function performDepositUpdated(amount, displayCurrency = null, displayAmount = null) {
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
        message += `${tc('addedLabel')}: ${amount.toFixed(2)} USD\n\n`;
    } else {
        message += `${tc('amountLabel')}: ${amount.toFixed(2)} USD\n\n`;
    }
    
    message += `💳 ${tc('balanceUpdated')}`;
    
    showNotification(message, 'success');
    document.getElementById('depositAmount').value = '';
    
    // Show "Another Transaction" screen
    document.getElementById('completeMessage').textContent = 'Your deposit has been processed successfully.';
    showScreen('anotherTransactionScreen');
}

// Updated transfer function with better error messages and limits
function transferUpdated() {
    const toAccount = document.getElementById('transferAccount').value;
    const amount = parseFloat(document.getElementById('transferAmount').value);
    
    if (!toAccount || !amount) {
        showNotification('❌ Please enter both account number and amount', 'error');
        return;
    }
    
    if (!accounts[toAccount]) {
        showNotification('❌ Invalid account number. Please check and try again.', 'error');
        return;
    }
    
    if (toAccount === currentAccount) {
        showNotification('❌ Cannot transfer to the same account', 'error');
        return;
    }
    
    if (amount <= 0) {
        showNotification('❌ Please enter a valid amount greater than zero', 'error');
        return;
    }
    
    // Check limits
    if (amount < TRANSACTION_LIMITS.transfer.min) {
        showNotification(`❌ Minimum transfer is $${TRANSACTION_LIMITS.transfer.min} USD`, 'error');
        return;
    }
    
    if (amount > TRANSACTION_LIMITS.transfer.max) {
        showNotification(`❌ Maximum transfer is $${TRANSACTION_LIMITS.transfer.max} USD`, 'error');
        return;
    }
    
    if (accounts[currentAccount].balance < amount) {
        const available = accounts[currentAccount].balance.toFixed(2);
        showNotification(`❌ Insufficient funds! Available balance: $${available}. You need $${(amount - accounts[currentAccount].balance).toFixed(2)} more.`, 'error');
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
                performTransferUpdated(toAccount, amount, anomalyAnalysis);
            }
        }, 500);
        return;
    }
    
    performTransferUpdated(toAccount, amount, anomalyAnalysis);
}

// Updated performTransfer to show "Another Transaction" screen
function performTransferUpdated(toAccount, amount, anomalyAnalysis) {
    const toAccountName = accounts[toAccount].name;
    const message = `💳 ${tc('transferConfirm')}:\n\n` +
        `${tc('fromLabel')}: ${accounts[currentAccount].name}\n` +
        `${tc('toLabel')}: ${toAccountName}\n` +
        `${tc('amountLabel')}: ${amount.toFixed(2)}\n\n` +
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
    showNotification(`✅ ${tc('transferCompleted')}: ${amount.toFixed(2)} ${tc('toLabel')} ${toAccountName}`, 'success');
    document.getElementById('transferAccount').value = '';
    document.getElementById('transferAmount').value = '';
    
    // Show "Another Transaction" screen
    document.getElementById('completeMessage').textContent = 'Your transfer has been completed successfully.';
    showScreen('anotherTransactionScreen');
}

// Instructions for manual integration:
// Replace the deposit() function in script.js with depositUpdated()
// Replace the performDeposit() function in script.js with performDepositUpdated()
// Replace the transfer() function in script.js with transferUpdated()
// Replace the performTransfer() function in script.js with performTransferUpdated()
