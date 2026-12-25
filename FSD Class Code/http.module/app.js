import http from 'http';

const server = http.createServer((req, res) => {
    console.log("hello");

    const order = {
        orderId: 123,
        orderName: "iPhone"
    };

    res.statusCode = 200;

    res.setHeader("Content-Type", "application/json");
    res.setHeader("Custom-Header", "hello");

    res.end(JSON.stringify(order));
});

const PORT = 1000;
const ADDRESS = "127.0.0.1";

server.listen(PORT, ADDRESS, () => {
    console.log("Server is running...");
});