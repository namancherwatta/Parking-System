import { VehicleType } from "../models/enum";
import { FeeStrategy } from "../strategies/feeStrategy";
import { BikeFeeStrategy } from "../strategies/bikeFeeStrategy";
import { CarFeeStrategy } from "../strategies/carFeeStrategy";
import { BusFeeStrategy } from "../strategies/busFeeStrategy";

export class FeeCalculator {
  static getStrategy(type: VehicleType): FeeStrategy {
    switch (type) {
      case VehicleType.MOTORCYCLE:
        return new BikeFeeStrategy();
      case VehicleType.CAR:
        return new CarFeeStrategy();
      case VehicleType.BUS:
        return new BusFeeStrategy();
      default:
        throw new Error("Invalid vehicle type");
    }
  }
}
