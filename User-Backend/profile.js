// User Profile
const fs = require('fs');
const path = require('path')
const multer = require('multer');



function profile(app, port) {
    const storage = multer.diskStorage({
        destination: path.join(__dirname, 'uploads'),
        filename: function (req, file, cb) {
            cb(null, Date.now() + path.extname(file.originalname));
        }
    });
    const upload = multer({
        storage,
        limits: { fileSize: 2 * 1024 * 1024 },
        fileFilter: (req, file, cb) => cb(null, file.mimetype.startsWith('image/'))
    });

    const profilePath = path.join(__dirname, 'JSON/profile.json');

    app.post('/profile', upload.single('profile'), function (req, res) {
        if (!req.file) {
            return res.status(400).send('Profile image is required');
        }

        const profile = {
            name: req.file.originalname,
            url: `http://localhost:${port}/uploads/${req.file.filename}`
        };

        fs.readFile(profilePath, 'utf-8', function (err, data) {
            const profiles = err ? [] : JSON.parse(data);
            profiles.push(profile);

            fs.writeFile(profilePath, JSON.stringify(profiles, null, 2), function (err) {
                if (err) return res.status(500).send('File writing failed');
                res.status(200).json(profiles);
            });
        });
    })


    app.get('/profile', function (req, res) {
        fs.readFile(profilePath, 'utf-8', function (err, data) {
            if (err) return res.status(500).send('File reading failed');
            res.status(200).json(JSON.parse(data))
        });
    })
}
module.exports = {profile}