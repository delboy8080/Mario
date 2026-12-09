import GameObject from "../engine/gameobject.js"
import Physics from "../engine/physics.js"
import Renderer from "../engine/renderer.js"
import Input from "../engine/input.js"
import Animator from "../engine/Animator.js"
import Animation from "../engine/Animation.js"
import Projectile from "./Projectile.js"

import {mario_walk, mario_idle, mario_jump} from "./Animations.js"
class Player extends GameObject
{
    constructor(x,y,w,h, img)
    {
        super(x, y);
        this.addComponent(new Physics({x:0, y:0},{x:0, y:0},{x:0, y:300}));
        this.addComponent(new Input());
        this.animator = new Animator('brown', w,h,null);
         this.addComponent(this.animator);
        this.lastSpot = {x:x, y:y};
        this.animator.addAnimation("walk", new Animation('yellow', w,h, mario_walk, 9));
        this.animator.addAnimation("idle", new Animation('yellow', w,h, mario_idle, 1));
        this.animator.addAnimation("jump", new Animation('yellow', w,h, mario_jump, 1));
        this.speed = 100;
        this.isOnPlatform = false;
        this.jumpForce = 300;
        this.tag="player";
        this.hasFirePower = false;
        this.score=0;
        this.isInvincible = false;
        this.invincibleCount = 0;
        this.invincibleTime = 2;
        this.show = true;
        this.lives = 3;
        this.coins = 0;
        this.time = 400;
        this.fireCoolDown = 0.5;
        this.fireCount = 0;

    }
    update(deltaTime)
    {
        this.time-=deltaTime;
        let input = this.getComponent(Input);
        let phy = this.getComponent(Physics);
        
        if(input.isKeyDown("ArrowLeft"))
        {
            this.direction = -1;
            phy.velocity.x = -this.speed;
            this.animator.setAnimation("walk");
        }
        else if(input.isKeyDown("ArrowRight"))
        {
            this.direction = 1;
            phy.velocity.x = this.speed;
            this.animator.setAnimation("walk");
        }
        else
        {
            this.animator.setAnimation("idle");
            phy.velocity.x = 0;
        }
       
        if(this.hasFirePower && input.isKeyDown("Space"))
        {
             this.fire();
        }
        this.collidePlatforms();
        this.collidePipes();
        this.collidePowerUps();
        this.collideCheckpoint();
        this.collideCoins();
        if(this.isInvincible)
        {
            this.invincibleCount += deltaTime;
            if(this.invincibleCount >= this.invincibleTime)
            {
                this.isInvincible = false;
                if(!this.show)
                {
                    this.show = true;
                    this.animator.hideFrame(false);
                }
            }
            this.show = !this.show;
            this.animator.hideFrame(this.show);
            
        }


        if(this.isOnPlatform && input.isKeyDown('ArrowUp'))
        {
            this.animator.setAnimation("jump");
            this.startJump();
        }
         if(this.isJumping)
        {
            this.animator.setAnimation("jump");
            this.updateJump(deltaTime);
        }
        super.update(deltaTime);
        if(this.y > 400)
        {
            this.lives--;
            this.respawn();
        }
       this.fireCount -=deltaTime;
    }
    fire()
    {   if(this.fireCount < 0)
        {
            let rend = this.getComponent(Renderer);
            this.fireCount = this.fireCoolDown;

            let proj ;
            if(this.direction == 1)
                proj = new Projectile(this.x + 8,this.y + 8, 16,16, this.direction);
            else
                proj = new Projectile(this.x + 4,this.y + 8, 16,16, this.direction);
            this.game.addGameObject(proj);
        }

    }
    respawn()
    {
        this.x = this.lastSpot.x;
        this.y = this.lastSpot.y;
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
                      this.isJumping = false;
                 }
                 else if(phy.AABBCollision(p.getComponent(Physics)) == "bottom")
                 {
                    phy.velocity.y *= -1;
                    this.y = p.y + p.getComponent(Renderer).height;
                 }
                                   
                 
                this.isOnPlatform = true;
            }
        }
    }
    addScore(score)
    {
        this.score+=score;
    }
    addCoin()
    {
        this.score +=100;
        this.coins++;
    }
    collidePipes()
    {
        let phy = this.getComponent(Physics);
        let input = this.getComponent(Input);
        let platforms = this.getByTag("pipe");
        for(let p of platforms)
        {
            if(phy.isColliding(p.getComponent(Physics)))
            {
              
              //     console.log(this.y +" - " + p.y);
                if(this.y + (this.getComponent(Renderer).height-5) < p.y)
                 {
                      phy.velocity.y = 0;
                      phy.acceleration.y = 0;
                      this.y = p.y - this.getComponent(Animator).height;
                      this.isJumping = false;
                      if(p.location!=null && input.isKeyDown("ArrowDown"))
                      {
                        this.x = p.location.x;
                        this.y = p.location.y;
                        
                      }
                    
                 }
                 else 
                 {
                    phy.velocity.x = 0;
                    if(this.x < p.x)
                    {
                        this.x--;
                    }
                    else
                    {
                        this.x++;
                    }
                  
                 }
                this.isOnPlatform = true;
            }
        }
    }
  collideCheckpoint()
    {
         let phy = this.getComponent(Physics);
        let cps = this.getByTag("checkpoint");
        for(let p of cps)
        {
            if(phy.isColliding(p.getComponent(Physics)))
            {
                console.log("Hit CP");
                this.lastSpot = {x:p.x, y:-90}
            }
        }
    }
    collideCoins()
    {
         let phy = this.getComponent(Physics);
        let platforms = this.getByTag("coin");
        for(let p of platforms)
        {
            if(phy.isColliding(p.getComponent(Physics)))
            {
              this.score += 200;
              this.game.removeGameObject(p);
              this.coins++;

            }
        }
    }
    collidePowerUps()
    {
         let phy = this.getComponent(Physics);
        let platforms = this.getByTag("powerUp");
        for(let p of platforms)
        {
            if(phy.isColliding(p.getComponent(Physics)))
            {
              if(p.type == "mushroom")
              {
                if(!this.isSuper)
                {
                    let rend = this.getComponent(Renderer);
                    rend.width *=1.5;
                    rend.height *=1.5;
                    this.speed *=1.5;
                    this.score+=1000;
                    this.isSuper = true; 
                }
              }
              else if(p.type == "fireFlower")
              {
                    this.score+=1000;
                    this.hasFirePower = true;
              }
              this.game.removeGameObject(p);

            }
        }
    }

    dieGoomba()
    {
        if(this.isSuper||this.hasFirePower)
        {
            let rend = this.getComponent(Renderer);
            rend.width /=1.5;
            rend.height /=1.5;
            this.speed /=1.5;
            this.isSuper = false;
            this.isInvincible = true;
            this.hasFirePower = false;
        }
        else
        {
            this.lives--;
            this.respawn();
        }
    }
    startJump()
    {
        if(this.isOnPlatform)
        {
            this.isJumping=true;
            this.jumpTimer = this.jumpTime;
            this.getComponent(Physics).velocity.y = -this.jumpForce;
            this.isOnPlatform = false;
            console.log("jump");
        }
    }
    updateJump(deltaTime)
    {
        this.jumpTimer -= deltaTime;
        if (this.jumpTimer <= 0 ||
                this.getComponent(Physics).velocity.y > 0) {
          this.isJumping = false;
        }
    }

}

export default Player