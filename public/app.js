const API_URL = 'http://64.188.65.145:3010';

let hourlyChart = null;
let dailyChart = null;
let weekdayChart = null;
let monthlyChart = null;

// Обновление времени
function updateTime() {
    const now = new Date();
    const utcTime = now.toISOString().split('T')[1].split('.')[0];
    const localTime = new Date(now.getTime() + 10 * 60 * 60 * 1000).toISOString().split('T')[1].split('.')[0];
    document.getElementById('current-time').textContent = `UTC: ${utcTime} | Местное (UTC+10): ${localTime}`;
}

setInterval(updateTime, 1000);
updateTime();

// Очистка кэша
async function clearCache() {
    try {
        await fetch(`${API_URL}/api/cache/clear`, { method: 'POST' });
        document.getElementById('cache-status').textContent = 'Кэш очищен';
        setTimeout(() => loadData(), 500);
    } catch (error) {
        console.error('Error clearing cache:', error);
    }
}

// Загрузка данных
async function loadData() {
    try {
        document.getElementById('last-update').textContent = 'Загрузка...';
        
        // Загружаем статистику Telegram
        const telegramRes = await fetch(`${API_URL}/api/telegram/stats`);
        const telegramData = await telegramRes.json();
        
        // Загружаем статистику проектов
        const projectsRes = await fetch(`${API_URL}/api/projects/stats`);
        const projectsData = await projectsRes.json();
        
        // Загружаем overview
        const overviewRes = await fetch(`${API_URL}/api/overview`);
        const overviewData = await overviewRes.json();
        
        // Обновляем общую статистику
        document.getElementById('total-chats').textContent = telegramData.total_chats;
        document.getElementById('total-messages').textContent = telegramData.total_messages;
        document.getElementById('avg-per-day').textContent = telegramData.avg_per_day || '-';
        document.getElementById('total-projects').textContent = projectsData.total;
        document.getElementById('most-active-hour').textContent = `${telegramData.most_active_hour}:00`;
        
        // Обновляем кэш статус
        document.getElementById('cache-status').textContent = 
            overviewData.cache_status === 'active' 
                ? `Активен (${overviewData.cache_age}с назад)` 
                : 'Пустой';
        
        // Обновляем графики
        updateHourlyChart(telegramData.by_hour);
        updateDailyChart(telegramData.by_day);
        updateWeekdayChart(telegramData.by_weekday);
        updateMonthlyChart(projectsData.by_month);
        
        // Обновляем топ чатов
        updateTopChats(telegramData.top_chats);
        
        // Обновляем последние проекты
        updateRecentProjects(projectsData.recent);
        
        // Обновляем инсайты
        updateInsights(telegramData);
        
        document.getElementById('last-update').textContent = new Date().toLocaleTimeString('ru-RU');
    } catch (error) {
        console.error('Error loading data:', error);
        document.getElementById('last-update').textContent = 'Ошибка загрузки';
    }
}

// График активности по часам
function updateHourlyChart(data) {
    const ctx = document.getElementById('hourlyChart').getContext('2d');
    
    const hours = Array.from({length: 24}, (_, i) => i);
    const values = hours.map(h => data[h] || 0);
    
    if (hourlyChart) hourlyChart.destroy();
    
    hourlyChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: hours.map(h => `${h}:00`),
            datasets: [{
                label: 'Сообщений',
                data: values,
                backgroundColor: values.map(v => 
                    v === Math.max(...values) ? 'rgba(118, 75, 162, 0.8)' : 'rgba(102, 126, 234, 0.6)'
                ),
                borderColor: 'rgba(102, 126, 234, 1)',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: { stepSize: 1 }
                }
            },
            plugins: {
                legend: { display: false },
                tooltip: {
                    callbacks: {
                        label: (context) => `${context.parsed.y} сообщений`
                    }
                }
            }
        }
    });
}

// График активности по дням
function updateDailyChart(data) {
    const ctx = document.getElementById('dailyChart').getContext('2d');
    
    const sortedDays = Object.keys(data).sort().slice(-14);
    const values = sortedDays.map(day => data[day]);
    
    if (dailyChart) dailyChart.destroy();
    
    dailyChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: sortedDays.map(day => {
                const d = new Date(day);
                return `${d.getDate()}.${d.getMonth() + 1}`;
            }),
            datasets: [{
                label: 'Сообщений',
                data: values,
                backgroundColor: 'rgba(118, 75, 162, 0.2)',
                borderColor: 'rgba(118, 75, 162, 1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4,
                pointRadius: 5,
                pointHoverRadius: 7
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            scales: {
                y: { beginAtZero: true }
            },
            plugins: {
                legend: { display: false }
            }
        }
    });
}

// График по дням недели
function updateWeekdayChart(data) {
    const ctx = document.getElementById('weekdayChart').getContext('2d');
    
    const weekdays = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
    const values = weekdays.map(day => data[day] || 0);
    
    if (weekdayChart) weekdayChart.destroy();
    
    weekdayChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: weekdays,
            datasets: [{
                data: values,
                backgroundColor: [
                    'rgba(102, 126, 234, 0.8)',
                    'rgba(118, 75, 162, 0.8)',
                    'rgba(255, 99, 132, 0.8)',
                    'rgba(54, 162, 235, 0.8)',
                    'rgba(255, 206, 86, 0.8)',
                    'rgba(75, 192, 192, 0.8)',
                    'rgba(153, 102, 255, 0.8)'
                ]
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

// График проектов по месяцам
function updateMonthlyChart(data) {
    const ctx = document.getElementById('monthlyChart').getContext('2d');
    
    const months = Object.keys(data).sort();
    const values = months.map(m => data[m]);
    
    if (monthlyChart) monthlyChart.destroy();
    
    monthlyChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: months.map(m => {
                const [year, month] = m.split('-');
                return `${month}.${year}`;
            }),
            datasets: [{
                label: 'Проектов',
                data: values,
                backgroundColor: 'rgba(102, 126, 234, 0.6)',
                borderColor: 'rgba(102, 126, 234, 1)',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: { stepSize: 1 }
                }
            },
            plugins: {
                legend: { display: false }
            }
        }
    });
}

// Топ чатов
function updateTopChats(chats) {
    const container = document.getElementById('top-chats');
    
    if (!chats || chats.length === 0) {
        container.innerHTML = '<div class="loading">Нет данных</div>';
        return;
    }
    
    container.innerHTML = chats.map((chat, i) => `
        <div class="chat-item">
            <span class="chat-name">${i + 1}. ${chat.name}</span>
            <span class="chat-count">${chat.count} сообщений</span>
        </div>
    `).join('');
}

// Последние проекты
function updateRecentProjects(projects) {
    const container = document.getElementById('recent-projects');
    
    if (!projects || projects.length === 0) {
        container.innerHTML = '<div class="loading">Нет данных</div>';
        return;
    }
    
    container.innerHTML = projects.map(project => `
        <div class="project-item">
            <span class="project-name">${project.name}</span>
            <span>
                <span class="project-date">${project.date}</span>
                <span class="project-size">${project.size}</span>
            </span>
        </div>
    `).join('');
}

// Инсайты
function updateInsights(data) {
    const container = document.getElementById('insights');
    
    const insights = [];
    
    if (data.most_active_hour) {
        insights.push(`🕐 Пик активности в ${data.most_active_hour}:00`);
    }
    
    if (data.most_active_day) {
        const date = new Date(data.most_active_day);
        insights.push(`📅 Самый активный день: ${date.getDate()}.${date.getMonth() + 1}.${date.getFullYear()}`);
    }
    
    if (data.avg_per_day) {
        insights.push(`📊 В среднем ${data.avg_per_day} сообщений в день`);
    }
    
    if (data.total_messages > 200) {
        insights.push(`🔥 Ты очень активен! ${data.total_messages} сообщений`);
    }
    
    container.innerHTML = insights.map(insight => `
        <div class="insight-item">${insight}</div>
    `).join('') || '<div class="loading">Недостаточно данных</div>';
}

// Загружаем данные при старте
loadData();

// Автообновление каждые 5 минут
setInterval(loadData, 5 * 60 * 1000);
