import { Timer } from "../node_modules/three/build/three.module.js"

export * from "../node_modules/three/build/three.module.js"

/** Clock-shaped timer for react-three-fiber, which still constructs `THREE.Clock`. */
export class Clock {
  constructor(autoStart = true) {
    this.autoStart = autoStart
    this.startTime = 0
    this.oldTime = 0
    this.elapsedTime = 0
    this.running = false
    this.timer = new Timer()
  }

  start() {
    this.startTime = performance.now()
    this.oldTime = this.startTime
    this.elapsedTime = 0
    this.running = true
    this.timer.reset()
  }

  stop() {
    this.getElapsedTime()
    this.running = false
    this.autoStart = false
  }

  getElapsedTime() {
    this.getDelta()
    return this.elapsedTime
  }

  getDelta() {
    if (this.autoStart && !this.running) {
      this.start()
      return 0
    }
    if (!this.running) return 0
    this.timer.update()
    const diff = this.timer.getDelta()
    this.oldTime = performance.now()
    this.elapsedTime += diff
    return diff
  }
}
