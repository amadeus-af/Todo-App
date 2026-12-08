const { app } = require('@azure/functions');
const { CosmosClient } = require('@azure/cosmos');
const { randomUUID } = require('crypto');

const client = new CosmosClient(process.env.CosmosDBConnection);
const container = client.database('TodoDB').container('Items');

app.http('addTodo', {
    methods: ['POST'],
    authLevel: 'anonymous',
    handler: async (request) => {
        const body = await request.json();
        const item = { id: randomUUID(), title: body.title, done: false };
        await container.items.create(item);
        return { status: 201, jsonBody: item };
    }
});