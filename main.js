const body = document.body;

const langBtn = document.getElementById("langBtn");
const themeBtn = document.getElementById("themeBtn");

const name = document.getElementById("name");
const job = document.getElementById("job");

let arabic = true;

// تغيير اللغة
langBtn.onclick = () => {

    arabic = !arabic;

    if(arabic){

        document.documentElement.lang = "ar";
        document.documentElement.dir = "rtl";

        name.textContent = "اميرة محمود";
        job.textContent = "خريجة إدارة الأعمال";

        langBtn.textContent = "English";

    }else{

        document.documentElement.lang = "en";
        document.documentElement.dir = "ltr";

        name.textContent = "Amira Mahmood";
        job.textContent = "Business Administration Graduate";

        langBtn.textContent = "العربية";
    }

};

// تغيير الوضع الداكن والفاتح
themeBtn.onclick = () => {

    if(body.classList.contains("dark")){

        body.classList.remove("dark");
        body.classList.add("light");

        themeBtn.textContent = "🌙";

    }else{

        body.classList.remove("light");
        body.classList.add("dark");

        themeBtn.textContent = "☀️";

    }

};