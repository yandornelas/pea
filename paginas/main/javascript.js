let book_page_number = 0;

let video_page_number = 0;

function define_starter_subjects() {
    if (book_page_number == 0 && video_page_number == 0) {
        document.getElementById("book_one").innerHTML = "Matemática";
        document.getElementById("book_two").innerHTML = "Português";
        document.getElementById("book_three").innerHTML = "História";
        document.getElementById("video_one").innerHTML = "Matemática";
        document.getElementById("video_two").innerHTML = "Português";
        document.getElementById("video_three").innerHTML = "História";
    }
}

if (book_page_number == 0 && video_page_number == 0) {
    window.onload = define_starter_subjects();
}

function go_to_next_book_subjects() {
    book_page_number += 1;

    if (book_page_number > 3) {
        book_page_number = 0;
    }

    if (book_page_number == 0) {
        document.getElementById("book_one").innerHTML = "Matemática";
        document.getElementById("book_two").innerHTML = "Português";
        document.getElementById("book_three").innerHTML = "História";
    } else if (book_page_number == 1) {
        document.getElementById("book_one").innerHTML = "Geografia";
        document.getElementById("book_two").innerHTML = "Física";
        document.getElementById("book_three").innerHTML = "Química";
    } else if (book_page_number == 2) {
        document.getElementById("book_one").innerHTML = "Biologia";
        document.getElementById("book_two").innerHTML = "Educação Física";
        document.getElementById("book_three").innerHTML = "Arte";
    } else if (book_page_number == 3) {
        document.getElementById("book_one").innerHTML = "Filosofia";
        document.getElementById("book_two").innerHTML = "Sociologia";
        document.getElementById("book_three").innerHTML = "Inglês";
    }
    console.log(book_page_number);
}

function return_to_previus_book_subjects() {
    book_page_number -= 1;

    if (book_page_number < 0) {
        book_page_number = 3;
    }

    if (book_page_number == 0) {
        document.getElementById("book_one").innerHTML = "Matemática";
        document.getElementById("book_two").innerHTML = "Português";
        document.getElementById("book_three").innerHTML = "História";
    } else if (book_page_number == 1) {
        document.getElementById("book_one").innerHTML = "Geografia";
        document.getElementById("book_two").innerHTML = "Física";
        document.getElementById("book_three").innerHTML = "Química";
    } else if (book_page_number == 2) {
        document.getElementById("book_one").innerHTML = "Biologia";
        document.getElementById("book_two").innerHTML = "Educação Física";
        document.getElementById("book_three").innerHTML = "Arte";
    } else if (book_page_number == 3) {
        document.getElementById("book_one").innerHTML = "Filosofia";
        document.getElementById("book_two").innerHTML = "Sociologia";
        document.getElementById("book_three").innerHTML = "Inglês";
    }
    console.log(book_page_number);
}

function go_to_next_video_subjects() {
    video_page_number += 1;

    if (video_page_number > 3) {
        video_page_number = 0;
    }

    if (video_page_number == 0) {
        document.getElementById("video_one").innerHTML = "Matemática";
        document.getElementById("video_two").innerHTML = "Português";
        document.getElementById("video_three").innerHTML = "História";
    } else if (video_page_number == 1) {
        document.getElementById("video_one").innerHTML = "Geografia";
        document.getElementById("video_two").innerHTML = "Física";
        document.getElementById("video_three").innerHTML = "Química";
    } else if (video_page_number == 2) {
        document.getElementById("video_one").innerHTML = "Biologia";
        document.getElementById("video_two").innerHTML = "Educação Física";
        document.getElementById("video_three").innerHTML = "Arte";
    } else if (video_page_number == 3) {
        document.getElementById("video_one").innerHTML = "Filosofia";
        document.getElementById("video_two").innerHTML = "Sociologia";
        document.getElementById("video_three").innerHTML = "Inglês";
    }
    console.log(video_page_number);
}

function return_to_previus_video_subjects() {
    video_page_number -= 1;

    if (video_page_number < 0) {
        video_page_number = 3;
    }

    if (video_page_number == 0) {
        document.getElementById("video_one").innerHTML = "Matemática";
        document.getElementById("video_two").innerHTML = "Português";
        document.getElementById("video_three").innerHTML = "História";
    } else if (video_page_number == 1) {
        document.getElementById("video_one").innerHTML = "Geografia";
        document.getElementById("video_two").innerHTML = "Física";
        document.getElementById("video_three").innerHTML = "Química";
    } else if (video_page_number == 2) {
        document.getElementById("video_one").innerHTML = "Biologia";
        document.getElementById("video_two").innerHTML = "Educação Física";
        document.getElementById("video_three").innerHTML = "Arte";
    } else if (video_page_number == 3) {
        document.getElementById("video_one").innerHTML = "Filosofia";
        document.getElementById("video_two").innerHTML = "Sociologia";
        document.getElementById("video_three").innerHTML = "Inglês";
    }
    console.log(video_page_number);
}


function open_about_page() {
    window.location.href = "../about/about.html";
}

function open_help_page() {
    window.location.href = "../help/help.html";
}

function open_main_page() {
    window.location.href = "../main/main.html";
}

function open_report_page() {
    window.location.href = "../report/report.html";
}