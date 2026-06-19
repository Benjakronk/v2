// Shim for HTML/CSS/JS-kurset — kobler sidene til den felles suite-motoren.
// Hver leksjon setter selv window.LESSON_ID og (om den har fasit)
// window.FASIT_PASSORD før denne fila lastes.
window.SUITE_COURSE = 'html';
window.SUITE_COURSE_NAME = 'HTML, CSS & JavaScript';
window.SUITE_LEGACY_MODE = 'suffix';
window.SUITE_LEGACY_PREFIX = '';
document.write('<script src="../shared/config.js"><\/script>');
document.write('<script src="../shared/suite.js"><\/script>');
