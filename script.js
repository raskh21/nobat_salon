// تبدیل تاریخ میلادی به شمسی
function toJalali(date) {
    const jDate = jalaali.toJalaali(date.getFullYear(), date.getMonth() + 1, date.getDate());
    return `${jDate.jy}/${jDate.jm.toString().padStart(2, '0')}/${jDate.jd.toString().padStart(2, '0')}`;
}

// توابع نمایش صفحات
function showScreen(screenId) {
    document.querySelectorAll('[id$="-screen"]').forEach(screen => {
        screen.classList.add('hidden');
    });
    document.getElementById(screenId).classList.remove('hidden');
}

function showHome() { showScreen('home-screen'); }
function showServices() { showScreen('services-screen'); }
function showAppointments() { showScreen('appointments-screen'); }
function showProfile() { showScreen('profile-screen'); }

// سایر توابع جاوااسکریپت را اینجا قرار دهید