document.addEventListener('DOMContentLoaded', () => {
    const page = window.location.pathname;

    if (page.includes('invest.html')) {
        handleInvestmentPage();
    } else if (page.includes('portfolio.html')) {
        handlePortfolioPage();
    } else if (page.includes('failure.html')) {
        handleFailurePage();
    }
});

function handleInvestmentPage() {
    const params = new URLSearchParams(window.location.search);
    const crypto = params.get('crypto');

    if (crypto) {
        document.getElementById('crypto-name').textContent = crypto;
        document.getElementById('crypto-name-2').textContent = crypto;
    }

    const payButton = document.getElementById('pay-button');
    const paymentDetails = document.getElementById('payment-details');
    const amountInput = document.getElementById('amount');
    const successButton = document.getElementById('confirm-payment-success');
    const failureButton = document.getElementById('confirm-payment-failure');

    payButton.addEventListener('click', () => {
        const amount = parseInt(amountInput.value, 10);
        if (isNaN(amount) || amount < 500) {
            alert('Minimum investment amount is Rs. 500.');
            return;
        }
        paymentDetails.classList.remove('hidden');
    });

    successButton.addEventListener('click', () => {
        const amount = parseInt(amountInput.value, 10);
        const investment = {
            crypto: crypto,
            amount: amount,
            date: new Date().toLocaleString()
        };

        let investments = JSON.parse(localStorage.getItem('investments')) || [];
        investments.push(investment);
        localStorage.setItem('investments', JSON.stringify(investments));
        localStorage.setItem('lastCrypto', crypto); // Store for retry scenario

        window.location.href = 'success.html';
    });

    failureButton.addEventListener('click', () => {
        localStorage.setItem('lastCrypto', crypto); // Store for retry scenario
        window.location.href = 'failure.html';
    });
}

function handlePortfolioPage() {
    const portfolioList = document.getElementById('portfolio-list');
    const investments = JSON.parse(localStorage.getItem('investments')) || [];

    if (investments.length === 0) {
        portfolioList.innerHTML = '<p>You have no investments yet.</p>';
        return;
    }

    let html = '<h2>Your Investments</h2>';
    investments.forEach(investment => {
        html += `
            <div class="portfolio-item">
                <p><strong>Cryptocurrency:</strong> ${investment.crypto}</p>
                <p><strong>Amount:</strong> Rs. ${investment.amount}</p>
                <p><strong>Date:</strong> ${investment.date}</p>
            </div>
        `;
    });
    portfolioList.innerHTML = html;
}

function handleFailurePage() {
    const retryButton = document.getElementById('retry-button');
    retryButton.addEventListener('click', (e) => {
        e.preventDefault();
        const lastCrypto = localStorage.getItem('lastCrypto');
        if (lastCrypto) {
            window.location.href = `invest.html?crypto=${lastCrypto}`;
        } else {
            // Fallback if lastCrypto is not found
            window.location.href = 'index.html';
        }
    });
}
