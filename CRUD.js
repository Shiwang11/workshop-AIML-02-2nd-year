
const http = require('http');

let students = [
    { id: 1, name: "Rahul" },
    { id: 2, name: "Aman" }
];

const server = http.createServer((req, res) => {

    // CREATE
    if (req.method === 'POST' && req.url === '/add') {
        students.push({ id: 3, name: "Shivam" });
        res.end("Student Added");
    }

    // READ
    else if (req.method === 'GET' && req.url === '/students') {
        res.end(JSON.stringify(students));
    }

    // UPDATE
    else if (req.method === 'PUT' && req.url === '/update') {
        students[0].name = "Rohan";
        res.end("Student Updated");
    }

    // DELETE
    else if (req.method === 'DELETE' && req.url === '/delete') {
        students = students.filter(s => s.id !== 2);
        res.end("Student Deleted");
    }

    else {
        res.end("Invalid Request");
    }
});

server.listen(3000, () => {
    console.log("Server running on port 3000");
});
