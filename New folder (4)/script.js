// Scroll Reveal for sections
$(document).ready(function () {
  function revealSections() {
    const windowHeight = $(window).height();
    const scrollTop = $(window).scrollTop();

    $('section').each(function () {
      const sectionTop = $(this).offset().top;
      if (scrollTop + windowHeight * 0.8 > sectionTop) {
        $(this).addClass('show');
      }
    });
  }

  // Run on page load & on scroll
  revealSections();
  $(window).on('scroll', revealSections);
});
