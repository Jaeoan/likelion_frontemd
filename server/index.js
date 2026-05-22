const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');

const app = express();
const PORT = 4000;
const SECRET_KEY = 'likelion-secret-key';

app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
app.use(express.json());

const testUser = {
  email: 'likelion',
  password: '1234',
  uuid: 'user-001',
  name: '멋쟁이사자',
  rank: 1,
};

app.post('/api/login', (req, res) => {
  const { email, password } = req.body;

  if (email !== testUser.email || password !== testUser.password) {
    return res.status(401).json({ message: '아이디 또는 비밀번호가 올바르지 않습니다.' });
  }

  const token = jwt.sign(
    { uuid: testUser.uuid, name: testUser.name, rank: testUser.rank, email: testUser.email },
    SECRET_KEY,
    { expiresIn: '1h' }
  );

  return res.status(200).json({ message: '로그인 성공', token: `Bearer ${token}` });
});

app.get('/api/profile', (req, res) => {
  const authorization = req.headers.authorization;

  if (!authorization) {
    return res.status(401).json({ message: 'Authorization 헤더가 없습니다.' });
  }

  const token = authorization.replace('Bearer ', '');

  try {
    const decoded = jwt.verify(token, SECRET_KEY);
    return res.status(200).json({
      uuid: decoded.uuid,
      name: decoded.name,
      rank: decoded.rank,
      email: decoded.email,
    });
  } catch (error) {
    return res.status(401).json({ message: '유효하지 않은 토큰입니다.' });
  }
});

app.listen(PORT, () => {
  console.log(`API 서버 실행 중: http://localhost:${PORT}`);
});
