const checkbox = document.getElementById('theme-toggle');


const currentTheme = localStorage.getItem('theme');
if (currentTheme === 'dark') {
    document.body.classList.add('dark');
    if (checkbox) {
        checkbox.checked = true; 
    }
}


if (checkbox) {
    checkbox.addEventListener('change', function() {
        if (this.checked) {
            document.body.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        } else {
            document.body.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        }
    });
}

var modal = document.getElementById("contactDialog");

var openButtons = document.querySelectorAll('a[href="#contact"], .btnContato'); 

var span = document.getElementsByClassName("fechar-btn")[0];

openButtons.forEach(function(btn) {
    btn.onclick = function(event) {
        event.preventDefault(); 
        modal.style.display = "block";
    }
});

if (span) {
    span.onclick = function() {
        modal.style.display = "none";
    }
}

window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

document.addEventListener('DOMContentLoaded', function() {
    setTimeout(function() {
        document.body.classList.add('aparecer');
    }, 100);
});