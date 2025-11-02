// توابع مربوط به API و ارتباط با سرور
class API {
    constructor() {
        this.baseURL = CONFIG.API_BASE_URL;
        this.timeout = CONFIG.API_TIMEOUT;
    }
    
    // درخواست GET
    async get(endpoint, params = {}) {
        try {
            const url = new URL(`${this.baseURL}${endpoint}`);
            Object.keys(params).forEach(key => {
                if (params[key] !== undefined && params[key] !== null) {
                    url.searchParams.append(key, params[key]);
                }
            });
            
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), this.timeout);
            
            const response = await fetch(url, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${this.getToken()}`
                },
                signal: controller.signal
            });
            
            clearTimeout(timeoutId);
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            return await response.json();
        } catch (error) {
            console.error('API GET Error:', error);
            throw error;
        }
    }
    
    // درخواست POST
    async post(endpoint, data = {}) {
        try {
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), this.timeout);
            
            const response = await fetch(`${this.baseURL}${endpoint}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${this.getToken()}`
                },
                body: JSON.stringify(data),
                signal: controller.signal
            });
            
            clearTimeout(timeoutId);
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            return await response.json();
        } catch (error) {
            console.error('API POST Error:', error);
            throw error;
        }
    }
    
    // درخواست PUT
    async put(endpoint, data = {}) {
        try {
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), this.timeout);
            
            const response = await fetch(`${this.baseURL}${endpoint}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${this.getToken()}`
                },
                body: JSON.stringify(data),
                signal: controller.signal
            });
            
            clearTimeout(timeoutId);
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            return await response.json();
        } catch (error) {
            console.error('API PUT Error:', error);
            throw error;
        }
    }
    
    // درخواست DELETE
    async delete(endpoint) {
        try {
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), this.timeout);
            
            const response = await fetch(`${this.baseURL}${endpoint}`, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${this.getToken()}`
                },
                signal: controller.signal
            });
            
            clearTimeout(timeoutId);
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            return await response.json();
        } catch (error) {
            console.error('API DELETE Error:', error);
            throw error;
        }
    }
    
    // دریافت توکن از localStorage
    getToken() {
        return localStorage.getItem('rasekh_token') || '';
    }
    
    // ذخیره توکن در localStorage
    setToken(token) {
        localStorage.setItem('rasekh_token', token);
    }
    
    // حذف توکن از localStorage
    removeToken() {
        localStorage.removeItem('rasekh_token');
    }
    
    // API مربوط به خدمات
    async getServices() {
        return await this.get('/services');
    }
    
    async getService(id) {
        return await this.get(`/services/${id}`);
    }
    
    // API مربوط به کارکنان
    async getEmployees() {
        return await this.get('/employees');
    }
    
    async getEmployee(id) {
        return await this.get(`/employees/${id}`);
    }
    
    async addEmployee(data) {
        return await this.post('/employees', data);
    }
    
    async updateEmployee(id, data) {
        return await this.put(`/employees/${id}`, data);
    }
    
    async deleteEmployee(id) {
        return await this.delete(`/employees/${id}`);
    }
    
    // API مربوط به نوبت‌ها
    async getAppointments(params = {}) {
        return await this.get('/appointments', params);
    }
    
    async getAppointment(id) {
        return await this.get(`/appointments/${id}`);
    }
    
    async addAppointment(data) {
        return await this.post('/appointments', data);
    }
    
    async updateAppointment(id, data) {
        return await this.put(`/appointments/${id}`, data);
    }
    
    async deleteAppointment(id) {
        return await this.delete(`/appointments/${id}`);
    }
    
    // API مربوط به مشتریان
    async getCustomers() {
        return await this.get('/customers');
    }
    
    async getCustomer(id) {
        return await this.get(`/customers/${id}`);
    }
    
    async addCustomer(data) {
        return await this.post('/customers', data);
    }
    
    async updateCustomer(id, data) {
        return await this.put(`/customers/${id}`, data);
    }
    
    // API مربوط به صندوق
    async getCashFlow(params = {}) {
        return await this.get('/cash-flow', params);
    }
    
    async addCashFlow(data) {
        return await this.post('/cash-flow', data);
    }
    
    // API مربوط به گزارش‌ها
    async getReports(params = {}) {
        return await this.get('/reports', params);
    }
    
    async getReport(type, params = {}) {
        return await this.get(`/reports/${type}`, params);
    }
    
    // API مربوط به احراز هویت
    async login(credentials) {
        const response = await this.post('/auth/login', credentials);
        if (response.token) {
            this.setToken(response.token);
        }
        return response;
    }
    
    async logout() {
        await this.post('/auth/logout');
        this.removeToken();
    }
    
    async register(data) {
        return await this.post('/auth/register', data);
    }
    
    async getProfile() {
        return await this.get('/auth/profile');
    }
    
    async updateProfile(data) {
        return await this.put('/auth/profile', data);
    }
    
    // API مربوط به نوتیفیکیشن‌ها
    async getNotifications() {
        return await this.get('/notifications');
    }
    
    async markNotificationAsRead(id) {
        return await this.put(`/notifications/${id}/read`);
    }
    
    async deleteNotification(id) {
        return await this.delete(`/notifications/${id}`);
    }
    
    // API مربوط به آپلود فایل
    async uploadFile(file, type = 'image') {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('type', type);
        
        const response = await fetch(`${this.baseURL}/upload`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${this.getToken()}`
            },
            body: formData
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        return await response.json();
    }
}

// ایجاد نمونه جهانی
const api = new API();