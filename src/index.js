import { Hono } from 'hono';
import { cors } from 'hono/cors';

const app = new Hono();

app.use(cors());

app.get('/api/post/:id/comments', async (c) => {
	const { id } = c.req.param();
	const { results } = await c.env.DB.prepare(
		`SELECT * FROM comments WHERE slug = ?`
	).bind(id).all();
	return c.json(results);
});
app.post('/api/post/:id/comments', async (c) => {
	const { id } = c.req.param();
	const { author, body } = await c.req.json();
	if (!author || !body) {
		return c.json({ error: 'Missing author or body' }, 400);
	}
	const { success } = await c.env.DB.prepare(
		`INSERT INTO comments (author, body, slug) VALUES (?, ?, ?)`
	).bind(author, body, id).run();
	const { results } = await c.env.DB.prepare(
		`SELECT * FROM comments WHERE slug = ?`
	).bind(id).all();
	return c.json(results, 201);
});


export default app;