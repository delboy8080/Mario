import GameObject from "../engine/gameobject.js"
import Physics from "../engine/physics.js"
import Renderer from "../engine/renderer.js"
import Animator from "../engine/animator.js"
import Animation from "../engine/animation.js"
import {fb} from "./Animations.js"
class Projectile extends GameObject
{
    constructor(x, y, w, h, img)
    {
        super(x, y);
        this.animator = new Animator();
        this.addComponent(new Physics({x:240, y:240},{x:0, y:0},{x:0, y:1129}));
        this.addComponent(this.animator);
        let anim = new Animation('white', w, h, fb, 16);
        this.animator.addAnimation("fire", anim);
        this.animator.setAnimation("fire");
        this.tag = "decoration";
    }

    update(deltaTime)
    {
        super.update(deltaTime);
    }
}

export default Projectile