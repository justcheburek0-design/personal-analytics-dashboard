// Темная тема и настройки
class Settings {
    constructor() {
        this.theme = localStorage.getItem('theme') || 'light';
        this.autoRefresh = localStorage.getItem('autoRefresh') !== 'false';
        this.init();
    }
    
    init() {
        this.applyTheme();
        this.createSettingsButton();
        
        if (this.autoRefresh) {
            this.startAutoRefresh();
        }
    }
    
    applyTheme() {
        if (this.theme === 'dark') {
            document.body.classList.add('dark-theme');
        } else {
            document.body.classList.remove('dark-theme');
        }
    }
    
    toggleTheme() {
        this.theme = this.theme === 'light' ? 'dark' : 'light';
        localStorage.setItem('theme', this.theme);
        this.applyTheme();
        notifications.show(`🎨 Тема: ${this.theme === 'dark' ? 'Тёмная' : 'Светлая'}`, 'success');
    }
    
    toggleAutoRefresh() {
        this.autoRefresh = !this.autoRefresh;
        localStorage.setItem('autoRefresh', this.autoRefresh);
        
        if (this.autoRefresh) {
            this.startAutoRefresh();
            notifications.show('✅ Автообновление включено', 'success');
        } else {
            this.stopAutoRefresh();
            notifications.show('⏸️ Автообновление выключено', 'info');
        }
    }
    
    startAutoRefresh() {
        if (this.refreshInterval) return;
        this.refreshInterval = setInterval(() => {
            console.log('🔄 Auto-refresh triggered');
            loadData();
        }, 5 * 60 * 1000);
    }
    
    stopAutoRefresh() {
        if (this.refreshInterval) {
            clearInterval(this.refreshInterval);
            this.refreshInterval = null;
        }
    }
    
    createSettingsButton() {
        const footer = document.querySelector('footer');
        
        const themeBtn = document.createElement('button');
        themeBtn.className = 'refresh-btn';
        themeBtn.style.background = '#6c757d';
        themeBtn.style.color = 'white';
        themeBtn.textContent = '🌙 Тема';
        themeBtn.onclick = () => this.toggleTheme();
        
        const autoRefreshBtn = document.createElement('button');
        autoRefreshBtn.className = 'refresh-btn';
        autoRefreshBtn.style.background = this.autoRefresh ? '#28a745' : '#dc3545';
        autoRefreshBtn.style.color = 'white';
        autoRefreshBtn.textContent = this.autoRefresh ? '⏸️ Авто' : '▶️ Авто';
        autoRefreshBtn.onclick = () => {
            this.toggleAutoRefresh();
            autoRefreshBtn.style.background = this.autoRefresh ? '#28a745' : '#dc3545';
            autoRefreshBtn.textContent = this.autoRefresh ? '⏸️ Авто' : '▶️ Авто';
        };
        
        footer.appendChild(themeBtn);
        footer.appendChild(autoRefreshBtn);
    }
}

// Добавляем стили для темной темы
const darkThemeStyles = document.createElement('style');
darkThemeStyles.textContent = `
    .dark-theme {
        background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
    }
    
    .dark-theme .card {
        background: #2d3748;
        color: #e2e8f0;
    }
    
    .dark-theme .card h2 {
        color: #a78bfa;
        border-bottom-color: #4a5568;
    }
    
    .dark-theme .stat-label {
        color: #cbd5e0;
    }
    
    .dark-theme .stat-value {
        color: #a78bfa;
    }
    
    .dark-theme .chat-item,
    .dark-theme .project-item {
        background: linear-gradient(135deg, #374151 0%, #4b5563 100%);
        color: #e2e8f0;
    }
    
    .dark-theme .chat-count,
    .dark-theme .project-date {
        color: #a78bfa;
    }
    
    .dark-theme .insight-item {
        background: #374151;
        border-left-color: #a78bfa;
        color: #e2e8f0;
    }
    
    .dark-theme .loading {
        color: #cbd5e0;
    }
`;
document.head.appendChild(darkThemeStyles);

// Инициализируем настройки
const settings = new Settings();

// Добавляем информацию о версии
console.log('📊 Personal Analytics Dashboard v1.0');
console.log('✨ Features: Dark theme, Auto-refresh, Export, Print, Notifications');
console.log('⏰ Time spent: ' + ((Date.now() - 1777459440000) / 60000).toFixed(1) + ' minutes');
