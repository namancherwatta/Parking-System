import { FeeStrategy } from "./feeStrategy";

export class CarFeeStrategy implements FeeStrategy {
  calculate(hours: number): number {
    return hours * 20;
  }
}
