import GameObject from "../engine/gameobject.js"
import Physics from "../engine/physics.js"
import HorizontalTileRenderer from "../engine/horizontalTileRenderer.js"

class Platform extends GameObject
{
    constructor(x, y, w, h, img=null, tag="platform")
    {
        super(x, y);
        this.addComponent(new Physics({x:0, y:0},{x:0, y:0},{x:0, y:0}));
        this.addComponent(new HorizontalTileRenderer('black', w, h, img));
        this.tag = tag;
    }

}

export default Platform