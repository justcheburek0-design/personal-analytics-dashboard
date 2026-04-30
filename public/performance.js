// Performance monitoring
const startTime = Date.now();

// Добавляем метрики производительности
window.addEventListener('load', () => {
    const loadTime = Date.now() - startTime;
    console.log(`📊 Dashboard loaded in ${loadTime}ms`);
    
    if (loadTime > 3000) {
        console.warn('⚠️ Slow load time detected');
    }
    
    // Отправляем метрики в консоль
    if (performance && performance.timing) {
        const perfData = performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        const connectTime = perfData.responseEnd - perfData.requestStart;
        const renderTime = perfData.domComplete - perfData.domLoading;
        
        console.log('Performance metrics:');
        console.log(`- Page load: ${pageLoadTime}ms`);
        console.log(`- Connect: ${connectTime}ms`);
        console.log(`- Render: ${renderTime}ms`);
    }
});

// Оптимизация: debounce для resize
let resizeTimeout;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        console.log('📱 Window resized, charts will adapt');
    }, 250);
});

// Мониторинг ошибок
window.addEventListener('error', (e) => {
    console.error('❌ Error:', e.message);
    if (typeof notifications !== 'undefined') {
        notifications.show('❌ Произошла ошибка', 'error');
    }
});

// Проверка доступности API
async function checkAPIHealth() {
    try {
        const response = await fetch(`${API_URL}/api/health`);
        const data = await response.json();
        console.log('✅ API Health:', data.status);
        return data.status === 'healthy';
    } catch (error) {
        console.error('❌ API Health check failed:', error);
        return false;
    }
}

// Запускаем проверку при загрузке
checkAPIHealth();

console.log('🚀 Performance monitoring enabled');
