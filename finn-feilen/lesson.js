// Shim for "Finn og fiks feilen" — kobler index- og prosjektsider til suite-motoren.
// (Selve utfordringsfilene har sin egen innebygde bunntekst og laster motoren selv.)
window.SUITE_COURSE = 'finn-feilen';
window.SUITE_COURSE_NAME = 'Finn og fiks feilen';
window.SUITE_LEGACY_MODE = 'prefix';
window.SUITE_LEGACY_PREFIX = 'fix';
document.write('<script src="../shared/config.js"><\/script>');
document.write('<script src="../shared/suite.js"><\/script>');
