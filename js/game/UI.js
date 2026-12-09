import GameObject from "../engine/gameobject.js"
import UI from "../engine/ui.js"
import {Images} from "../engine/resources.js"
class PlayerUI extends GameObject
{
    constructor(x, y, w, h, img)
    {
        super(x, y);
      
        var f = new FontFace('Mario', 'url(Mario.ttf)');

        f.load().then(function(font) {

  // Ready to use the font in a canvas context
  console.log('font ready');

  // Add font on the html page
  document.fonts.add(font);

  

        });
        this.tag = "HUD";
    }
    draw(ctx)
    {
        
        // Work that does not require `font_name` to be loaded…
       
        let cam = this.game.camera;
        let player = this.getByTag("player")[0];
        ctx.font = "12px Mario";
        ctx.fillStyle = "white";
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';

        let w = this.game.canvas.width;
        // Fill in the text at the given position plus the camera position.
        ctx.fillText(String(player.score).padStart(6, '0'), 10 + cam.x, 40 + cam.y);
        ctx.fillText("Mario", 10 + cam.x, 10 + cam.y);
        ctx.drawImage( Images.Coin, w/4 + cam.x, 40+ cam.y,24,24);
        ctx.fillText(" x  " + String(player.coins).padStart(3, '0'), w/4+24 + cam.x, 40+ cam.y);

        ctx.fillText("Time", w/4*3+10+ cam.x, 10 + cam.y);
        ctx.fillText(player.time.toFixed(0),  w/4*3+10 + cam.x, 40+ cam.y);
        super.draw(ctx);
    }
}

export default PlayerUI