<template>

    <div class="popular_program_area section__padding program__page">
        <div class="container">
            <div class="row">
                <div class="col-lg-12">
                    <div class="section_title text-center">
                        <h3>Залы Кампуса</h3>
                    </div>
                </div>
            </div>
            <div class="row">
                <div class="col-lg-12">
                    <nav class="custom_tabs text-center">
                        <div class="nav" id="nav-tab" role="tablist">
                            <a class="nav-item nav-link active" id="nav-home-tab" data-toggle="tab" href="#nav-home" role="tab" aria-controls="nav-home" aria-selected="true">Graduate                                </a>
                            <a class="nav-item nav-link" id="nav-profile-tab" data-toggle="tab" href="#nav-profile" role="tab" aria-controls="nav-profile" aria-selected="false">Postgraduate </a>
                            <a class="nav-item nav-link" id="nav-contact-tab" data-toggle="tab" href="#nav-contact" role="tab" aria-controls="nav-contact" aria-selected="false">PHD Scholarships</a>
                            <a class="nav-item nav-link" id="nav-contact-tab" data-toggle="tab" href="#nav-contact2" role="tab" aria-controls="nav-contact" aria-selected="false">Training</a>
                        </div>
                    </nav>
                </div>
            </div>


            <div class="tab-content" id="nav-tabContent">
                <div class="tab-pane fade show active" id="nav-home" role="tabpanel" aria-labelledby="nav-home-tab">
                    <div class="row">
                        <div class="col-lg-4 col-md-6" v-for="room in rooms.data" :key="room.id">
                            <RoomsItem :room_data="room" ></RoomsItem>
                             <!-- <h1>
                                 {{ room.id }}
                             </h1> -->
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

</template>

<script>

import RoomsItem from '@components/rooms/RoomsItem.vue';

import { roomsAPI } from '@api/roomsAPI';

export default {
    name: 'RoomsPage',
    components: {
        RoomsItem
    },
    data() {
        return {
            rooms: []
        }
    },
    methods: {
        getRooms(){
            roomsAPI.getrooms()
            .then(response => {
                console.log(response.data);
                this.rooms = response.data;
            })
            .catch(error => {
                console.log(error);
            });
        }
    },
    mounted() {
        this.getRooms();
    }
}


</script>