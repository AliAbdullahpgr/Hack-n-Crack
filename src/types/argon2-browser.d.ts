declare module "argon2-browser/dist/argon2-bundled.min.js" {
  export type Argon2HashResult = {
    encoded: string;
    hash: Uint8Array;
    hashHex: string;
  };

  export type Argon2HashOptions = {
    pass: string;
    salt: Uint8Array;
    time?: number;
    mem?: number;
    parallelism?: number;
    hashLen?: number;
    type?: number;
  };

  export const ArgonType: {
    Argon2d: number;
    Argon2i: number;
    Argon2id: number;
  };

  export function hash(options: Argon2HashOptions): Promise<Argon2HashResult>;

  const argon2: {
    hash: typeof hash;
    ArgonType: typeof ArgonType;
  };

  export default argon2;
}
