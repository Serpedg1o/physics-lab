// ============================================================
// Physics Lab — Movement Configuration
// All parameters in one place. No magic numbers in the code.
// ============================================================

// --- Ball geometry ---
export const BALL_RADIUS = 0.5;
export const BALL_MASS = 1.0;

// --- Movement forces ---
// Primary force applied each frame when pressing WASD.
// Higher = faster acceleration, snappier feel.
export const PLAYER_MOVE_FORCE = 18.0;

// Multiplier applied on top of PLAYER_MOVE_FORCE each frame.
// Effective force = PLAYER_MOVE_FORCE * PLAYER_ACCELERATION.
// Tune this alongside damping to control how quickly the ball reaches max speed.
export const PLAYER_ACCELERATION = 1.0;

// Terminal velocity (units/s). Rapier's damping + force balance will
// naturally plateau, but we also clamp via impulse scaling.
export const PLAYER_MAX_SPEED = 12.0;

// --- Damping ---
// Linear damping: drag on translational velocity.
// 0 = frictionless ice, high values = sluggish/sticky.
// Good starting range: 1.5–3.5
export const PLAYER_LINEAR_DAMPING = 2.5;

// Angular damping: drag on rotational velocity (rolling spin).
// Usually slightly higher than linear damping for stable rolling.
export const PLAYER_ANGULAR_DAMPING = 3.0;

// --- Boost (Shift) ---
// Multiplier applied to PLAYER_MOVE_FORCE when Shift is held.
// This is NOT a dash — it's sustained higher force.
export const BOOST_MULTIPLIER = 2.2;

// Max speed while boost is active.
export const BOOST_MAX_SPEED = 22.0;

// --- Ground physics ---
// Friction between ball and ground plane (Rapier friction coefficient).
export const GROUND_FRICTION = 0.6;

// Restitution (bounciness) of ball. Keep near 0 for rolling feel.
export const BALL_RESTITUTION = 0.05;

// --- Camera ---
export const CAMERA_DISTANCE = 10.0;
export const CAMERA_HEIGHT = 5.0;
// Lerp factor for camera follow (0 = static, 1 = instant snap).
export const CAMERA_LERP = 0.08;

// --- Scene ---
export const GROUND_SIZE = 200.0;
export const RESET_POSITION = { x: 0, y: 1.0, z: 0 } as const;

// --- Physics simulation ---
export const PHYSICS_TIMESTEP = 1 / 60;
