const { app } = require('@azure/functions');
const { CosmosClient } = require('@azure/cosmos');

const client = new CosmosClient(process.env.CosmosDBConnection);
const container = client.database('TodoDB').container('Items');

app.http('getTodos', {
    methods: ['GET'],
    authLevel: 'anonymous',
    handler: async () => {
        const { resources } = await container.items.readAll().fetchAll();
        return { jsonBody: resources };
    }
});