self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(_){d={title:'Studio',body:e.data?e.data.text():''}}
 e.waitUntil(self.registration.showNotification(d.title||'Studio',{body:d.body||'',icon:'icon-192.png',badge:'icon-192.png',data:{url:d.url||'./'}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const u=(e.notification.data||{}).url||'./';
 e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(ws=>{for(const w of ws){if('focus' in w)return w.focus()}return clients.openWindow(u)}))});
