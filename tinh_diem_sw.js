self.addEventListener("install", (event) => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("push", (event) => {
  let data = { title: "👨‍⚕️ Giáo sư can thiệp nội tim mạch", body: "Kiểm tra GPA của mày nào!", tag: "gpa-push" };
  try {
    if (event.data) {
      const parsed = event.data.json();
      if (parsed && parsed.title) data = { ...data, ...parsed };
    }
  } catch {
    try {
      if (event.data) data.body = event.data.text();
    } catch {}
  }
  event.waitUntil(
    self.registration.showNotification(data.title || "👨‍⚕️ Giáo sư can thiệp nội tim mạch", {
      body: data.body || "",
      icon: "/tinh_diem_hoc_ky_logo.png",
      tag: data.tag || "gpa-push",
      renotify: true
    }).catch(() =>
      self.registration.showNotification(data.title || "👨‍⚕️ Giáo sư can thiệp nội tim mạch", {
        body: data.body || ""
      })
    )
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if ("focus" in client) return client.focus();
      }
      if (self.clients.openWindow) return self.clients.openWindow("/");
    })
  );
});
