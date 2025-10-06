const amountInput = document.getElementById("amount");
const fromCurrency = document.getElementById("from-currency");
const toCurrency = document.getElementById("to-currency");
const resultDiv = document.getElementById("result");
const swapBtn = document.getElementById("swap-btn");
const fromFlag = document.getElementById("from-flag");
const toFlag = document.getElementById("to-flag");

// Predefined exchange rates
const exchangeRates = {
    USD: { USD: 1, EUR: 0.92, INR: 83, GBP: 0.79, JPY: 147 },
    EUR: { USD: 1.09, EUR: 1, INR: 90, GBP: 0.86, JPY: 160 },
    INR: { USD: 0.012, EUR: 0.011, INR: 1, GBP: 0.0095, JPY: 1.78 },
    GBP: { USD: 1.27, EUR: 1.16, INR: 105, GBP: 1, JPY: 185 },
    JPY: { USD: 0.0068, EUR: 0.0063, INR: 0.56, GBP: 0.0054, JPY: 1 },
};

// Country flags mapping
const flags = {
    USD: "https://flagcdn.com/us.svg",
    EUR: "https://flagcdn.com/eu.svg",
    INR: "https://flagcdn.com/in.svg",
    GBP: "https://flagcdn.com/gb.svg",
    JPY: "https://flagcdn.com/jp.svg",
};

// Function to update flags
function updateFlags() {
    fromFlag.src = flags[fromCurrency.value];
    toFlag.src = flags[toCurrency.value];
}

// Convert function
function convertCurrency() {
    const amount = parseFloat(amountInput.value);
    if (isNaN(amount)) {
        resultDiv.textContent = "Please enter a valid amount!";
        return;
    }
    const rate = exchangeRates[fromCurrency.value][toCurrency.value];
    const converted = (amount * rate).toFixed(2);
    resultDiv.textContent = `${amount} ${fromCurrency.value} = ${converted} ${toCurrency.value}`;
}

// Event listeners
amountInput.addEventListener("input", convertCurrency);
fromCurrency.addEventListener("change", () => { updateFlags(); convertCurrency(); });
toCurrency.addEventListener("change", () => { updateFlags(); convertCurrency(); });
swapBtn.addEventListener("click", () => {
    const temp = fromCurrency.value;
    fromCurrency.value = toCurrency.value;
    toCurrency.value = temp;
    updateFlags();
    convertCurrency();
});

// Initialize flags and result
updateFlags();
convertCurrency();
