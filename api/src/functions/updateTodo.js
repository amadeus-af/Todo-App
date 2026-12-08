const { app } = require('@azure/functions');
const { CosmosClient } = require('@azure/cosmos');

const client = new CosmosClient(process.env.CosmosDBConnection);
const container = client.database('TodoDB').container('Items');

// POST /api/updateTodo  { id, done }
app.http('updateTodo', {
    methods: ['POST'],
    authLevel: 'anonymous',
    handler: async (request) => {
        const { id, done } = await request.json();
        if (!id || typeof done !== 'boolean') {
            return { status: 400, jsonBody: { error: 'id and boolean done are required' } };
        }

        const { resource: todo } = await container.item(id, id).read();
        if (!todo) return { status: 404, jsonBody: { error: 'Not found' } };

        todo.done = done;
        await container.item(id, id).replace(todo);
        return { jsonBody: todo };
    }
});
