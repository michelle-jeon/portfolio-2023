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
//02.splitting
$(function() { Splitting(); });

//03. Scroll animaition
$(function(){
    $('.animate').scrolla({
        mobile: true,  // 모바일버전시 활성화
        once: false // 스크롤시 딱 한번만 하고 싶을 땐 true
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

//scroll trigger
$(function(){
    var windowSize = $(window).width();
    if( windowSize > 1440){
    gsap.timeline({
        scrollTrigger:{
            trigger: '.wrap',
            start: '0% 0%',
            end: '1300px 0%',
            scrub:1,
            // markers:true
        }
        //visual 스크롤이 시작되면 로고 아이콘이 header 위치로 가서 fix
        
    })
    .to('h1.logo',{left:"80px",top:"80px",x:"4vw",y:"0",width:"140px"},0)
    }else if( windowSize > 1023 ){
        gsap.timeline({
            scrollTrigger:{
                trigger: '.wrap',
                start: '0% 0%',
                end: '800px 0%',
                scrub:1,
                // markers:true
            }
            //visual 스크롤이 시작되면 로고 아이콘이 header 위치로 가서 fix
            
        })
        .to('h1.logo',{left:"80px",top:"80px",x:"4vw",y:"0",width:"140px"},0)
    }else if( windowSize > 767 ){
        gsap.timeline({
            scrollTrigger:{
                trigger: '.wrap',
                start: '0% 0%',
                end: '500px 0%',
                scrub:1,
                // markers:true
            }
            //visual 스크롤이 시작되면 로고 아이콘이 header 위치로 가서 fix
            
        })
        .to('h1.logo',{left:"60px",top:"50px",x:"1vw",y:"0",width:"80px"},0)
    }else{
        gsap.timeline({
            scrollTrigger:{
                trigger: '.wrap',
                start: '0% 0%',
                end: '1000vh 0%',
                scrub:1,
                // markers:true
            }
            //visual 스크롤이 시작되면 로고 아이콘이 header 위치로 가서 fix
            
        })
        .to('h1.logo',{left:"20px",top:"15px",x:"50%",y:"2vh",width:"50px",},0)
    }


    //about myKey를 트리거로 하려고 했던 흔적
    // gsap.timeline({
    //     scrollTrigger: {
    //         trigger:'.about',
    //         start:'0% 0%',
    //         end: '50% 100%',
    //         scrub:1,
    //         markers:true,
    //     }
    // })
    // .fromTo('.about .myKey .txt1',{x:"-100%"},{x:'0%',ease:"none",duration:5},0)
    // .fromTo('.about .myKey .txt2',{x:"100%"},{x:'0%',ease:"none",duration:5},0)

    gsap.timeline({
        scrollTrigger:{
            trigger: '.clone',
            start: '0% 0%',
            end: '100% 100%',
            scrub:1,
            pin:'.clone .text',
            // markers:true,
        }
    }).to('.clone .ex',{y:"-100vh",duration:1,ease:'none'},0)


    // ScrollTrigger.create({
    //     trigger: ".clone",
    //     start: "0% 0%",
    //     end: "0% 100%",
    //     pin:'.clone .text'
    //   });
  
    //   ScrollTrigger.create({
    //       snap : 1 / (section.length -1) //snap은 딱달라붙는거
    //   })
  
});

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
        direction: 'backwards'
    });
});


//
$(function(){
    $('.content1 .slide').slick({
        arrows:false,
        dots:true,
        autoplay: true,
        fade:true,
        autoplaySpeed :4000,
        pauseOnHover : false,
        pauseOnFocus: false
    });
})

//process 마우스 따라다니게 hover효과
$(function(){
    gsap.set('.process .inner .main li .swipeimage', { yPercent: -50, xPercent: -50 });

let activeImage;
gsap.utils.toArray(".process .inner .main li").forEach((el) => {
  let image = el.querySelector('img.swipeimage'),
      setX, setY,
      align = e => {
          setX(e.clientX);
          setY(e.clientY);
      },
      startFollow = () => document.addEventListener("mousemove", align),
      stopFollow = () => document.removeEventListener("mousemove", align),
      fade = gsap.to(image, {autoAlpha: 1, ease: "none", paused: true, onReverseComplete: stopFollow});
  
  el.addEventListener('mouseenter', (e) => {
    fade.play();
    startFollow();
    if (activeImage) { // if there's an actively-animating one, we should match its position here
      gsap.set(image, {x: gsap.getProperty(activeImage, "x"), y: gsap.getProperty(activeImage, "y")});
    }
    activeImage = image;
    setX = gsap.quickTo(image, "x", {duration: 0.3, ease: "power3"}),
    setY = gsap.quickTo(image, "y", {duration: 0.3, ease: "power3"})
    align(e);
  });
  
  el.addEventListener('mouseleave', () => fade.reverse());
 
});
})