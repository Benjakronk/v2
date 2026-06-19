// Shim for "Finn og fiks feilen — Python" — kobler index til suite-motoren.
// (Oppgavesidene har sin egen innebygde bunntekst og laster motoren selv.)
window.SUITE_COURSE = 'python-feilen';
window.SUITE_COURSE_NAME = 'Finn og fiks feilen — Python';
window.SUITE_LEGACY_MODE = 'prefix';
window.SUITE_LEGACY_PREFIX = 'pyf';
document.write('<script src="../shared/config.js"><\/script>');
document.write('<script src="../shared/suite.js"><\/script>');
