import { FeeStrategy } from "./feeStrategy";

export class BikeFeeStrategy implements FeeStrategy {
  calculate(hours: number): number {
    return hours * 10;
  }
}
