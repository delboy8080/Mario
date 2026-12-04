// Create an Images object to hold the Image instances for the player and the enemy.
const Images = {
  player: new Image(), // The Image instance for the player.
  enemy: new Image(),
  collectible: new Image(),// The Image instance for the enemy.
  projectile1: new Image(),
  Tile: new Image(), 
  Tile2: new Image(),
  Hill2: new Image(),
  Hill1: new Image(),
  Cloud1: new Image(),
  Cloud2: new Image(),
  Cloud3:new Image(),
  Bush1:new Image(),
  Bush2:new Image(),
  Bush3: new Image(),
  PipeTop: new Image(),
  PipeBottom: new Image(),
  PipeConnector: new Image(),
  PowerUpTile: new Image(),
  PowerUpMushroom: new Image(),
  PowerUpFlower: new Image(),
  EmptyTile: new Image(),
  HardBlock: new Image(),
  
  Flagpole: new Image(),
  Flag: new Image(),
  Coin: new Image(),
  Castle: new Image(),
  undergroundWall: new Image(),
  undergroundFloor: new Image(),
};

const RunImages = 
        [
            new Image(), // The Image instance for the player.
            new Image(),
            new Image(),// The Image instance for the enemy.
            new Image(),
        ];

// Create an AudioFiles object to hold the file paths of the audio resources.
const AudioFiles = {

};

// Set the source of the player image.
Images.player.src = './resources/images/Mario Game Assets/Mario_Small_Idle.png'; // Update the image path
Images.Tile.src = './resources/images/Mario Game Assets/GroundBlock.png'
Images.Hill2.src = './resources/images/Mario Game Assets/Hill2.png'
Images.Hill1.src = './resources/images/Mario Game Assets/Hill1.png'
Images.Cloud1.src = './resources/images/Mario Game Assets/Cloud1.png'
Images.Cloud2.src = './resources/images/Mario Game Assets/Cloud2.png'
Images.Cloud3.src = './resources/images/Mario Game Assets/Cloud3.png'
Images.Bush1.src = './resources/images/Mario Game Assets/Bush1.png'
Images.Bush2.src = './resources/images/Mario Game Assets/Bush2.png'
Images.Bush3.src = './resources/images/Mario Game Assets/Bush3.png'
Images.PipeTop.src = './resources/images/Mario Game Assets/PipeTop.png'
Images.PipeBottom.src = './resources/images/Mario Game Assets/PipeBottom.png'
Images.PowerUpTile.src = './resources/images/Mario Game Assets/MysteryBlock.png'
Images.Tile2.src = './resources/images/Mario Game Assets/Brick.png'
Images.PowerUpMushroom.src = './resources/images/Mario Game Assets/MagicMushroom.png'

Images.PowerUpFlower.src = './resources/images/Mario Game Assets/Brick.png'
Images.EmptyTile.src = './resources/images/Mario Game Assets/EmptyBlock.png'
Images.HardBlock.src = './resources/images/Mario Game Assets/HArdBlock.png'
Images.Flagpole.src = './resources/images/Mario Game Assets/FlagPole.png'
Images.Flag.src = './resources/images/Mario Game Assets/Flag.png'
Images.Coin.src = './resources/images/Mario Game Assets/Coin.png'
Images.Castle.src = './resources/images/Mario Game Assets/Castle.png'
Images.undergroundWall.src = './resources/images/Mario Game Assets/UndergroundBrick.png'
Images.undergroundFloor.src = './resources/images/Mario Game Assets/UndergroundBlock.png'
Images.PipeConnector.src =  './resources/images/Mario Game Assets/PipeConnection.png'
// Export the Images and AudioFiles objects so they can be imported and used in other modules.
export { Images, AudioFiles, RunImages };
