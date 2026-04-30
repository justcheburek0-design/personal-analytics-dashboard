const express = require('express');
const cors = require('cors');
const path = require('path');
const { exec } = require('child_process');
const util = require('util');
const execPromise = util.promisify(exec);

const app = express();
const PORT = 3010;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Кэш для статистики
let statsCache = {
    telegram: null,
    projects: null,
    lastUpdate: null
};

// API: Статистика Telegram сообщений
app.get('/api/telegram/stats', async (req, res) => {
  try {
    // Проверяем кэш (обновляем раз в 5 минут)
    if (statsCache.telegram && statsCache.lastUpdate && 
        (Date.now() - statsCache.lastUpdate < 5 * 60 * 1000)) {
      return res.json(statsCache.telegram);
    }

    const { stdout } = await execPromise(`
      cd /root/.openclaw/workspace/skills/telegram-history && python3 -c "
import asyncio
import json
from datetime import datetime, timedelta
from telethon import TelegramClient
from collections import defaultdict

async def get_stats():
    with open('api_credentials.json') as f:
        creds = json.load(f)
    
    client = TelegramClient('session/user', int(creds['api_id']), creds['api_hash'])
    await client.connect()
    
    if await client.is_user_authorized():
        dialogs = await client.get_dialogs(limit=30)
        
        stats = {
            'total_chats': 0,
            'total_messages': 0,
            'by_hour': defaultdict(int),
            'by_day': defaultdict(int),
            'by_weekday': defaultdict(int),
            'top_chats': [],
            'avg_per_day': 0,
            'most_active_hour': 0,
            'most_active_day': ''
        }
        
        weekdays = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс']
        
        for dialog in dialogs:
            if dialog.is_user or dialog.is_group:
                stats['total_chats'] += 1
                
                # Получаем последние 150 сообщений
                messages = await client.get_messages(dialog.entity, limit=150)
                
                chat_count = 0
                for msg in messages:
                    if msg.out:  # Только мои сообщения
                        stats['total_messages'] += 1
                        chat_count += 1
                        
                        # По часам
                        hour = msg.date.hour
                        stats['by_hour'][hour] += 1
                        
                        # По дням
                        day = msg.date.strftime('%Y-%m-%d')
                        stats['by_day'][day] += 1
                        
                        # По дням недели
                        weekday = msg.date.weekday()
                        stats['by_weekday'][weekdays[weekday]] += 1
                
                if chat_count > 0:
                    stats['top_chats'].append({
                        'name': dialog.name,
                        'count': chat_count
                    })
        
        # Сортируем топ чатов
        stats['top_chats'] = sorted(stats['top_chats'], key=lambda x: x['count'], reverse=True)[:15]
        
        # Вычисляем средние значения
        if stats['by_day']:
            stats['avg_per_day'] = round(stats['total_messages'] / len(stats['by_day']), 1)
            stats['most_active_day'] = max(stats['by_day'].items(), key=lambda x: x[1])[0]
        
        if stats['by_hour']:
            stats['most_active_hour'] = max(stats['by_hour'].items(), key=lambda x: x[1])[0]
        
        # Конвертируем defaultdict в обычный dict
        stats['by_hour'] = dict(stats['by_hour'])
        stats['by_day'] = dict(stats['by_day'])
        stats['by_weekday'] = dict(stats['by_weekday'])
        
        print(json.dumps(stats))
    
    await client.disconnect()

asyncio.run(get_stats())
"
    `);
    
    const stats = JSON.parse(stdout.trim());
    
    // Сохраняем в кэш
    statsCache.telegram = stats;
    statsCache.lastUpdate = Date.now();
    
    res.json(stats);
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: 'Failed to fetch Telegram stats' });
  }
});

// API: Статистика проектов
app.get('/api/projects/stats', async (req, res) => {
  try {
    const projectsDir = '/root/.openclaw/workspace/daily-projects';
    const { stdout } = await execPromise(`ls -1 ${projectsDir} | wc -l`);
    const totalProjects = parseInt(stdout.trim());
    
    // Получаем список последних проектов с размерами
    const { stdout: projects } = await execPromise(`
      cd ${projectsDir} && for dir in $(ls -1t | head -15); do
        size=$(du -sh "$dir" 2>/dev/null | cut -f1)
        echo "$dir|$size"
      done
    `);
    
    const recentProjects = projects.trim().split('\n').map(line => {
      const [name, size] = line.split('|');
      return {
        name,
        date: name.split('-').slice(0, 3).join('-'),
        size: size || 'N/A'
      };
    });
    
    // Статистика по месяцам
    const byMonth = {};
    recentProjects.forEach(p => {
      const month = p.date.substring(0, 7); // YYYY-MM
      byMonth[month] = (byMonth[month] || 0) + 1;
    });
    
    res.json({
      total: totalProjects,
      recent: recentProjects,
      by_month: byMonth
    });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: 'Failed to fetch project stats' });
  }
});

// API: Общая статистика
app.get('/api/overview', async (req, res) => {
  try {
    const now = new Date();
    const stats = {
      current_time: now.toISOString(),
      timezone: 'UTC+10',
      local_time: new Date(now.getTime() + 10 * 60 * 60 * 1000).toISOString(),
      uptime: process.uptime(),
      cache_status: statsCache.lastUpdate ? 'active' : 'empty',
      cache_age: statsCache.lastUpdate ? Math.floor((Date.now() - statsCache.lastUpdate) / 1000) : 0
    };
    
    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch overview' });
  }
});

// API: Очистка кэша
app.post('/api/cache/clear', (req, res) => {
  statsCache = {
    telegram: null,
    projects: null,
    lastUpdate: null
  };
  res.json({ success: true, message: 'Cache cleared' });
});

// API: Сравнение периодов
app.get('/api/comparison', async (req, res) => {
  try {
    const { period1, period2 } = req.query;
    
    // Простое сравнение на основе имеющихся данных
    const comparison = {
      period1: period1 || 'last_week',
      period2: period2 || 'this_week',
      message: 'Сравнение периодов доступно'
    };
    
    res.json(comparison);
  } catch (error) {
    res.status(500).json({ error: 'Failed to compare periods' });
  }
});

// API: Статистика здоровья сервера
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    uptime: process.uptime(),
    memory: process.memoryUsage(),
    timestamp: new Date().toISOString()
  });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`✅ Analytics Dashboard running on http://64.188.65.145:${PORT}`);
  console.log(`📊 Features: Telegram stats, Projects stats, Charts, Cache`);
});
