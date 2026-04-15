/* ==================== Order Page Functions ==================== */

// Currency exchange rates (relative to USD)
const exchangeRates = {
    'USD': 1,
    'EUR': 0.92,
    'GBP': 0.79,
    'JPY': 149.5,
    'AUD': 1.53,
    'CAD': 1.36,
    'INR': 83.12,
    'MXN': 17.05
};

const currencySymbols = {
    'USD': '$',
    'EUR': '€',
    'GBP': '£',
    'JPY': '¥',
    'AUD': 'A$',
    'CAD': 'C$',
    'INR': '₹',
    'MXN': 'Mex$'
};

// Rank Details
const rankDetails = {
    'nebula': {
        name: 'Nebula',
        price: 4.99,
        description: 'Custom Username Color, 2x Exp Boost, /home command, Priority Support, Special Chat Tag'
    },
    'eclipse': {
        name: 'Eclipse',
        price: 9.99,
        description: 'Custom Username Color, 3x Exp Boost, Unlimited /home, VIP Chat Access, Exclusive Cosmetics, Priority Queue, Custom Particle Effects'
    },
    'soul': {
        name: 'Soul',
        price: 19.99,
        description: 'Everything in Eclipse, 5x Exp Boost, Custom Pet, Admin Commands Access, Exclusive Events, Custom Mount, 24/7 Premium Support, Lifetime Cosmetics'
    }
};

let selectedRank = 'nebula';
let selectedCurrency = 'USD';
let selectedPaymentMethod = 'creditCard';
let selectedCrypto = null;
let discountPercentage = 25; // Default 25% off
const SECRET_CODE = 'nebula50'; // Secret code for 50% off

// Initialize page on load
document.addEventListener('DOMContentLoaded', () => {
    initializeOrderPage();
});

function initializeOrderPage() {
    // Get rank from URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const rank = urlParams.get('rank') || 'nebula';
    selectedRank = rank.toLowerCase();
    
    // Load rank details
    loadRankDetails();
    
    // Set appropriate tab as active
    document.querySelectorAll('.rank-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    const rankTabs = Array.from(document.querySelectorAll('.rank-tab'));
    const activeTab = rankTabs.find(tab => tab.textContent.toLowerCase().includes(selectedRank.split(' ')[0]));
    if (activeTab) {
        activeTab.classList.add('active');
    }
    
    // Set first payment method as default
    selectPaymentMethod('creditCard');
    
    // Update prices
    updatePrices();
}

function loadRankDetails() {
    const rank = rankDetails[selectedRank];
    if (!rank) return;
    
    document.getElementById('rankName').textContent = rank.name;
    document.getElementById('rankDescription').textContent = rank.description;
    updatePrices();
}

function changeCurrency() {
    selectedCurrency = document.getElementById('currency').value;
    updatePrices();
}

function switchRank(rank, event) {
    event.preventDefault();
    selectedRank = rank.toLowerCase();
    loadRankDetails();
    
    // Update tab active states
    document.querySelectorAll('.rank-tab').forEach(tab => {
        const tabText = tab.querySelector('.tab-name')?.textContent.toLowerCase();
        if (tabText === rank.toLowerCase()) {
            tab.classList.add('active');
        } else {
            tab.classList.remove('active');
        }
    });
}

function applyDiscountCode() {
    const codeInput = document.getElementById('discountCode');
    const code = codeInput.value.trim().toLowerCase();
    
    if (!code) {
        showNotification('Please enter a discount code', 'error');
        return;
    }
    
    if (code === SECRET_CODE) {
        discountPercentage = 50;
        showNotification('🎉 Secret code activated! 50% Off!', 'success');
        codeInput.disabled = true;
        codeInput.style.opacity = '0.5';
        document.querySelector('.btn-apply-code').disabled = true;
        document.querySelector('.btn-apply-code').style.opacity = '0.5';
        
        // Update promo code display
        document.getElementById('displayedPromoCode').textContent = code.toUpperCase();
        
        updatePrices();
    } else {
        showNotification('Invalid code', 'error');
    }
}

function updatePrices() {
    const rank = rankDetails[selectedRank];
    const basePrice = rank.price;
    const rate = exchangeRates[selectedCurrency];
    const symbol = currencySymbols[selectedCurrency];
    
    // Convert base price
    let convertedPrice = (basePrice * rate).toFixed(2);
    
    // Format price based on currency
    if (selectedCurrency === 'JPY') {
        convertedPrice = Math.round(basePrice * rate);
    }
    
    // Calculate subtotal
    const subtotal = parseFloat(convertedPrice);
    
    // Calculate discount
    const discountAmount = (subtotal * discountPercentage / 100).toFixed(2);
    
    // Calculate after discount
    const afterDiscount = (subtotal - parseFloat(discountAmount)).toFixed(2);
    
    // Calculate tax (10% on discounted price)
    const tax = (afterDiscount * 0.10).toFixed(2);
    
    // Calculate total
    const total = (parseFloat(afterDiscount) + parseFloat(tax)).toFixed(2);
    
    // Update display
    document.getElementById('subtotal').textContent = `${symbol}${convertedPrice}`;
    document.getElementById('discountAmount').textContent = `-${symbol}${discountAmount}`;
    document.getElementById('taxAmount').textContent = `${symbol}${tax}`;
    document.getElementById('total').textContent = `${symbol}${total}`;
    
    // Update discount badge
    const badgeElement = document.querySelector('.discount-badge-25');
    if (badgeElement) {
        badgeElement.textContent = `🏷️ ${discountPercentage}% Off Applied!`;
    }
}

function selectPaymentMethod(method) {
    selectedPaymentMethod = method;
    
    // Update visual selection
    document.querySelectorAll('.payment-method-card').forEach(card => {
        card.classList.remove('active');
    });
    
    event.currentTarget.classList.add('active');
    
    // Hide all forms
    document.querySelectorAll('.payment-form').forEach(form => {
        form.classList.add('payment-form-hidden');
    });
    
    // Show selected form
    if (method === 'creditCard') {
        document.getElementById('creditCardForm').classList.remove('payment-form-hidden');
    } else if (method === 'paypal') {
        document.getElementById('paypalForm').classList.remove('payment-form-hidden');
    } else if (method === 'googlePay') {
        document.getElementById('googlePayForm').classList.remove('payment-form-hidden');
    } else if (method === 'applePay') {
        document.getElementById('applePayForm').classList.remove('payment-form-hidden');
    } else if (method === 'crypto') {
        document.getElementById('cryptoForm').classList.remove('payment-form-hidden');
    }
}

function selectCrypto(crypto) {
    selectedCrypto = crypto;
    
    // Update visual selection
    document.querySelectorAll('.crypto-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    event.currentTarget.classList.add('active');
}

function processPayment(method) {
    const rank = rankDetails[selectedRank];
    const currency = selectedCurrency;
    
    // Get Minecraft username from the visible form
    const usernameInput = document.querySelector('.payment-form:not(.payment-form-hidden) .minecraft-username');
    if (!usernameInput || !usernameInput.value.trim()) {
        showNotification('Please enter your Minecraft username', 'error');
        return;
    }
    
    const minecraftUsername = usernameInput.value.trim();
    
    // Validate Minecraft username (3-16 characters, alphanumeric and underscore)
    if (!/^[a-zA-Z0-9_]{3,16}$/.test(minecraftUsername)) {
        showNotification('Invalid Minecraft username. Use 3-16 characters (letters, numbers, underscore only)', 'error');
        return;
    }
    
    if (method === 'creditCard') {
        const cardNumber = document.querySelector('#creditCardForm input[placeholder="1234 5678 9012 3456"]').value;
        const cardholderName = document.querySelector('#creditCardForm input[placeholder="John Doe"]').value;
        
        if (!cardNumber || !cardholderName) {
            showNotification('Please fill in all card details', 'error');
            return;
        }
        
        // Validate card number (simple check)
        if (cardNumber.replace(/\s/g, '').length < 13) {
            showNotification('Invalid card number', 'error');
            return;
        }
        
        showNotification('Processing credit card payment for ' + minecraftUsername + '...', 'info');
    } else if (method === 'paypal') {
        showNotification('Redirecting to PayPal for ' + minecraftUsername + '...', 'info');
        setTimeout(() => {
            window.open('https://www.paypal.com', '_blank');
        }, 1000);
        return;
    } else if (method === 'googlePay') {
        showNotification('Processing Google Pay for ' + minecraftUsername + '...', 'info');
    } else if (method === 'applePay') {
        showNotification('Processing Apple Pay for ' + minecraftUsername + '...', 'info');
    } else if (method === 'crypto') {
        if (!selectedCrypto) {
            showNotification('Please select a cryptocurrency', 'error');
            return;
        }
        showNotification(`Generating ${selectedCrypto.toUpperCase()} wallet for ${minecraftUsername}...`, 'info');
    }
    
    // Simulate payment processing
    setTimeout(() => {
        showNotification('✅ Payment successful! Rank activated for ' + minecraftUsername, 'success');
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 2000);
    }, 2000);
}

function goBack() {
    window.history.back();
}

// Enhanced notification function with types
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    
    let bgColor = 'linear-gradient(135deg, #00b4ff, #00ff88)';
    let textColor = '#0a0e27';
    
    if (type === 'error') {
        bgColor = 'linear-gradient(135deg, #ff6b6b, #ff4757)';
    } else if (type === 'info') {
        bgColor = 'linear-gradient(135deg, #ffa502, #ffc107)';
    }
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${bgColor};
        color: ${textColor};
        padding: 15px 25px;
        border-radius: 8px;
        font-weight: 600;
        z-index: 10000;
        animation: slideInRight 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Format card number with spaces
document.addEventListener('DOMContentLoaded', () => {
    const cardInput = document.querySelector('#creditCardForm input[placeholder="1234 5678 9012 3456"]');
    if (cardInput) {
        cardInput.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\s/g, '');
            let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
            e.target.value = formattedValue;
        });
    }
    
    const expiryInput = document.querySelector('#creditCardForm input[placeholder="MM/YY"]');
    if (expiryInput) {
        expiryInput.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length >= 2) {
                value = value.slice(0, 2) + '/' + value.slice(2, 4);
            }
            e.target.value = value;
        });
    }
    
    // Add event listeners to all minecraft username inputs to update display
    const usernameInputs = document.querySelectorAll('.minecraft-username');
    usernameInputs.forEach(input => {
        input.addEventListener('input', (e) => {
            const username = e.target.value.trim();
            if (username) {
                document.getElementById('displayedUsername').textContent = username;
            } else {
                document.getElementById('displayedUsername').textContent = 'Not set';
            }
        });
    });
});
