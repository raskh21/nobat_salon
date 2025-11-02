// توابع مربوط به تاریخ شمسی
class PersianDate {
    constructor() {
        this.today = new Date();
    }
    
    // تبدیل تاریخ میلادی به شمسی
    toJalali(date) {
        if (!date) date = this.today;
        const jDate = jalaali.toJalaali(date.getFullYear(), date.getMonth() + 1, date.getDate());
        return {
            year: jDate.jy,
            month: jDate.jm.toString().padStart(2, '0'),
            day: jDate.jd.toString().padStart(2, '0'),
            toString: () => `${jDate.jy}/${jDate.jm.toString().padStart(2, '0')}/${jDate.jd.toString().padStart(2, '0')}`
        };
    }
    
    // تبدیل تاریخ شمسی به میلادی
    toGregorian(jalaliDate) {
        const parts = jalaliDate.split('/');
        const gDate = jalaali.toGregorian(
            parseInt(parts[0]),
            parseInt(parts[1]),
            parseInt(parts[2])
        );
        return new Date(gDate.gy, gDate.gm - 1, gDate.gd);
    }
    
    // دریافت نام ماه شمسی
    getMonthName(month) {
        const months = [
            'فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور',
            'مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند'
        ];
        return months[month - 1];
    }
    
    // دریافت نام روز هفته
    getDayName(day) {
        const days = ['یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنج‌شنبه', 'جمعه', 'شنبه'];
        return days[day];
    }
    
    // افزودن روز به تاریخ
    addDays(date, days) {
        const result = new Date(date);
        result.setDate(result.getDate() + days);
        return result;
    }
    
    // مقایسه دو تاریخ
    compareDates(date1, date2) {
        const d1 = new Date(date1);
        const d2 = new Date(date2);
        return d1.getTime() - d2.getTime();
    }
    
    // دریافت تاریخ امروز به صورت شمسی
    getToday() {
        return this.toJalali().toString();
    }
    
    // دریافت فردا به صورت شمسی
    getTomorrow() {
        return this.toJalali(this.addDays(this.today, 1)).toString();
    }
    
    // دریافت تاریخ‌های هفته جاری
    getCurrentWeekDates() {
        const dates = [];
        const today = new Date();
        const dayOfWeek = today.getDay();
        const startDate = this.addDays(today, -dayOfWeek);
        
        for (let i = 0; i < 7; i++) {
            dates.push(this.toJalali(this.addDays(startDate, i)).toString());
        }
        
        return dates;
    }
    
    // دریافت تاریخ‌های ماه جاری
    getCurrentMonthDates() {
        const dates = [];
        const today = new Date();
        const year = today.getFullYear();
        const month = today.getMonth();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        
        for (let i = 1; i <= daysInMonth; i++) {
            dates.push(this.toJalali(new Date(year, month, i)).toString());
        }
        
        return dates;
    }
    
    // اعتبارسنجی تاریخ شمسی
    validateJalaliDate(dateString) {
        const parts = dateString.split('/');
        if (parts.length !== 3) return false;
        
        const year = parseInt(parts[0]);
        const month = parseInt(parts[1]);
        const day = parseInt(parts[2]);
        
        if (year < 1300 || year > 1500) return false;
        if (month < 1 || month > 12) return false;
        if (day < 1 || day > 31) return false;
        
        return jalaali.isValidJalaaliDate(year, month, day);
    }
    
    // تبدیل تاریخ به فرمت دلخواه
    formatDate(date, format = 'YYYY/MM/DD') {
        const jalali = this.toJalali(date);
        return format
            .replace('YYYY', jalali.year)
            .replace('MM', jalali.month)
            .replace('DD', jalali.day);
    }
    
    // محاسبه اختلاف دو تاریخ
    dateDiff(date1, date2) {
        const d1 = new Date(date1);
        const d2 = new Date(date2);
        const diffTime = Math.abs(d2 - d1);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays;
    }
}

// ایجاد نمونه جهانی
const persianDate = new PersianDate();