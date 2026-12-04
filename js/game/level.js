import Game from "../engine/game.js"
import Confiner from "../engine/confiner.js"
import {Images} from "../engine/resources.js"

import Player from "./Player.js"
import Platform from "./Platform.js"
import Decoration from "./Decoration.js"
import Pipe from "./Pipe.js"
import PowerUpTile from "./PowerUpTile.js"
import Goomba from "./Goomba.js"
import Flagpole from "./Flagpole.js"

import Checkpoint from "./checkpoint.js"
class Level extends Game
{
    constructor(canvasId)
    {
        super(canvasId);
        
        this.player = new Player(2500,-60, 32,32,Images.player);
        this.camera.target = this.player;
        this.camera.confiner = new Confiner(0, -(this.canvas.height), 6810, this.canvas.height+20);
        let ground = [
            new Platform(0,0,2200,32, Images.Tile),
            new Platform(2310,0,490,32, Images.Tile),
            new Platform(2940,0,2040,32, Images.Tile),
            new Platform(5110,0,1700,32, Images.Tile),

            new Platform(2556,-256,320,32, Images.Tile2),
            new Platform(3006,-256,128,32, Images.Tile2),
            
        ];
        this.addGameObject(new Checkpoint(2650,-512, 10, 512));
         let PowerUps = 
        [
            new PowerUpTile(284, -128, 32, 32, Images.PowerUpTile),
            new Platform(380,-128,32,32, Images.Tile2),
            new PowerUpTile(412, -128, 32, 32, Images.PowerUpTile, false),
            new Platform(444,-128, 32,32, Images.Tile2),
            new PowerUpTile(476, -128, 32, 32, Images.PowerUpTile),
            new Platform(508,-128,32,32, Images.Tile2),

            new Platform(2460,-128,32,32, Images.Tile2),
             new PowerUpTile(2492, -128, 32, 32, Images.PowerUpTile, false),
           
            new Platform(2524,-128,32,32, Images.Tile2),
            new PowerUpTile(3134, -256, 32, 32, Images.PowerUpTile),
            new PowerUpTile(3134, -128, 32, 32, Images.PowerUpTile),
            new Platform(3326, -128, 32, 32, Images.Tile2),
            new PowerUpTile(3358, -128, 32, 32, Images.Tile2),
           new PowerUpTile(3518, -128, 32, 32, Images.PowerUpTile),
           
           new PowerUpTile(3596, -128, 32, 32, Images.PowerUpTile),
            new PowerUpTile(3596, -256, 32, 32, Images.PowerUpTile, false),
           
           new PowerUpTile(3674, -128, 32, 32, Images.PowerUpTile),

            new Platform(3866,-128,32,32, Images.Tile2),
            
            new Platform(3958,-256,96,32, Images.Tile2),
            new Platform(4182,-256,32,32, Images.Tile2),
            new PowerUpTile(4214, -256, 32, 32, Images.PowerUpTile),
            new PowerUpTile(4246, -256, 32, 32, Images.PowerUpTile),
            new Platform(4278,-256,32,32, Images.Tile2),
           
           new Platform(4218,-128,64,32, Images.Tile2),
           
            new Platform(5668,-128,64,32, Images.Tile2),
            new PowerUpTile(5732, -128, 32, 32, Images.PowerUpTile),
            new Platform(5764,-128,32,32, Images.Tile2),
            
        ];

        let decorations = 
        [
            new Decoration(0, -51, 120, 51, Images.Hill2),
            new Decoration(184, -48, 96, 58, Images.Bush3),
            new Decoration(284, -40, 96, 40, Images.Hill1),
            new Decoration(520, -48, 64, 58, Images.Bush1),
            
            new Decoration(2320, -48, 64, 58, Images.Bush1),
             new Decoration(2950, -48, 80, 58, Images.Bush2),
             
            new Decoration(3164, -51, 120, 51, Images.Hill2),
            new Decoration(3544, -58, 96, 58, Images.Bush3),
            
            new Decoration(3640, -40, 96, 40, Images.Hill1),
            new Decoration(3876, -58, 64, 58, Images.Bush1),
            new Decoration(4458, -58, 80, 58, Images.Bush2),
             new Decoration(4656, -77, 180, 77, Images.Hill2),
             
            new Decoration(5400, -40, 96, 40, Images.Hill1),
            
            new Decoration(5618, -58, 64, 58, Images.Bush1),   
   

        ];

       
         let pipes = 
        [
            new Pipe(640, -60, 64, 64),
            new Pipe(1040, -96, 64, 96),
            new Pipe(1440, -128, 64, 128),
            new Pipe(1840, -128, 64, 128),
            
            new Pipe(5494, -60, 64, 64),
            
            new Pipe(6000, -60, 64, 64),
        ];

        let goombas = 
        [
            new Goomba(300, -32, 32, 32),
            new Goomba(1110, -32, 32, 32),
            new Goomba(1550, -32, 32, 32),
            new Goomba(1750, -32, 32, 32),
            
            new Goomba(5560, -32, 32, 32),
            new Goomba(5900, -32, 32, 32),

        ]
        
        for(let p of PowerUps)
        {
             this.addGameObject(p);
        }
        for(let p of pipes)
        {
             this.addGameObject(p);
        }
        for(let d of decorations)
        {
            this.addGameObject(d);
        }

        for(let g of ground)
        {
            this.addGameObject(g);
        }
        for(let g of goombas)
        {
             this.addGameObject(g);
        }
         this.createPyramid(4340 , 4, true, false);
        
        this.createPyramid(4528 , 4, false, false);
        
        this.createPyramid(4820 , 5, true, true);
        
        this.createPyramid(5110 , 4, false, false);
        
        this.createPyramid(6064 , 9, true, true);
        let p = new Platform(6634, -32, 32, 32, Images.HardBlock, "pipe");
        this.addGameObject(p);
        let fp = new Flagpole(6634, -352, 32, 320, Images.Flagpole);
        this.addGameObject(fp);
        let flag = new Decoration(6618, -64, 32, 32, Images.Flag);
        this.addGameObject(flag);
        this.addGameObject(this.player);
        fp.setFlag(flag);
    }

    createPyramid(startX, height, isLeft, cutTop=false)
    {
        if(isLeft)
        {
            for(let i = 0; i < height; i++)
            {
                if(!cutTop || (cutTop && i!=height-1))
                {
                    let p = new Platform(startX+(i*32), (i+1)*-32, (height-i)*32, 32, Images.HardBlock, "pipe");
                    this.addGameObject(p);
                }
            }
        }
        else
        {
              for(let i = 0; i < height; i++)
            {
                if(!cutTop || (cutTop && i!=height-1))
                {
                    let p = new Platform(startX, (i+1)*-32, (height-i)*32, 32, Images.HardBlock, "pipe");
                    this.addGameObject(p);
                }
            }
        }

    }
}

export default Level