// Mobile Navigation Toggle
const mobileBtn = document.getElementById('mobileMenuBtn');
const navMenu = document.getElementById('navMenu');

mobileBtn.addEventListener('click', () => {
    navMenu.classList.toggle('show');
});

// Dynamic Fee Summary Calculation
function calcTotal() {
    const regFee = 500;
    const pkgFee = parseInt(document.getElementById('pkgSelect').value) || 0;
    const suppFee = parseInt(document.getElementById('suppSelect').value) || 0;
    const grandTotal = regFee + pkgFee + suppFee;

    const summaryBox = document.getElementById('calcSummary');
    summaryBox.innerHTML = `
        <strong>Payment Breakdown:</strong><br>
        • Registration Fee (One-Time): Rs. ${regFee.toLocaleString()}<br>
        • Selected Package: Rs. ${pkgFee.toLocaleString()}<br>
        • Supplement: Rs. ${suppFee.toLocaleString()}<br>
        <hr style="border-color:#334155; margin:8px 0;">
        <strong style="color:#ff2a2e; font-size:16px;">Total Payable at Gym Counter: Rs. ${grandTotal.toLocaleString()}</strong>
    `;
}

// Pre-select package from plan card button
function selectPkg(val) {
    document.getElementById('pkgSelect').value = val;
    calcTotal();
}

// Initial calculation on page load
calcTotal();

// Gym Enrollment Form Submission to WhatsApp
document.getElementById('gymForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('fullName').value;
    const phone = document.getElementById('phoneNum').value;
    const pkgText = document.getElementById('pkgSelect').options[document.getElementById('pkgSelect').selectedIndex].text;
    const suppText = document.getElementById('suppSelect').options[document.getElementById('suppSelect').selectedIndex].text;

    const message = `*NEW GYM ADMISSION APPLICATION*%0A%0A` +
                    `*Name:* ${name}%0A` +
                    `*Phone:* ${phone}%0A` +
                    `*Package:* ${pkgText}%0A` +
                    `*Supplement:* ${suppText}%0A%0A` +
                    `Please process my admission at Umair Fitness Harappa.`;

    const whatsappURL = `https://wa.me/923072589257?text=${message}`;
    window.open(whatsappURL, '_blank');
});

// BMI Calculator Logic
document.getElementById('bmiForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const weight = parseFloat(document.getElementById('bmiWeight').value);
    const heightCm = parseFloat(document.getElementById('bmiHeight').value);

    if (weight > 0 && heightCm > 0) {
        const heightM = heightCm / 100;
        const bmi = (weight / (heightM * heightM)).toFixed(1);

        document.getElementById('bmiScore').innerText = bmi;

        let status = '';
        if (bmi < 18.5) {
            status = 'Underweight (Gain Lean Mass)';
        } else if (bmi >= 18.5 && bmi <= 24.9) {
            status = 'Normal Weight (Maintain & Tone)';
        } else if (bmi >= 25 && bmi <= 29.9) {
            status = 'Overweight (Fat Loss Plan Recommended)';
        } else {
            status = 'Obese (High-Intensity Cardio & Diet Needed)';
        }

        document.getElementById('bmiStatus').innerText = status;
        document.getElementById('bmiResult').style.display = 'block';
    }
});