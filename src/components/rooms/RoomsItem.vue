<template>
    <div class="room-card" @click="goToRoom">
        <div class="room-card__img">
            <img
                :src="imgSrc"
                :alt="room_data.title"
                @error="onImgError"
                class="room-card__photo"
            >
            <div class="room-card__overlay">
                <span>Подробнее</span>
            </div>
        </div>
        <div class="room-card__body">
            <h4 class="room-card__title">{{ room_data.title }}</h4>
            <p class="room-card__purpose">{{ room_data.purpose }}</p>
        </div>
    </div>
</template>

<script>
const roomImgs = import.meta.glob('/src/assets/img/rooms/*.jpg', { eager: true });
const FALLBACK = 'https://stackoverflow.com/questions/61244854/add-a-no-image-placeholder-on-elementor-pro-post-element-if-there-is-no-featur';

export default {
    name: 'RoomsItem',
    props: {
        room_data: {
            type: Object,
            required: true
        }
    },
    computed: {
        imgSrc() {
            const key = `/src/assets/img/rooms/${this.room_data.img}`;
            return roomImgs[key]?.default || FALLBACK;
        }
    },
    methods: {
        goToRoom() {
            this.$router.push('/rooms/' + this.room_data.id);
        },
        onImgError(e) {
            e.target.src = FALLBACK;
        }
    }
}
</script>

<style scoped>
.room-card {
    border-radius: 8px;
    overflow: hidden;
    box-shadow: 0 2px 12px rgba(0,0,0,0.1);
    cursor: pointer;
    transition: transform 0.2s, box-shadow 0.2s;
    background: #fff;
    height: 100%;
}
.room-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 6px 20px rgba(0,0,0,0.15);
}
.room-card__img {
    position: relative;
    overflow: hidden;
    height: 200px;
}
.room-card__photo {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s;
}
.room-card:hover .room-card__photo {
    transform: scale(1.05);
}
.room-card__overlay {
    position: absolute;
    inset: 0;
    background: rgba(31, 194, 217, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0;
    transition: opacity 0.2s;
}
.room-card__overlay span {
    color: #fff;
    font-size: 15px;
    font-weight: 600;
    border: 2px solid #fff;
    padding: 6px 20px;
    border-radius: 3px;
    text-transform: uppercase;
    letter-spacing: 1px;
}
.room-card:hover .room-card__overlay {
    opacity: 1;
}
.room-card__body {
    padding: 16px 18px;
}
.room-card__title {
    font-size: 15px;
    font-weight: 700;
    color: #222;
    margin-bottom: 6px;
    line-height: 1.4;
}
.room-card__purpose {
    font-size: 13px;
    color: #224262;
    margin: 0;
}
</style>
