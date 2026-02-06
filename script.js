document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('ageForm');
    const result = document.getElementById('result');
    const resetBtn = document.getElementById('resetBtn');
    
    let intervalId = null;
    let birthDate = null;

    // Set max date to today
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('birthdate').max = today;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value.trim();
        const birthdateValue = document.getElementById('birthdate').value;
        const gender = document.getElementById('gender').value;

        if (!name || !birthdateValue || !gender) return;

        birthDate = new Date(birthdateValue + 'T00:00:00');
        
        // Update result header
        document.getElementById('resultName').textContent = name;
        const genderBadge = document.getElementById('resultGender');
        genderBadge.textContent = gender === 'masculino' ? '♂ Masculino' : '♀ Feminino';
        genderBadge.className = `gender-badge ${gender}`;

        // Hide form and show result
        form.style.display = 'none';
        result.classList.remove('hidden');

        // Start the live counter
        updateAge();
        if (intervalId) clearInterval(intervalId);
        intervalId = setInterval(updateAge, 1000);
    });

    resetBtn.addEventListener('click', () => {
        if (intervalId) {
            clearInterval(intervalId);
            intervalId = null;
        }
        form.reset();
        form.style.display = 'block';
        result.classList.add('hidden');
    });

    function updateAge() {
        if (!birthDate) return;

        const now = new Date();
        
        // Calculate precise age
        let years = now.getFullYear() - birthDate.getFullYear();
        let months = now.getMonth() - birthDate.getMonth();
        let days = now.getDate() - birthDate.getDate();
        let hours = now.getHours() - birthDate.getHours();
        let minutes = now.getMinutes() - birthDate.getMinutes();
        let seconds = now.getSeconds() - birthDate.getSeconds();

        // Adjust for negative values
        if (seconds < 0) {
            seconds += 60;
            minutes--;
        }
        if (minutes < 0) {
            minutes += 60;
            hours--;
        }
        if (hours < 0) {
            hours += 24;
            days--;
        }
        if (days < 0) {
            const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
            days += prevMonth.getDate();
            months--;
        }
        if (months < 0) {
            months += 12;
            years--;
        }

        // Update DOM
        document.getElementById('years').textContent = years;
        document.getElementById('months').textContent = months;
        document.getElementById('days').textContent = days;
        document.getElementById('hours').textContent = hours;
        document.getElementById('minutes').textContent = minutes;
        document.getElementById('seconds').textContent = seconds;

        // Calculate total days
        const totalMs = now - birthDate;
        const totalDays = Math.floor(totalMs / (1000 * 60 * 60 * 24));
        document.getElementById('totalDays').textContent = formatNumber(totalDays);

        // Estimate heartbeats (avg 80 bpm)
        const totalMinutes = Math.floor(totalMs / (1000 * 60));
        const heartbeats = totalMinutes * 80;
        document.getElementById('heartbeats').textContent = formatNumber(heartbeats);

        // Nights slept (approximately total days - some adjustment for infancy)
        document.getElementById('sleeps').textContent = formatNumber(totalDays);
    }

    function formatNumber(num) {
        return num.toLocaleString('pt-BR');
    }
});
