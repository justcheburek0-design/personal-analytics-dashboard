// Система уведомлений
class NotificationSystem {
    constructor() {
        this.container = this.createContainer();
    }
    
    createContainer() {
        const container = document.createElement('div');
        container.id = 'notifications';
        container.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 1000;
            max-width: 300px;
        `;
        document.body.appendChild(container);
        return container;
    }
    
    show(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.style.cssText = `
            background: ${type === 'success' ? '#28a745' : type === 'error' ? '#dc3545' : '#667eea'};
            color: white;
            padding: 15px 20px;
            border-radius: 8px;
            margin-bottom: 10px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
            animation: slideIn 0.3s ease-out;
            cursor: pointer;
        `;
        notification.textContent = message;
        
        notification.onclick = () => this.hide(notification);
        
        this.container.appendChild(notification);
        
        setTimeout(() => this.hide(notification), 5000);
    }
    
    hide(notification) {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }
}

// Добавляем анимации
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
    
    .loading-spinner {
        display: inline-block;
        width: 20px;
        height: 20px;
        border: 3px solid rgba(255,255,255,.3);
        border-radius: 50%;
        border-top-color: white;
        animation: spin 1s ease-in-out infinite;
    }
    
    @keyframes spin {
        to { transform: rotate(360deg); }
    }
`;
document.head.appendChild(style);

const notifications = new NotificationSystem();

// Улучшаем функцию loadData
const originalLoadData = window.loadData;
window.loadData = async function() {
    const startTime = Date.now();
    notifications.show('🔄 Загрузка данных...', 'info');
    
    try {
        await originalLoadData();
        const loadTime = ((Date.now() - startTime) / 1000).toFixed(1);
        notifications.show(`✅ Данные обновлены за ${loadTime}с`, 'success');
    } catch (error) {
        notifications.show('❌ Ошибка загрузки данных', 'error');
        throw error;
    }
};

// Улучшаем функцию clearCache
const originalClearCache = window.clearCache;
window.clearCache = async function() {
    try {
        await originalClearCache();
        notifications.show('✅ Кэш очищен', 'success');
    } catch (error) {
        notifications.show('❌ Ошибка очистки кэша', 'error');
    }
};

// Улучшаем функцию exportData
const originalExportData = window.exportData;
window.exportData = async function() {
    try {
        await originalExportData();
        notifications.show('✅ Данные экспортированы', 'success');
    } catch (error) {
        notifications.show('❌ Ошибка экспорта', 'error');
    }
};

// Добавляем индикатор загрузки
function showLoadingIndicator() {
    const indicator = document.createElement('div');
    indicator.id = 'loading-indicator';
    indicator.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: rgba(0,0,0,0.8);
        color: white;
        padding: 20px 40px;
        border-radius: 10px;
        z-index: 9999;
        display: flex;
        align-items: center;
        gap: 15px;
    `;
    indicator.innerHTML = '<div class="loading-spinner"></div><span>Загрузка...</span>';
    document.body.appendChild(indicator);
    return indicator;
}

// Проверка соединения
async function checkConnection() {
    try {
        const response = await fetch(`${API_URL}/api/overview`);
        if (response.ok) {
            notifications.show('✅ Соединение установлено', 'success');
        }
    } catch (error) {
        notifications.show('❌ Нет соединения с сервером', 'error');
    }
}

// Проверяем соединение при загрузке
setTimeout(checkConnection, 1000);

console.log('📊 Personal Analytics Dashboard loaded');
console.log('🚀 Features: Notifications, Export, Print, Auto-refresh');
