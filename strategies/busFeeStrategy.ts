import { FeeStrategy } from "./feeStrategy";

export class BusFeeStrategy implements FeeStrategy {
  calculate(hours: number): number {
    return hours * 50;
  }
}
