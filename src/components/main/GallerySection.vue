<template>
    <section class="gallery-section section-padding">
        <div class="container">

            <!-- Header -->
            <div class="text-center mb-5">
                <div class="section-badge">Галерея</div>
                <h2 class="section-title">Визуализация кампуса</h2>
                <p class="section-sub">Архитектурные концепции и проектные решения будущего кампуса «Байкал»</p>
            </div>

            <!-- Collage grid -->
            <div class="gallery-grid">

                <!-- Large featured: top-left -->
                <div class="g-cell g-cell--large" @click="open(0)">
                    <img :src="images[0].src" :alt="images[0].alt" class="g-img">
                    <div class="g-overlay"><i class="fa fa-search-plus"></i></div>
                </div>

                <!-- Right column stack -->
                <div class="g-cell g-cell--mid" @click="open(1)">
                    <img :src="images[1].src" :alt="images[1].alt" class="g-img">
                    <div class="g-overlay"><i class="fa fa-search-plus"></i></div>
                </div>
                <div class="g-cell g-cell--mid" @click="open(2)">
                    <img :src="images[2].src" :alt="images[2].alt" class="g-img">
                    <div class="g-overlay"><i class="fa fa-search-plus"></i></div>
                </div>

                <!-- Bottom row: 4 equal cells -->
                <div
                    v-for="i in [3, 4, 5, 6]" :key="i"
                    class="g-cell g-cell--sm"
                    @click="open(i)"
                >
                    <img :src="images[i].src" :alt="images[i].alt" class="g-img">
                    <div class="g-overlay"><i class="fa fa-search-plus"></i></div>
                </div>

                <!-- Wide panoramic strip -->
                <div class="g-cell g-cell--wide" @click="open(7)">
                    <img :src="images[7].src" :alt="images[7].alt" class="g-img">
                    <div class="g-overlay"><i class="fa fa-search-plus"></i></div>
                </div>

                <!-- Last 2 squares -->
                <div class="g-cell g-cell--sq" @click="open(8)">
                    <img :src="images[8].src" :alt="images[8].alt" class="g-img">
                    <div class="g-overlay"><i class="fa fa-search-plus"></i></div>
                </div>
                <div class="g-cell g-cell--sq g-cell--more" @click="open(9)">
                    <img :src="images[9].src" :alt="images[9].alt" class="g-img">
                    <div class="g-overlay">
                        <span class="g-more-label">Смотреть все</span>
                        <i class="fa fa-arrow-right ml-1"></i>
                    </div>
                </div>

            </div>

        </div>

        <!-- Lightbox -->
        <transition name="lb-fade">
            <div v-if="lightbox !== null" class="lightbox" @click.self="close">
                <button class="lb-close" @click="close"><i class="fa fa-times"></i></button>
                <button class="lb-arrow lb-arrow--prev" @click="shift(-1)"><i class="fa fa-chevron-left"></i></button>
                <div class="lb-stage">
                    <transition :name="slideDir" mode="out-in">
                        <img
                            :key="lightbox"
                            :src="images[lightbox].src"
                            :alt="images[lightbox].alt"
                            class="lb-img"
                        >
                    </transition>
                    <div class="lb-counter">{{ lightbox + 1 }} / {{ images.length }}</div>
                </div>
                <button class="lb-arrow lb-arrow--next" @click="shift(1)"><i class="fa fa-chevron-right"></i></button>
            </div>
        </transition>
    </section>
</template>

<script>
const BASE = 'https://campusbaikal.ru/assets/images/gallery/';

export default {
    name: 'GallerySection',
    data() {
        return {
            lightbox: null,
            slideDir: 'lb-slide-left',
            images: [
                { src: BASE + '1.jpg',  alt: 'Кампус Байкал — вид 1' },
                { src: BASE + '2.png',  alt: 'Кампус Байкал — вид 2' },
                { src: BASE + '3.png',  alt: 'Кампус Байкал — вид 3' },
                { src: BASE + '4.png',  alt: 'Кампус Байкал — вид 4' },
                { src: BASE + '5.png',  alt: 'Кампус Байкал — вид 5' },
                { src: BASE + '6.png',  alt: 'Кампус Байкал — вид 6' },
                { src: BASE + '7.png',  alt: 'Кампус Байкал — вид 7' },
                { src: BASE + '8.png',  alt: 'Кампус Байкал — вид 8' },
                { src: BASE + '9.png',  alt: 'Кампус Байкал — вид 9' },
                { src: BASE + '10.jpg', alt: 'Кампус Байкал — вид 10' },
            ],
        };
    },
    mounted() {
        window.addEventListener('keydown', this.onKey);
    },
    beforeUnmount() {
        window.removeEventListener('keydown', this.onKey);
    },
    methods: {
        open(i) {
            this.lightbox = i;
            document.body.style.overflow = 'hidden';
        },
        close() {
            this.lightbox = null;
            document.body.style.overflow = '';
        },
        shift(dir) {
            this.slideDir = dir > 0 ? 'lb-slide-left' : 'lb-slide-right';
            this.lightbox = (this.lightbox + dir + this.images.length) % this.images.length;
        },
        onKey(e) {
            if (this.lightbox === null) return;
            if (e.key === 'ArrowRight') this.shift(1);
            if (e.key === 'ArrowLeft')  this.shift(-1);
            if (e.key === 'Escape')     this.close();
        },
    },
};
</script>

<style scoped>
/* Section */
.section-badge {
    display: inline-block;
    font-size: 11px; font-weight: 700;
    letter-spacing: 1.5px; text-transform: uppercase;
    color: #224262;
    background: rgba(34,66,98,0.1);
    border-radius: 20px;
    padding: 4px 14px;
    margin-bottom: 14px;
}
.section-title { font-size: 32px; font-weight: 800; color: #1a1a1a; margin-bottom: 12px; }
.section-sub   { font-size: 15px; color: #777; max-width: 520px; margin: 0 auto; }

/* ===== COLLAGE GRID ===== */
.gallery-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    grid-template-rows: 260px 200px 220px;
    gap: 10px;
    border-radius: 14px;
    overflow: hidden;
}

/* Cell base */
.g-cell {
    position: relative;
    overflow: hidden;
    cursor: pointer;
    background: #e0e8ef;
    border-radius: 8px;
}
.g-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    transition: transform 0.45s ease;
}
.g-cell:hover .g-img { transform: scale(1.07); }

/* Overlay */
.g-overlay {
    position: absolute;
    inset: 0;
    background: rgba(13, 31, 60, 0);
    display: flex;
    align-items: center;
    justify-content: center;
    color: #fff;
    font-size: 22px;
    transition: background 0.3s;
    border-radius: 8px;
}
.g-cell:hover .g-overlay { background: rgba(13, 31, 60, 0.45); }

/* Cell sizes / positions */
.g-cell--large {
    grid-column: 1 / 3;
    grid-row: 1 / 2;
}
.g-cell--mid:nth-child(2) {
    grid-column: 3 / 4;
    grid-row: 1 / 2;
}
.g-cell--mid:nth-child(3) {
    grid-column: 4 / 5;
    grid-row: 1 / 2;
}
.g-cell--sm {
    grid-column: span 1;
    grid-row: 2 / 3;
}
.g-cell--wide {
    grid-column: 1 / 3;
    grid-row: 3 / 4;
}
.g-cell--sq {
    grid-column: span 1;
    grid-row: 3 / 4;
}

/* "More" cell */
.g-cell--more .g-overlay {
    background: rgba(34, 66, 98, 0.55);
}
.g-cell--more:hover .g-overlay {
    background: rgba(31, 194, 217, 0.75);
}
.g-more-label {
    font-size: 15px;
    font-weight: 700;
    letter-spacing: 0.5px;
}
.ml-1 { margin-left: 5px; }

/* ===== LIGHTBOX ===== */
.lightbox {
    position: fixed;
    inset: 0;
    z-index: 9999;
    background: rgba(5, 12, 25, 0.95);
    display: flex;
    align-items: center;
    justify-content: center;
    backdrop-filter: blur(6px);
}
.lb-stage {
    position: relative;
    max-width: 90vw;
    max-height: 88vh;
    display: flex;
    align-items: center;
    justify-content: center;
}
.lb-img {
    max-width: 88vw;
    max-height: 85vh;
    object-fit: contain;
    border-radius: 6px;
    box-shadow: 0 24px 80px rgba(0,0,0,0.6);
    display: block;
}
.lb-counter {
    position: absolute;
    bottom: -28px;
    left: 50%;
    transform: translateX(-50%);
    font-size: 12px;
    color: rgba(255,255,255,0.4);
    font-weight: 600;
    letter-spacing: 1px;
}
.lb-close {
    position: fixed;
    top: 20px; right: 24px;
    z-index: 10;
    width: 42px; height: 42px;
    border-radius: 50%;
    border: 1px solid rgba(255,255,255,0.25);
    background: rgba(255,255,255,0.08);
    color: #fff;
    font-size: 18px;
    cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    transition: background 0.2s;
}
.lb-close:hover { background: rgba(255,255,255,0.2); }
.lb-arrow {
    position: fixed;
    top: 50%; transform: translateY(-50%);
    z-index: 10;
    width: 48px; height: 48px;
    border-radius: 50%;
    border: 1px solid rgba(255,255,255,0.2);
    background: rgba(255,255,255,0.07);
    color: #fff;
    font-size: 18px;
    cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    transition: background 0.2s;
}
.lb-arrow:hover { background: #1fc2d9; border-color: #1fc2d9; }
.lb-arrow--prev { left: 20px; }
.lb-arrow--next { right: 20px; }

/* Lightbox transitions */
.lb-fade-enter-active, .lb-fade-leave-active { transition: opacity 0.3s; }
.lb-fade-enter-from, .lb-fade-leave-to { opacity: 0; }

.lb-slide-left-enter-active,
.lb-slide-left-leave-active,
.lb-slide-right-enter-active,
.lb-slide-right-leave-active {
    transition: opacity 0.22s, transform 0.22s;
}
.lb-slide-left-enter-from  { opacity: 0; transform: translateX(40px); }
.lb-slide-left-leave-to    { opacity: 0; transform: translateX(-40px); }
.lb-slide-right-enter-from { opacity: 0; transform: translateX(-40px); }
.lb-slide-right-leave-to   { opacity: 0; transform: translateX(40px); }

/* Responsive */
@media (max-width: 991px) {
    .gallery-grid {
        grid-template-columns: repeat(2, 1fr);
        grid-template-rows: repeat(5, 180px);
    }
    .g-cell--large  { grid-column: 1 / 3; grid-row: 1; }
    .g-cell--mid:nth-child(2) { grid-column: 1; grid-row: 2; }
    .g-cell--mid:nth-child(3) { grid-column: 2; grid-row: 2; }
    .g-cell--sm { grid-column: span 1; grid-row: auto; }
    .g-cell--wide { grid-column: 1 / 3; grid-row: auto; }
    .g-cell--sq   { grid-column: span 1; grid-row: auto; }
}
@media (max-width: 575px) {
    .gallery-grid {
        grid-template-columns: 1fr 1fr;
        grid-template-rows: 160px 130px 130px 130px 130px;
    }
    .section-title { font-size: 24px; }
}
</style>
