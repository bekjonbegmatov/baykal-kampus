<template>
    <section class="blog_area section-padding">
        <div class="container">
            <div class="row">

                <!-- Left: rooms grid -->
                <div class="col-lg-8 mb-5 mb-lg-0">
                    <div v-if="loading" class="text-center py-5">
                        <p>Загрузка залов...</p>
                    </div>

                    <div v-else-if="filteredRooms.length === 0" class="text-center py-5">
                        <p class="text-muted">Залы не найдены</p>
                        <a href="#" @click.prevent="clearFilters" style="color:#224262;">Сбросить фильтры</a>
                    </div>

                    <div v-else class="row">
                        <div class="col-md-6 mb-4" v-for="room in filteredRooms" :key="room.id">
                            <RoomsItem :room_data="room" />
                        </div>
                    </div>
                </div>

                <!-- Right: sidebar -->
                <div class="col-lg-4">
                    <div class="blog_right_sidebar">

                        <!-- Search -->
                        <aside class="single_sidebar_widget search_widget">
                            <form @submit.prevent="applySearch">
                                <div class="form-group">
                                    <div class="input-group mb-3">
                                        <input
                                            type="text"
                                            class="form-control"
                                            v-model="searchInput"
                                            placeholder="Поиск залов"
                                            onfocus="this.placeholder = ''"
                                            onblur="this.placeholder = 'Поиск залов'"
                                        >
                                        <div class="input-group-append">
                                            <button class="btn" type="submit"><i class="ti-search"></i></button>
                                        </div>
                                    </div>
                                </div>
                                <button class="button rounded-0 primary-bg text-white w-100 btn_1 boxed-btn" type="submit">
                                    Найти
                                </button>
                            </form>
                        </aside>

                        <!-- Quick booking (only logged in) -->
                        <aside v-if="isLoggedIn && rooms.length" class="single_sidebar_widget quick-book-widget">
                            <h4 class="widget_title">Быстрое бронирование</h4>

                            <!-- Room dropdown -->
                            <div class="room-dropdown" ref="dropdown">
                                <label class="qb-label">Зал</label>
                                <div
                                    class="room-dropdown__trigger"
                                    :class="{ open: dropdownOpen }"
                                    @click.stop="dropdownOpen = !dropdownOpen"
                                >
                                    <template v-if="quickForm.room">
                                        <img :src="getRoomImg(quickForm.room.img)" class="dd-thumb" :alt="quickForm.room.title">
                                        <div class="dd-info">
                                            <span class="dd-title">{{ quickForm.room.title }}</span>
                                            <span class="dd-purpose">{{ quickForm.room.purpose }}</span>
                                        </div>
                                    </template>
                                    <span v-else class="dd-placeholder">Выберите зал...</span>
                                    <i class="fa" :class="dropdownOpen ? 'fa-angle-up' : 'fa-angle-down'"></i>
                                </div>

                                <div v-if="dropdownOpen" class="room-dropdown__list">
                                    <div
                                        v-for="room in rooms"
                                        :key="room.id"
                                        class="room-dropdown__item"
                                        :class="{ active: quickForm.room && quickForm.room.id === room.id }"
                                        @click.stop="selectRoom(room)"
                                    >
                                        <img :src="getRoomImg(room.img)" class="dd-thumb" :alt="room.title">
                                        <div class="dd-info">
                                            <span class="dd-title">{{ room.title }}</span>
                                            <span class="dd-purpose">{{ room.purpose }}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <!-- Datetime -->
                            <div class="form-group mt-3">
                                <label class="qb-label">Дата и время</label>
                                <input
                                    type="datetime-local"
                                    class="form-control"
                                    v-model="quickForm.datetime"
                                    :min="minDatetime"
                                >
                            </div>

                            <button
                                class="boxed-btn3 w-100 mt-2"
                                @click="quickBook"
                                :disabled="quickForm.loading || !quickForm.room || !quickForm.datetime"
                            >
                                {{ quickForm.loading ? 'Отправка...' : 'Забронировать' }}
                            </button>

                            <div v-if="quickForm.error" class="alert-msg alert-msg--error mt-2">
                                <i class="fa fa-exclamation-circle mr-1"></i>{{ quickForm.error }}
                            </div>
                            <div v-if="quickForm.success" class="alert-msg alert-msg--success mt-2">
                                <i class="fa fa-check-circle mr-1"></i>{{ quickForm.success }}
                            </div>
                        </aside>

                        <!-- Login prompt for guests -->
                        <aside v-else-if="!isLoggedIn" class="single_sidebar_widget newsletter_widget">
                            <h4 class="widget_title">Бронирование</h4>
                            <p style="font-size:13px;color:#777;margin-bottom:14px;">
                                Войдите, чтобы забронировать место в зале кампуса
                            </p>
                            <router-link to="/login" class="boxed-btn3 d-block text-center">Войти</router-link>
                        </aside>

                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<script>
import RoomsItem from '@components/rooms/RoomsItem.vue';
import { roomsAPI } from '@api/roomsAPI';

const roomImgs = import.meta.glob('/src/assets/img/rooms/*.jpg', { eager: true });
const FALLBACK = 'https://via.placeholder.com/60x45?text=Зал';

export default {
    name: 'RoomsPage',
    components: { RoomsItem },
    data() {
        return {
            rooms: [],
            loading: true,
            searchInput: '',
            searchQuery: '',
            dropdownOpen: false,
            quickForm: {
                room: null,
                datetime: '',
                loading: false,
                error: '',
                success: ''
            }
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
        filteredRooms() {
            let list = this.rooms;
            if (this.searchQuery) {
                const q = this.searchQuery.toLowerCase();
                list = list.filter(r =>
                    r.title.toLowerCase().includes(q) ||
                    r.purpose.toLowerCase().includes(q) ||
                    (r.description && r.description.toLowerCase().includes(q))
                );
            }
            return list;
        }
    },
    methods: {
        async getRooms() {
            try {
                const res = await roomsAPI.getRooms();
                this.rooms = res.data.data || res.data;
            } catch (e) {
                console.error(e);
            } finally {
                this.loading = false;
            }
        },
        getRoomImg(img) {
            const key = `/src/assets/img/rooms/${img}`;
            return roomImgs[key]?.default || FALLBACK;
        },
        applySearch() {
            this.searchQuery = this.searchInput.trim();
        },
        clearFilters() {
            this.searchInput = '';
            this.searchQuery = '';
        },
        selectRoom(room) {
            this.quickForm.room = room;
            this.dropdownOpen = false;
            this.quickForm.error = '';
            this.quickForm.success = '';
        },
        closeDropdown(e) {
            if (this.$refs.dropdown && !this.$refs.dropdown.contains(e.target)) {
                this.dropdownOpen = false;
            }
        },
        async quickBook() {
            if (!this.quickForm.room || !this.quickForm.datetime) return;
            this.quickForm.error = '';
            this.quickForm.success = '';
            this.quickForm.loading = true;
            try {
                const resRes = await roomsAPI.getUserReservations(this.token);
                const userReservations = resRes.data.data || resRes.data;
                const newTime = new Date(this.quickForm.datetime).getTime();
                const conflict = userReservations.find(r => {
                    if (r.room_id !== this.quickForm.room.id) return false;
                    return Math.abs(newTime - new Date(r.reservation_date).getTime()) < 30 * 60 * 1000;
                });
                if (conflict) {
                    this.quickForm.error = `Конфликт с бронью (${conflict.reservation_date}). Интервал ≥ 30 минут.`;
                    return;
                }
                const reserveTime = this.quickForm.datetime.replace('T', ' ') + ':00';
                await roomsAPI.bookRoom(this.quickForm.room.id, this.token, reserveTime);
                this.quickForm.success = `«${this.quickForm.room.title}» успешно забронирован!`;
                this.quickForm.room = null;
                this.quickForm.datetime = '';
            } catch (error) {
                const data = error.response?.data;
                if (data?.errors) {
                    const first = Object.values(data.errors)[0];
                    this.quickForm.error = Array.isArray(first) ? first[0] : first;
                } else {
                    this.quickForm.error = data?.message || data?.error || 'Ошибка при бронировании';
                }
            } finally {
                this.quickForm.loading = false;
            }
        }
    },
    mounted() {
        this.getRooms();
        document.addEventListener('click', this.closeDropdown);
    },
    beforeUnmount() {
        document.removeEventListener('click', this.closeDropdown);
    }
}
</script>

<style scoped>
/* Quick booking widget */
.quick-book-widget { overflow: visible !important; }

.qb-label {
    font-size: 12px;
    font-weight: 700;
    color: #666;
    text-transform: uppercase;
    letter-spacing: 0.4px;
    margin-bottom: 6px;
    display: block;
}

/* Custom room dropdown */
.room-dropdown { position: relative; }

.room-dropdown__trigger {
    display: flex;
    align-items: center;
    gap: 8px;
    border: 1px solid #e0e0e0;
    border-radius: 3px;
    padding: 7px 10px;
    cursor: pointer;
    background: #fff;
    min-height: 48px;
    transition: border-color 0.2s;
    user-select: none;
}
.room-dropdown__trigger:hover,
.room-dropdown__trigger.open { border-color: #224262; }
.room-dropdown__trigger .fa { margin-left: auto; color: #aaa; font-size: 13px; flex-shrink: 0; }

.dd-placeholder { color: #aaa; font-size: 13px; }

.dd-thumb {
    width: 50px;
    height: 36px;
    object-fit: cover;
    border-radius: 3px;
    flex-shrink: 0;
}
.dd-info {
    display: flex;
    flex-direction: column;
    gap: 2px;
    overflow: hidden;
    flex: 1;
}
.dd-title {
    font-size: 12px;
    font-weight: 600;
    color: #222;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}
.dd-purpose {
    font-size: 11px;
    color: #224262;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

/* Dropdown list — rendered above sibling elements */
.room-dropdown__list {
    position: absolute;
    top: calc(100% + 2px);
    left: 0;
    right: 0;
    background: #fff;
    border: 1px solid #ddd;
    border-radius: 3px;
    box-shadow: 0 12px 32px rgba(0,0,0,0.15);
    z-index: 9999;
    max-height: 260px;
    overflow-y: auto;
}
.room-dropdown__item {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 10px;
    cursor: pointer;
    transition: background 0.12s;
    border-bottom: 1px solid #f5f5f5;
}
.room-dropdown__item:last-child { border-bottom: none; }
.room-dropdown__item:hover { background: #f5f9fb; }
.room-dropdown__item.active { background: #eaf7f9; }

/* Alert messages */
.alert-msg {
    padding: 8px 12px;
    border-radius: 3px;
    font-size: 12px;
}
.alert-msg--error  { background: #fff3f2; border: 1px solid #f5c2be; color: #c0392b; }
.alert-msg--success{ background: #f0fbf5; border: 1px solid #a9dfc0; color: #1e8449; }

.boxed-btn3:disabled { opacity: 0.5; cursor: not-allowed; }
.mr-1 { margin-right: 4px; }
</style>
