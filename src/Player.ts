import * as THREE from 'three'
import RAPIER from '@dimforge/rapier3d-compat'
import { PhysicsWorld } from './PhysicsWorld'
import {
  BALL_RADIUS,
  BALL_MASS,
  BALL_RESTITUTION,
  GROUND_FRICTION,
  PLAYER_LINEAR_DAMPING,
  PLAYER_ANGULAR_DAMPING,
  RESET_POSITION,
} from './config'

export class Player {
  mesh!: THREE.Mesh
  rigidBody!: RAPIER.RigidBody

  init(scene: THREE.Scene, physicsWorld: PhysicsWorld): void {
    // --- Three.js mesh ---
    const geometry = new THREE.SphereGeometry(BALL_RADIUS, 32, 32)
    const material = new THREE.MeshStandardMaterial({
      color: 0xc0c0c0,
      metalness: 0.85,
      roughness: 0.2,
    })
    this.mesh = new THREE.Mesh(geometry, material)
    this.mesh.castShadow = true
    scene.add(this.mesh)

    // --- Rapier rigid body ---
    const bodyDesc = RAPIER.RigidBodyDesc.dynamic()
      .setTranslation(RESET_POSITION.x, RESET_POSITION.y, RESET_POSITION.z)
      .setLinearDamping(PLAYER_LINEAR_DAMPING)
      .setAngularDamping(PLAYER_ANGULAR_DAMPING)

    this.rigidBody = physicsWorld.world.createRigidBody(bodyDesc)

    const colliderDesc = RAPIER.ColliderDesc.ball(BALL_RADIUS)
      .setMass(BALL_MASS)
      .setFriction(GROUND_FRICTION)
      .setRestitution(BALL_RESTITUTION)

    physicsWorld.world.createCollider(colliderDesc, this.rigidBody)
  }

  reset(): void {
    this.rigidBody.setTranslation(
      { x: RESET_POSITION.x, y: RESET_POSITION.y, z: RESET_POSITION.z },
      true
    )
    this.rigidBody.setLinvel({ x: 0, y: 0, z: 0 }, true)
    this.rigidBody.setAngvel({ x: 0, y: 0, z: 0 }, true)
  }

  syncMesh(): void {
    const pos = this.rigidBody.translation()
    const rot = this.rigidBody.rotation()
    this.mesh.position.set(pos.x, pos.y, pos.z)
    this.mesh.quaternion.set(rot.x, rot.y, rot.z, rot.w)
  }

  getVelocity(): THREE.Vector3 {
    const v = this.rigidBody.linvel()
    return new THREE.Vector3(v.x, v.y, v.z)
  }
}
