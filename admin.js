document.addEventListener("DOMContentLoaded", () => {
 const auth=window.ashAuth, db=window.ashDb;
 const body=document.getElementById("bookings-body"), search=document.getElementById("search-bookings"), filter=document.getElementById("status-filter"), message=document.getElementById("admin-message");
 let rows=[];
 const say=(text,type="success")=>{message.textContent=text;message.className="form-message "+type;};
 const render=()=>{
  const q=(search.value||"").trim().toLowerCase(), status=filter.value;
  const shown=rows.filter(x=>{
   const d=x.data, hay=[d.name,d.phone,d.address,d.service].join(" ").toLowerCase();
   return (!q||hay.includes(q))&&(!status||(d.status||"جديد")===status);
  });
  document.getElementById("total-count").textContent=rows.length;
  document.getElementById("new-count").textContent=rows.filter(x=>(x.data.status||"جديد")==="جديد").length;
  document.getElementById("done-count").textContent=rows.filter(x=>x.data.status==="مكتمل").length;
  body.replaceChildren();
  if(!shown.length){const tr=document.createElement("tr"),td=document.createElement("td");td.colSpan=7;td.className="empty-state";td.textContent=rows.length?"لا توجد نتائج مطابقة.":"لا توجد طلبات حتى الآن.";tr.append(td);body.append(tr);return;}
  shown.forEach(({id,data})=>{
   const tr=document.createElement("tr");
   [data.name||"—",data.phone||"—",data.service||"—",data.address||"—",data.date||"—"].forEach(value=>{const td=document.createElement("td");td.textContent=value;tr.append(td);});
   const statusTd=document.createElement("td"), select=document.createElement("select");select.className="status-select";
   ["جديد","قيد المعالجة","مكتمل","ملغي"].forEach(v=>{const op=document.createElement("option");op.value=v;op.textContent=v;select.append(op);});
   select.value=["جديد","قيد المعالجة","مكتمل","ملغي"].includes(data.status)?data.status:"جديد";
   select.addEventListener("change",async()=>{select.disabled=true;try{await db.collection("bookings").doc(id).update({status:select.value});say("تم تحديث حالة الطلب.");}catch(e){console.error(e);say("تعذّر تحديث الحالة. تحقق من صلاحيات Firestore.", "error");select.value=data.status||"جديد";}finally{select.disabled=false;}});
   statusTd.append(select);tr.append(statusTd);
   const actionTd=document.createElement("td"), call=document.createElement("a");call.className="btn";call.style.padding="7px 12px";call.style.fontSize="12px";call.href="tel:"+String(data.phone||"").replace(/[^+\d]/g,"");call.textContent="اتصال";actionTd.append(call);tr.append(actionTd);body.append(tr);
  });
 };
 if(!auth||!db){say("تعذّر الاتصال بقاعدة البيانات. تحقق من إعداد Firebase.","error");return;}
 auth.onAuthStateChanged(user=>{
  if(!user){window.location.replace("login.html");return;}
  db.collection("bookings").onSnapshot(snapshot=>{
   rows=snapshot.docs.map(doc=>({id:doc.id,data:doc.data()}));
   rows.sort((a,b)=>{const ta=a.data.createdAt&&a.data.createdAt.toMillis?a.data.createdAt.toMillis():0;const tb=b.data.createdAt&&b.data.createdAt.toMillis?b.data.createdAt.toMillis():0;return tb-ta;});
   render();
  },error=>{console.error(error);say("لم نتمكن من تحميل الطلبات. راجع صلاحيات Firestore.", "error");});
 });
 search.addEventListener("input",render);filter.addEventListener("change",render);
 document.getElementById("refresh").addEventListener("click",render);
 document.getElementById("logout").addEventListener("click",async()=>{try{await auth.signOut();window.location.replace("login.html");}catch(e){say("تعذّر تسجيل الخروج.","error");}});
});