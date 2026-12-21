(function () {
    document.addEventListener('DOMContentLoaded', function () {
        var nav = document.getElementById('navLinks');
        if (!nav) return;

        var isPublished = location.hostname.endsWith('.github.io');
        var mainRoot = isPublished
            ? 'https://abdullahusama204-prog.github.io/uap-question-archive-final/'
            : '';

        var allSites = nav.querySelector('[data-all-sites]');
        if (!allSites) {
            allSites = document.createElement('a');
            allSites.textContent = 'All semesters · All 4 sites';
            allSites.setAttribute('data-all-sites', '');
            allSites.addEventListener('click', function () {
                var links = document.getElementById('navLinks');
                var toggle = document.getElementById('navToggle');
                if (links) {
                    links.classList.remove('open');
                    links.style.display = '';
                }
                if (toggle) toggle.setAttribute('aria-expanded', 'false');
            });
            var before = nav.querySelector('[href$="semester.html"]');
            if (before && before.parentNode === nav) before.after(allSites);
            else nav.prepend(allSites);
        }
        allSites.href = mainRoot + 'semester.html';

        if (isPublished) {
            var semesterRoutes = [
                'https://abdullahusama204-prog.github.io/uap-question-archive-year-1/11/11.html',
                'https://abdullahusama204-prog.github.io/uap-question-archive-year-1/12/12.html',
                null,
                null,
                'https://abdullahusama204-prog.github.io/uap-question-archive-year-3/31/31.html',
                'https://abdullahusama204-prog.github.io/uap-question-archive-year-3/32/32.html',
                'https://abdullahusama204-prog.github.io/uap-question-archive-year-4/41/41.html',
                'https://abdullahusama204-prog.github.io/uap-question-archive-year-4/42/42.html'
            ];
            document.querySelectorAll('.semester-grid a.batch-select').forEach(function (link, index) {
                if (semesterRoutes[index]) link.href = semesterRoutes[index];
            });
        }
    });
})();