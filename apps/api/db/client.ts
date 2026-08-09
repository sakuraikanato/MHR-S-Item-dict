export type DatabaseClient = {
  readonly kind: "mysql-placeholder";
};

export const createDbClient = (): DatabaseClient => {
  return {
    kind: "mysql-placeholder",
  };
};

export const db = createDbClient();