document.addEventListener("DOMContentLoaded",()=>{
 const form=document.getElementById("login-form"),msg=document.getElementById("login-msg"),button=form.querySelector("button");
 form.addEventListener("submit",async e=>{
  e.preventDefault();const email=document.getElementById("email").value.trim(),password=document.getElementById("password").value;
  if(!window.ashAuth){msg.textContent="تعذّر الاتصال بخدمة تسجيل الدخول.";msg.className="form-message error";return;}
  button.disabled=true;button.textContent="جارٍ التحقق…";msg.textContent="";
  try{await window.ashAuth.signInWithEmailAndPassword(email,password);window.location.replace("admin.html");}
  catch(error){console.error(error);msg.textContent="بيانات الدخول غير صحيحة أو تعذّر الاتصال. حاول مجددًا.";msg.className="form-message error";}
  finally{button.disabled=false;button.textContent="دخول إلى لوحة الإدارة";}
 });
});