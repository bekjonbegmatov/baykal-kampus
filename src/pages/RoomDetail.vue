<template>
    <div class="section__padding">
        <div class="container">

            <div v-if="loading" class="text-center py-5"><p>Загрузка...</p></div>

            <div v-else-if="!room" class="text-center py-5">
                <h3>Зал не найден</h3>
                <router-link to="/rooms" class="boxed-btn3 mt-3 d-inline-block">К списку залов</router-link>
            </div>

            <div v-else class="row">

                <!-- Left: room info -->
                <div class="col-lg-8 mb-5 mb-lg-0">
                    <router-link to="/rooms" class="back-link mb-3 d-inline-block">
                        <i class="fa fa-arrow-left mr-1"></i> Все залы
                    </router-link>

                    <div class="room-detail__img mb-4">
                        <img :src="imgSrc" :alt="room.title" @error="onImgError" class="img-fluid rounded">
                    </div>

                    <h2 class="room-detail__title">{{ room.title }}</h2>

                    <div class="room-detail__purpose mb-3">
                        <i class="fa fa-tag mr-1"></i>
                        <strong>Назначение:</strong> {{ room.purpose }}
                    </div>

                    <div class="room-detail__desc">
                        <p>{{ room.description }}</p>
                    </div>

                    <!-- Reservations list -->
                    <div v-if="room.reservations && room.reservations.length" class="reservations-block mt-4">
                        <h5 class="reservations-block__title">
                            <i class="fa fa-users mr-1"></i>
                            Бронирования ({{ room.reservations.length }})
                        </h5>
                        <div class="reservations-list">
                            <div
                                v-for="res in room.reservations"
                                :key="res.id"
                                class="res-row"
                                :class="{ 'res-row--mine': isMyReservation(res.id) }"
                            >
                                <div class="res-row__avatar">
                                    <i class="fa fa-user"></i>
                                </div>
                                <div class="res-row__info">
                                    <span class="res-row__name">
                                        {{ res.user_info }}
                                        <span v-if="isMyReservation(res.id)" class="mine-tag">Вы</span>
                                    </span>
                                    <span class="res-row__date">
                                        <i class="fa fa-clock-o mr-1"></i>{{ formatDate(res.reservation_date) }}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div v-else class="mt-4 text-muted" style="font-size:14px;">
                        <i class="fa fa-calendar-o mr-1"></i> Бронирований пока нет
                    </div>
                </div>

                <!-- Right: booking sidebar -->
                <div class="col-lg-4">

                    <!-- Not logged in -->
                    <div v-if="!isLoggedIn" class="booking-card booking-card--locked text-center py-4">
                        <i class="fa fa-lock fa-3x mb-3" style="color:#ccc;"></i>
                        <h5 style="color:#444;">Только для авторизованных</h5>
                        <p style="color:#888;font-size:13px;" class="mb-3">Войдите, чтобы забронировать место</p>
                        <router-link to="/login" class="boxed-btn3 d-inline-block">Войти</router-link>
                    </div>

                    <!-- Logged in -->
                    <div v-else class="booking-card">
                        <h4 class="booking-card__title">
                            <i class="fa fa-calendar-plus-o mr-1"></i> Забронировать место
                        </h4>

                        <!-- My active booking banner -->
                        <div v-if="myBookingForRoom" class="my-booking-banner mb-3">
                            <i class="fa fa-check-circle mr-1"></i>
                            Ваша бронь: <strong>{{ formatDate(myBookingForRoom.reservation_date) }}</strong>
                        </div>

                        <form @submit.prevent="submitBooking">
                            <div class="form-group">
                                <label class="booking-label">Дата и время</label>
                                <input
                                    type="datetime-local"
                                    class="form-control"
                                    v-model="form.datetime"
                                    :min="minDatetime"
                                    required
                                >
                                <small v-if="conflictWarning" class="conflict-warning mt-1 d-block">
                                    <i class="fa fa-exclamation-triangle mr-1"></i>{{ conflictWarning }}
                                </small>
                            </div>

                            <button
                                class="boxed-btn3 w-100 mt-2"
                                type="submit"
                                :disabled="form.loading || !!conflictWarning"
                            >
                                {{ form.loading ? 'Отправка...' : 'Забронировать' }}
                            </button>
                        </form>

                        <div v-if="form.error" class="alert-msg alert-msg--error mt-3">
                            <i class="fa fa-times-circle mr-1"></i>{{ form.error }}
                        </div>
                        <div v-if="form.success" class="alert-msg alert-msg--success mt-3">
                            <i class="fa fa-check-circle mr-1"></i>{{ form.success }}
                        </div>

                        <div class="text-center mt-3">
                            <router-link to="/bookings" class="my-bookings-link">
                                <i class="fa fa-list-ul mr-1"></i> Мои бронирования
                            </router-link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import { roomsAPI } from '@api/roomsAPI';

const roomImgs = import.meta.glob('/src/assets/img/rooms/*.jpg', { eager: true });
const FALLBACK = 'https://stackoverflow.com/questions/61244854/add-a-no-image-placeholder-on-elementor-pro-post-element-if-there-is-no-featur';
const CONFLICT_MS = 30 * 60 * 1000;

export default {
    name: 'RoomDetail',
    data() {
        return {
            room: null,
            loading: true,
            imgSrc: FALLBACK,
            userReservations: [],
            form: { datetime: '', loading: false, error: '', success: '' }
        }
    },
    computed: {
        isLoggedIn() { return this.$store.getters.getIsLogin; },
        token()      { return this.$store.getters.getTocen; },
        minDatetime() {
            const now = new Date();
            now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
            return now.toISOString().slice(0, 16);
        },
        conflictWarning() {
            if (!this.form.datetime || !this.room) return '';
            const newTime = new Date(this.form.datetime).getTime();
            const conflict = this.userReservations.find(r => {
                if (r.room_id !== this.room.id) return false;
                return Math.abs(newTime - new Date(r.reservation_date).getTime()) < CONFLICT_MS;
            });
            return conflict
                ? `Конфликт с бронью ${this.formatDate(conflict.reservation_date)}. Интервал должен быть ≥ 30 минут.`
                : '';
        },
        myBookingForRoom() {
            if (!this.room) return null;
            return this.userReservations.find(r => r.room_id === this.room.id) || null;
        },
        myReservationIds() {
            return new Set(this.userReservations.map(r => r.id));
        }
    },
    watch: {
        '$route.params.id': { immediate: true, handler() { this.loadRoom(); } }
    },
    methods: {
        async loadRoom() {
            this.loading = true;
            this.room = null;
            this.form = { datetime: '', loading: false, error: '', success: '' };
            try {
                const res = await roomsAPI.getRoom(this.$route.params.id);
                this.room = res.data.data || res.data;
                const key = `/src/assets/img/rooms/${this.room.img}`;
                this.imgSrc = roomImgs[key]?.default || FALLBACK;
                document.title = `${this.room.title} | Кампус Байкал`;
                if (this.isLoggedIn) await this.loadUserReservations();
            } catch {
                this.room = null;
            } finally {
                this.loading = false;
            }
        },
        async loadUserReservations() {
            try {
                const res = await roomsAPI.getUserReservations(this.token);
                this.userReservations = res.data.data || res.data;
            } catch {
                this.userReservations = [];
            }
        },
        async submitBooking() {
            if (this.conflictWarning) return;
            this.form.error = '';
            this.form.success = '';
            this.form.loading = true;
            try {
                const reserveTime = this.form.datetime.replace('T', ' ') + ':00';
                await roomsAPI.bookRoom(this.room.id, this.token, reserveTime);
                this.form.success = 'Место успешно забронировано!';
                this.form.datetime = '';
                // Reload both to update lists
                const [roomRes] = await Promise.all([
                    roomsAPI.getRoom(this.room.id),
                    this.loadUserReservations()
                ]);
                this.room = roomRes.data.data || roomRes.data;
            } catch (error) {
                const data = error.response?.data;
                if (data?.errors) {
                    const first = Object.values(data.errors)[0];
                    this.form.error = Array.isArray(first) ? first[0] : first;
                } else {
                    this.form.error = data?.message || data?.error || 'Ошибка при бронировании. Попробуйте снова.';
                }
            } finally {
                this.form.loading = false;
            }
        },
        isMyReservation(id) {
            return this.myReservationIds.has(id);
        },
        onImgError(e) { e.target.src = FALLBACK; },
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
.back-link { color: #555; font-size: 14px; text-decoration: none; }
.back-link:hover { color: #244362; }

.room-detail__img img {
    width: 100%;
    max-height: 420px;
    object-fit: cover;
    border-radius: 8px;
}
.room-detail__title { font-size: 24px; font-weight: 700; color: #1a1a1a; margin-bottom: 12px; }
.room-detail__purpose {
    font-size: 14px;
    color: #555;
    background: #f0fbfc;
    border-left: 3px solid #244362;
    padding: 8px 14px;
    border-radius: 0 4px 4px 0;
    display: inline-block;
}
.room-detail__desc p { font-size: 15px; line-height: 1.85; color: #444; margin-top: 16px; }

/* Reservations list */
.reservations-block { border-top: 1px solid #eee; padding-top: 20px; }
.reservations-block__title { font-size: 15px; font-weight: 700; color: #333; margin-bottom: 12px; }

.reservations-list { display: flex; flex-direction: column; gap: 8px; }

.res-row {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 10px 14px;
    border-radius: 6px;
    background: #f8f8f8;
    border: 1px solid #eee;
}
.res-row--mine {
    background: #e6f9fb;
    border-color: #244362;
}
.res-row__avatar {
    width: 34px; height: 34px;
    border-radius: 50%;
    background: #ddd;
    display: flex; align-items: center; justify-content: center;
    font-size: 14px; color: #888;
    flex-shrink: 0;
}
.res-row--mine .res-row__avatar { background: #244362; color: #fff; }

.res-row__info { display: flex; flex-direction: column; gap: 2px; }
.res-row__name { font-size: 13px; font-weight: 600; color: #333; }
.res-row__date { font-size: 12px; color: #777; }

.mine-tag {
    display: inline-block;
    background: #244362;
    color: #fff;
    font-size: 10px;
    font-weight: 700;
    padding: 1px 7px;
    border-radius: 10px;
    margin-left: 6px;
    vertical-align: middle;
}

/* Booking card */
.booking-card {
    background: #fff;
    border: 1px solid #e0e0e0;
    border-radius: 8px;
    padding: 24px;
    box-shadow: 0 2px 10px rgba(0,0,0,0.06);
    position: sticky;
    top: 20px;
}
.booking-card--locked { background: #fafafa; }
.booking-card__title { font-size: 16px; font-weight: 700; color: #222; margin-bottom: 18px; }

.my-booking-banner {
    background: #e6f9fb;
    border: 1px solid #244362;
    color: #0a7a8f;
    border-radius: 6px;
    padding: 8px 12px;
    font-size: 13px;
}

.booking-label { font-size: 12px; font-weight: 700; color: #666; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 6px; display: block; }

.conflict-warning { color: #e74c3c; font-size: 12px; }

.my-bookings-link { font-size: 13px; color: #244362; text-decoration: none; }
.my-bookings-link:hover { text-decoration: underline; }

/* Alert messages */
.alert-msg { padding: 10px 14px; border-radius: 4px; font-size: 13px; }
.alert-msg--error { background: #fff3f2; border: 1px solid #f5c2be; color: #c0392b; }
.alert-msg--success { background: #f0fbf5; border: 1px solid #a9dfc0; color: #1e8449; }

.boxed-btn3:disabled { opacity: 0.55; cursor: not-allowed; }
.mr-1 { margin-right: 4px; }
</style>
