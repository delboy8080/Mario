import GameObject from "../engine/gameobject.js"
import Physics from "../engine/physics.js"
import Renderer from "../engine/renderer.js"

class Checkpoint extends GameObject
{
    constructor(x, y, w, h)
    {
        super(x, y);
        this.addComponent(new Physics({x:0, y:0},{x:0, y:0},{x:0, y:0}));
        this.addComponent(new Renderer('red',w,h));
        this.tag = "checkpoint";
    }
    draw(ctx)
    {
       
    }

}

export default Checkpoint