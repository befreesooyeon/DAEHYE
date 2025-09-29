$(function () {
    $('.animate').scrolla({
        mobile: true,
        once: false,
        animateClass: 'motion',
    })
});

$(function () {
    Splitting()
})

$(window).on('scroll resize', function () {
    let scrollPos = $(document).scrollTop()

    fixHeader(scrollPos) // ← 여기 scrollPos 넘겨야 해
})

function fixHeader(scrollPos) {
    if (scrollPos > 900) {
        $('header').addClass('on') // 스크롤 1100 이상이면 헤더 숨기기
    } else {
        $('header').removeClass('on') // 다시 나타나게
    }
}



