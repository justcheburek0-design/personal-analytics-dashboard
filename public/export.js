// Добавляем в конец файла app.js

// Экспорт данных в JSON
async function exportData() {
    try {
        const telegramRes = await fetch(`${API_URL}/api/telegram/stats`);
        const telegramData = await telegramRes.json();
        
        const projectsRes = await fetch(`${API_URL}/api/projects/stats`);
        const projectsData = await projectsRes.json();
        
        const exportData = {
            exported_at: new Date().toISOString(),
            telegram: telegramData,
            projects: projectsData
        };
        
        const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `analytics-${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        URL.revokeObjectURL(url);
        
        alert('✅ Данные экспортированы!');
    } catch (error) {
        console.error('Error exporting data:', error);
        alert('❌ Ошибка экспорта');
    }
}

// Печать дашборда
function printDashboard() {
    window.print();
}

// Добавляем обработчики для новых кнопок
document.addEventListener('DOMContentLoaded', () => {
    // Добавляем кнопки экспорта и печати в footer
    const footer = document.querySelector('footer');
    const exportBtn = document.createElement('button');
    exportBtn.className = 'refresh-btn';
    exportBtn.style.background = '#28a745';
    exportBtn.style.color = 'white';
    exportBtn.textContent = '💾 Экспорт JSON';
    exportBtn.onclick = exportData;
    
    const printBtn = document.createElement('button');
    printBtn.className = 'refresh-btn';
    printBtn.style.background = '#17a2b8';
    printBtn.style.color = 'white';
    printBtn.textContent = '🖨️ Печать';
    printBtn.onclick = printDashboard;
    
    footer.appendChild(exportBtn);
    footer.appendChild(printBtn);
});
