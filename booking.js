document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("booking-form");
  if (!form) return;
  const msg = document.getElementById("msg");
  const submit = form.querySelector('[type="submit"]');
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const data = {
      name: document.getElementById("name").value.trim(),
      phone: document.getElementById("phone").value.trim(),
      service: document.getElementById("service-select").value,
      address: document.getElementById("address").value.trim(),
      date: document.getElementById("date").value || "",
      status: "جديد",
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    };
    if (!data.name || !data.phone || !data.service) {
      msg.textContent = "يرجى إدخال الاسم ورقم الهاتف واختيار الخدمة.";
      msg.className = "form-message error";
      return;
    }
    if (!window.ashDb) {
      msg.textContent = "الخدمة غير متاحة مؤقتًا. يرجى المحاولة لاحقًا.";
      msg.className = "form-message error";
      return;
    }
    submit.disabled = true;
    submit.textContent = "جارٍ إرسال طلبك…";
    msg.textContent = "";
    try {
      await window.ashDb.collection("bookings").add(data);
      form.reset();
      msg.textContent = "تم استلام طلبك بنجاح! سنتواصل معك قريبًا.";
      msg.className = "form-message success";
    } catch (error) {
      console.error("ASH booking error:", error);
      msg.textContent = "تعذّر إرسال الطلب. تحقق من اتصالك وحاول مجددًا.";
      msg.className = "form-message error";
    } finally {
      submit.disabled = false;
      submit.textContent = "إرسال طلب الحجز";
    }
  });
});