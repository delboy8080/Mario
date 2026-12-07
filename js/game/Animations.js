
let mario_walk = [];
mario_walk[0] = new Image();
mario_walk[1] = new Image();
mario_walk[2] = new Image();

mario_walk[0].src = './resources/images/Mario Game Assets/Mario_Small_Run1.png';
mario_walk[1].src = './resources/images/Mario Game Assets/Mario_Small_Run2.png';
mario_walk[2].src = './resources/images/Mario Game Assets/Mario_Small_Run3.png';

let mario_idle = [new Image()];
mario_idle[0].src = './resources/images/Mario Game Assets/Mario_Small_Idle.png';


let mario_jump = [new Image()];
mario_jump[0].src = './resources/images/Mario Game Assets/Mario_Small_Jump.png';


let fireFlower = [new Image(),new Image(),new Image(),new Image()];
fireFlower[0].src = './resources/images/Mario Game Assets/Tiles/fireFlower (4).png';
fireFlower[1].src = './resources/images/Mario Game Assets/Tiles/fireFlower (5).png';
fireFlower[2].src = './resources/images/Mario Game Assets/Tiles/fireFlower (6).png';
fireFlower[3].src = './resources/images/Mario Game Assets/Tiles/fireFlower (7).png';

let goombaWalk = [new Image(),new Image()];
goombaWalk[0].src = './resources/images/Mario Game Assets/Goomba_Walk1.png';
goombaWalk[1].src = './resources/images/Mario Game Assets/Goomba_Walk2.png';

let goombaDead= [new Image()];
goombaDead[0].src = './resources/images/Mario Game Assets/Goomba_Flat.png';


let fb = [new Image(),new Image(),new Image(),new Image()] 
fb[0].src = './resources/images/Mario Game Assets/Tiles/fb1.png';
fb[1].src = './resources/images/Mario Game Assets/Tiles/fb2.png';
fb[2].src = './resources/images/Mario Game Assets/Tiles/fb3.png';
fb[3].src = './resources/images/Mario Game Assets/Tiles/fb4.png';

export  {mario_walk, mario_idle, mario_jump,fireFlower, goombaWalk,goombaDead, fb} 