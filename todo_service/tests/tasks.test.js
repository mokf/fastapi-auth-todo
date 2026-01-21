const request = require('supertest');
const axios = require('axios');
const { app, sequelize } = require('../index');

jest.mock('axios');

describe('Todo Service API', () => {

  beforeAll(async () => {
    process.env.NODE_ENV = 'test';
    await sequelize.sync({ force: true });
  });

  afterAll(async () => {
    await sequelize.close();
  });

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should create a new task', async () => {
    axios.get.mockResolvedValue({
      data: { id: 1, email: 'test@user.com' }
    });

    const res = await request(app)
      .post('/tasks')
      .set('Authorization', 'Bearer fake_token')
      .send({
        title: 'Test Node Task',
        description: 'Jest works!'
      });

    expect(res.statusCode).toEqual(200);
    expect(res.body.title).toEqual('Test Node Task');
    expect(res.body.user_id).toEqual(1);
  });

  it('should return 401 if no token provided', async () => {
    const res = await request(app)
      .post('/tasks')
      .send({ title: 'No Auth' });

    expect(res.statusCode).toEqual(401);
  });
});