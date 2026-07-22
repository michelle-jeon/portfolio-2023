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