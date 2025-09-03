// Dummy storage service (no ImageKit)
module.exports = {
  upload: async () => {
    return { url: "https://via.placeholder.com/300" }; // always return dummy image
  }
};

async function uploadFile(file, fileName) {
    const result = await imagekit.upload({
        file: file, // required
        fileName: fileName, // required
    })

    return result; // Return the URL of the uploaded file
}

module.exports = {
    uploadFile
}