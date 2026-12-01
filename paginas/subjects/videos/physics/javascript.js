document.addEventListener('keydown', function(event) {
    if (event.key === 'i') {
        window.location.href = "../../../main/index.html";
    }
    if (event.key === 's') {
        window.location.href = "../../../about/about.html";
    }
    if (event.key === 'e') {
        window.location.href = "../../../report/report.html";
    }
    if (event.key === 'a') {
        window.location.href = "../../../help/help.html";
    }
});

function open_about_page() {
    window.location.href = "../../../about/about.html";
}

function open_help_page() {
    window.location.href = "../../../help/help.html";
}

function open_main_page() {
    window.location.href = "../../../main/index.html";
}

function open_report_page() {
    window.location.href = "../../../report/report.html";
}