(function () {
    document.addEventListener('DOMContentLoaded', function () {
        if (!location.hostname.endsWith('.github.io')) return;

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

        document.querySelectorAll('.semester-grid a').forEach(function (link, index) {
            if (semesterRoutes[index]) link.href = semesterRoutes[index];
        });
    });
})();
