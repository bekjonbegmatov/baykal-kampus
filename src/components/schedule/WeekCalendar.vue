<template>
    <div class="week-calendar">

        <!-- Week navigation -->
        <div class="week-nav">
            <button class="week-nav__btn" @click="prevWeek">
                <i class="fa fa-chevron-left"></i>
            </button>
            <div class="week-nav__center">
                <span class="week-nav__range">{{ weekRangeLabel }}</span>
                <button class="week-nav__today" @click="goToWeek(smartStart)" v-if="!isOnSmartStart">
                    {{ smartStartLabel }}
                </button>
            </div>
            <button class="week-nav__btn" @click="nextWeek">
                <i class="fa fa-chevron-right"></i>
            </button>
        </div>

        <!-- Calendar grid (horizontally scrollable on mobile) -->
        <div class="cal-wrap">
            <div class="cal-grid">

                <!-- Day headers -->
                <div class="cal-corner"></div>
                <div
                    v-for="day in weekDays" :key="day.str"
                    class="cal-day-header"
                    :class="{ 'is-today': day.isToday, 'is-weekend': day.isWeekend }"
                >
                    <span class="cal-day-name">{{ day.name }}</span>
                    <span class="cal-day-date">{{ day.label }}</span>
                    <span v-if="day.isToday" class="today-dot"></span>
                </div>

                <!-- Time slot rows -->
                <template v-for="slot in TIME_SLOTS" :key="slot">
                    <div class="cal-time">{{ slot }}</div>
                    <div
                        v-for="day in weekDays" :key="day.str"
                        class="cal-cell"
                        :class="{ 'is-today': day.isToday, 'is-weekend': day.isWeekend }"
                    >
                        <div
                            v-for="lesson in getLessons(day.str, slot)"
                            :key="lesson.id"
                            class="lesson-card"
                            :class="['lc-' + lesson.type, { 'is-past': isPastLesson(lesson) }]"
                        >
                            <div class="lc-type">{{ lesson.type }}</div>
                            <div class="lc-disc">{{ lesson.discipline }}</div>
                            <div class="lc-meta">
                                <span class="lc-room"><i class="fa fa-map-marker"></i> {{ lesson.room }}</span>
                                <span v-if="showGroup" class="lc-group">{{ lesson.group }}</span>
                                <span class="lc-teacher">{{ lesson.teacher }}</span>
                            </div>
                        </div>
                        <div v-if="getLessons(day.str, slot).length === 0" class="cal-cell__empty"></div>
                    </div>
                </template>

            </div>
        </div>

        <!-- No lessons this week -->
        <div v-if="weekIsEmpty" class="no-lessons">
            <i class="fa fa-calendar-o"></i>
            <p>Занятий на этой неделе нет</p>
            <div class="no-lessons__nav">
                <button v-if="hasPrevLessons" class="boxed-btn5" style="padding:7px 16px;font-size:13px;" @click="jumpToPrev">
                    <i class="fa fa-chevron-left mr-1"></i>Предыдущее занятие
                </button>
                <button v-if="hasNextLessons" class="boxed-btn5" style="padding:7px 16px;font-size:13px;" @click="jumpToNext">
                    Следующее занятие<i class="fa fa-chevron-right ml-1"></i>
                </button>
            </div>
        </div>

    </div>
</template>

<script>
const TIME_SLOTS = ['8:00', '9:40', '11:20', '13:00', '14:40', '16:20', '18:00'];
const DAY_NAMES  = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];

function getMonday(d) {
    const day = d.getDay();
    const diff = day === 0 ? -6 : 1 - day;
    const mon = new Date(d);
    mon.setDate(d.getDate() + diff);
    mon.setHours(0,0,0,0);
    return mon;
}
function toDateStr(d) {
    return d.toISOString().split('T')[0];
}
function addDays(d, n) {
    const r = new Date(d);
    r.setDate(r.getDate() + n);
    return r;
}

export default {
    name: 'WeekCalendar',
    props: {
        items:     { type: Array, required: true },
        showGroup: { type: Boolean, default: false },
        showPast:  { type: Boolean, default: false },
    },
    data() {
        return {
            TIME_SLOTS,
            weekStart: getMonday(new Date()),
        }
    },
    computed: {
        now() { return new Date(); },

        visibleItems() {
            if (this.showPast) return this.items;
            return this.items.filter(i => !this.isPastLesson(i));
        },

        weekDays() {
            const today = toDateStr(new Date());
            return Array.from({length: 6}, (_, i) => {
                const d = addDays(this.weekStart, i);
                const str = toDateStr(d);
                const dow = d.getDay(); // 0=Sun,...,6=Sat
                return {
                    str,
                    name: DAY_NAMES[dow],
                    label: `${String(d.getDate()).padStart(2,'0')}.${String(d.getMonth()+1).padStart(2,'0')}`,
                    isToday: str === today,
                    isWeekend: dow === 0 || dow === 6,
                };
            });
        },

        weekRangeLabel() {
            const monthNames = ['янв','фев','мар','апр','май','июн','июл','авг','сен','окт','ноя','дек'];
            const s = this.weekStart;
            const e = addDays(this.weekStart, 5);
            return `${s.getDate()} ${monthNames[s.getMonth()]} — ${e.getDate()} ${monthNames[e.getMonth()]} ${e.getFullYear()}`;
        },

        // Start = first week with upcoming lessons; fallback to current week
        smartStart() {
            const upcoming = [...this.items]
                .filter(i => !this.isPastLesson(i))
                .sort((a,b) => a.date.localeCompare(b.date));
            if (upcoming.length) return getMonday(new Date(upcoming[0].date));
            // If all past: first lesson
            const all = [...this.items].sort((a,b) => a.date.localeCompare(b.date));
            if (all.length) return getMonday(new Date(all[0].date));
            return getMonday(new Date());
        },

        smartStartLabel() {
            const upcoming = this.items.filter(i => !this.isPastLesson(i));
            return upcoming.length ? 'К ближайшему' : 'К первому';
        },

        isOnSmartStart() {
            return toDateStr(this.weekStart) === toDateStr(this.smartStart);
        },

        weekIsEmpty() {
            const weekDates = new Set(this.weekDays.map(d => d.str));
            return !this.visibleItems.some(i => weekDates.has(i.date));
        },

        hasPrevLessons() {
            return this.items.some(i => i.date < toDateStr(this.weekStart));
        },
        hasNextLessons() {
            return this.items.some(i => i.date > toDateStr(addDays(this.weekStart, 5)));
        },
    },
    watch: {
        items: {
            immediate: true,
            handler() {
                this.weekStart = this.smartStart;
            }
        }
    },
    methods: {
        getLessons(dateStr, slot) {
            return this.visibleItems.filter(i => i.date === dateStr && i.time === slot);
        },
        isPastLesson(item) {
            const [h, m] = item.time.split(':').map(Number);
            const dt = new Date(item.date);
            dt.setHours(h, m + 45, 0, 0); // lesson ends ~45min later
            return dt < this.now;
        },
        prevWeek() { this.weekStart = addDays(this.weekStart, -7); },
        nextWeek() { this.weekStart = addDays(this.weekStart, 7); },
        goToWeek(monday) { this.weekStart = new Date(monday); },
        jumpToPrev() {
            const prev = [...this.items]
                .filter(i => i.date < toDateStr(this.weekStart))
                .sort((a,b) => b.date.localeCompare(a.date));
            if (prev.length) this.weekStart = getMonday(new Date(prev[0].date));
        },
        jumpToNext() {
            const next = [...this.items]
                .filter(i => i.date > toDateStr(addDays(this.weekStart, 5)))
                .sort((a,b) => a.date.localeCompare(b.date));
            if (next.length) this.weekStart = getMonday(new Date(next[0].date));
        },
    }
}
</script>

<style scoped>
/* Week navigation */
.week-nav {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 16px;
    gap: 10px;
}
.week-nav__btn {
    background: #fff;
    border: 1px solid #ddd;
    border-radius: 6px;
    width: 38px; height: 38px;
    display: flex; align-items: center; justify-content: center;
    cursor: pointer;
    color: #555;
    font-size: 14px;
    transition: border-color 0.15s, color 0.15s;
    flex-shrink: 0;
}
.week-nav__btn:hover { border-color: #1fc2d9; color: #1fc2d9; }
.week-nav__center { display: flex; align-items: center; gap: 12px; flex: 1; justify-content: center; }
.week-nav__range { font-size: 15px; font-weight: 700; color: #222; }
.week-nav__today {
    background: transparent;
    border: 1px solid #1fc2d9;
    color: #1fc2d9;
    border-radius: 12px;
    font-size: 12px;
    padding: 3px 12px;
    cursor: pointer;
    transition: background 0.15s, color 0.15s;
}
.week-nav__today:hover { background: #1fc2d9; color: #fff; }

/* Grid wrapper */
.cal-wrap { overflow-x: auto; }
.cal-grid {
    display: grid;
    /* col 0 = time, cols 1-6 = Mon-Sat */
    grid-template-columns: 56px repeat(6, minmax(120px, 1fr));
    border: 1px solid #e8e8e8;
    border-radius: 8px;
    overflow: hidden;
    min-width: 600px;
    background: #f5f5f5;
    gap: 1px;
}

/* Corner cell */
.cal-corner {
    background: #1fc2d9;
    grid-row: 1;
    grid-column: 1;
}

/* Day headers */
.cal-day-header {
    background: #1fc2d9;
    color: #fff;
    text-align: center;
    padding: 10px 6px;
    position: relative;
}
.cal-day-header.is-today { background: #0fa8be; }
.cal-day-header.is-weekend { background: #17a8be; opacity: 0.85; }
.cal-day-name { display: block; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; }
.cal-day-date { display: block; font-size: 15px; font-weight: 700; margin-top: 2px; }
.today-dot {
    display: inline-block;
    width: 6px; height: 6px;
    border-radius: 50%;
    background: #fff;
    margin-top: 4px;
}

/* Time column */
.cal-time {
    background: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    font-weight: 700;
    color: #1fc2d9;
    padding: 8px 4px;
    text-align: center;
    min-height: 64px;
}

/* Cells */
.cal-cell {
    background: #fff;
    padding: 4px;
    min-height: 64px;
    display: flex;
    flex-direction: column;
    gap: 3px;
}
.cal-cell.is-today { background: #f8fdfe; }
.cal-cell.is-weekend { background: #fafafa; }
.cal-cell__empty { flex: 1; }

/* Lesson card inside cell */
.lesson-card {
    border-radius: 5px;
    padding: 6px 8px;
    font-size: 11px;
    cursor: default;
    border-left: 3px solid transparent;
    transition: opacity 0.15s;
}
.lesson-card.is-past { opacity: 0.4; }

.lc-ЛК { background: #e8f4fd; border-left-color: #2196f3; }
.lc-ПЗ { background: #e8f5e9; border-left-color: #43a047; }
.lc-ЛБ { background: #fff3e0; border-left-color: #ef6c00; }

.lc-type {
    display: inline-block;
    font-size: 10px;
    font-weight: 700;
    padding: 1px 5px;
    border-radius: 3px;
    margin-bottom: 3px;
    background: rgba(0,0,0,0.08);
    color: #444;
}
.lc-disc {
    font-size: 11px;
    font-weight: 600;
    color: #222;
    line-height: 1.3;
    margin-bottom: 4px;
}
.lc-meta {
    display: flex;
    flex-direction: column;
    gap: 1px;
}
.lc-room   { font-size: 10px; color: #555; }
.lc-room i { margin-right: 2px; }
.lc-teacher { font-size: 10px; color: #777; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.lc-group { font-size: 10px; font-weight: 700; color: #1fc2d9; }

/* Empty week */
.no-lessons {
    text-align: center;
    padding: 32px 16px;
    color: #aaa;
}
.no-lessons i { font-size: 36px; margin-bottom: 8px; display: block; }
.no-lessons p { font-size: 15px; margin-bottom: 12px; }
.no-lessons__nav { display: flex; gap: 10px; justify-content: center; }

.mr-1 { margin-right: 4px; }
.ml-1 { margin-left: 4px; }
</style>
