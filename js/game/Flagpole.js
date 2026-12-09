import GameObject from "../engine/gameobject.js"
import Physics from "../engine/physics.js"
import Renderer from "../engine/renderer.js"
import {Images} from "../engine/resources.js";
class Flagpole extends GameObject
{

    constructor(x, y, w, h, img)
    {
        super(x, y);
        this.addComponent(new Physics({x:0, y:0},{x:0, y:0},{x:0, y:0}));
        this.addComponent(new Renderer('red', w, h, img));
        this.tag = "flagpole";
        this.flag = null;
        this.raiseFlag = false;
    }
    setFlag(flag)
    {
        this.flag = flag;
    }

    update(deltaTime)
    {
        let phy = this.getComponent(Physics);
        if(this.raiseFlag)
        {
            if(this.flag.y <= -320)
            {
                this.flag.getComponent(Physics).velocity.y= 0;
            }
        }
        let plyr = this.getByTag("player")[0];
        if(!this.raiseFlag && phy.isColliding(plyr.getComponent(Physics)))
        {
            
            this.raiseFlag=true;
            this.flag.getComponent(Physics).velocity.y = -138;
        }
        super.update(deltaTime);
    }
}

export default Flagpole