<template>
    <section class="blog_area section-padding">
        <div class="container">
            <div class="row">
                <div class="col-lg-8 mb-5 mb-lg-0">
                    <div class="section_title mb-40">
                        <h3>Расписание занятий</h3>
                        <p>Выберите группу для просмотра расписания</p>
                    </div>

                    <div v-if="loading" class="text-center py-5"><p>Загрузка...</p></div>

                    <div v-else class="row">
                        <div class="col-md-6 col-sm-6 mb-4" v-for="group in groups" :key="group.id">
                            <div class="group-card" @click="$router.push('/schedule/' + group.title)">
                                <div class="group-card__icon">
                                    <i class="fa fa-users"></i>
                                </div>
                                <div class="group-card__body">
                                    <h4 class="group-card__title">Группа {{ group.title }}</h4>
                                    <p class="group-card__sub">Посмотреть расписание</p>
                                </div>
                                <i class="fa fa-arrow-right group-card__arrow"></i>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="col-lg-4">
                    <div class="blog_right_sidebar">
                        <aside class="single_sidebar_widget">
                            <h4 class="widget_title">Поиск по расписанию</h4>
                            <p style="font-size:13px;color:#777;margin-bottom:16px;">
                                Расширенный поиск: по датам, преподавателю, свободным аудиториям
                            </p>
                            <router-link to="/schedule/search" class="boxed-btn3 d-block text-center mb-2">
                                <i class="fa fa-search mr-1"></i> Расширенный поиск
                            </router-link>
                            <router-link to="/schedule/rating" class="boxed-btn5 d-block text-center">
                                <i class="fa fa-bar-chart mr-1"></i> Рейтинг
                            </router-link>
                        </aside>

                        <aside class="single_sidebar_widget tag_cloud_widget">
                            <h4 class="widget_title">Группы</h4>
                            <ul class="list">
                                <li v-for="group in groups" :key="group.id">
                                    <router-link :to="'/schedule/' + group.title">{{ group.title }}</router-link>
                                </li>
                            </ul>
                        </aside>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<script>
import { scheduleAPI } from '@api/scheduleAPI';

export default {
    name: 'SchedulePage',
    data() {
        return { groups: [], loading: true }
    },
    async mounted() {
        try {
            const res = await scheduleAPI.getGroups();
            this.groups = res.data.data || res.data;
        } catch (e) {
            console.error(e);
        } finally {
            this.loading = false;
        }
    }
}
</script>

<style scoped>
.mb-40 { margin-bottom: 40px; }

.group-card {
    display: flex;
    align-items: center;
    gap: 16px;
    padding: 20px;
    border: 1px solid #e8e8e8;
    border-radius: 8px;
    cursor: pointer;
    background: #fff;
    transition: border-color 0.2s, box-shadow 0.2s, transform 0.2s;
}
.group-card:hover {
    border-color: #224262;
    box-shadow: 0 4px 16px rgba(31,194,217,0.15);
    transform: translateY(-2px);
}
.group-card__icon {
    width: 48px; height: 48px;
    border-radius: 50%;
    background: #e6f9fb;
    color: #224262;
    display: flex; align-items: center; justify-content: center;
    font-size: 18px;
    flex-shrink: 0;
}
.group-card:hover .group-card__icon { background: #224262; color: #fff; }
.group-card__body { flex: 1; }
.group-card__title { font-size: 18px; font-weight: 700; color: #222; margin: 0 0 4px; }
.group-card__sub { font-size: 13px; color: #888; margin: 0; }
.group-card__arrow { color: #ccc; font-size: 14px; }
.group-card:hover .group-card__arrow { color: #224262; }
.mr-1 { margin-right: 4px; }
.mb-2 { margin-bottom: 8px; }
</style>
