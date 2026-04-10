const ImageKit = require('imagekit');

const imageKitclient = new ImageKit({
      publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
      privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
      urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT
});

async function uploadFile(fileString, originalname) {
      const result = await imageKitclient.upload({
            file: fileString,
            fileName: `spotify/${Date.now()}-${originalname}`,
            folder: "yt-complete-backend/music"
      });
      return result;
}

module.exports = {
      uploadFile
};
