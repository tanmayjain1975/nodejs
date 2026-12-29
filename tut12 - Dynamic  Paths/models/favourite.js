// Core Modules
const fs = require("fs");
const path = require("path");
const rootDir = require("../utils/pathUtil");

const favouriteDataPath = path.join(rootDir, "data", "favourite.json");

module.exports = class Favourite {

  static addToFavourite(homeId, callback) {
    Favourite.getFavourites((error, favourites) => {
      if (error) {
        return callback(error);
      }

      if (favourites.includes(homeId)) {
        callback(null);
      } else {
        favourites.push(homeId);
        fs.writeFile(favouriteDataPath, JSON.stringify(favourites), callback);
      }
    });
  }

  static getFavourites(callback) {
    fs.readFile(favouriteDataPath, (err, data) => {
      if (err) {
        return err.code === "ENOENT" ? callback(null, []) : callback(err);
      }

      if (!data.length) {
        return callback(null, []);
      }

      let favourites;
      try {
        favourites = JSON.parse(data);
      } catch (error) {
        return callback(error);
      }

      if (!Array.isArray(favourites)) {
        return callback(new Error("Favourite data must be a JSON array"));
      }
      callback(null, favourites);
    });
  }

  static deleteById(delHomeId, callback) {
    Favourite.getFavourites((error, homeIds) => {
      if (error) {
        return callback(error);
      }

      homeIds = homeIds.filter(homeId => delHomeId !== homeId);
      fs.writeFile(favouriteDataPath, JSON.stringify(homeIds),callback);
    })
  }
};