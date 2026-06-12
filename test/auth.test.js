const bcrypt = require('bcryptjs');

jest.mock('../src/models/user', () => ({
  findByEmail: jest.fn()
}));

const { findByEmail } = require('../src/models/user');
const { login } = require('../src/controllers/authController');

function mockRes() {
  const res = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  return res;
}

describe('Auth Controller - login', () => {
  beforeEach(() => jest.clearAllMocks());

  test('returns token and user on valid credentials', async () => {
    const hashed = bcrypt.hashSync('senha123', 10);
    findByEmail.mockResolvedValue({ id: 1, name: 'Admin', email: 'admin@exemplo.com', password: hashed });

    const req = { body: { email: 'admin@exemplo.com', password: 'senha123' } };
    const res = mockRes();

    await login(req, res);

    expect(res.json).toHaveBeenCalled();
    const payload = res.json.mock.calls[0][0];
    expect(payload).toHaveProperty('token');
    expect(payload).toHaveProperty('user');
    expect(payload.user.email).toBe('admin@exemplo.com');
  });

  test('returns 400 when missing fields', async () => {
    const req = { body: {} };
    const res = mockRes();

    await login(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({ error: 'Email e senha são obrigatórios' });
  });

  test('returns 401 on wrong password', async () => {
    const hashed = bcrypt.hashSync('senha123', 10);
    findByEmail.mockResolvedValue({ id: 1, name: 'Admin', email: 'admin@exemplo.com', password: hashed });

    const req = { body: { email: 'admin@exemplo.com', password: 'wrong' } };
    const res = mockRes();

    await login(req, res);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenCalledWith({ error: 'Credenciais inválidas' });
  });

  test('returns 401 when user not found', async () => {
    findByEmail.mockResolvedValue(undefined);

    const req = { body: { email: 'noone@exemplo.com', password: 'senha123' } };
    const res = mockRes();

    await login(req, res);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenCalledWith({ error: 'Credenciais inválidas' });
  });
});
