const { app } = require('@azure/functions');
const { CosmosClient } = require('@azure/cosmos');

const client = new CosmosClient(process.env.CosmosDBConnection);
const container = client.database('TodoDB').container('Items');

// POST /api/hideTodo  { id }  -> soft delete: the item stays in the database, flagged hidden.
app.http('hideTodo', {
    methods: ['POST'],
    authLevel: 'anonymous',
    handler: async (request) => {
        const { id } = await request.json();
        if (!id) return { status: 400, jsonBody: { error: 'id is required' } };

        const { resource: todo } = await container.item(id, id).read();
        if (!todo) return { status: 404, jsonBody: { error: 'Not found' } };

        todo.hidden = true;
        await container.item(id, id).replace(todo);
        return { jsonBody: todo };
    }
});
