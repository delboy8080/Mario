import GameObject from "../engine/gameobject.js"
import Physics from "../engine/physics.js"
import Renderer from "../engine/renderer.js"
import Animator from "../engine/Animator.js"
import Animation from "../engine/Animation.js"

class PowerUp extends GameObject
{
    constructor(x, y, w, h, img, type, imgs, isCoin)
    {
        super(x, y);
        this.startY = y;
        if(type!="coin")
        {
            this.addComponent(new Physics({x:0, y:-32},{x:0, y:0},{x:0, y:0}));
           
             if(img !=null)
            {
                this.addComponent(new Renderer('red', w, h, img));
            }
            else
            {
            this.animator = new Animator('red', w, h);
            this.addComponent(this.animator);
            this.animator.addAnimation("anim", new Animation('red', w, h, imgs, 12));
            this.animator.setAnimation("anim");
            
        }
        }
        else
        {
            this.addComponent(new Physics({x:0, y:-256},{x:0, y:0},{x:0, y:0}));
            this.addComponent(new Renderer('red', 24, 24, img));
            this.x = this.x + 4;
            this.y = this.y - 4;
            

        }
       
      
        this.tag = "powerUp";
        this.type = type;
        this.timePassed = 0;
        this.flipped= false;
        
    }
    update(deltaTime)
    {
        if(this.type!= "coin")
        {
            this.timePassed +=deltaTime;
            if(this.timePassed >= 1)
            {
                this.getComponent(Physics).velocity.y =0;
            }
        }
        else
        {
            this.timePassed +=deltaTime;
            console.log(this.y + " " + this.startY + " "+ (this.y >= this.startY));
            if( this.timePassed > 0.25)
            {
                this.getComponent(Physics).velocity.y = 256;
            }
            if(this.timePassed > 0.25 && this.y >= this.startY)
            {
                let player = this.getByTag("player")[0];
                player.addCoin();
                this.game.removeGameObject(this);
            }
        }
        super.update(deltaTime);
    }

}

export default PowerUp