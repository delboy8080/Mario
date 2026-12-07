import GameObject from "../engine/gameobject.js"
import Physics from "../engine/physics.js"
import Renderer from "../engine/renderer.js"
import {Images} from "../engine/resources.js";
import Animator from "../engine/Animator.js";
import Animation from "../engine/Animation.js";
import {goombaWalk,goombaDead} from "./Animations.js"

class Goomba extends GameObject
{
    constructor(x, y, w, h)
    {
        super(x, y);
        this.addComponent(new Physics({x:50, y:0},{x:0, y:0},{x:0, y:300}));
        this.animator = new Animator('red', w, h);
        this.addComponent(this.animator);
        this.animator.addAnimation("walk", new Animation('brown',w ,h, goombaWalk, 6));
        this.animator.addAnimation("dead", new Animation('brown',w ,h, goombaDead, 10));
        this.animator.setAnimation("walk");
        this.isDead = false;
        this.deadCount = 0;
        this.tag = "goomba";
        this.handled = false;
    }

    update (deltaTime)
    {
        let phy = this.getComponent(Physics);
        if(this.x < 250)
        {
            phy.velocity.x *=-1;
        }
        this.collidePipes();
        this.checkPlayerCollision();
        this.collidePlatforms();
        if(this.isDead)
        {
            this.deadCount +=deltaTime;
            if(this.deadCount >=2)
            {
                this.game.removeGameObject(this);
            }
        }
        if(this.y > 10)
        {
            this.game.removeGameObject(this);
        }
        super.update(deltaTime);
    }
    checkPlayerCollision()
    {
        let coll = false;
         let phy = this.getComponent(Physics);
         let plyr = this.getByTag("player")[0];
         if(!this.isDead && phy.isColliding(plyr.getComponent(Physics)))
         {
            if(plyr.y + plyr.getComponent(Animator).height < this.y+this.getComponent(Renderer).height/2)
            {
                this.isDead = true;
                 phy.velocity.x = 0;
                this.animator.setAnimation("dead");
                plyr.startJump();
                plyr.addScore(100);
                this.handled = true;
         

            }
            else if(!this.handled)
            {
                plyr.dieGoomba();
                this.handled = true;
            }
            coll = true;
         }
         if(!coll)
         {
            this.handled = false;
         }
    }
     collidePlatforms()
    {
         let phy = this.getComponent(Physics);
        let platforms = this.getByTag("platform");
        for(let p of platforms)
        {
            if(phy.isColliding(p.getComponent(Physics)))
            {
              
                  if(phy.AABBCollision(p.getComponent(Physics)) == "top")
                 {
                      phy.velocity.y = 0;
                      phy.acceleration.y = 0;
                     this.y = p.y - this.getComponent(Animator).height;
                    
                 }
                 
                                   
                 
                this.isOnPlatform = true;
            }
        }
    }
    collidePipes()
    {
        let phy = this.getComponent(Physics);
        let platforms = this.getByTag("pipe");
        for(let p of platforms)
        {
            if(phy.isColliding(p.getComponent(Physics)))
            {
              
                phy.velocity.x *=-1;
            }
        }
    }
}

export default Goomba