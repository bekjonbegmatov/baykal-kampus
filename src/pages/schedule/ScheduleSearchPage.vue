<template>
    <div class="section__padding">
        <div class="container">

            <div class="search-header mb-4">
                <router-link to="/schedule" class="back-link">
                    <i class="fa fa-arrow-left mr-1"></i> Расписание
                </router-link>
                <h2 class="search-header__title">Поиск по расписанию</h2>
            </div>

            <!-- Loading overlay while base data loads -->
            <div v-if="dataLoading" class="data-loading">
                <i class="fa fa-circle-o-notch fa-spin"></i>
                <p>Загрузка данных...</p>
            </div>

            <template v-else>
                <!-- Tabs -->
                <div class="search-tabs mb-4">
                    <button v-for="tab in tabs" :key="tab.key"
                        class="search-tab" :class="{ active: activeTab === tab.key }"
                        @click="changeTab(tab.key)">
                        <i :class="'fa ' + tab.icon + ' mr-1'"></i>{{ tab.label }}
                    </button>
                </div>

                <!-- ===== TAB: GROUP ===== -->
                <div v-if="activeTab === 'group'">
                    <div class="search-card mb-4">
                        <p class="search-card__label">Выберите группу</p>
                        <div class="chip-row mb-3">
                            <button v-for="g in groups" :key="g.id"
                                class="group-chip" :class="{ active: groupForm.group === g.title }"
                                @click="groupForm.group = g.title">
                                <i class="fa fa-users mr-1"></i> {{ g.title }}
                            </button>
                        </div>
                        <div class="row align-items-end">
                            <div class="col-md-4 mb-2">
                                <label class="form-lbl">Начало периода</label>
                                <input type="date" class="form-control" v-model="groupForm.startDate">
                            </div>
                            <div class="col-md-4 mb-2">
                                <label class="form-lbl">Конец периода</label>
                                <input type="date" class="form-control" v-model="groupForm.endDate">
                            </div>
                            <div class="col-md-4 mb-2">
                                <button class="boxed-btn3 w-100"
                                    @click="searchGroup"
                                    :disabled="!groupForm.group || groupForm.loading">
                                    {{ groupForm.loading ? 'Загрузка...' : 'Показать расписание' }}
                                </button>
                            </div>
                        </div>
                    </div>

                    <div v-if="groupForm.error" class="group-error mt-3">
                        <i class="fa fa-exclamation-triangle mr-1"></i>{{ groupForm.error }}
                    </div>

                    <template v-if="groupResult !== null">
                        <div class="result-meta mb-3">
                            Группа <strong>{{ groupForm.group }}</strong> —
                            <strong>{{ groupResult.length }}</strong> занятий
                        </div>
                        <div v-if="groupResult.length === 0" class="empty-result">
                            <i class="fa fa-calendar-o fa-2x mb-2"></i>
                            <p>Занятий в выбранном периоде не найдено</p>
                        </div>
                        <WeekCalendar v-else :items="groupResult" :show-past="true" />
                    </template>
                </div>

                <!-- ===== TAB: TEACHER ===== -->
                <div v-if="activeTab === 'teacher'">

                    <!-- Teacher selected: show calendar fullwidth + back button -->
                    <template v-if="teacherResult !== null">
                        <div class="teacher-result-header mb-3">
                            <button class="back-to-teachers" @click="clearTeacher">
                                <i class="fa fa-arrow-left mr-1"></i> Все преподаватели
                            </button>
                            <div class="teacher-result-name">
                                <i class="fa fa-user mr-1"></i>
                                <strong>{{ teacherForm.teacher }}</strong>
                                <span class="teacher-result-count">{{ teacherResult.length }} занятий</span>
                            </div>
                        </div>
                        <div v-if="teacherResult.length === 0" class="empty-result">
                            <i class="fa fa-calendar-o fa-2x mb-2"></i>
                            <p>Занятий не найдено</p>
                        </div>
                        <WeekCalendar v-else :items="teacherResult" :show-past="true" show-group />
                    </template>

                    <!-- No teacher selected: show search panel centered -->
                    <template v-else>
                        <div class="row">
                            <div class="col-lg-8 offset-lg-2">
                                <div class="search-card teacher-panel">
                                    <p class="search-card__label">
                                        <i class="fa fa-search mr-1"></i>Найдите преподавателя
                                    </p>
                                    <div class="teacher-search mb-2">
                                        <div class="input-group">
                                            <div class="input-group-prepend">
                                                <span class="input-group-text"><i class="fa fa-search"></i></span>
                                            </div>
                                            <input
                                                type="text"
                                                class="form-control"
                                                v-model="teacherForm.query"
                                                placeholder="Введите фамилию..."
                                            >
                                            <div class="input-group-append" v-if="teacherForm.query">
                                                <button class="btn" type="button" @click="teacherForm.query = ''">
                                                    <i class="fa fa-times"></i>
                                                </button>
                                            </div>
                                        </div>
                                    </div>

                                    <div class="teacher-list">
                                        <template v-if="filteredTeachers.length">
                                            <button
                                                v-for="t in filteredTeachers" :key="t.teacher"
                                                class="teacher-item"
                                                :class="{ loading: teacherForm.loading && teacherForm.teacher === t.teacher }"
                                                @click="selectTeacher(t.teacher)"
                                            >
                                                <div class="teacher-item__avatar">
                                                    <i class="fa fa-user"></i>
                                                </div>
                                                <span class="teacher-item__name">{{ t.teacher }}</span>
                                                <i v-if="teacherForm.loading && teacherForm.teacher === t.teacher"
                                                   class="fa fa-circle-o-notch fa-spin teacher-item__spin"></i>
                                            </button>
                                        </template>
                                        <p v-else-if="teacherForm.query" class="no-match">Преподаватель не найден</p>
                                        <p v-else class="no-match text-muted">Начните вводить фамилию...</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </template>

                </div>

                <!-- ===== TAB: FREE ROOMS ===== -->
                <div v-if="activeTab === 'rooms'">
                    <div class="search-card mb-4">
                        <p class="search-card__label">Свободные аудитории по времени</p>
                        <div class="row align-items-end">
                            <div class="col-md-4 mb-2">
                                <label class="form-lbl">Дата</label>
                                <input type="date" class="form-control" v-model="roomsForm.date">
                            </div>
                            <div class="col-md-3 mb-2">
                                <button class="boxed-btn3 w-100"
                                    @click="searchFreeRooms"
                                    :disabled="!roomsForm.date || roomsForm.loading">
                                    {{ roomsForm.loading ? 'Загрузка...' : 'Показать' }}
                                </button>
                            </div>
                        </div>
                    </div>

                    <template v-if="freeRoomsResult !== null">
                        <h5 class="result-meta mb-3">
                            Аудитории на {{ formatDate(roomsForm.date) }}
                        </h5>
                        <div class="free-rooms-grid">
                            <div v-for="slot in freeRoomsResult" :key="slot.time"
                                class="free-slot"
                                :class="{ 'free-slot--all': slot.freeRooms.length === allRooms.length, 'free-slot--none': slot.freeRooms.length === 0 }">
                                <div class="free-slot__time">{{ slot.time }}</div>
                                <div class="free-slot__rooms">
                                    <span v-if="slot.freeRooms.length === 0" class="rooms-msg rooms-msg--none">
                                        <i class="fa fa-times-circle mr-1"></i>Все заняты
                                    </span>
                                    <span v-else-if="slot.freeRooms.length === allRooms.length" class="rooms-msg rooms-msg--all">
                                        <i class="fa fa-check-circle mr-1"></i>Все свободны
                                    </span>
                                    <template v-else>
                                        <span v-for="r in slot.freeRooms" :key="r" class="room-chip">{{ r }}</span>
                                    </template>
                                </div>
                                <div class="free-slot__stat" :class="slot.freeRooms.length > 0 ? 'stat-free' : 'stat-busy'">
                                    {{ slot.freeRooms.length }}/{{ allRooms.length }}
                                </div>
                            </div>
                        </div>
                    </template>
                </div>

            </template>
        </div>
    </div>
</template>

<script>
import { scheduleAPI } from '@api/scheduleAPI';
import WeekCalendar from '@components/schedule/WeekCalendar.vue';

const PAIR_TIMES = ['8:00', '9:40', '11:20', '13:00', '14:40', '16:20', '18:00'];

function sortByDateTime(a, b) {
    const key = i => `${i.date}T${i.time.padStart(5, '0')}`;
    return key(a).localeCompare(key(b));
}

export default {
    name: 'ScheduleSearchPage',
    components: { WeekCalendar },
    data() {
        return {
            dataLoading: true,
            activeTab: 'group',
            tabs: [
                { key: 'group',   label: 'По группе',      icon: 'fa-users' },
                { key: 'teacher', label: 'Преподаватель',  icon: 'fa-user' },
                { key: 'rooms',   label: 'Аудитории',      icon: 'fa-building' },
            ],
            groups: [], teachers: [], allRooms: [], allSchedule: [],
            groupForm:   { group: '', startDate: '', endDate: '', loading: false, error: '' },
            teacherForm: { teacher: '', query: '', loading: false },
            roomsForm:   { date: '', loading: false },
            groupResult: null, teacherResult: null, freeRoomsResult: null,
        }
    },
    computed: {
        filteredTeachers() {
            const q = this.teacherForm.query.toLowerCase();
            if (!q) return this.teachers;
            return this.teachers.filter(t => t.teacher.toLowerCase().includes(q));
        }
    },
    async mounted() {
        // Load base data first
        try {
            const [gRes, tRes, rRes] = await Promise.all([
                scheduleAPI.getGroups(),
                scheduleAPI.getTeachers(),
                scheduleAPI.getRooms(),
            ]);
            this.groups   = gRes.data.data || gRes.data;
            this.teachers = tRes.data.data || tRes.data;
            this.allRooms = (rRes.data.data || rRes.data).map(r => r.room);
        } finally {
            this.dataLoading = false;
        }

        // Restore state from URL after data is loaded
        this.restoreFromQuery(this.$route.query);
    },
    methods: {
        async restoreFromQuery(q) {
            if (q.tab) this.activeTab = q.tab;

            if (q.tab === 'group' && q.group) {
                this.groupForm.group     = q.group;
                this.groupForm.startDate = q.start || '';
                this.groupForm.endDate   = q.end   || '';
                await this.searchGroup(false); // false = don't update URL (already from URL)
            } else if (q.tab === 'teacher' && q.teacher) {
                this.teacherForm.teacher = q.teacher;
                this.teacherForm.query   = q.teacher.split(' ')[0];
                await this.selectTeacher(q.teacher, false);
            } else if (q.tab === 'rooms' && q.date) {
                this.roomsForm.date = q.date;
                await this.searchFreeRooms(false);
            }
        },

        changeTab(key) {
            this.activeTab      = key;
            this.groupResult    = null;
            this.teacherResult  = null;
            this.freeRoomsResult= null;
            this.$router.replace({ query: { tab: key } });
        },

        async loadAllSchedule() {
            if (this.allSchedule.length) return;
            const res = await scheduleAPI.getAllSchedule();
            this.allSchedule = res.data.data || res.data;
        },

        async searchGroup(updateUrl = true) {
            if (!this.groupForm.group) return;
            if (updateUrl) {
                const q = { tab: 'group', group: this.groupForm.group };
                if (this.groupForm.startDate) q.start = this.groupForm.startDate;
                if (this.groupForm.endDate)   q.end   = this.groupForm.endDate;
                this.$router.replace({ query: q });
            }
            this.groupForm.loading = true;
            this.groupForm.error   = '';
            this.groupResult = null;
            try {
                const res = await scheduleAPI.getSchedule(
                    this.groupForm.group,
                    this.groupForm.startDate || '2026-01-01',
                    this.groupForm.endDate   || '2026-12-31'
                );
                this.groupResult = [...(res.data.data || res.data)].sort(sortByDateTime);
            } catch (e) {
                const msg = e?.response?.data?.message;
                this.groupForm.error = msg || 'Не удалось загрузить расписание';
            } finally {
                this.groupForm.loading = false;
            }
        },

        async selectTeacher(name, updateUrl = true) {
            this.teacherForm.teacher = name;
            if (updateUrl) {
                this.$router.replace({ query: { tab: 'teacher', teacher: name } });
            }
            this.teacherForm.loading = true;
            this.teacherResult = null;
            try {
                await this.loadAllSchedule();
                this.teacherResult = this.allSchedule
                    .filter(i => i.teacher === name)
                    .sort(sortByDateTime);
            } finally {
                this.teacherForm.loading = false;
            }
        },

        clearTeacher() {
            this.teacherForm.query   = '';
            this.teacherForm.teacher = '';
            this.teacherResult = null;
            this.$router.replace({ query: { tab: 'teacher' } });
        },

        async searchFreeRooms(updateUrl = true) {
            if (!this.roomsForm.date) return;
            if (updateUrl) {
                this.$router.replace({ query: { tab: 'rooms', date: this.roomsForm.date } });
            }
            this.roomsForm.loading = true;
            this.freeRoomsResult = null;
            try {
                await this.loadAllSchedule();
                const dayLessons = this.allSchedule.filter(i => i.date === this.roomsForm.date);
                this.freeRoomsResult = PAIR_TIMES.map(time => {
                    const occupied = new Set(dayLessons.filter(i => i.time === time).map(i => i.room));
                    return { time, freeRooms: this.allRooms.filter(r => !occupied.has(r)) };
                });
            } finally {
                this.roomsForm.loading = false;
            }
        },

        formatDate(s) {
            if (!s) return '';
            const [y, mo, d] = s.split('-');
            return `${d}.${mo}.${y}`;
        }
    }
}
</script>

<style scoped>
.back-link { color: #555; font-size: 14px; text-decoration: none; display: inline-block; margin-bottom: 8px; }
.back-link:hover { color: #1fc2d9; }
.search-header__title { font-size: 26px; font-weight: 700; color: #1a1a1a; margin: 4px 0 0; }
.mb-4 { margin-bottom: 24px; }

/* Data loading */
.data-loading {
    text-align: center;
    padding: 60px 20px;
    color: #aaa;
}
.data-loading i { font-size: 36px; margin-bottom: 12px; display: block; color: #1fc2d9; }
.data-loading p { font-size: 15px; }

/* Tabs */
.search-tabs { display: flex; flex-wrap: wrap; gap: 4px; border-bottom: 2px solid #eee; }
.search-tab {
    padding: 10px 22px; border: none; background: transparent;
    font-size: 14px; font-weight: 600; color: #888;
    cursor: pointer; border-bottom: 2px solid transparent; margin-bottom: -2px;
    transition: color 0.15s, border-color 0.15s;
}
.search-tab:hover { color: #1fc2d9; }
.search-tab.active { color: #1fc2d9; border-bottom-color: #1fc2d9; }

/* Search card */
.search-card {
    background: #f8f9fa;
    border: 1px solid #e8e8e8;
    border-radius: 8px;
    padding: 20px 24px;
}
.search-card__label {
    font-size: 12px; font-weight: 700; color: #555;
    text-transform: uppercase; letter-spacing: 0.5px;
    margin-bottom: 14px;
}
.form-lbl {
    font-size: 12px; font-weight: 700; color: #666;
    text-transform: uppercase; letter-spacing: 0.4px;
    margin-bottom: 6px; display: block;
}

/* Group chips */
.chip-row { display: flex; flex-wrap: wrap; gap: 8px; }
.group-chip {
    display: inline-flex; align-items: center;
    padding: 10px 24px; border-radius: 6px;
    border: 2px solid #e0e0e0; background: #fff;
    font-size: 16px; font-weight: 700; color: #555;
    cursor: pointer; transition: all 0.15s;
}
.group-chip:hover { border-color: #1fc2d9; color: #1fc2d9; }
.group-chip.active { background: #1fc2d9; border-color: #1fc2d9; color: #fff; }

/* Teacher panel */
.teacher-panel { height: 100%; }
.teacher-search .input-group-text { background: #fff; border-right: none; color: #aaa; }
.teacher-search .form-control { border-left: none; }

.teacher-list {
    display: flex;
    flex-direction: column;
    gap: 4px;
    max-height: 480px;
    overflow-y: auto;
    margin-top: 6px;
    padding-right: 2px;
}
.teacher-item {
    display: flex; align-items: center; gap: 10px;
    padding: 8px 12px; border-radius: 6px;
    border: 1px solid #eee; background: #fff;
    cursor: pointer; transition: all 0.12s;
    font-size: 13px; color: #333; text-align: left;
    width: 100%;
}
.teacher-item:hover { border-color: #1fc2d9; background: #f0fbfc; }
.teacher-item.active { border-color: #1fc2d9; background: #1fc2d9; color: #fff; }
.teacher-item.loading { opacity: 0.7; cursor: wait; }
.teacher-item__avatar {
    width: 28px; height: 28px; border-radius: 50%;
    background: #e6f9fb; color: #1fc2d9;
    display: flex; align-items: center; justify-content: center;
    font-size: 12px; flex-shrink: 0;
}
.teacher-item.active .teacher-item__avatar { background: rgba(255,255,255,0.2); color: #fff; }
.teacher-item__name { flex: 1; }
.teacher-item__check { color: rgba(255,255,255,0.8); font-size: 12px; }
.teacher-item__spin  { color: rgba(255,255,255,0.8); font-size: 12px; }

.no-match { font-size: 13px; color: #aaa; padding: 8px 4px; margin: 0; }

/* Results */
.result-meta { font-size: 14px; color: #555; }
.empty-result { text-align: center; padding: 32px; color: #aaa; }
.empty-result i { display: block; margin-bottom: 8px; }

/* Free rooms */
.free-rooms-grid { display: flex; flex-direction: column; gap: 6px; }
.free-slot {
    display: flex; align-items: center; gap: 16px;
    padding: 12px 18px; border-radius: 8px;
    background: #fff; border: 1px solid #eee;
}
.free-slot--all  { border-color: #a9dfc0; background: #f0fbf5; }
.free-slot--none { border-color: #f5c2be; background: #fff3f2; }
.free-slot__time { font-size: 15px; font-weight: 700; color: #1fc2d9; width: 58px; flex-shrink: 0; }
.free-slot__rooms { flex: 1; display: flex; flex-wrap: wrap; gap: 5px; align-items: center; }
.free-slot__stat { font-size: 12px; font-weight: 700; flex-shrink: 0; }
.stat-free { color: #1e8449; }
.stat-busy { color: #c0392b; }
.room-chip { background: #e6f9fb; color: #0a7a8f; font-size: 12px; font-weight: 600; padding: 3px 9px; border-radius: 10px; }
.rooms-msg { font-size: 13px; font-style: italic; }
.rooms-msg--none { color: #c0392b; }
.rooms-msg--all  { color: #1e8449; }

/* Group error */
.group-error {
    background: #fff3f2;
    border: 1px solid #f5c2be;
    color: #c0392b;
    border-radius: 6px;
    padding: 10px 16px;
    font-size: 13px;
    font-weight: 600;
}

/* Teacher result header */
.teacher-result-header {
    display: flex;
    align-items: center;
    gap: 16px;
    flex-wrap: wrap;
}
.back-to-teachers {
    display: inline-flex;
    align-items: center;
    padding: 7px 16px;
    border-radius: 6px;
    border: 1px solid #ddd;
    background: #fff;
    color: #555;
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
    transition: border-color 0.15s, color 0.15s;
    white-space: nowrap;
    flex-shrink: 0;
}
.back-to-teachers:hover { border-color: #1fc2d9; color: #1fc2d9; }
.teacher-result-name {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 15px;
    color: #333;
}
.teacher-result-count {
    font-size: 13px;
    color: #888;
    font-weight: 400;
}

.mr-1 { margin-right: 4px; }
</style>
