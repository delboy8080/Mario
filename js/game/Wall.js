import GameObject from "../engine/gameobject.js"
import Physics from "../engine/physics.js"
import VerticalTileRenderer from "../engine/VerticalTileRenderer.js"

class Wall extends GameObject
{
    constructor(x, y, w, h, img=null, tag="pipe")
    {
        super(x, y);
        this.addComponent(new Physics({x:0, y:0},{x:0, y:0},{x:0, y:0}));
        this.addComponent(new VerticalTileRenderer('black', w, h, img));
        this.tag = tag;
    }

}

export default Wall