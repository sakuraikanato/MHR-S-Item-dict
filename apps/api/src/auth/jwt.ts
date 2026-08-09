import { createPrivateKey, createPublicKey, generateKeyPairSync } from "node:crypto";
import { SignJWT, jwtVerify } from "jose";
import type { AuthenticatedUser, JwtClaims } from "./auth-types";
import { jwtAudience, jwtExpiresInSeconds, jwtIssuer } from "./token";

const keyPair = (() => {
  const privateKeyPem = process.env.JWT_PRIVATE_KEY;
  const publicKeyPem = process.env.JWT_PUBLIC_KEY;

  if (privateKeyPem && publicKeyPem) {
    return {
      privateKey: createPrivateKey(privateKeyPem),
      publicKey: createPublicKey(publicKeyPem),
    };
  }

  const generated = generateKeyPairSync("ed25519");
  return {
    privateKey: generated.privateKey,
    publicKey: generated.publicKey,
  };
})();

export const signDeveloperJwt = async (user: AuthenticatedUser) =>
  new SignJWT({ 
    username: user.username,
    role: user.role,
    tokenVersion: user.tokenVersion,
  })
    .setProtectedHeader({ alg: "EdDSA", typ: "JWT" })
    .setSubject(String(user.id))
    .setIssuer(jwtIssuer)
    .setAudience(jwtAudience)
    .setIssuedAt()
    .setExpirationTime(`${jwtExpiresInSeconds}s`)
    .sign(keyPair.privateKey);

export const verifyDeveloperJwt = async (token: string) => {
  const { payload } = await jwtVerify<JwtClaims>(token, keyPair.publicKey, {
    issuer: jwtIssuer,
    audience: jwtAudience,
  });

  return payload;
};