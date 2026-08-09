export interface AuthenticatedUser {
  id: number;
  username: string;
  role: "developer";
  tokenVersion: number;
}

export interface JwtClaims {
  sub: string;
  username: string;
  role: "developer";
  tokenVersion: number;
  iss: "mhrise-database";
  aud: "developer-api";
  iat: number;
  exp: number;
}