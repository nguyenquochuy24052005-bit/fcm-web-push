// ===== Minimal FCM Service Worker =====

// 1) Lifecycle: kích hoạt ngay phiên bản SW mới
self.addEventListener("install", (e) => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));

// 2) Nạp config + Firebase compat SDK
importScripts("/firebase-config.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js");

// 3) Khởi tạo Firebase + Messaging
firebase.initializeApp(firebaseConfig);
const messaging = firebase.messaging();

// 4) Nhận thông điệp khi app ở background và tự hiện notification từ "data"
messaging.onBackgroundMessage((payload) => {
  // Nếu server gửi cả notification + data và có cờ auto="1" -> tránh hiện trùng
  if (payload?.data?.auto === "1") return;

  const title = payload?.data?.title || "Thông báo";
  const body  = payload?.data?.body  || "Bạn có cập nhật mới.";

  self.registration.showNotification(title, { body });
});

// 5) Khi người dùng click notification -> mở trang gốc
self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(self.clients.openWindow("/"));
});
