import http from 'http';

const server = http.createServer((request, response) => {
    response.end('Voila la response du premier serveur')
})

server.listen(process.env.PORT || 3000)