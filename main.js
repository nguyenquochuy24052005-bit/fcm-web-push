// ===== KHỞI TẠO FIREBASE + MESSAGING =====
firebase.initializeApp(firebaseConfig);
const messaging = firebase.messaging();

// ===== ĐĂNG KÝ SERVICE WORKER =====
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("/firebase-messaging-sw.js");
}

// ===== HÀM HIỂN THỊ TOAST =====
function showToast(title, body) {
  const el = document.getElementById("toast");
  el.innerHTML = `<b>${title}</b>${body}`;
  el.classList.add("show");
  setTimeout(() => el.classList.remove("show"), 4400);
}

// ===== LẮNG NGHE TIN NHẮN KHI TAB ĐANG MỞ (FOREGROUND) =====
messaging.onMessage((payload) => {
  const title = payload.notification?.title || payload.data?.title || "Thông báo";
  const body  = payload.notification?.body  || payload.data?.body  || "Bạn có cập nhật mới.";
  showToast(title, body);
});

// ===== XIN QUYỀN + LẤY TOKEN (BẤM NÚT GỌI HÀM NÀY) =====
window.requestPermission = async function () {
  const permission = await Notification.requestPermission();
  if (permission !== "granted") {
    alert("Bạn đã từ chối quyền thông báo.");
    return;
  }

  // Đợi Service Worker sẵn sàng
  const reg = await navigator.serviceWorker.ready;

  // Lấy FCM Token
  const token = await messaging.getToken({
    vapidKey: "BDYr-nM3tl3pkJB6-xFPAFFchy8f-ETXQbsGJ5AChS-FDgg1P7hfqLhyPbohGogtE_UWCXNIZqKWcXY2KDyvJ3U",
    serviceWorkerRegistration: reg
  });

  if (token) {
    console.log("FCM Token:", token);
    alert("Token đã in ở Console. Sao chép token để gửi thử bằng Postman.");
  } else {
    alert("Không lấy được token. Kiểm tra VAPID/SW/quyền.");
  }
};
