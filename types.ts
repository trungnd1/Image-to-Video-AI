
export enum AppState {
  IDLE,
  GENERATING,
  SUCCESS,
  ERROR,
}

export interface User {
  name: string;
  email: string;
  picture: string;
}
