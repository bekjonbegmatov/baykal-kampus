<template>
    <div class="section__padding">
        <div class="container">

            <div class="schedule-header mb-4">
                <router-link to="/schedule" class="back-link">
                    <i class="fa fa-arrow-left mr-1"></i> Все группы
                </router-link>
                <div class="d-flex align-items-center justify-content-between flex-wrap" style="gap:12px;">
                    <div>
                        <h2 class="schedule-header__title">Группа {{ group }}</h2>
                        <p class="schedule-header__sub" v-if="!loading">
                            {{ showPast ? 'Все занятия' : 'Предстоящие занятия' }}
                            &mdash; {{ showPast ? schedule.length : upcomingCount }} занятий
                        </p>
                    </div>
                    <div class="d-flex" style="gap:8px;flex-wrap:wrap;">
                        <button
                            class="boxed-btn5"
                            style="padding:8px 16px;font-size:13px;"
                            @click="showPast = !showPast"
                        >
                            <i class="fa mr-1" :class="showPast ? 'fa-eye-slash' : 'fa-history'"></i>
                            {{ showPast ? 'Скрыть прошедшие' : `Прошедшие (${pastCount})` }}
                        </button>
                        <router-link to="/schedule/search" class="boxed-btn5" style="padding:8px 16px;font-size:13px;display:inline-block;">
                            <i class="fa fa-search mr-1"></i> Поиск
                        </router-link>
                    </div>
                </div>
            </div>

            <div v-if="loading" class="text-center py-5"><p>Загрузка расписания...</p></div>

            <div v-else>
                <!-- Legend -->
                <div class="legend mb-3">
                    <span class="legend-item lc-ЛК">ЛК — Лекция</span>
                    <span class="legend-item lc-ПЗ">ПЗ — Практика</span>
                    <span class="legend-item lc-ЛБ">ЛБ — Лаборатория</span>
                    <span class="legend-item" style="opacity:.5;background:#f0f0f0;color:#888;">Прошедшие — затемнены</span>
                </div>

                <WeekCalendar :items="schedule" :show-past="showPast" />
            </div>
        </div>
    </div>
</template>

<script>
import { scheduleAPI } from '@api/scheduleAPI';
import WeekCalendar from '@components/schedule/WeekCalendar.vue';

export default {
    name: 'GroupSchedulePage',
    components: { WeekCalendar },
    data() {
        return {
            schedule: [],
            loading: true,
        }
    },
    computed: {
        group() { return this.$route.params.group; },
        showPast: {
            get() { return this.$route.query.past === '1'; },
            set(val) {
                this.$router.replace({ query: { ...this.$route.query, past: val ? '1' : undefined } });
            }
        },
        now()   { return new Date(); },
        upcomingCount() {
            return this.schedule.filter(i => {
                const [h, m] = i.time.split(':').map(Number);
                const dt = new Date(i.date);
                dt.setHours(h, m, 0, 0);
                return dt >= this.now;
            }).length;
        },
        pastCount() { return this.schedule.length - this.upcomingCount; },
    },
    watch: {
        '$route.params.group': { immediate: true, handler() { this.load(); } }
    },
    methods: {
        async load() {
            this.loading = true;
            this.schedule = [];
            try {
                const res = await scheduleAPI.getSchedule(this.group, '2026-01-01', '2026-12-31');
                this.schedule = res.data.data || res.data;
                document.title = `Группа ${this.group} | Расписание | Кампус Байкал`;
            } catch (e) {
                console.error(e);
            } finally {
                this.loading = false;
            }
        }
    }
}
</script>

<style scoped>
.back-link { color: #555; font-size: 14px; text-decoration: none; display: inline-block; margin-bottom: 8px; }
.back-link:hover { color: #1fc2d9; }
.schedule-header__title { font-size: 26px; font-weight: 700; color: #1a1a1a; margin: 4px 0 4px; }
.schedule-header__sub { font-size: 14px; color: #888; margin: 0; }
.mb-4 { margin-bottom: 24px; }

.legend { display: flex; flex-wrap: wrap; gap: 8px; }
.legend-item {
    font-size: 12px;
    font-weight: 600;
    padding: 4px 12px;
    border-radius: 4px;
}
.lc-ЛК { background: #e8f4fd; color: #1565c0; border-left: 3px solid #2196f3; }
.lc-ПЗ { background: #e8f5e9; color: #2e7d32; border-left: 3px solid #43a047; }
.lc-ЛБ { background: #fff3e0; color: #e65100; border-left: 3px solid #ef6c00; }

.mr-1 { margin-right: 4px; }
</style>
