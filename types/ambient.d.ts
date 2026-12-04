declare module "canvas-confetti" {
  const confetti: (...args: unknown[]) => Promise<null> | null
  export default confetti
}
