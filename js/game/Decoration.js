import GameObject from "../engine/gameobject.js"
import Physics from "../engine/physics.js"
import Renderer from "../engine/renderer.js"

class Decoration extends GameObject
{
    constructor(x, y, w, h, img)
    {
        super(x, y);
        this.addComponent(new Physics({x:0, y:0},{x:0, y:0},{x:0, y:0}));
        this.addComponent(new Renderer('black', w, h, img));
        this.tag = "decoration";
    }

}

export default Decoration