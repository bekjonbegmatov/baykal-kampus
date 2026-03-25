<template>
    <table class="schedule-table">
        <thead>
            <tr>
                <th>Дата</th>
                <th>День</th>
                <th>Время</th>
                <th v-if="showGroup">Группа</th>
                <th>Дисциплина</th>
                <th>Тип</th>
                <th>Аудитория</th>
                <th>Преподаватель</th>
            </tr>
        </thead>
        <tbody>
            <tr v-for="item in items" :key="item.id">
                <td class="td-date">{{ formatDate(item.date) }}</td>
                <td class="td-day">{{ getDayName(item.date) }}</td>
                <td><span class="time-chip">{{ item.time }}</span></td>
                <td v-if="showGroup" class="td-group">{{ item.group }}</td>
                <td class="td-disc">{{ item.discipline }}</td>
                <td>
                    <span class="type-badge" :class="'type-' + item.type">{{ item.type }}</span>
                </td>
                <td class="td-room">{{ item.room }}</td>
                <td class="td-teacher">{{ item.teacher }}</td>
            </tr>
        </tbody>
    </table>
</template>

<script>
const DAYS = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];

export default {
    name: 'ScheduleTable',
    props: {
        items:     { type: Array, required: true },
        showGroup: { type: Boolean, default: false }
    },
    methods: {
        formatDate(dateStr) {
            const [y, mo, d] = dateStr.split('-');
            return `${d}.${mo}.${y}`;
        },
        getDayName(dateStr) {
            return DAYS[new Date(dateStr).getDay()];
        }
    }
}
</script>

<style scoped>
.schedule-table { width: 100%; border-collapse: collapse; background: #fff; }
.schedule-table thead tr { background: #1fc2d9; }
.schedule-table thead th {
    color: #fff;
    font-size: 12px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.4px;
    padding: 13px 14px;
    text-align: left;
    white-space: nowrap;
}
.schedule-table tbody tr { border-bottom: 1px solid #f0f0f0; transition: background 0.12s; }
.schedule-table tbody tr:last-child { border-bottom: none; }
.schedule-table tbody tr:hover { background: #f8fdfe; }
.schedule-table tbody td { padding: 10px 14px; font-size: 13px; color: #333; vertical-align: middle; }

.td-date   { white-space: nowrap; font-weight: 600; }
.td-day    { color: #999; font-size: 12px; }
.td-group  { font-weight: 700; color: #1fc2d9; }
.td-disc   { font-weight: 500; }
.td-room   { font-weight: 600; color: #555; }
.td-teacher{ font-size: 12px; color: #666; }

.time-chip {
    display: inline-block;
    background: #e6f9fb;
    color: #0a7a8f;
    font-size: 12px;
    font-weight: 700;
    padding: 3px 9px;
    border-radius: 10px;
    white-space: nowrap;
}

.type-badge {
    display: inline-block;
    font-size: 11px;
    font-weight: 700;
    padding: 2px 8px;
    border-radius: 3px;
    white-space: nowrap;
}
.type-ЛК { background: #e3f2fd; color: #1565c0; }
.type-ПЗ { background: #e8f5e9; color: #2e7d32; }
.type-ЛБ { background: #fff3e0; color: #e65100; }
</style>
