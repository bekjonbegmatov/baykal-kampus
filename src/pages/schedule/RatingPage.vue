<template>
    <div class="section__padding">
        <div class="container">

            <div class="rating-header mb-4">
                <router-link to="/schedule" class="back-link">
                    <i class="fa fa-arrow-left mr-1"></i> Расписание
                </router-link>
                <h2 class="rating-header__title">
                    <i class="fa fa-bar-chart mr-2"></i>Рейтинг занятий
                </h2>
            </div>

            <div v-if="loading" class="data-loading">
                <i class="fa fa-circle-o-notch fa-spin"></i>
                <p>Загрузка данных...</p>
            </div>

            <div v-else-if="marks.length === 0" class="empty-state">
                <i class="fa fa-star-o"></i>
                <p>Ни одного занятия ещё не оценено</p>
            </div>

            <template v-else>

                <!-- Top lists row -->
                <div class="row mb-4">

                    <!-- Top-5 lessons -->
                    <div class="col-lg-6 mb-4 mb-lg-0">
                        <div class="rating-card h-100">
                            <h4 class="rating-card__title">
                                <i class="fa fa-trophy mr-1 text-gold"></i>Топ-5 занятий
                            </h4>
                            <div v-if="topLessons.length === 0" class="no-data">Нет данных</div>
                            <div v-for="(item, i) in topLessons" :key="i" class="top-item">
                                <div class="top-item__rank" :class="'rank-' + (i + 1)">{{ i + 1 }}</div>
                                <div class="top-item__info">
                                    <div class="top-item__name">{{ item.discipline }}</div>
                                    <div class="top-item__sub">{{ item.teacher }} &middot; {{ item.group }}</div>
                                </div>
                                <div class="top-item__score">
                                    <i class="fa fa-star"></i> {{ item.avg.toFixed(1) }}
                                    <span class="top-item__count">({{ item.count }})</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Top-5 teachers -->
                    <div class="col-lg-6">
                        <div class="rating-card h-100">
                            <h4 class="rating-card__title">
                                <i class="fa fa-user mr-1 text-teal"></i>Топ-5 преподавателей
                            </h4>
                            <div v-if="topTeachers.length === 0" class="no-data">Нет данных</div>
                            <div v-for="(item, i) in topTeachers" :key="i" class="top-item">
                                <div class="top-item__rank" :class="'rank-' + (i + 1)">{{ i + 1 }}</div>
                                <div class="top-item__info">
                                    <div class="top-item__name">{{ item.teacher }}</div>
                                    <div class="top-item__sub">{{ item.count }} занятий оценено</div>
                                </div>
                                <div class="top-item__score">
                                    <i class="fa fa-star"></i> {{ item.avg.toFixed(1) }}
                                </div>
                            </div>
                        </div>
                    </div>

                </div>

                <!-- Chart -->
                <div class="rating-card">
                    <h4 class="rating-card__title">
                        <i class="fa fa-line-chart mr-1 text-teal"></i>Средняя оценка по датам
                    </h4>
                    <div v-if="chartData.length === 0" class="no-data">Нет данных</div>
                    <div v-else class="chart-wrap" @mouseleave="hoveredIdx = null">
                        <svg
                            :viewBox="`0 0 ${svgWidth} ${SVG_H}`"
                            class="rating-chart"
                            :style="{ minWidth: svgWidth + 'px', height: SVG_H + 'px' }"
                        >
                            <defs>
                                <filter id="tip-shadow" x="-20%" y="-20%" width="140%" height="140%">
                                    <feDropShadow dx="0" dy="3" stdDeviation="4" flood-color="#000" flood-opacity="0.12"/>
                                </filter>
                            </defs>

                            <!-- Y axis line -->
                            <line :x1="CHART_LEFT" :y1="CHART_TOP - 8" :x2="CHART_LEFT" :y2="CHART_BOTTOM + 2" stroke="#ddd" stroke-width="1.5"/>
                            <!-- X axis line -->
                            <line :x1="CHART_LEFT" :y1="CHART_BOTTOM" :x2="svgWidth - CHART_RIGHT" :y2="CHART_BOTTOM" stroke="#ddd" stroke-width="1.5"/>

                            <!-- Grid lines & Y labels (★1–★5) -->
                            <g v-for="r in [1, 2, 3, 4, 5]" :key="r">
                                <line
                                    :x1="CHART_LEFT + 1" :y1="ratingToY(r)"
                                    :x2="svgWidth - CHART_RIGHT" :y2="ratingToY(r)"
                                    :stroke="r === 3 ? '#224262' : '#f0f0f0'"
                                    :stroke-width="r === 3 ? 1.5 : 1"
                                    :stroke-dasharray="r === 3 ? '5 4' : ''"
                                />
                                <text
                                    :x="CHART_LEFT - 6" :y="ratingToY(r) + 4"
                                    text-anchor="end" font-size="11" font-weight="700"
                                    :fill="r === 3 ? '#224262' : '#ccc'">★{{ r }}</text>
                            </g>

                            <!-- Hover highlight column -->
                            <rect
                                v-if="hoveredIdx !== null"
                                :x="barX(hoveredIdx) - BAR_STEP / 2"
                                :y="CHART_TOP"
                                :width="BAR_STEP"
                                :height="CHART_BOTTOM - CHART_TOP"
                                fill="#f0fbfc"
                                rx="4"
                            />

                            <!-- Bars -->
                            <g
                                v-for="(pt, i) in chartData" :key="pt.date"
                                style="cursor:pointer"
                                @mouseover="hoveredIdx = i"
                            >
                                <!-- Invisible hover target -->
                                <rect
                                    :x="barX(i) - BAR_STEP / 2" :y="CHART_TOP"
                                    :width="BAR_STEP" :height="CHART_BOTTOM - CHART_TOP"
                                    fill="transparent"
                                />
                                <!-- Bar body -->
                                <rect
                                    :x="barX(i) - BAR_W / 2"
                                    :y="ratingToY(pt.avg)"
                                    :width="BAR_W"
                                    :height="CHART_BOTTOM - ratingToY(pt.avg)"
                                    :fill="barColor(pt.avg)"
                                    :opacity="hoveredIdx !== null && hoveredIdx !== i ? 0.4 : 1"
                                    rx="4"
                                    style="transition:opacity 0.15s"
                                />
                                <!-- Avg label above bar -->
                                <text
                                    :x="barX(i)" :y="ratingToY(pt.avg) - 6"
                                    text-anchor="middle" font-size="11" font-weight="700"
                                    :fill="barColor(pt.avg)"
                                    :opacity="hoveredIdx !== null && hoveredIdx !== i ? 0.4 : 1">
                                    {{ pt.avg.toFixed(1) }}
                                </text>
                                <!-- Date label -->
                                <text
                                    :x="barX(i)" :y="CHART_BOTTOM + 15"
                                    text-anchor="middle" font-size="10" font-weight="600"
                                    :fill="hoveredIdx === i ? '#224262' : '#999'">
                                    {{ formatChartDate(pt.date) }}
                                </text>
                                <!-- Count label -->
                                <text
                                    :x="barX(i)" :y="CHART_BOTTOM + 28"
                                    text-anchor="middle" font-size="9" fill="#ccc">
                                    {{ pt.count }} отз.
                                </text>
                            </g>

                            <!-- Trend line connecting bar tops -->
                            <polyline
                                v-if="chartData.length > 1"
                                :points="linePoints"
                                fill="none"
                                stroke="#224262"
                                stroke-width="2"
                                stroke-linejoin="round"
                                stroke-linecap="round"
                                opacity="0.5"
                                stroke-dasharray="5 4"
                            />
                            <!-- Dots on line -->
                            <circle
                                v-for="(pt, i) in chartData" :key="'dot-' + i"
                                :cx="barX(i)" :cy="ratingToY(pt.avg)"
                                r="3" :fill="barColor(pt.avg)" opacity="0.7"
                            />

                            <!-- Tooltip -->
                            <g v-if="hoveredIdx !== null" :transform="`translate(${tooltipX}, ${tooltipY})`">
                                <rect x="-68" y="-46" width="136" height="50" rx="8" fill="white" filter="url(#tip-shadow)"/>
                                <rect x="-68" y="-46" width="136" height="5" rx="4" :fill="barColor(chartData[hoveredIdx].avg)"/>
                                <text x="0" y="-18" text-anchor="middle" font-size="15" font-weight="800" :fill="barColor(chartData[hoveredIdx].avg)">
                                    ★ {{ chartData[hoveredIdx].avg.toFixed(2) }}
                                </text>
                                <text x="0" y="-4" text-anchor="middle" font-size="10" fill="#555">
                                    {{ formatFullDate(chartData[hoveredIdx].date) }} · {{ chartData[hoveredIdx].count }} оценок
                                </text>
                            </g>

                        </svg>

                        <!-- Legend -->
                        <div class="chart-legend">
                            <span class="cl-item" style="color:#27ae60">■ Отлично (≥4.5)</span>
                            <span class="cl-item" style="color:#224262">■ Хорошо (≥3.5)</span>
                            <span class="cl-item" style="color:#f39c12">■ Средне (≥2.5)</span>
                            <span class="cl-item" style="color:#e74c3c">■ Низко (&lt;2.5)</span>
                            <span class="cl-item cl-item--line">--- Уровень ★3</span>
                        </div>
                    </div>
                </div>

            </template>

        </div>
    </div>
</template>

<script>
import { scheduleAPI } from '@api/scheduleAPI';

const CHART_LEFT   = 42;
const CHART_RIGHT  = 20;
const CHART_TOP    = 60;   // space above bars for tooltip
const CHART_BOTTOM = 145;
const CHART_H      = CHART_BOTTOM - CHART_TOP;
const BAR_STEP     = 64;
const BAR_W        = 36;
const SVG_H        = CHART_BOTTOM + 38; // room for date + count labels

export default {
    name: 'RatingPage',
    data() {
        return {
            loading: true,
            marks: [],
            hoveredIdx: null,
            CHART_LEFT, CHART_RIGHT, CHART_TOP, CHART_BOTTOM, SVG_H, BAR_STEP, BAR_W,
        };
    },
    computed: {
        svgWidth() {
            return CHART_LEFT + this.chartData.length * BAR_STEP + CHART_RIGHT;
        },

        /* Top-5 lessons by average mark (grouped by schedule_item.id) */
        topLessons() {
            const map = {};
            this.marks.forEach(m => {
                const s = m.schedule_item;
                if (!s) return;
                const key = s.id;
                if (!map[key]) map[key] = { ...s, sum: 0, count: 0 };
                map[key].sum   += m.mark;
                map[key].count += 1;
            });
            return Object.values(map)
                .map(l => ({ ...l, avg: l.sum / l.count }))
                .sort((a, b) => b.avg - a.avg || b.count - a.count)
                .slice(0, 5);
        },

        /* Top-5 teachers by average mark */
        topTeachers() {
            const map = {};
            this.marks.forEach(m => {
                const s = m.schedule_item;
                if (!s) return;
                const t = s.teacher;
                if (!map[t]) map[t] = { teacher: t, sum: 0, count: 0 };
                map[t].sum   += m.mark;
                map[t].count += 1;
            });
            return Object.values(map)
                .map(t => ({ ...t, avg: t.sum / t.count }))
                .sort((a, b) => b.avg - a.avg || b.count - a.count)
                .slice(0, 5);
        },

        /* Average rating per date */
        chartData() {
            const map = {};
            this.marks.forEach(m => {
                const s = m.schedule_item;
                if (!s) return;
                const d = s.date;
                if (!map[d]) map[d] = { sum: 0, count: 0 };
                map[d].sum   += m.mark;
                map[d].count += 1;
            });
            return Object.entries(map)
                .map(([date, { sum, count }]) => ({ date, avg: sum / count, count }))
                .sort((a, b) => a.date.localeCompare(b.date));
        },

        linePoints() {
            return this.chartData
                .map((pt, i) => `${this.barX(i)},${this.ratingToY(pt.avg)}`)
                .join(' ');
        },

        tooltipX() {
            if (this.hoveredIdx === null) return 0;
            const x = this.barX(this.hoveredIdx);
            return Math.max(72, Math.min(this.svgWidth - 72, x));
        },
        tooltipY() {
            if (this.hoveredIdx === null) return 0;
            const barTop = this.ratingToY(this.chartData[this.hoveredIdx].avg);
            return Math.max(50, barTop - 10);
        },
    },
    async mounted() {
        document.title = 'Рейтинг | Расписание | Кампус Байкал';
        try {
            const res = await scheduleAPI.getAllMarks();
            this.marks = res.data.data || res.data;
        } catch (e) {
            console.error(e);
        } finally {
            this.loading = false;
        }
    },
    methods: {
        ratingToY(r) {
            return CHART_BOTTOM - ((r - 1) / 4) * CHART_H;
        },
        barX(i) {
            return CHART_LEFT + i * BAR_STEP + BAR_STEP / 2;
        },
        barColor(avg) {
            if (avg >= 4.5) return '#27ae60';
            if (avg >= 3.5) return '#224262';
            if (avg >= 2.5) return '#f39c12';
            return '#e74c3c';
        },
        formatChartDate(s) {
            const [, mo, d] = s.split('-');
            return `${d}.${mo}`;
        },
        formatFullDate(s) {
            const [y, mo, d] = s.split('-');
            const months = ['янв','фев','мар','апр','май','июн','июл','авг','сен','окт','ноя','дек'];
            return `${d} ${months[+mo - 1]} ${y}`;
        },
    }
};
</script>

<style scoped>
.back-link { color: #555; font-size: 14px; text-decoration: none; display: inline-block; margin-bottom: 8px; }
.back-link:hover { color: #224262; }
.rating-header__title { font-size: 26px; font-weight: 700; color: #1a1a1a; margin: 4px 0 0; }
.mb-4 { margin-bottom: 24px; }

.data-loading, .empty-state {
    text-align: center; padding: 60px 20px; color: #aaa;
}
.data-loading i, .empty-state i { font-size: 40px; margin-bottom: 12px; display: block; color: #224262; }
.data-loading p, .empty-state p { font-size: 15px; }

.rating-card {
    background: #fff;
    border: 1px solid #e8e8e8;
    border-radius: 10px;
    padding: 22px 24px;
}
.rating-card__title {
    font-size: 15px; font-weight: 700; color: #222;
    margin-bottom: 18px;
    padding-bottom: 12px;
    border-bottom: 1px solid #f0f0f0;
}
.h-100 { height: 100%; }

/* Top item */
.top-item {
    display: flex; align-items: center; gap: 12px;
    padding: 10px 0;
    border-bottom: 1px solid #f8f8f8;
}
.top-item:last-child { border-bottom: none; }
.top-item__rank {
    width: 28px; height: 28px; border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 12px; font-weight: 700; flex-shrink: 0;
    background: #f0f0f0; color: #888;
}
.rank-1 { background: #ffd700; color: #7a5800; }
.rank-2 { background: #c0c0c0; color: #444; }
.rank-3 { background: #cd7f32; color: #fff; }

.top-item__info { flex: 1; min-width: 0; }
.top-item__name { font-size: 13px; font-weight: 600; color: #222; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.top-item__sub  { font-size: 11px; color: #888; margin-top: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.top-item__score {
    font-size: 14px; font-weight: 700; color: #f39c12;
    display: flex; align-items: center; gap: 4px; flex-shrink: 0;
}
.top-item__count { font-size: 11px; font-weight: 400; color: #aaa; }

/* Chart */
.chart-wrap { overflow-x: auto; padding-bottom: 4px; }
.rating-chart { display: block; }

.chart-legend {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 12px;
    padding-top: 10px;
    border-top: 1px solid #f0f0f0;
}
.cl-item { font-size: 11px; color: #777; font-weight: 600; }
.cl-item--line { color: #224262; opacity: 0.7; }

/* Utility */
.text-gold { color: #f39c12; }
.text-teal { color: #224262; }
.no-data { font-size: 13px; color: #aaa; padding: 12px 0; }
.mr-1 { margin-right: 4px; }
.mr-2 { margin-right: 6px; }
</style>
