import GameObject from "../engine/gameobject.js"
import Physics from "../engine/physics.js"
import Renderer from "../engine/renderer.js"

class Decoration extends GameObject
{
    constructor(x, y, w, h, img)
    {
        super(x, y);
        this.animator = new Animator();
        this.addComponent(new Physics({x:16, y:1},{x:0, y:0},{x:0, y:300}));
        this.addComponent(this.animator);

        this.tag = "decoration";
    }

    update(deltaTime)
    {

    }
}

export default Decoration