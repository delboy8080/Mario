import GameObject from "../engine/gameobject.js"
import Physics from "../engine/physics.js"
import Renderer from "../engine/renderer.js"
import Animator from "../engine/animator.js"
import Animation from "../engine/animation.js"
import {fb} from "./Animations.js"
class Projectile extends GameObject
{
    constructor(x, y, w, h, direction)
    {
        super(x, y);
        this.animator = new Animator('',w,h,null);
        this.addComponent(new Physics({x:240*direction*2, y:240*2},{x:0, y:0},{x:0, y:1580}));
        this.addComponent(this.animator);
        let anim = new Animation('white', w, h, fb, 16);
        this.animator.addAnimation("fire", anim);
        this.animator.setAnimation("fire");
        this.tag = "decoration";
    }

    update(deltaTime)
    {
        this.collidePlatforms();
        this.collideGoomba();
        this.collidePipes();
        if(this.x > this.game.camera.x + this.game.canvas.width||
            this.x + this.animator.width < this.game.camera.x)
        {
             this.game.removeGameObject(this);
        }
       super.update(deltaTime);
      
    }

     collidePlatforms()
    {
        let phy = this.getComponent(Physics);
        let platforms = this.getByTag("platform");
        for(let p of platforms)
        {
            if(phy.isColliding(p.getComponent(Physics)))
            {
                 phy.velocity.y =-180*2;

 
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
              
                this.game.removeGameObject(this);
            }
        }
    }
     collideGoomba()
    {
        let phy = this.getComponent(Physics);
        let goombas = this.getByTag("goomba");
        for(let g of goombas)
        {
            if(!g.isDead && phy.isColliding(g.getComponent(Physics)))
            {
                g.die();
                this.game.removeGameObject(this);
                
            }
        }
    }
}

export default Projectile