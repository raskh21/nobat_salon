// توابع اصلی برنامه
document.addEventListener('DOMContentLoaded', function() {
    // مقداردهی اولیه
    initializeApp();
    
    // تنظیم رویدادها
    setupEventListeners();
    
    // بارگیری داده‌های اولیه
    loadInitialData();
});

// مقداردهی اولیه برنامه
function initializeApp() {
    // تنظیم تاریخ امروز
    const today = persianDate.getToday();
    document.getElementById('appointment-date').value = today;
    document.getElementById('date-from').value = today;
    document.getElementById('date-to').value = today;
    document.getElementById('birthdate').value = '۱۳۷۰/۰۵/۱۵';
    
    // بررسی توکن احراز هویت
    const token = localStorage.getItem('rasekh_token');
    if (token) {
        // نمایش منوی مدیریت برای کاربران admin
        checkUserRole();
    }
    
    // درخواست مجوز نوتیفیکیشن
    if ('Notification' in window && Notification.permission === 'default') {
        Notification.requestPermission();
    }
}

// تنظیم رویدادها
function setupEventListeners() {
    // رویدادهای فرم‌ها
    document.getElementById('profile-form')?.addEventListener('submit', handleProfileSubmit);
    document.getElementById('appointment-form')?.addEventListener('submit', handleAppointmentSubmit);
    document.getElementById('employee-form')?.addEventListener('submit', handleEmployeeSubmit);
    document.getElementById('cashier-form')?.addEventListener('submit', handleCashierSubmit);
    
    // رویدادهای دکمه‌ها
    document.querySelectorAll('.time-slot').forEach(slot => {
        slot.addEventListener('click', handleTimeSlotClick);
    });
    
    document.querySelectorAll('.payment-method-btn').forEach(btn => {
        btn.addEventListener('click', handlePaymentMethodClick);
    });
    
    // رویدادهای منو
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', handleNavItemClick);
    });
    
    // رویدادهای فیلتر
    document.getElementById('filter-appointments')?.addEventListener('click', handleAppointmentFilter);
    document.getElementById('generate-report')?.addEventListener('click', handleReportGeneration);
}

// بارگیری داده‌های اولیه
async function loadInitialData() {
    try {
        // بارگیری خدمات
        const services = await api.getServices();
        renderServices(services);
        
        // بارگیری کارکنان
        const employees = await api.getEmployees();
        renderEmployees(employees);
        
        // بارگیری نوبت‌ها
        const appointments = await api.getAppointments();
        renderAppointments(appointments);
        
        // بارگیری گردش صندوق
        const cashFlow = await api.getCashFlow();
        renderCashFlow(cashFlow);
    } catch (error) {
        console.error('Error loading initial data:', error);
        showNotification('خطا در بارگیری داده‌ها', 'error');
    }
}

// نمایش صفحه
function showScreen(screenId) {
    // مخفی کردن تمام صفحات
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    
    // نمایش صفحه مورد نظر
    document.getElementById(screenId).classList.add('active');
    
    // به‌روزرسانی منوی ناوبری
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // پیدا کردن دکمه منوی مربوطه و فعال کردن آن
    const navItem = document.querySelector(`[onclick="showScreen('${screenId}')"]`);
    if (navItem) {
        navItem.classList.add('active');
    }
    
    // اجرای توابع خاص هر صفحه
    switch (screenId) {
        case 'home-screen':
            loadDashboardData();
            break;
        case 'reports-screen':
            loadReportData();
            break;
        case 'cashier-screen':
            loadCashierData();
            break;
    }
}

// مدیریت ارسال فرم پروفایل
async function handleProfileSubmit(e) {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('profile-name').value,
        phone: document.getElementById('profile-phone').value,
        email: document.getElementById('profile-email').value,
        birthdate: document.getElementById('birthdate').value
    };
    
    try {
        const response = await api.updateProfile(formData);
        showNotification('پروفایل با موفقیت به‌روزرسانی شد', 'success');
        renderProfile(response);
    } catch (error) {
        showNotification('خطا در به‌روزرسانی پروفایل', 'error');
    }
}

// مدیریت ارسال فرم نوبت
async function handleAppointmentSubmit(e) {
    e.preventDefault();
    
    const formData = {
        serviceId: document.getElementById('booking-service').value,
        employeeId: document.getElementById('booking-employee').value,
        date: document.getElementById('appointment-date').value,
        time: document.querySelector('.time-slot.selected')?.textContent,
        notes: document.getElementById('booking-notes').value
    };
    
    try {
        const response = await api.addAppointment(formData);
        showNotification('نوبت با موفقیت ثبت شد', 'success');
        document.getElementById('appointment-form').reset();
        showScreen('appointments-screen');
        
        // اطلاع‌رسانی به مدیریت
        notifyManagement(response);
    } catch (error) {
        showNotification('خطا در ثبت نوبت', 'error');
    }
}

// مدیریت ارسال فرم کارمند
async function handleEmployeeSubmit(e) {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('employee-name').value,
        specialties: document.getElementById('employee-specialty').value,
        phone: document.getElementById('employee-phone').value,
        workingHours: document.getElementById('employee-hours').value
    };
    
    try {
        const response = await api.addEmployee(formData);
        showNotification('کارمند با موفقیت اضافه شد', 'success');
        document.getElementById('employee-form').reset();
        renderEmployees([...document.employees, response]);
    } catch (error) {
        showNotification('خطا در افزودن کارمند', 'error');
    }
}

// مدیریت ارسال فرم صندوق
async function handleCashierSubmit(e) {
    e.preventDefault();
    
    const formData = {
        appointmentId: document.getElementById('invoice-appointment').value,
        amount: document.getElementById('invoice-amount').value,
        method: document.querySelector('.payment-method-btn.active')?.dataset.method,
        cardReaderNumber: document.getElementById('card-reader-number')?.value
    };
    
    try {
        const response = await api.addCashFlow(formData);
        showNotification('فاکتور با موفقیت صادر شد', 'success');
        document.getElementById('cashier-form').reset();
        renderCashFlow([...document.cashFlow, response]);
        
        // چاپ فاکتور
        printInvoice(response);
    } catch (error) {
        showNotification('خطا در صدور فاکتور', 'error');
    }
}

// مدیریت کلیک روی زمان‌ها
function handleTimeSlotClick(e) {
    document.querySelectorAll('.time-slot').forEach(slot => {
        slot.classList.remove('selected');
    });
    e.target.classList.add('selected');
}

// مدیریت کلیک روی روش‌های پرداخت
function handlePaymentMethodClick(e) {
    document.querySelectorAll('.payment-method-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    e.target.classList.add('active');
    
    // نمایش/مخفی کردن فیلد شماره کارتخوان
    const cardReaderGroup = document.getElementById('card-reader-group');
    if (e.target.dataset.method === 'card') {
        cardReaderGroup.style.display = 'block';
    } else {
        cardReaderGroup.style.display = 'none';
    }
}

// مدیریت کلیک روی آیتم‌های منو
function handleNavItemClick(e) {
    const screenId = e.currentTarget.getAttribute('onclick').match(/'([^']+)'/)[1];
    showScreen(screenId);
}

// مدیریت فیلتر نوبت‌ها
function handleAppointmentFilter() {
    const dateFrom = document.getElementById('date-from').value;
    const dateTo = document.getElementById('date-to').value;
    
    // اعمال فیلتر و بارگیری مجدد نوبت‌ها
    loadAppointments({ dateFrom, dateTo });
}

// مدیریت تولید گزارش
function handleReportGeneration() {
    const reportType = document.getElementById('report-type').value;
    const dateFrom = document.getElementById('report-date-from').value;
    const dateTo = document.getElementById('report-date-to').value;
    
    // تولید گزارش بر اساس نوع
    loadReportData({ type: reportType, dateFrom, dateTo });
}

// اطلاع‌رسانی به مدیریت
function notifyManagement(appointment) {
    // پخش صدای هشدار
    const audio = new Audio(CONFIG.NOTIFICATION_SOUND);
    audio.play();
    
    // ارسال نوتیفیکیشن مرورگر
    if ('Notification' in window && Notification.permission === 'granted') {
        new Notification('نوبت جدید', {
            body: `نوبت جدید برای ${appointment.serviceName} ثبت شد`,
            icon: 'assets/images/logo.png',
            badge: 'assets/images/logo.png'
        });
    }
    
    // ارسال پیام به تلگرام (در صورت وجود)
    sendTelegramNotification(appointment);
}

// نمایش نوتیفیکیشن
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('hide');
        setTimeout(() => {
            notification.remove();
        }, 500);
    }, CONFIG.NOTIFICATION_DURATION);
}

// چاپ فاکتور
function printInvoice(invoice) {
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
        <html>
        <head>
            <title>فاکتور - ${CONFIG.SALON_NAME}</title>
            <style>
                body { font-family: 'Vazirmatn', sans-serif; direction: rtl; padding: 20px; }
                .invoice-header { text-align: center; margin-bottom: 30px; }
                .invoice-details { margin-bottom: 20px; }
                .invoice-table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
                .invoice-table th, .invoice-table td { border: 1px solid #ddd; padding: 10px; text-align: right; }
                .invoice-total { text-align: left; font-weight: bold; }
            </style>
        </head>
        <body>
            <div class="invoice-header">
                <h1>${CONFIG.SALON_NAME}</h1>
                <p>فاکتور شماره: ${invoice.id}</p>
                <p>تاریخ: ${persianDate.getToday()}</p>
            </div>
            
            <div class="invoice-details">
                <p>مشتری: ${invoice.customerName}</p>
                <p>خدمت: ${invoice.serviceName}</p>
                <p>مسئول سرویس: ${invoice.employeeName}</p>
            </div>
            
            <table class="invoice-table">
                <tr>
                    <th>شرح</th>
                    <th>تعداد</th>
                    <th>قیمت واحد</th>
                    <th>مبلغ کل</th>
                </tr>
                <tr>
                    <td>${invoice.serviceName}</td>
                    <td>1</td>
                    <td>${invoice.amount.toLocaleString()} تومان</td>
                    <td>${invoice.amount.toLocaleString()} تومان</td>
                </tr>
            </table>
            
            <div class="invoice-total">
                <p>جمع کل: ${invoice.amount.toLocaleString()} تومان</p>
                <p>روش پرداخت: ${invoice.method === 'cash' ? 'نقدی' : 'کارتخوان'}</p>
            </div>
        </body>
        </html>
    `);
    printWindow.document.close();
    printWindow.print();
}

// توابع رندر کامپوننت‌ها
function renderServices(services) {
    const container = document.getElementById('services-container');
    if (!container) return;
    
    container.innerHTML = services.map(service => `
        <div class="service-card" onclick="bookService(${service.id})">
            <div class="service-icon">
                <i class="fas ${service.icon}"></i>
            </div>
            <div class="service-info">
                <h3>${service.name}</h3>
                <p>مدت زمان: ${service.duration} دقیقه</p>
            </div>
            <div class="service-price">
                <div class="price">${service.price.toLocaleString()}</div>
                <div class="currency">تومان</div>
            </div>
        </div>
    `).join('');
}

function renderEmployees(employees) {
    const container = document.getElementById('employees-container');
    if (!container) return;
    
    container.innerHTML = employees.map(employee => `
        <div class="employee-card">
            <div class="employee-header">
                <div class="employee-avatar">
                    <i class="fas fa-user"></i>
                </div>
                <div class="employee-info">
                    <h3>${employee.name}</h3>
                    <p>${employee.specialties.join('، ')}</p>
                </div>
                <div class="employee-actions">
                    <button onclick="editEmployee(${employee.id})">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button onclick="deleteEmployee(${employee.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
            <div class="employee-details">
                <p><i class="fas fa-phone ml-2"></i>${employee.phone}</p>
                <p><i class="fas fa-clock ml-2"></i>${employee.workingHours}</p>
            </div>
        </div>
    `).join('');
}

function renderAppointments(appointments) {
    const container = document.getElementById('appointments-container');
    if (!container) return;
    
    container.innerHTML = appointments.map(appointment => `
        <div class="appointment-card">
            <div class="appointment-header">
                <div>
                    <h3>${appointment.serviceName}</h3>
                    <p>مسئول سرویس: ${appointment.employeeName}</p>
                </div>
                <div class="appointment-status">${getStatusText(appointment.status)}</div>
            </div>
            <div class="appointment-details">
                <div class="detail-item">
                    <p>تاریخ</p>
                    <p>${appointment.date}</p>
                </div>
                <div class="detail-item">
                    <p>ساعت</p>
                    <p>${appointment.time}</p>
                </div>
            </div>
            <div class="appointment-actions">
                <button onclick="viewAppointment(${appointment.id})">
                    <i class="fas fa-eye ml-2"></i>مشاهده
                </button>
                <button onclick="cancelAppointment(${appointment.id})">
                    <i class="fas fa-times ml-2"></i>لغو
                </button>
            </div>
        </div>
    `).join('');
}

function renderCashFlow(cashFlow) {
    const container = document.getElementById('cashflow-container');
    if (!container) return;
    
    // محاسبه جمع‌ها
    const total = cashFlow.reduce((sum, item) => sum + item.amount, 0);
    const cashTotal = cashFlow.filter(item => item.method === 'cash').reduce((sum, item) => sum + item.amount, 0);
    const cardTotal = cashFlow.filter(item => item.method === 'card').reduce((sum, item) => sum + item.amount, 0);
    
    container.innerHTML = `
        <div class="cash-flow-list">
            ${cashFlow.map(item => `
                <div class="cash-flow-item">
                    <div class="cash-flow-info">
                        <h4>فاکتور #${item.id}</h4>
                        <p>${item.serviceName} | ${item.employeeName}</p>
                    </div>
                    <div class="cash-flow-amount">
                        <p class="amount">${item.amount.toLocaleString()} تومان</p>
                        <p class="method">${item.method === 'cash' ? 'نقدی' : 'کارتخوان'}</p>
                    </div>
                </div>
            `).join('')}
        </div>
        
        <div class="cash-flow-summary">
            <div class="summary-item">
                <p>جمع کل:</p>
                <p>${total.toLocaleString()} تومان</p>
            </div>
            <div class="summary-item">
                <p>نقدی:</p>
                <p>${cashTotal.toLocaleString()} تومان</p>
            </div>
            <div class="summary-item">
                <p>کارتخوان:</p>
                <p>${cardTotal.toLocaleString()} تومان</p>
            </div>
        </div>
    `;
}

// توابع کمکی
function getStatusText(status) {
    const statusMap = {
        'pending': 'در انتظار تایید',
        'confirmed': 'تایید شده',
        'cancelled': 'لغو شده',
        'completed': 'انجام شده'
    };
    return statusMap[status] || status;
}

function checkUserRole() {
    api.getProfile().then(profile => {
        if (profile.role === CONFIG.USER_ROLES.ADMIN) {
            document.getElementById('admin-menu').classList.add('active');
        }
    }).catch(error => {
        console.error('Error checking user role:', error);
    });
}

function sendTelegramNotification(appointment) {
    // این تومان باید با API تلگرام پیاده‌سازی شود
    console.log('Sending Telegram notification for appointment:', appointment);
}

// توابع بارگیری داده‌های صفحات
async function loadDashboardData() {
    try {
        // بارگیری آمار داشبورد
        const stats = await api.getDashboardStats();
        renderDashboardStats(stats);
    } catch (error) {
        console.error('Error loading dashboard data:', error);
    }
}

async function loadReportData(params = {}) {
    try {
        // بارگیری داده‌های گزارش
        const reportData = await api.getReports(params);
        
        // ایجاد نمودارها
        switch (params.type) {
            case 'cash-flow':
                chartManager.createCashFlowChart('cash-flow-chart', reportData);
                break;
            case 'employee-performance':
                chartManager.createEmployeePerformanceChart('employee-performance-chart', reportData);
                break;
            case 'popular-services':
                chartManager.createPopularServicesChart('popular-services-chart', reportData);
                break;
            case 'loyal-customers':
                chartManager.createLoyalCustomersChart('loyal-customers-chart', reportData);
                break;
        }
    } catch (error) {
        console.error('Error loading report data:', error);
    }
}

async function loadCashierData() {
    try {
        // بارگیری داده‌های صندوق
        const cashierData = await api.getCashierData();
        renderCashierData(cashierData);
    } catch (error) {
        console.error('Error loading cashier data:', error);
    }
}