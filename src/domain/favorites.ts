export function pin<T extends { login: string }>(items: T[], user: T) {
  return [
    user,
    ...items.filter((x) => x.login.toLowerCase() !== user.login.toLowerCase()),
  ];
}
