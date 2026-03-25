<template>
    <div class="section__padding">
        <div class="container">
            <div class="row">
                <div class="col-lg-12">
                    <div class="section_title mb-40">
                        <h3>Мои бронирования</h3>
                    </div>
                </div>
            </div>

            <!-- Not logged in -->
            <div v-if="!isLoggedIn" class="text-center py-5">
                <i class="fa fa-lock fa-3x mb-3" style="color:#ccc;display:block;"></i>
                <p style="color:#888;">Войдите, чтобы видеть свои бронирования.</p>
                <router-link to="/login" class="boxed-btn3 d-inline-block mt-3">Войти</router-link>
            </div>

            <div v-else>
                <div v-if="loading" class="text-center py-5"><p>Загрузка...</p></div>

                <!-- Empty state -->
                <div v-else-if="bookings.length === 0" class="empty-state text-center py-5">
                    <i class="fa fa-calendar-o fa-3x mb-3" style="color:#ccc;display:block;"></i>
                    <p style="color:#888;">У вас нет активных бронирований</p>
                    <router-link to="/rooms" class="boxed-btn3 d-inline-block mt-2">Перейти к залам</router-link>
                </div>

                <!-- Table -->
                <div v-else>
                    <div v-if="cancelError" class="alert-msg alert-msg--error mb-3">
                        <i class="fa fa-times-circle mr-1"></i>{{ cancelError }}
                    </div>
                    <div v-if="cancelSuccess" class="alert-msg alert-msg--success mb-3">
                        <i class="fa fa-check-circle mr-1"></i>{{ cancelSuccess }}
                    </div>

                    <div class="table-wrap">
                        <table class="bookings-table">
                            <thead>
                                <tr>
                                    <th>№</th>
                                    <th>Зал</th>
                                    <th>Дата и время бронирования</th>
                                    <th>Создано</th>
                                    <th>Действие</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="(b, idx) in bookings" :key="b.id">
                                    <td class="td-idx">{{ idx + 1 }}</td>
                                    <td>
                                        <router-link :to="`/rooms/${b.room_id}`" class="room-link">
                                            {{ b.room_title }}
                                        </router-link>
                                    </td>
                                    <td>
                                        <span class="date-chip">
                                            <i class="fa fa-clock-o"></i>
                                            {{ formatDate(b.reservation_date) }}
                                        </span>
                                    </td>
                                    <td class="td-created">{{ formatDate(b.created_at) }}</td>
                                    <td>
                                        <button
                                            class="cancel-btn"
                                            @click="cancelBooking(b)"
                                            :disabled="cancellingId === b.id"
                                        >
                                            <i class="fa fa-times mr-1"></i>
                                            {{ cancellingId === b.id ? 'Отмена...' : 'Снять бронь' }}
                                        </button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <p class="summary-note mt-3">
                        <i class="fa fa-info-circle mr-1"></i>
                        Всего бронирований: <strong>{{ bookings.length }}</strong>
                    </p>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import { roomsAPI } from '@api/roomsAPI';

export default {
    name: 'MyBookings',
    data() {
        return {
            bookings: [],
            loading: true,
            cancellingId: null,
            cancelError: '',
            cancelSuccess: ''
        }
    },
    computed: {
        isLoggedIn() { return this.$store.getters.getIsLogin; },
        token()      { return this.$store.getters.getTocen; }
    },
    mounted() {
        if (this.isLoggedIn) this.loadBookings();
        else this.loading = false;
    },
    methods: {
        async loadBookings() {
            this.loading = true;
            try {
                const res = await roomsAPI.getUserReservations(this.token);
                this.bookings = res.data.data || res.data;
            } catch (e) {
                console.error(e);
            } finally {
                this.loading = false;
            }
        },
        async cancelBooking(booking) {
            this.cancelError = '';
            this.cancelSuccess = '';
            this.cancellingId = booking.id;
            try {
                await roomsAPI.cancelReserve(booking.id, this.token);
                this.bookings = this.bookings.filter(b => b.id !== booking.id);
                this.cancelSuccess = `Бронь зала «${booking.room_title}» снята.`;
            } catch (error) {
                this.cancelError = error.response?.data?.message || error.response?.data?.error || 'Не удалось снять бронь';
            } finally {
                this.cancellingId = null;
            }
        },
        formatDate(dateStr) {
            if (!dateStr) return '';
            return new Date(dateStr).toLocaleString('ru', {
                day: '2-digit', month: '2-digit', year: 'numeric',
                hour: '2-digit', minute: '2-digit'
            });
        }
    }
}
</script>

<style scoped>
.mb-40 { margin-bottom: 40px; }

.table-wrap {
    border-radius: 8px;
    overflow: hidden;
    /* box-shadow: 0 2px 16px rgba(0,0,0,0.08); */
}

.bookings-table {
    width: 100%;
    border-collapse: collapse;
    background: #fff;
}
.bookings-table thead tr {
    background: #244362;
}
.bookings-table thead th {
    color: #fff;
    font-size: 12px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    padding: 14px 18px;
    text-align: left;
    white-space: nowrap;
}
.bookings-table tbody tr {
    border-bottom: 1px solid #f0f0f0;
    transition: background 0.12s;
}
.bookings-table tbody tr:last-child { border-bottom: none; }
.bookings-table tbody tr:hover { background: #f8fdfe; }
.bookings-table tbody td { padding: 13px 18px; font-size: 14px; color: #333; vertical-align: middle; }

.td-idx { color: #bbb; font-size: 13px; width: 40px; }
.td-created { font-size: 12px; color: #aaa; white-space: nowrap; }

.room-link { color: #222; font-weight: 600; text-decoration: none; }
.room-link:hover { color: #244362; }

.date-chip {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    background: #e6f9fb;
    color: #0a7a8f;
    font-size: 13px;
    font-weight: 600;
    padding: 4px 10px;
    border-radius: 12px;
    white-space: nowrap;
}

.cancel-btn {
    background: transparent;
    border: 1px solid #e74c3c;
    color: #e74c3c;
    font-size: 12px;
    padding: 5px 14px;
    border-radius: 3px;
    cursor: pointer;
    transition: all 0.15s;
    white-space: nowrap;
}
.cancel-btn:hover:not(:disabled) {
    background: #e74c3c;
    color: #fff;
}
.cancel-btn:disabled { opacity: 0.45; cursor: not-allowed; }

.alert-msg { padding: 10px 16px; border-radius: 4px; font-size: 13px; }
.alert-msg--error  { background: #fff3f2; border: 1px solid #f5c2be; color: #c0392b; }
.alert-msg--success{ background: #f0fbf5; border: 1px solid #a9dfc0; color: #1e8449; }

.summary-note { font-size: 13px; color: #888; }

.mr-1 { margin-right: 4px; }
</style>
