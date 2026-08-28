const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// الرد الفوري على أي طلب تأتي به اللعبة لتتخطى خطأ الاتصال
app.all('*', (req, res) => {
    res.json({
        code: 200,
        msg: "success",
        data: {
            serverTime: Math.floor(Date.now() / 1000)
        }
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
