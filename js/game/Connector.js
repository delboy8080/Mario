import GameObject from "../engine/gameobject.js"
import Physics from "../engine/physics.js"
import Renderer from "../engine/renderer.js"

class Connector extends GameObject
{
    constructor(x, y, w, h, img, location)
    {
        super(x, y);
        this.addComponent(new Physics({x:0, y:0},{x:0, y:0},{x:0, y:0}));
        this.addComponent(new Renderer('black', w, h, img));
        this.location=location;
        this.tag = "pipe";
    }

}

export default Connector