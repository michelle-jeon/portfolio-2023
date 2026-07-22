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
    $('.galleryList > li > a').on('mouseenter focus',function(){
        var index = $('.galleryList > li > a').index($(this));
        $('.galleryList > li').removeClass('on');

        $('.galleryList li:eq('+ index +')').addClass('on');
    });
    $('.galleryList > li > a').on('mouseleave',function(){
        $('.galleryList > li').removeClass('on');
    });

    $(".cloneCoding").on("mousemove", function(e){
        var posX = e.pageX/10; //변수 posX에는 현재 화면상의 마우스커서의 X축위치를, 
        var posY = e.pageY/28; //변수 posY에는 현재 화면상의 마우스커서의 Y축위치를 저장하고 이때 해당수치의 변화폭을 죽이기위해 각각100과 150으로 나눠줌
        $(".galleryList li:nth-child(1) p").css({"right":-20+posX, "top":posY});
        $(".galleryList li:nth-child(2) p").css({"right":-50+posX, "top":posY});
        $(".galleryList li:nth-child(3) p").css({"right":-20+posX, "top":posY});
        $(".galleryList li:nth-child(4) p").css({"right":-50+posX, "top":posY});
        $(".galleryList li:nth-child(5) p").css({"right":-20+posX, "top":posY});
        $(".galleryList li:nth-child(6) p").css({"right":-50+posX, "top":posY});
        $(".galleryList li:nth-child(7) p").css({"right":-20+posX, "top":posY});
        $(".galleryList li:nth-child(8) p").css({"right":-50+posX, "top":posY});
        $(".galleryList li:nth-child(9) p").css({"right":-20+posX, "top":posY});
        $(".galleryList li:nth-child(10) p").css({"right":-20+posX, "top":posY});
      });
});