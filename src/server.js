const Hapi = require('@hapi/hapi');
const routes = require('./routes');

const init = async () => {
    const server = Hapi.server({
        port: 5000,
        host: 'localhost',
        // handle CORS ( Cross Origin Resource Sharing, ini terjadi karena beda server)
        routes: {
            cors: {
                origin: ['*'],
            },
        },
    });

    // panggil route
    server.route(routes);

    await server.start();
    console.log(`Server berjalan pada ${server.info.uri}`);
}

init();