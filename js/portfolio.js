//0. a클릭시 위로 튕기는 이벤트제거
$(document).on('click', 'a[href="#"]',function(e){
    e.preventDefault();
});

//상단이동 부드럽게
$(function() {            
    $('.topBtn').on('click', function() {
        var top = $('body').offset().top;
        $('html, body').animate( { scrollTop : (top) }, 400 );  
    });
}); 

//01. scroll 이벤트
$(function(){
    $('.animate').scrolla({
        mobile:true,
        once:false
    });
});

//02. 텍스트 애니메이션(splitting)
$(function(){Splitting();})

//03. gnb 메뉴
$(function(){
    $('header .openBtn').on('click',function(){
        $('.menuOpen').addClass('on');
    });
    $('.menuOpen .gnb .close').on('click',function(){
        $('.menuOpen').removeClass('on');
    });
});

//04. uiux process fix 영역
$(function(){
    gsap.registerPlugin(ScrollTrigger);

    gsap.set(".fix > *", {yPercent: -50});
    
    // Set up our scroll trigger
    
   ScrollTrigger.create({
      trigger: ".container",
      start: "0% 0%",
      end: "100% 100%",
      pin: ".fix",
    });

    ScrollTrigger.create({
        snap : 1 / (section.length -1) //snap은 딱달라붙는거
    })

});

$(window).on('scroll resize',function(){
    var scrollPos = 0;
    scrollPos = $(document).scrollTop();
    // alert(scrollPos);

    // fix();
    fixList();

    // function fix(){
    //     if (scrollPos > 2673){$('.fix .text').addClass('on')}
    //     else {$('.fix .text').removeClass('on')}
    //     if (scrollPos > 9077){$('.fix .text').removeClass('on')}
    // };

    function fixList(){
        $('section.uiux .container .fix .text ul li').removeClass('on') //혹시 on 붙어잇으면 헷갈리니까 지워주는거.
        if (scrollPos > 2525){
            $('section.uiux .container .fix .text ul li').removeClass('on');
            $('section.uiux .container .fix .text ul li:eq(0)').addClass('on'); //eq는 첫번째 인덱스.
        }
        if (scrollPos > 4518){
            $('section.uiux .container .fix .text ul li').removeClass('on');
            $('section.uiux .container .fix .text ul li:eq(1)').addClass('on');
        }
        if (scrollPos >6421){
            $('section.uiux .container .fix .text ul li').removeClass('on');
            $('section.uiux .container .fix .text ul li:eq(2)').addClass('on');
        }
        if (scrollPos > 7472){
            $('section.uiux .container .fix .text ul li').removeClass('on');
            $('section.uiux .container .fix .text ul li:eq(3)').addClass('on');
        }
        if (scrollPos > 8607){
            $('section.uiux .container .fix .text ul li').removeClass('on');
            $('section.uiux .container .fix .text ul li:eq(4)').addClass('on');
        }
        if (scrollPos > 9750){
            $('section.uiux .container .fix .text ul li').removeClass('on');
        }
    };
});