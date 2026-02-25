// API Service - Handles all backend communication
// This replaces localStorage with real API calls to the MEAN Stack backend

const API_BASE_URL = 'http://localhost:3000/api';

class APIService {
    constructor() {
        this.token = localStorage.getItem('authToken');
    }

    // Helper method to get auth headers
    getAuthHeaders() {
        return {
            'Content-Type': 'application/json',
            'x-auth-token': this.token || ''
        };
    }

    // Helper method to handle API responses
    async handleResponse(response) {
        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.error || data.message || 'API request failed');
        }
        
        return data;
    }

    // Authentication APIs
    async login(accountNumber, pin) {
        try {
            const response = await fetch(`${API_BASE_URL}/auth/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ accountNumber, pin })
            });

            const data = await this.handleResponse(response);
            
            // Store token
            this.token = data.token;
            localStorage.setItem('authToken', data.token);
            
            return data;
        } catch (error) {
            console.error('Login error:', error);
            throw error;
        }
    }

    // Account APIs
    async getBalance() {
        try {
            const response = await fetch(`${API_BASE_URL}/accounts/balance`, {
                method: 'GET',
                headers: this.getAuthHeaders()
            });

            return await this.handleResponse(response);
        } catch (error) {
            console.error('Get balance error:', error);
            throw error;
        }
    }

    async changePin(currentPin, newPin) {
        try {
            const response = await fetch(`${API_BASE_URL}/accounts/change-pin`, {
                method: 'PUT',
                headers: this.getAuthHeaders(),
                body: JSON.stringify({ currentPin, newPin })
            });

            return await this.handleResponse(response);
        } catch (error) {
            console.error('Change PIN error:', error);
            throw error;
        }
    }

    // Transaction APIs
    async getTransactions() {
        try {
            const response = await fetch(`${API_BASE_URL}/transactions`, {
                method: 'GET',
                headers: this.getAuthHeaders()
            });

            return await this.handleResponse(response);
        } catch (error) {
            console.error('Get transactions error:', error);
            throw error;
        }
    }

    async withdraw(amount, currency = 'USD') {
        try {
            const response = await fetch(`${API_BASE_URL}/transactions/withdraw`, {
                method: 'POST',
                headers: this.getAuthHeaders(),
                body: JSON.stringify({ amount, currency })
            });

            return await this.handleResponse(response);
        } catch (error) {
            console.error('Withdraw error:', error);
            throw error;
        }
    }

    async deposit(amount, currency = 'USD') {
        try {
            const response = await fetch(`${API_BASE_URL}/transactions/deposit`, {
                method: 'POST',
                headers: this.getAuthHeaders(),
                body: JSON.stringify({ amount, currency })
            });

            return await this.handleResponse(response);
        } catch (error) {
            console.error('Deposit error:', error);
            throw error;
        }
    }

    async transfer(toAccount, amount) {
        try {
            const response = await fetch(`${API_BASE_URL}/transactions/transfer`, {
                method: 'POST',
                headers: this.getAuthHeaders(),
                body: JSON.stringify({ toAccount, amount })
            });

            return await this.handleResponse(response);
        } catch (error) {
            console.error('Transfer error:', error);
            throw error;
        }
    }

    // Logout
    logout() {
        this.token = null;
        localStorage.removeItem('authToken');
    }

    // Check if user is authenticated
    isAuthenticated() {
        return !!this.token;
    }
}

// Create global instance
const apiService = new APIService();
