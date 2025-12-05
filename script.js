const temperatureInput = document.getElementById('temperatureInput');
const fromUnit = document.getElementById('fromUnit');
const toUnit = document.getElementById('toUnit');
const convertBtn = document.getElementById('convertBtn');
const resultDiv = document.getElementById('result');
const temperatureDisplay = document.getElementById('temperatureDisplay');

function checkFormValidity() {
    const tempFilled = temperatureInput.value.trim() !== '';
    const fromFilled = fromUnit.value !== '';
    const toFilled = toUnit.value !== '';
    
    convertBtn.disabled = !(tempFilled && fromFilled && toFilled);
    if (tempFilled) {
        const value = parseFloat(temperatureInput.value);
        temperatureDisplay.textContent = value.toFixed(2);
    } else {
        temperatureDisplay.textContent = '0.00';
    }
    
    resultDiv.classList.add('hidden');
}

function convertTemperature(temp, from, to) {
    let temperature = parseFloat(temp);
    
    if (from === to) return temperature;
    
    let celsius;
    
    switch(from) {
        case 'celsius':
            celsius = temperature;
            break;
        case 'fahrenheit':
            celsius = (temperature - 32) * 5/9;
            break;
        case 'kelvin':
            celsius = temperature - 273.15;
            break;
        default:
            return temperature;
    }
    
    switch(to) {
        case 'celsius':
            return celsius;
        case 'fahrenheit':
            return (celsius * 9/5) + 32;
        case 'kelvin':
            return celsius + 273.15;
        default:
            return celsius;
    }
}

function showConversionResult() {
    const temp = temperatureInput.value;
    const from = fromUnit.value;
    const to = toUnit.value;
    
    if (!temp || !from || !to) return;
    
    const converted = convertTemperature(temp, from, to);
    
    const unitNames = {
        'celsius': 'Celsius',
        'fahrenheit': 'Fahrenheit', 
        'kelvin': 'Kelvin'
    };
    
    const resultText = `${parseFloat(temp)} ${unitNames[from]} is ${converted.toFixed(2)} ${unitNames[to]}`;
    
    resultDiv.textContent = resultText;
    resultDiv.classList.remove('hidden');
}

temperatureInput.addEventListener('input', checkFormValidity);
fromUnit.addEventListener('change', checkFormValidity);
toUnit.addEventListener('change', checkFormValidity);

convertBtn.addEventListener('click', function(e) {
    e.preventDefault();
    showConversionResult();
});

temperatureInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter' && !convertBtn.disabled) {
        e.preventDefault();
        showConversionResult();
    }
});

checkFormValidity();