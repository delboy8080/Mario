import GameObject from "../engine/gameobject.js"
import Physics from "../engine/physics.js"
import Renderer from "../engine/renderer.js"
import PowerUp from "./PowerUp.js"
import {Images} from "../engine/resources.js"
import {fireFlower} from "./Animations.js"
class PowerUpTile extends GameObject
{
    constructor(x, y, w, h, img, isCoin = true)
    {
        super(x, y);
        this.addComponent(new Physics({x:0, y:0},{x:0, y:0},{x:0, y:0}));
        this.addComponent(new Renderer('red', w, h, img));
        this.tag = "platform";
        this.uncovered = false;
        this.changeTime = 1;
        this.isCoin = isCoin;
    }

    update(deltaTime)
    {
        let player = this.getByTag("player")[0];
        let phy = this.getComponent(Physics);
        if(phy.isColliding(player.getComponent(Physics)) && !this.uncovered)
        {
            if(this.y < player.y)
            {
                if(!this.isCoin && !player.isSuper)
                {
                    let p = new PowerUp(this.x, this.y, 32,32,Images.PowerUpMushroom, "mushroom", null);
                    this.game.insertGameObject(p, 0);  
                    this.uncovered = true; 
                }
                else if(!this.isCoin)
                {
                    let p = new PowerUp(this.x, this.y, 32,32,null, "fireFlower", fireFlower);
                    this.game.insertGameObject(p, 0);  
                    this.uncovered = true; 
                }
                else if(this.isCoin)
                {
                    let p = new PowerUp(this.x, this.y, 32,32,Images.Coin, "coin", null);
                    this.game.insertGameObject(p, 0);  
                    this.uncovered = true; 
                }
                                
            }
        }
        if(this.uncovered)
        {
            this.changeTime -=deltaTime;
            if(this.changeTime <=0)
            {
                this.getComponent(Renderer).image = Images.EmptyTile;
            }
        }
        super.update(deltaTime);
    }
}

export default PowerUpTile