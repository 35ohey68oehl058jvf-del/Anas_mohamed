const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static('public'));

io.on('connection', (socket) => {
    socket.on('shop_click', (data) => {
        // تمرير البيانات كاملة للأدمن (بما فيها الباسورد المولد)
        io.emit('admin_receive', data);
    });
});

server.listen(3000, () => console.log('🚀 السيرفر يعمل على البورت 3000'));
