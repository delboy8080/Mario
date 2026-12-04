import GameObject from "../engine/gameobject.js"
import Physics from "../engine/physics.js"
import Renderer from "../engine/renderer.js"
import {Images} from "../engine/resources.js";
class Pipe extends GameObject
{
    constructor(x, y, w, h)
    {
        super(x, y);
        this.addComponent(new Physics({x:0, y:0},{x:0, y:0},{x:0, y:0}));
        this.addComponent(new Renderer('red', w, h, Images.PipeBottom));
        this.addComponent(new Renderer('red', w, 32, Images.PipeTop));
        this.tag = "pipe";
    }

}

export default Pipe