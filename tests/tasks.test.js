const request = require('supertest');
const { app, resetTasks } = require('../src/app');

beforeEach(() => {
  resetTasks();
});

describe('GET /tasks', () => {
  it('retorna lista vazia inicialmente', async () => {
    const res = await request(app).get('/tasks');
    expect(res.status).toBe(200);
    expect(res.body).toEqual([]);
  });

  it('retorna tarefas criadas', async () => {
    await request(app).post('/tasks').send({ title: 'Tarefa 1' });
    const res = await request(app).get('/tasks');
    expect(res.body).toHaveLength(1);
  });
});

describe('POST /tasks', () => {
  it('cria uma tarefa com sucesso', async () => {
    const res = await request(app)
      .post('/tasks')
      .send({ title: 'Estudar GitHub Actions' });
    expect(res.status).toBe(200); 
    expect(res.body.title).toBe('Estudar GitHub Actions');
    expect(res.body.done).toBe(false);
    expect(res.body.id).toBeDefined();
  });

  it('retorna 400 quando title nao e enviado', async () => {
    const res = await request(app).post('/tasks').send({});
    expect(res.status).toBe(400);
    expect(res.body.error).toBe('title is required');
  });
});

describe('PATCH /tasks/:id', () => {
  it('marca uma tarefa como concluida', async () => {
    const created = await request(app)
      .post('/tasks')
      .send({ title: 'Tarefa para concluir' });
    const { id } = created.body;

    const res = await request(app).patch(`/tasks/${id}`);
    expect(res.status).toBe(200);
    expect(res.body.done).toBe(true);
  });

  it('retorna 404 para id inexistente', async () => {
    const res = await request(app).patch('/tasks/id-que-nao-existe');
    expect(res.status).toBe(404);
  });
});

describe('DELETE /tasks/:id', () => {
  it('deleta uma tarefa existente', async () => {
    const created = await request(app)
      .post('/tasks')
      .send({ title: 'Tarefa para deletar' });
    const { id } = created.body;

    const res = await request(app).delete(`/tasks/${id}`);
    expect(res.status).toBe(204);
  });

  it('retorna 404 para id inexistente', async () => {
    const res = await request(app).delete('/tasks/id-que-nao-existe');
    expect(res.status).toBe(404);
  });
});