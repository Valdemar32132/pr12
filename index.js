const express = require('express');
const app = express();
const port = 3000;

// ==========================================
// Middleware для обработки разных типов данных
// ==========================================
app.use(express.json());                          // Для JSON (Задания 5, 7, 9)
app.use(express.urlencoded({ extended: true }));  // Для форм (Задание 6)

// ==========================================
// ЗАДАНИЕ 1: Базовый сервер
// ==========================================
app.get('/', (req, res) => {
    res.send('Hello, Express!');
});

// ==========================================
// ЗАДАНИЕ 2: Маршрут с параметром пути
// ==========================================
app.get('/user/:id', (req, res) => {
    res.json({ id: req.params.id });
});

// ==========================================
// ЗАДАНИЕ 3: Маршрут с несколькими параметрами
// ==========================================
app.get('/book/:author/:title', (req, res) => {
    res.json({
        author: req.params.author,
        title: req.params.title
    });
});

// ==========================================
// ЗАДАНИЕ 4: Обработка query-параметров
// ==========================================
app.get('/search', (req, res) => {
    res.json({
        query: req.query.q,
        limit: req.query.limit
    });
});

// ==========================================
// ЗАДАНИЕ 5: Простой POST-маршрут (JSON)
// ==========================================
app.post('/echo', (req, res) => {
    res.json(req.body);
});

// ==========================================
// ЗАДАНИЕ 6: POST с формой (urlencoded)
// ==========================================
app.post('/form', (req, res) => {
    res.json({
        name: req.body.name,
        age: req.body.age
    });
});

// ==========================================
// ЗАДАНИЕ 7: Комбинированный маршрут (GET + POST)
// ==========================================
app.route('/data')
    .get((req, res) => {
        res.json({ method: 'GET' });
    })
    .post((req, res) => {
        res.json({
            method: 'POST',
            body: req.body
        });
    });

// ==========================================
// ЗАДАНИЕ 8: Маршрут с условной логикой (чёт/нечет)
// ==========================================
app.get('/check/:number', (req, res) => {
    const num = parseInt(req.params.number);

    if (num % 2 === 0) {
        res.json({ result: 'even' });
    } else {
        res.json({ result: 'odd' });
    }
});

// ==========================================
// ЗАДАНИЕ 9: Обработка нескольких типов данных
// ==========================================
app.post('/analyze', (req, res) => {
    const text = req.body.text || '';
    const numbers = req.body.numbers || [];

    const length = text.length;
    const sum = numbers.reduce((acc, curr) => acc + curr, 0);
    const average = numbers.length > 0 ? sum / numbers.length : 0;

    res.json({
        length: length,
        sum: sum,
        average: average
    });
});

// ==========================================
// ЗАДАНИЕ 10: Динамический маршрут с валидацией
// ==========================================
app.get('/calc/:operation/:a/:b', (req, res) => {
    const operation = req.params.operation;
    const a = parseFloat(req.params.a);
    const b = parseFloat(req.params.b);

    let result;

    switch (operation) {
        case 'add':
            result = a + b;
            break;
        case 'sub':
            result = a - b;
            break;
        case 'mul':
            result = a * b;
            break;
        case 'div':
            if (b === 0) {
                return res.json({ error: 'Division by zero' });
            }
            result = a / b;
            break;
        default:
            return res.json({ error: 'Unknown operation' });
    }

    res.json({ result: result });
});

// ==========================================
// Запуск сервера
// ==========================================
app.listen(port, () => {
    console.log(`Сервер запущен: http://localhost:${port}`);
    console.log('\nДоступные маршруты для проверки:');
    console.log('GET  /                          - Задание 1');
    console.log('GET  /user/:id                  - Задание 2');
    console.log('GET  /book/:author/:title       - Задание 3');
    console.log('GET  /search?q=...&limit=...    - Задание 4');
    console.log('POST /echo                      - Задание 5 (JSON)');
    console.log('POST /form                      - Задание 6 (form)');
    console.log('GET  /data                      - Задание 7');
    console.log('POST /data                      - Задание 7');
    console.log('GET  /check/:number             - Задание 8');
    console.log('POST /analyze                   - Задание 9 (JSON)');
    console.log('GET  /calc/:operation/:a/:b     - Задание 10');
});