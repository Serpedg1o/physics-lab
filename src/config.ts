// ============================================================
// Physics Lab — Movement Configuration
// ============================================================

export const BALL_RADIUS = 0.5;
export const BALL_MASS = 1.0;

export const PLAYER_MOVE_FORCE = 0.8;      // импульс за кадр (не умножается на delta)
export const PLAYER_ACCELERATION = 1.0;
export const PLAYER_MAX_SPEED = 12.0;
export const PLAYER_BRAKE_FORCE = 0.985;     // множитель скорости каждый кадр без ввода (0.85 = -15% за кадр)

export const BOOST_MULTIPLIER = 2.0;
export const BOOST_MAX_SPEED = 20.0;

export const GROUND_FRICTION = 0.0;         // не используем физическое трение — управляем сами
export const BALL_RESTITUTION = 0.0;

export const CAMERA_DISTANCE = 10.0;
export const CAMERA_HEIGHT = 5.0;
export const CAMERA_LERP = 0.08;

export const GROUND_SIZE = 200.0;
export const RESET_POSITION = { x: 0, y: 0.51, z: 0 } as const;  // ровно радиус + чуть выше пола

export const PHYSICS_TIMESTEP = 1 / 60;