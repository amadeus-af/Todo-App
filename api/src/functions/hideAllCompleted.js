const { app } = require('@azure/functions');
const { CosmosClient } = require('@azure/cosmos');

const client = new CosmosClient(process.env.CosmosDBConnection);
const container = client.database('TodoDB').container('Items');

// POST /api/hideAllCompleted -> soft delete: flags every completed item hidden, nothing is removed.
app.http('hideAllCompleted', {
    methods: ['POST'],
    authLevel: 'anonymous',
    handler: async () => {
        const { resources } = await container.items
            .query('SELECT * FROM c WHERE c.done = true AND (NOT IS_DEFINED(c.hidden) OR c.hidden = false)')
            .fetchAll();
        for (const todo of resources) {
            todo.hidden = true;
            await container.item(todo.id, todo.id).replace(todo);
        }
        return { jsonBody: { hidden: resources.length } };
    }
});
