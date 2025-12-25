export interface FeeStrategy {
  calculate(hours: number): number;
}
