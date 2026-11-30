/** Small shared vocabulary used across simulation, rendering, audio and UI. */
export type SurfaceKind = 'asphalt' | 'sand' | 'dirt' | 'wood' | 'plaza';
export type VehicleKind = 'sports' | 'muscle' | 'sedan' | 'taxi' | 'pickup' | 'buggy' | 'cruiser';
export type WeatherKind = 'clear' | 'overcast' | 'rain' | 'storm' | 'dust' | 'bloodmoon';
export type WeaponId = 'pistol' | 'rifle' | 'shotgun';

export interface Vec2 {
  x: number;
  z: number;
}

/** A ground position with a facing. Facing 0 looks toward +z; forward = (sin yaw, cos yaw). */
export interface Pose2 extends Vec2 {
  yaw: number;
}

export type HatKind = 'none' | 'cowboy' | 'bowler' | 'cap' | 'hood';
export type CoatKind = 'none' | 'duster' | 'vest' | 'poncho';
export type QualityLevel = 'low' | 'medium' | 'high' | 'ultra';

/** What the player wears; persisted and editable at the wardrobe / tailor. */
export interface Outfit {
  hat: HatKind;
  hatColor: number;
  coat: CoatKind;
  coatColor: number;
  shirtColor: number;
  pantsColor: number;
  bandana: boolean;
}
