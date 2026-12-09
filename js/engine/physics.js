// Import the required modules and classes.
import Component from './component.js';
import Renderer from './renderer.js';

// The Physics class extends Component and handles the physics behavior of a game object.
class Physics extends Component {
  // The constructor initializes the physics component with optional initial velocity, acceleration, and gravity.
  constructor(velocity = { x: 0, y: 0 }, acceleration = { x: 0, y: 0 }, gravity = { x: 0, y: 300 }) {
    super(); // Call the parent constructor.
    this.velocity = velocity; // Initialize the velocity.
    this.acceleration = acceleration; // Initialize the acceleration.
    this.gravity = gravity; // Initialize the gravity.
     this.maxFallSpeed = 240;
  }

  // The update method handles how the component's state changes over time.
  update(deltaTime) {
    // Update velocity based on acceleration and gravity.
    this.velocity.x += this.acceleration.x * deltaTime;
    this.velocity.y += (this.acceleration.y + this.gravity.y) * deltaTime;
    // Move the game object based on the velocity.
     if (this.velocity.y > this.maxFallSpeed*2) {
      this.velocity.y = this.maxFallSpeed*2;
    }
    this.gameObject.x += this.velocity.x * deltaTime;
    this.gameObject.y += this.velocity.y * deltaTime;
  }

  // The isColliding method checks if this game object is colliding with another game object.
  isColliding(otherPhysics) {
    // Get the bounding boxes of both game objects.
    const [left, right, top, bottom] = this.getBoundingBox();
    const [otherLeft, otherRight, otherTop, otherBottom] = otherPhysics.getBoundingBox();

    // Check if the bounding boxes overlap. If they do, return true. If not, return false.
    return left < otherRight && right > otherLeft && top < otherBottom && bottom > otherTop;
  }

  // The getBoundingBox method returns the bounding box of the game object in terms of its left, right, top, and bottom edges.
  getBoundingBox() {
    // Get the Renderer component of the game object to get its width and height.
    const renderer = this.gameObject.getComponent(Renderer);
    // Calculate the left, right, top, and bottom edges of the bounding box.
    const left = this.gameObject.x;
    const right = this.gameObject.x + renderer.width;
    const top = this.gameObject.y;
    const bottom = this.gameObject.y + renderer.height;

    // Return the bounding box.
    return [left, right, top, bottom];
  }

  AABBCollision(otherPhysics)
  {
      let center = {x: this.gameObject.x + this.gameObject.getComponent(Renderer).width/2, y:this.gameObject.y + this.gameObject.getComponent(Renderer).height/2 };
      let otherCenter = {x: otherPhysics.gameObject.x + otherPhysics.gameObject.getComponent(Renderer).width/2, y:otherPhysics.gameObject.y + otherPhysics.gameObject.getComponent(Renderer).height/2 };

      let diffX = center.x - otherCenter.x;
      let diffY = center.y - otherCenter.y;

      const overlapX = (this.gameObject.getComponent(Renderer).width/2 + otherPhysics.width/2) - Math.abs(diffX);
      const overlapY = (this.gameObject.getComponent(Renderer).height/2 + otherPhysics.height/2) - Math.abs(diffY);
      if(overlapX < overlapY)
      {
        return diffX < 0 ? "left": "right";
      }
      else
      {
         return diffY < 0 ? "top": "bottom";
      }


  }
}

// The Physics class is then exported as the default export of this module.
export default Physics;
