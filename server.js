const express = require('express');
const fs = require('fs').promises;

const app = express();
const PORT = 3000;

app.use(express.json());

const studentData = {
    id: 1,
    name: 'Jenny Nguyen'
};

// simulateDelay helper function
function simulateDelay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// callback
app.get('/callback', (req, res) => {
    console.log('first');
    setTimeout(() => {
        console.log('second');
        res.json({
            message: 'Data fetched using callback',
            data: studentData
        });
    }, 1000);
    console.log('third');
});

// promise
app.get('/promise', (req, res) => {
    const promise = new Promise((resolve) => {
        setTimeout(() => {
            resolve(studentData);
        }, 1000);
    });

    promise
    .then(data => {
        res.json({
            message: 'Data fetched using Promise',
            data: data
        });
    })
    .catch(error => {
        res.status(500).json({
            error: 'Promise failed'
        });
    });
});

// async/await
app.get('/async', async (req, res) => {
    try {
        const data = await new Promise((resolve) => {
            setTimeout(() => {
                resolve(studentData);
            }, 1000);
        });
        
        res.json({
            message: 'Data fetched using async/await',
            data: data
        });
    } catch (error) {
        res.status(500).json({
            error: 'Async operation failed'
        });
    }
});

// file reading
app.get('/file', async (req, res) => {
    try {
        const data = await fs.readFile(__filename, 'utf8');
        res.json({
            message: 'File read successfully',
            content: data.substring(0, 200) + '...'
        });
    } catch (error) {
        res.status(500).json({
            error: 'File read failed'
        });
    }
});

// chain
app.get('/chain', async (req, res) => {
    try {
        await simulateDelay(1000);
        await simulateDelay(1000);
        await simulateDelay(1000);
        
        res.json({
            steps: [
                "Login complete",
                "Fetched user data",
                "Rendered UI"
            ]
        });
    } catch (error) {
        res.status(500).json({
            error: 'Chain operation failed'
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});