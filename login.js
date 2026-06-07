const form = document.querySelector("form");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const email = document.querySelector('input[type="email"]').value;
    const password = document.querySelector('input[type="password"]').value;

    if(email === "yasakar281@gmail.com" && password === "123456") {
        alert("تم تسجيل الدخول بنجاح ✈️");
          window.location.href = "yaso.htm"; 
    } else {
        alert("البريد الإلكتروني أو كلمة المرور غير صحيحة");
    }
});


// const loginForm = document.getElementById("loginForm");

// loginForm.addEventListener("submit", (e) => {
//     e.preventDefault();

//     const email = document.getElementById("email").value.trim();
//     const password = document.getElementById("password").value.trim();

//     if (!email || !password) {
//         alert("يرجى ملء جميع الحقول");
//         return;
//     }

//     window.location.href = "dashboard.html";
// });