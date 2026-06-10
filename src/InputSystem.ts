export interface InputState {
  forward: boolean
  backward: boolean
  left: boolean
  right: boolean
  boost: boolean
  reset: boolean
}

export class InputSystem {
  private keys: Record<string, boolean> = {}

  init(): void {
    window.addEventListener('keydown', (e) => {
      this.keys[e.code] = true
    })
    window.addEventListener('keyup', (e) => {
      this.keys[e.code] = false
    })
  }

  getState(): InputState {
    return {
      forward:  this.keys['KeyW'] ?? false,
      backward: this.keys['KeyS'] ?? false,
      left:     this.keys['KeyA'] ?? false,
      right:    this.keys['KeyD'] ?? false,
      boost:    this.keys['ShiftLeft'] || this.keys['ShiftRight'] ? true : false,
      reset:    this.keys['KeyR'] ?? false,
    }
  }

  // Consume reset so it only fires once per press
  consumeReset(): boolean {
    if (this.keys['KeyR']) {
      this.keys['KeyR'] = false
      return true
    }
    return false
  }
}
