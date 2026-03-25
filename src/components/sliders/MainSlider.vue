<template>
    <div class="slider_area">
        <div class="slider_active owl-carousel">
            <!-- single_carouse -->
            <div class="single_slider  d-flex align-items-center slider_bg_1">
                <div class="container">
                    <div class="row">
                        <div class="col-xl-12">
                            <div class="slider_text ">
                                <h3>Boost up your skills <br>
                                    with a new way of <br>
                                    learning.</h3>
                                <a href="#" class="boxed-btn3">Get Start</a>
                                <a href="#" class="boxed-btn4">Take a tour</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <!--/ single_carouse -->
            <!-- single_carouse -->
            <div class="single_slider  d-flex align-items-center slider_bg_2">
                <div class="container">
                    <div class="row">
                        <div class="col-xl-12">
                            <div class="slider_text ">
                                <h3>Boost up your skills <br>
                                    with a new way of <br>
                                    learning.</h3>
                                <a href="#" class="boxed-btn3">Get Start</a>
                                <a href="#" class="boxed-btn4">Take a tour</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <!--/ single_carouse -->
            <!-- single_carouse -->
            <div class="single_slider  d-flex align-items-center slider_bg_1">
                <div class="container">
                    <div class="row">
                        <div class="col-xl-12">
                            <div class="slider_text ">
                                <h3>Boost up your skills <br>
                                    with a new way of <br>
                                    learning.</h3>
                                <a href="#" class="boxed-btn3">Get Start</a>
                                <a href="#" class="boxed-btn4">Take a tour</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <!--/ single_carouse -->
        </div>
    </div>
</template>


<script>
  export default {
    name: 'MainSlider',
    components: {},
    mounted() {
      // Initialize owl carousel after Vue mounts the component
      if (window.$ && window.$.fn.owlCarousel) {
        $('.slider_active').owlCarousel({
          loop: true,
          margin: 0,
          items: 1,
          autoplay: true,
          navText: ['<i class="flaticon-left-arrow"></i>', '<i class="flaticon-right-arrow"></i>'],
          nav: true,
          dots: false,
          autoplayHoverPause: true,
          autoplaySpeed: 800,
          responsive: {
            0: { items: 1, nav: false },
            767: { items: 1, nav: false },
            992: { items: 1, nav: false },
            1200: { items: 1, nav: false },
            1600: { items: 1, nav: true }
          }
        });
      }
    }
  }
</script>