document.getElementById('signup-form').addEventListener('submit', function(event) {
  event.preventDefault(); // نمنع الإرسال الفعلي

  // نتحقق من صحة الحقول
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();

  if (name === "" || email === "") {
    alert("Please fill in all fields.");
    return;
  }

  // نظهر رسالة النجاح
  document.getElementById('success-message').classList.remove('hidden');

  // نعيد تعيين النموذج
  document.getElementById('signup-form').reset();
});
