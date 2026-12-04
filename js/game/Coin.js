import GameObject from "../engine/gameobject.js"
import Physics from "../engine/physics.js"
import Renderer from "../engine/renderer.js"
import Animator from "../engine/Animator.js"
import Animation from "../engine/Animation.js"

class Coin extends GameObject
{
    constructor(x, y, w, h, img)
        {
        super(x, y);
      
            this.addComponent(new Physics({x:0, y:0},{x:0, y:0},{x:0, y:0}));
            this.addComponent(new Renderer('red', w, h, img));
            
            

       
      
        this.tag = "coin";
        
        
    }
    update(deltaTime)
    {
        
        super.update(deltaTime);
    }

}

export default Coin