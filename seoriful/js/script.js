$(document).on('click', 'a[href="#"]', function(e){
    e.preventDefault();
});

$(function(){
    $('.animate').scrolla({
        mobile: true,  // 모바일버전시 활성화
        once: false // 스크롤시 딱 한번만 하고 싶을 땐 true
    });
});

//slick.js
$(function(){
    $('.visual .slide').slick({
        arrows:true,
        dots:false,
        autoplay: true,
        fade:true,
        autoplaySpeed :5000,
        pauseOnHover : false,
        pauseOnFocus: false
    });
    $('.slick-prev').text('prev');
});

$(function(){
    $('.count').counterUp({delay: 10,time: 550});
})