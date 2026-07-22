$(document).on('click', 'a[href="#"]', function(e){
    e.preventDefault();
});

//상단이동 부드럽게
$(function() {
    $('.topBtn').on('click', function() {
        var top = $('body').offset().top;
        $('html, body').animate( { scrollTop : (top) }, 400 );  
    });     
}); 

//03. gnb 메뉴
$(function(){
    $('header .openBtn').on('click',function(){
        $('.menuOpen').addClass('on');
    });
    $('.menuOpen .gnb .close').on('click',function(){
        $('.menuOpen').removeClass('on');
    });
});


$(function(){
    $('.animate').scrolla({
        mobile: true,  // 모바일버전시 활성화
        once: false // 스크롤시 딱 한번만 하고 싶을 땐 true
    });
});

//02.splitting
$(function() { Splitting(); });

$(function(){
    $('#scroller').simplyScroll({
        speed:1,
        pauseOnHover : false,
        pauseOnTouch : false,
    });
    $('#scroller2').simplyScroll({
        speed:1,
        pauseOnHover : false,
        pauseOnTouch : false,
        // direction: 'backwards'
    });
});

$(function(){
    gsap.timeline({
        scrollTrigger: {
            trigger:'.bigtitle',
            start:'0% 100%',
            end: '80% 100%',
            scrub:1,
            // markers:true,
        }
    })
    .fromTo('.bigtitle .title .a',{x:"-100%"},{x:'0%',ease:"none",duration:5},0)
    .fromTo('.bigtitle .title .b',{x:"100%"},{x:'0%',ease:"none",duration:5},0)
    .fromTo('.bigtitle .title .c',{x:"-100%"},{x:'0%',ease:"none",duration:5},0)
    
})


$(function(){
    $('.timeline .slideBox .slide').slick({
        arrows:false,
        dots:true,
        autoplay:true,
        Infinity:true,
        slidesToShow:5,
        slidesToScroll:4,
        autoplaySpeed:6000,
        pauseOnHover:false,
        pauseOnFocus:false
    });
});
