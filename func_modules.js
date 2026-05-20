function isValidNumber(value) {
    return typeof value === 'number' && Number.isFinite(value);
}

function addition(a, b) {
    if (!isValidNumber(a) || !isValidNumber(b)) {
        throw new TypeError('Both arguments must be valid numbers');
    }
    return a + b;
}

function subtraction(a, b) {
    if (!isValidNumber(a) || !isValidNumber(b)) {
        throw new TypeError('Both arguments must be valid numbers');
    }
    return a - b;
}

function multiplication(a, b) {
    if (!isValidNumber(a) || !isValidNumber(b)) {
        throw new TypeError('Both arguments must be valid numbers');
    }
    return a * b;
}

function division(a, b) {
    if (!isValidNumber(a) || !isValidNumber(b)) {
        throw new TypeError('Both arguments must be valid numbers');
    }
    if (b === 0) {
        throw new Error('Division by zero is not allowed');
    }
    return a / b;
}

module.exports = {
    addition,
    subtraction,
    multiplication,
    division,
};
