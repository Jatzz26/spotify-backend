const mongoose = require('mongoose');

const musicSchema = new mongoose.Schema({
      uri: { type: String, required: true },
      title: { type: String, required: true },
      artist: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
      color: { type: String, default: 'linear-gradient(135deg, #1db954, #191414)' },
});

const Music = mongoose.model('Music', musicSchema);
module.exports = Music;