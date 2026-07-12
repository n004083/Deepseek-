function calculateLoan(principal, annualRate, months) {
  const monthlyRate = annualRate / 100 / 12;
  if (monthlyRate === 0) {
    return {
      monthlyPayment: principal / months,
      totalPayment: principal,
      totalInterest: 0
    };
  }
  const monthlyPayment = principal * monthlyRate * Math.pow(1 + monthlyRate, months) / 
    (Math.pow(1 + monthlyRate, months) - 1);
  const totalPayment = monthlyPayment * months;
  const totalInterest = totalPayment - principal;
  return {
    monthlyPayment,
    totalPayment,
    totalInterest
  };
}

function initCalculator() {
  const amountSlider = document.getElementById('amount-slider');
  const amountInput = document.getElementById('amount-input');
  const termSlider = document.getElementById('term-slider');
  const termInput = document.getElementById('term-input');
  const rateSlider = document.getElementById('rate-slider');
  const rateInput = document.getElementById('rate-input');
  const resultMonthly = document.getElementById('result-monthly');
  const resultTotal = document.getElementById('result-total');
  const resultInterest = document.getElementById('result-interest');

  if (!amountSlider || !amountInput) return;

  function updateCalculator() {
    const principal = parseFloat(amountInput.value) * 10000;
    const annualRate = parseFloat(rateInput.value);
    const months = parseInt(termInput.value);
    
    const result = calculateLoan(principal, annualRate, months);
    
    resultMonthly.textContent = result.monthlyPayment.toFixed(2);
    resultTotal.textContent = result.totalPayment.toFixed(2);
    resultInterest.textContent = result.totalInterest.toFixed(2);
  }

  amountSlider.addEventListener('input', (e) => {
    amountInput.value = e.target.value;
    updateCalculator();
  });

  amountInput.addEventListener('input', (e) => {
    let val = parseFloat(e.target.value);
    if (val < 1) val = 1;
    if (val > 500) val = 500;
    amountSlider.value = val;
    updateCalculator();
  });

  termSlider.addEventListener('input', (e) => {
    termInput.value = e.target.value;
    updateCalculator();
  });

  termInput.addEventListener('input', (e) => {
    let val = parseInt(e.target.value);
    if (val < 3) val = 3;
    if (val > 120) val = 120;
    termSlider.value = val;
    updateCalculator();
  });

  rateSlider.addEventListener('input', (e) => {
    rateInput.value = e.target.value;
    updateCalculator();
  });

  rateInput.addEventListener('input', (e) => {
    let val = parseFloat(e.target.value);
    if (val < 3) val = 3;
    if (val > 10) val = 10;
    rateSlider.value = val;
    updateCalculator();
  });

  updateCalculator();
}

document.addEventListener('DOMContentLoaded', initCalculator);
