document.addEventListener('DOMContentLoaded', () => {
    const orderForm = document.getElementById('order-form');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const addressInput = document.getElementById('address');
    const coffeeSelect = document.getElementById('coffee');
    const addonCheckboxes = document.querySelectorAll('input[name="addons"]');
    const orderTypeRadios = document.querySelectorAll('input[name="orderType"]');
    const paymentMethodSelect = document.getElementById('paymentMethod');
    const totalPriceSpan = document.querySelector('.total-price span');

    const showError = (fieldId, message) => {
        const errorElement = document.getElementById(fieldId + '-error');
        if (errorElement) {
            errorElement.textContent = message;
            errorElement.style.display = 'block';
        }

        const inputElement = document.getElementById(fieldId);
        if (inputElement) {
            inputElement.classList.add('input-error');
        }
    };

    const clearError = (fieldId) => {
        const errorElement = document.getElementById(fieldId + '-error');
        if (errorElement) {
            errorElement.textContent = '';
            errorElement.style.display = 'none';
        }

        const inputElement = document.getElementById(fieldId);
        if (inputElement) {
            inputElement.classList.remove('input-error');
        }
    };

    const updateTotalPrice = () => {
        let total = 0;

        const selectedCoffeeOption = coffeeSelect.options[coffeeSelect.selectedIndex];
        if (selectedCoffeeOption && selectedCoffeeOption.value !== '') {
            const coffeePrice = parseFloat(selectedCoffeeOption.getAttribute('data-price'));
            if (!isNaN(coffeePrice)) {
                total += coffeePrice;
            }
        }

        addonCheckboxes.forEach(checkbox => {
            if (checkbox.checked) {
                const addonPrice = parseFloat(checkbox.getAttribute('data-price'));
                if (!isNaN(addonPrice)) {
                    total += addonPrice;
                }
            }
        });

        if (totalPriceSpan) {
            totalPriceSpan.textContent = `$${total.toFixed(2)}`;
        }
    };

    const validateName = () => {
        const nameValue = nameInput.value.trim();
        if (nameValue === '') {
            showError('name', 'Full name is required.');
            return false;
        }
        clearError('name');
        return true;
    };

    const validateEmail = () => {
        const emailValue = emailInput.value.trim();
        if (emailValue === '') {
            showError('email', 'Email address is required.');
            return false;
        }
        clearError('email');
        return true;
    };

    const validateAddress = () => {
        const selectedOrderType = document.querySelector('input[name="orderType"]:checked');
        if (selectedOrderType && selectedOrderType.value !== 'delivery') {
            clearError('address');
            return true;
        }

        const addressValue = addressInput.value.trim();
        if (addressValue === '') {
            showError('address', 'Delivery address is required.');
            return false;
        }
        if (addressValue.length < 10) {
            showError('address', 'Address must be at least 10 characters long.');
            return false;
        }
        clearError('address');
        return true;
    };

    const validateCoffee = () => {
        if (coffeeSelect.value === '') {
            showError('coffee', 'Please select your coffee.');
            return false;
        }
        clearError('coffee');
        return true;
    };

    const validateOrderType = () => {
        const selectedOrderType = document.querySelector('input[name="orderType"]:checked');
        if (!selectedOrderType) {
            showError('orderType', 'Please select an order type.');
            return false;
        }
        clearError('orderType');
        return true;
    };

    const validatePaymentMethod = () => {
        if (paymentMethodSelect.value === '') {
            showError('paymentMethod', 'Please select a payment method.');
            return false;
        }
        clearError('paymentMethod');
        return true;
    };

    updateTotalPrice();

    coffeeSelect.addEventListener('change', () => {
        updateTotalPrice();
        validateCoffee();
    });

    addonCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', updateTotalPrice);
    });

    orderTypeRadios.forEach(radio => {
        radio.addEventListener('change', () => {
            validateOrderType();
            validateAddress();
        });
    });

    nameInput.addEventListener('blur', validateName);
    emailInput.addEventListener('blur', validateEmail);
    addressInput.addEventListener('blur', validateAddress);
    coffeeSelect.addEventListener('blur', validateCoffee);
    paymentMethodSelect.addEventListener('change', validatePaymentMethod);

    orderForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const isNameValid = validateName();
        const isEmailValid = validateEmail();
        const isAddressValid = validateAddress();
        const isCoffeeValid = validateCoffee();
        const isOrderTypeValid = validateOrderType();
        const isPaymentValid = validatePaymentMethod();

        if (isNameValid && isEmailValid && isAddressValid && isCoffeeValid && isOrderTypeValid && isPaymentValid) {
            alert('Order submitted successfully!');
            orderForm.reset();
            updateTotalPrice();
        }
    });
});