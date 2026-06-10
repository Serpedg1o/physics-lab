import * as THREE from 'three'
import { Player } from './Player'
import { InputState } from './InputSystem'
import {
  PLAYER_MOVE_FORCE,
  PLAYER_ACCELERATION,
  PLAYER_MAX_SPEED,
  BOOST_MULTIPLIER,
  BOOST_MAX_SPEED,
} from './config'

export class MovementSystem {
  // Direction camera is facing in XZ plane (updated each frame by CameraSystem)
  cameraYaw = 0

  apply(player: Player, input: InputState): void {
    const { forward, backward, left, right, boost } = input

    // Build movement direction relative to camera facing
    const dir = new THREE.Vector3()
    if (forward)  dir.z -= 1
    if (backward) dir.z += 1
    if (left)     dir.x -= 1
    if (right)    dir.x += 1

    if (dir.lengthSq() === 0) return

    dir.normalize()

    // Rotate by camera yaw so WASD is camera-relative
    dir.applyAxisAngle(new THREE.Vector3(0, 1, 0), this.cameraYaw)

    const force = PLAYER_MOVE_FORCE * PLAYER_ACCELERATION * (boost ? BOOST_MULTIPLIER : 1)
    const maxSpeed = boost ? BOOST_MAX_SPEED : PLAYER_MAX_SPEED

    // Clamp: don't apply force beyond max speed in the movement direction
    const vel = player.getVelocity()
    const horizVel = new THREE.Vector3(vel.x, 0, vel.z)
    const speed = horizVel.length()

    if (speed < maxSpeed) {
      const scale = Math.min(force, force * (1 - speed / maxSpeed) + force * 0.15)
      player.rigidBody.addForce({ x: dir.x * scale, y: 0, z: dir.z * scale }, true)
    }
  }

  getHorizontalSpeed(player: Player): number {
    const vel = player.getVelocity()
    return Math.sqrt(vel.x * vel.x + vel.z * vel.z)
  }
}
