// تنظیمات کلی برنامه
const CONFIG = {
    // اطلاعات سالن
    SALON_NAME: "سالن زیبایی عسل",
    APP_NAME: "راسک",
    PHONE: "02188888888",
    ADDRESS: "تهران، خیابان ولیعصر، پلاک ۱۲۳",
    INSTAGRAM: "@asal_beauty_salon",
    
    // رنگ‌ها
    COLORS: {
        PRIMARY: "#9C27B0",
        SECONDARY: "#FF4081",
        ACCENT: "#FFD600",
        SUCCESS: "#4CAF50",
        WARNING: "#FF9800",
        DANGER: "#F44336",
        INFO: "#2196F3"
    },
    
    // خدمات
    SERVICES: [
        { id: 1, name: "کوتاهی حرفه‌ای", price: 150000, icon: "fa-cut", duration: 60 },
        { id: 2, name: "رنگ موی تخصصی", price: 250000, icon: "fa-palette", duration: 120 },
        { id: 3, name: "اسپا درمانی", price: 300000, icon: "fa-spa", duration: 90 },
        { id: 4, name: "اکستنشن مو", price: 400000, icon: "fa-magic", duration: 180 },
        { id: 5, name: "مانیکور و پدیکور", price: 200000, icon: "fa-hand-sparkles", duration: 90 }
    ],
    
    // ساعات کاری
    WORKING_HOURS: {
        SATURDAY: { start: "09:00", end: "20:00" },
        SUNDAY: { start: "09:00", end: "20:00" },
        MONDAY: { start: "09:00", end: "20:00" },
        TUESDAY: { start: "09:00", end: "20:00" },
        WEDNESDAY: { start: "09:00", end: "20:00" },
        THURSDAY: { start: "09:00", end: "18:00" },
        FRIDAY: { start: "closed", end: "closed" }
    },
    
    // تنظیمات API
    API_BASE_URL: "https://api.rasekh.app",
    API_TIMEOUT: 10000,
    
    // تنظیمات نوتیفیکیشن
    NOTIFICATION_SOUND: "assets/sounds/notification.mp3",
    NOTIFICATION_DURATION: 5000,
    
    // تنظیمات گزارش‌ها
    REPORT_DATE_FORMAT: "YYYY/MM/DD",
    REPORT_TIME_FORMAT: "HH:mm",
    
    // تنظیمات صندوق
    CASHIER_PAYMENT_METHODS: [
        { id: "cash", name: "نقدی", icon: "fa-money-bill-wave" },
        { id: "card", name: "کارتخوان", icon: "fa-credit-card" }
    ],
    
    // تنظیمات کاربران
    USER_ROLES: {
        CUSTOMER: "customer",
        EMPLOYEE: "employee",
        ADMIN: "admin"
    },
    
    // تنظیمات توسعه
    DEBUG: false,
    VERSION: "1.0.0"
};

// داده‌های اولیه
const INITIAL_DATA = {
    employees: [
        {
            id: 1,
            name: "مریم احمدی",
            specialties: ["کوتاهی مو", "رنگ مو"],
            phone: "09123456789",
            workingHours: "شنبه تا چهارشنبه ۹-۱۸",
            avatar: "assets/images/employees/1.jpg"
        },
        {
            id: 2,
            name: "سارا محمدی",
            specialties: ["اسپا درمانی", "مانیکور و پدیکور"],
            phone: "09156789012",
            workingHours: "شنبه تا چهارشنبه ۱۰-۱۹",
            avatar: "assets/images/employees/2.jpg"
        }
    ],
    
    appointments: [
        {
            id: 1,
            customerId: 1,
            serviceId: 1,
            employeeId: 1,
            date: "1403/05/15",
            time: "14:00",
            status: "confirmed",
            price: 150000
        },
        {
            id: 2,
            customerId: 2,
            serviceId: 2,
            employeeId: 2,
            date: "1403/05/16",
            time: "10:00",
            status: "pending",
            price: 250000
        }
    ],
    
    cashFlow: [
        {
            id: 1,
            appointmentId: 1,
            amount: 150000,
            method: "cash",
            date: "1403/05/15",
            time: "15:30"
        },
        {
            id: 2,
            appointmentId: 2,
            amount: 250000,
            method: "card",
            cardReaderNumber: "12345678",
            date: "1403/05/16",
            time: "12:00"
        }
    ]
};