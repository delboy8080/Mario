import GameObject from "../engine/gameobject.js"
import UI from "../engine/ui.js"
import {Images} from "../engine/resources.js"
class PlayerUI extends GameObject
{
    constructor(x, y, w, h, img)
    {
        super(x, y);
        this.addComponent(new UI("Mario", 10 , 10));

        this.tag = "HUD";
    }
    draw(ctx)
    {
        let cam = this.game.camera;
        let player = this.getByTag("player")[0];
        ctx.font = new FontFace("mario font", new URL("/Mario.otf", window.location.href),
        {sizeAdjust:"200%"});
        ctx.fillStyle = "white";
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';

        let w = this.game.canvas.width;
        // Fill in the text at the given position plus the camera position.
        ctx.fillText(String(player.score).padStart(6, '0'), 10 + cam.x, 40 + cam.y);
        ctx.drawImage( Images.Coin, w/4 + cam.x, 40+ cam.y,24,24);
        ctx.fillText(" x  " + player.coins, w/4+24 + cam.x, 40+ cam.y);

        ctx.fillText(player.time.toFixed(0),  w/4*3+10 + cam.x, 40+ cam.y);
        super.draw(ctx);
    }
}

export default PlayerUI