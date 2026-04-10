const musicModel = require('../models/music.model');
const albumModel = require('../models/album.model');
const { uploadFile } = require('../services/storage.service');
const jwt = require('jsonwebtoken');

const GRADIENTS = [
      'linear-gradient(135deg, #1db954, #191414)',
      'linear-gradient(135deg, #e22134, #560d14)',
      'linear-gradient(135deg, #2e77d0, #0d2345)',
      'linear-gradient(135deg, #8b5cf6, #2d1b6b)',
      'linear-gradient(135deg, #f59e0b, #6b2d00)',
      'linear-gradient(135deg, #06b6d4, #0c3040)',
      'linear-gradient(135deg, #ec4899, #570126)',
      'linear-gradient(135deg, #f97316, #4a1000)',
      'linear-gradient(135deg, #10b981, #064e3b)',
      'linear-gradient(135deg, #6366f1, #1e1b4b)',
];
const randomGradient = () => GRADIENTS[Math.floor(Math.random() * GRADIENTS.length)];

async function createModel(req, res) {
      try {
            const { title } = req.body;
            const artist = req.artist.id; // Get artist from the decoded token instead of frontend payload
            const file = req.file;

            if (!file) {
                  return res.status(400).json({ message: 'No file uploaded' });
            }

            // ✅ Upload file
            const result = await uploadFile(file.buffer.toString('base64'), file.originalname);

            // ✅ Save to DB
            const newMusic = new musicModel({
                  title,
                  artist,
                  uri: result.url,
                  color: randomGradient(),
            });

            await newMusic.save();

            res.status(201).json({
                  message: 'Music created successfully',
                  music: newMusic
            });

      } catch (error) {
            console.error(error);
            res.status(500).json({
                  message: 'Error creating music',
                  error: error.message
            });
      }
}

async function createAlbum(req, res) {
      try {
            const { title, musicsIds } = req.body;
            const newAlbum = await albumModel.create({
                  title,
                  musics: musicsIds,
                  artist: req.artist.id
            });
            await newAlbum.save();
            res.status(201).json({
                  message: 'Album created successfully',
                  album: newAlbum
            });
      } catch (error) {
            console.error(error);
            res.status(500).json({
                  message: 'Error creating album',
                  error: error.message
            });
      }
}

async function getAllMusics(req, res) {
      try {
            const musics = await musicModel.find().skip(0).limit(10).populate('artist', 'username');
            res.status(200).json({
                  message: 'Musics retrieved successfully',
                  musics
            });
      } catch (error) {
            console.error(error);
            res.status(500).json({
                  message: 'Error retrieving musics',
                  error: error.message
            });
      }
}

async function getAllAlbums(req, res) {
      try {
            const albums = await albumModel.find().populate('artist', 'username').populate('musics');
            res.status(200).json({
                  message: 'Albums retrieved successfully',
                  albums
            });
      } catch (error) {
            console.error(error);
            res.status(500).json({
                  message: 'Error retrieving albums',
                  error: error.message
            });
      }
}

async function getAlbumById(req, res) {
      try {
            const album = await albumModel.findById(req.params.id).populate('artist', 'username').populate('musics');
            if (!album) {
                  return res.status(404).json({ message: 'Album not found' });
            }
            res.status(200).json({
                  message: 'Album retrieved successfully',
                  album
            });
      } catch (error) {
            console.error(error);
            res.status(500).json({
                  message: 'Error retrieving album',
                  error: error.message
            });
      }
}

async function searchMusic(req, res) {
      try {
            const query = req.query.q || '';
            const musics = await musicModel.find({
                  title: { $regex: query, $options: 'i' }
            }).populate('artist', 'username');
            
            res.status(200).json({
                  message: 'Search retrieved successfully',
                  musics
            });
      } catch (error) {
            console.error(error);
            res.status(500).json({
                  message: 'Error searching musics',
                  error: error.message
            });
      }
}

module.exports = {
      createModel,
      createAlbum,
      getAllMusics,
      getAllAlbums,
      getAlbumById,
      searchMusic
};

