const express = require('express');
const musicController = require('../controllers/music.controller');
const multer = require('multer');
const { authArtist, authUser } = require('../middlewares/auth.middleware');


const upload = multer({
      storage: multer.memoryStorage()
});


const router = express.Router();

router.post('/upload',authArtist, upload.single("music"), musicController.createModel);

router.post('/album',authArtist, musicController.createAlbum);

router.get('/musics',authUser, musicController.getAllMusics);

router.get('/albums',authUser, musicController.getAllAlbums);

router.get('/album/:id',authUser, musicController.getAlbumById);

router.get('/search', authUser, musicController.searchMusic);

module.exports = router;