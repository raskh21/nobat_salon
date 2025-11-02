// توابع مربوط به نمودارها
class ChartManager {
    constructor() {
        this.charts = {};
    }
    
    // ایجاد نمودار گردش صندوق
    createCashFlowChart(canvasId, data) {
        const ctx = document.getElementById(canvasId).getContext('2d');
        
        if (this.charts[canvasId]) {
            this.charts[canvasId].destroy();
        }
        
        this.charts[canvasId] = new Chart(ctx, {
            type: 'line',
            data: {
                labels: data.labels,
                datasets: [{
                    label: 'درآمد روزانه',
                    data: data.values,
                    borderColor: CONFIG.COLORS.ACCENT,
                    backgroundColor: 'rgba(255, 214, 0, 0.1)',
                    borderWidth: 3,
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                        titleColor: 'white',
                        bodyColor: 'white',
                        borderColor: CONFIG.COLORS.ACCENT,
                        borderWidth: 1,
                        cornerRadius: 10,
                        displayColors: false,
                        callbacks: {
                            label: function(context) {
                                return 'درآمد: ' + context.parsed.y.toLocaleString() + ' تومان';
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        },
                        ticks: {
                            color: 'white'
                        }
                    },
                    y: {
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        },
                        ticks: {
                            color: 'white',
                            callback: function(value) {
                                return value.toLocaleString() + ' ت';
                            }
                        }
                    }
                }
            }
        });
    }
    
    // ایجاد نمودار عملکرد کارکنان
    createEmployeePerformanceChart(canvasId, data) {
        const ctx = document.getElementById(canvasId).getContext('2d');
        
        if (this.charts[canvasId]) {
            this.charts[canvasId].destroy();
        }
        
        this.charts[canvasId] = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: data.labels,
                datasets: [{
                    label: 'تعداد خدمات',
                    data: data.values,
                    backgroundColor: [
                        CONFIG.COLORS.PRIMARY,
                        CONFIG.COLORS.SECONDARY,
                        CONFIG.COLORS.SUCCESS,
                        CONFIG.COLORS.WARNING,
                        CONFIG.COLORS.INFO
                    ],
                    borderWidth: 0,
                    borderRadius: 10
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                        titleColor: 'white',
                        bodyColor: 'white',
                        borderColor: CONFIG.COLORS.ACCENT,
                        borderWidth: 1,
                        cornerRadius: 10,
                        displayColors: false
                    }
                },
                scales: {
                    x: {
                        grid: {
                            display: false
                        },
                        ticks: {
                            color: 'white'
                        }
                    },
                    y: {
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        },
                        ticks: {
                            color: 'white',
                            stepSize: 1
                        }
                    }
                }
            }
        });
    }
    
    // ایجاد نمودار خدمات محبوب
    createPopularServicesChart(canvasId, data) {
        const ctx = document.getElementById(canvasId).getContext('2d');
        
        if (this.charts[canvasId]) {
            this.charts[canvasId].destroy();
        }
        
        this.charts[canvasId] = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: data.labels,
                datasets: [{
                    data: data.values,
                    backgroundColor: [
                        CONFIG.COLORS.PRIMARY,
                        CONFIG.COLORS.SECONDARY,
                        CONFIG.COLORS.SUCCESS,
                        CONFIG.COLORS.WARNING,
                        CONFIG.COLORS.INFO
                    ],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: 'white',
                            padding: 20,
                            font: {
                                size: 14
                            }
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                        titleColor: 'white',
                        bodyColor: 'white',
                        borderColor: CONFIG.COLORS.ACCENT,
                        borderWidth: 1,
                        cornerRadius: 10,
                        displayColors: false,
                        callbacks: {
                            label: function(context) {
                                const label = context.label || '';
                                const value = context.parsed || 0;
                                const total = context.dataset.data.reduce((a, b) => a + b, 0);
                                const percentage = ((value / total) * 100).toFixed(1);
                                return `${label}: ${percentage}%`;
                            }
                        }
                    }
                }
            }
        });
    }
    
    // ایجاد نمودار مشتریان وفادار
    createLoyalCustomersChart(canvasId, data) {
        const ctx = document.getElementById(canvasId).getContext('2d');
        
        if (this.charts[canvasId]) {
            this.charts[canvasId].destroy();
        }
        
        this.charts[canvasId] = new Chart(ctx, {
            type: 'polarArea',
            data: {
                labels: data.labels,
                datasets: [{
                    data: data.values,
                    backgroundColor: [
                        CONFIG.COLORS.PRIMARY + '80',
                        CONFIG.COLORS.SECONDARY + '80',
                        CONFIG.COLORS.SUCCESS + '80',
                        CONFIG.COLORS.WARNING + '80',
                        CONFIG.COLORS.INFO + '80'
                    ],
                    borderWidth: 2,
                    borderColor: 'white'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: 'white',
                            padding: 20,
                            font: {
                                size: 14
                            }
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                        titleColor: 'white',
                        bodyColor: 'white',
                        borderColor: CONFIG.COLORS.ACCENT,
                        borderWidth: 1,
                        cornerRadius: 10,
                        displayColors: false
                    }
                },
                scales: {
                    r: {
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        },
                        ticks: {
                            color: 'white',
                            backdropColor: 'transparent'
                        }
                    }
                }
            }
        });
    }
    
    // به‌روزرسانی داده‌های نمودار
    updateChart(canvasId, newData) {
        if (this.charts[canvasId]) {
            this.charts[canvasId].data.labels = newData.labels;
            this.charts[canvasId].data.datasets[0].data = newData.values;
            this.charts[canvasId].update();
        }
    }
    
    // حذف نمودار
    destroyChart(canvasId) {
        if (this.charts[canvasId]) {
            this.charts[canvasId].destroy();
            delete this.charts[canvasId];
        }
    }
    
    // حذف تمام نمودارها
    destroyAllCharts() {
        Object.keys(this.charts).forEach(canvasId => {
            this.destroyChart(canvasId);
        });
    }
}

// ایجاد نمونه جهانی
const chartManager = new ChartManager();