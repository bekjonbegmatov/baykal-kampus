<template>
    <div class="hero-carousel" @mouseenter="paused = true" @mouseleave="paused = false">

        <!-- Slides -->
        <div
            v-for="(slide, i) in slides" :key="i"
            class="hero-slide"
            :class="{ active: i === current }"
            :style="{ backgroundImage: `url(${slide.img})` }"
        >
            <div class="hero-overlay"></div>
            <div class="container hero-body">
                <div class="hero-content">
                    <span class="hero-tag">{{ slide.tag }}</span>
                    <h1 class="hero-title">{{ slide.title }}</h1>
                    <p class="hero-sub">{{ slide.sub }}</p>
                    <div class="hero-actions">
                        <router-link to="/rooms" class="boxed-btn3">Забронировать зал</router-link>
                        <router-link to="/schedule" class="boxed-btn4 ml-2">Расписание</router-link>
                    </div>
                </div>
            </div>
        </div>

        <!-- Arrows -->
        <button class="hero-arrow hero-arrow--prev" @click="go(-1)">
            <i class="fa fa-chevron-left"></i>
        </button>
        <button class="hero-arrow hero-arrow--next" @click="go(1)">
            <i class="fa fa-chevron-right"></i>
        </button>

        <!-- Dots -->
        <div class="hero-dots">
            <button
                v-for="(_, i) in slides" :key="i"
                class="hero-dot"
                :class="{ active: i === current }"
                @click="goTo(i)"
            ></button>
        </div>

    </div>
</template>

<script>
import slide1 from '@img/causes/slide_1.png';
import slide2 from '@img/causes/slide_2.png';
import slide3 from '@img/causes/slide_3.png';

export default {
    name: 'MainSlider',
    data() {
        return {
            current: 0,
            paused: false,
            timer: null,
            slides: [
                {
                    img: slide1,
                    tag: 'Улан-Удэ · Республика Бурятия',
                    title: 'Межвузовский кампус мирового уровня «Байкал»',
                    sub: 'Современный образовательный и научный центр на набережной реки Уда — точка притяжения студентов и учёных.',
                },
                {
                    img: slide2,
                    tag: 'Наука · Технологии · Стартапы',
                    title: 'Место для прорывных открытий и карьерного роста',
                    sub: 'Лаборатории мирового уровня, коворкинги, спортивные площадки и 2 018 мест в студенческих общежитиях.',
                },
                {
                    img: slide3,
                    tag: 'Россия · Таджикистан · Китай',
                    title: 'Международный образовательный мост Востока и Запада',
                    sub: 'Совместные программы с ведущими университетами Азии, языковые курсы и программы образовательного обмена.',
                },
            ],
        };
    },
    mounted() {
        this.startAuto();
    },
    beforeUnmount() {
        clearInterval(this.timer);
    },
    methods: {
        startAuto() {
            this.timer = setInterval(() => {
                if (!this.paused) this.go(1);
            }, 4500);
        },
        go(dir) {
            this.current = (this.current + dir + this.slides.length) % this.slides.length;
        },
        goTo(i) {
            this.current = i;
        },
    },
};
</script>

<style scoped>
.hero-carousel {
    position: relative;
    width: 100%;
    height: 620px;
    overflow: hidden;
    background: #0d1f3c;
}

/* Slides */
.hero-slide {
    position: absolute;
    inset: 0;
    background-size: cover;
    background-position: center;
    opacity: 0;
    transition: opacity 0.9s ease;
    z-index: 1;
}
.hero-slide.active {
    opacity: 1;
    z-index: 2;
}

/* Dark gradient overlay */
.hero-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(
        120deg,
        rgba(13, 31, 60, 0.82) 0%,
        rgba(13, 31, 60, 0.55) 60%,
        rgba(13, 31, 60, 0.2) 100%
    );
}

/* Content */
.hero-body {
    position: relative;
    z-index: 3;
    height: 100%;
    display: flex;
    align-items: center;
}
.hero-content {
    max-width: 620px;
    color: #fff;
}
.hero-tag {
    display: inline-block;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    color: #1fc2d9;
    background: rgba(31, 194, 217, 0.15);
    border: 1px solid rgba(31, 194, 217, 0.4);
    border-radius: 20px;
    padding: 4px 14px;
    margin-bottom: 18px;
}
.hero-title {
    font-size: 40px;
    font-weight: 800;
    line-height: 1.2;
    margin-bottom: 16px;
    color: #fff;
    text-shadow: 0 2px 12px rgba(0,0,0,0.3);
}
.hero-sub {
    font-size: 16px;
    line-height: 1.7;
    color: rgba(255,255,255,0.82);
    margin-bottom: 32px;
    max-width: 520px;
}
.hero-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
}

/* Arrows */
.hero-arrow {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    z-index: 10;
    width: 46px; height: 46px;
    border-radius: 50%;
    border: 2px solid rgba(255,255,255,0.35);
    background: rgba(0,0,0,0.25);
    color: #fff;
    font-size: 16px;
    cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    transition: background 0.2s, border-color 0.2s;
    backdrop-filter: blur(4px);
}
.hero-arrow:hover { background: #1fc2d9; border-color: #1fc2d9; }
.hero-arrow--prev { left: 24px; }
.hero-arrow--next { right: 24px; }

/* Dots */
.hero-dots {
    position: absolute;
    bottom: 24px;
    left: 50%;
    transform: translateX(-50%);
    z-index: 10;
    display: flex;
    gap: 8px;
}
.hero-dot {
    width: 10px; height: 10px;
    border-radius: 50%;
    border: 2px solid rgba(255,255,255,0.6);
    background: transparent;
    cursor: pointer;
    transition: background 0.2s, border-color 0.2s, transform 0.2s;
}
.hero-dot.active {
    background: #1fc2d9;
    border-color: #1fc2d9;
    transform: scale(1.3);
}

.ml-2 { margin-left: 8px; }

@media (max-width: 767px) {
    .hero-carousel { height: 480px; }
    .hero-title { font-size: 26px; }
    .hero-sub { font-size: 14px; }
    .hero-arrow { display: none; }
}
</style>
