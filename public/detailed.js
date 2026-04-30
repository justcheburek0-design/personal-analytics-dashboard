const API_URL = 'http://64.188.65.145:3010';

let timeOfDayChart = null;
let trendChart = null;
let chatsComparisonChart = null;

async function loadDetailedData() {
    try {
        const telegramRes = await fetch(`${API_URL}/api/telegram/stats`);
        const telegramData = await telegramRes.json();
        
        // График по времени суток
        updateTimeOfDayChart(telegramData.by_hour);
        
        // Тренд активности
        updateTrendChart(telegramData.by_day);
        
        // Сравнение чатов
        updateChatsComparisonChart(telegramData.top_chats);
        
        // Детальная статистика
        updateDetailedStats(telegramData);
        
        // Паттерны
        updatePatterns(telegramData);
        
        // Рекомендации
        updateRecommendations(telegramData);
        
    } catch (error) {
        console.error('Error loading detailed data:', error);
    }
}

function updateTimeOfDayChart(hourlyData) {
    const ctx = document.getElementById('timeOfDayChart').getContext('2d');
    
    // Группируем по времени суток
    const timeOfDay = {
        'Ночь (00-06)': 0,
        'Утро (06-12)': 0,
        'День (12-18)': 0,
        'Вечер (18-24)': 0
    };
    
    Object.entries(hourlyData).forEach(([hour, count]) => {
        const h = parseInt(hour);
        if (h >= 0 && h < 6) timeOfDay['Ночь (00-06)'] += count;
        else if (h >= 6 && h < 12) timeOfDay['Утро (06-12)'] += count;
        else if (h >= 12 && h < 18) timeOfDay['День (12-18)'] += count;
        else timeOfDay['Вечер (18-24)'] += count;
    });
    
    if (timeOfDayChart) timeOfDayChart.destroy();
    
    timeOfDayChart = new Chart(ctx, {
        type: 'polarArea',
        data: {
            labels: Object.keys(timeOfDay),
            datasets: [{
                data: Object.values(timeOfDay),
                backgroundColor: [
                    'rgba(102, 126, 234, 0.6)',
                    'rgba(255, 206, 86, 0.6)',
                    'rgba(255, 99, 132, 0.6)',
                    'rgba(118, 75, 162, 0.6)'
                ]
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

function updateTrendChart(dailyData) {
    const ctx = document.getElementById('trendChart').getContext('2d');
    
    const sortedDays = Object.keys(dailyData).sort().slice(-30);
    const values = sortedDays.map(day => dailyData[day]);
    
    if (trendChart) trendChart.destroy();
    
    trendChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: sortedDays.map(day => {
                const d = new Date(day);
                return `${d.getDate()}.${d.getMonth() + 1}`;
            }),
            datasets: [{
                label: 'Сообщений',
                data: values,
                backgroundColor: 'rgba(102, 126, 234, 0.2)',
                borderColor: 'rgba(102, 126, 234, 1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: { beginAtZero: true }
            }
        }
    });
}

function updateChatsComparisonChart(chats) {
    const ctx = document.getElementById('chatsComparisonChart').getContext('2d');
    
    const top10 = chats.slice(0, 10);
    
    if (chatsComparisonChart) chatsComparisonChart.destroy();
    
    chatsComparisonChart = new Chart(ctx, {
        type: 'horizontalBar',
        data: {
            labels: top10.map(c => c.name),
            datasets: [{
                label: 'Сообщений',
                data: top10.map(c => c.count),
                backgroundColor: 'rgba(118, 75, 162, 0.6)',
                borderColor: 'rgba(118, 75, 162, 1)',
                borderWidth: 2
            }]
        },
        options: {
            indexAxis: 'y',
            responsive: true,
            plugins: {
                legend: { display: false }
            }
        }
    });
}

function updateDetailedStats(data) {
    const container = document.getElementById('detailed-stats');
    
    const stats = [
        { label: 'Всего чатов', value: data.total_chats },
        { label: 'Всего сообщений', value: data.total_messages },
        { label: 'Среднее в день', value: data.avg_per_day },
        { label: 'Самый активный час', value: `${data.most_active_hour}:00` },
        { label: 'Самый активный день', value: data.most_active_day },
        { label: 'Дней с активностью', value: Object.keys(data.by_day).length }
    ];
    
    container.innerHTML = stats.map(s => `
        <div class="stat-item">
            <span class="stat-label">${s.label}:</span>
            <span class="stat-value">${s.value}</span>
        </div>
    `).join('');
}

function updatePatterns(data) {
    const container = document.getElementById('patterns');
    
    const patterns = [];
    
    // Анализ паттернов
    const hourlyValues = Object.values(data.by_hour);
    const maxHour = Math.max(...hourlyValues);
    const avgHour = hourlyValues.reduce((a, b) => a + b, 0) / hourlyValues.length;
    
    if (maxHour > avgHour * 2) {
        patterns.push('🔥 Обнаружен явный пик активности');
    }
    
    const weekdayValues = Object.values(data.by_weekday);
    const maxWeekday = Math.max(...weekdayValues);
    const avgWeekday = weekdayValues.reduce((a, b) => a + b, 0) / weekdayValues.length;
    
    if (maxWeekday > avgWeekday * 2) {
        patterns.push('📅 Есть явно предпочитаемый день недели');
    }
    
    if (data.avg_per_day > 20) {
        patterns.push('💬 Высокая активность в сообщениях');
    } else if (data.avg_per_day < 5) {
        patterns.push('😴 Низкая активность в сообщениях');
    }
    
    container.innerHTML = patterns.map(p => `
        <div class="insight-item">${p}</div>
    `).join('') || '<div class="loading">Паттерны не обнаружены</div>';
}

function updateRecommendations(data) {
    const container = document.getElementById('recommendations');
    
    const recommendations = [];
    
    if (data.avg_per_day < 10) {
        recommendations.push('💡 Попробуй быть более активным в чатах');
    }
    
    if (data.most_active_hour < 6 || data.most_active_hour > 22) {
        recommendations.push('😴 Возможно, стоит пересмотреть режим сна');
    }
    
    if (data.top_chats.length > 0 && data.top_chats[0].count > data.total_messages * 0.5) {
        recommendations.push('⚠️ Большая часть активности в одном чате');
    }
    
    recommendations.push('✅ Продолжай в том же духе!');
    
    container.innerHTML = recommendations.map(r => `
        <div class="insight-item">${r}</div>
    `).join('');
}

// Загружаем данные при старте
loadDetailedData();
