// تغيير الثيم
document.addEventListener('DOMContentLoaded', function () {
    const themeBtn = document.getElementById('themeSwitcher');
    themeBtn && themeBtn.addEventListener('click', function () {
        document.body.classList.toggle('dark-theme');
    });

    // صفحة التحفيز
    const motivateBtn = document.getElementById('motivateBtn');
    if (motivateBtn) {
        motivateBtn.onclick = function() {
            const messages = [
                "الإصرار أساس النجاح، لا تتوقف!",
                "أنت قادر على تحقيق أحلامك مهما كانت الصعوبات.",
                "كل يوم جديد هو فرصة جديدة للتميز.",
                "تذكر أن المثابرة تصنع الفارق.",
                "الفشل خطوة في طريق النجاح، لا تيأس.",
                "أنت أقوى مما تتصور، فقط آمن بنفسك."
            ];
            const msgDiv = document.getElementById('motivateMsg');
            const randomMsg = messages[Math.floor(Math.random() * messages.length)];
            msgDiv.textContent = randomMsg;
        };
    }

    // صفحة آراء الطلاب
    const opinionForm = document.getElementById('opinionForm');
    if (opinionForm) {
        const opinionsList = document.getElementById('opinionsList');
        let opinions = [];
        // تحميل الآراء من التخزين المحلي
        if (localStorage.getItem('opinions')) {
            opinions = JSON.parse(localStorage.getItem('opinions'));
            renderOpinions();
        }
        opinionForm.onsubmit = function(e) {
            e.preventDefault();
            const name = document.getElementById('studentName').value.trim();
            const opinion = document.getElementById('studentOpinion').value.trim();
            if (name && opinion) {
                opinions.push({ name, opinion });
                localStorage.setItem('opinions', JSON.stringify(opinions));
                renderOpinions();
                opinionForm.reset();
            }
        };
        function renderOpinions() {
            let html = '<h4>آراء الطلاب:</h4>';
            if (opinions.length === 0) {
                html += '<p>لم يتم إضافة آراء بعد.</p>';
            } else {
                opinions.forEach(op => {
                    html += `<div class="opinion-item"><strong>${op.name}</strong>: ${op.opinion}</div>`;
                });
            }
            opinionsList.innerHTML = html;
        }
    }

    // صفحة تواصل معنا
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.onsubmit = function(e) {
            e.preventDefault();
            document.getElementById('contactResult').textContent = "تم استلام رسالتك بنجاح! شكرًا لتواصلك معنا.";
            contactForm.reset();
        };
    }
});