import { SpotStatus, SpotType, VehicleType } from "./enum";
import { Vehicle } from "./vehicle";

export class ParkingSpot {
  public status: SpotStatus = SpotStatus.FREE;
  public parkedVehicle: Vehicle | null = null;

  constructor(
    public id: string,
    public spotType: SpotType
  ) {}

  canFit(vehicle: Vehicle): boolean {
    if (vehicle.type === VehicleType.MOTORCYCLE) return true;
    if (vehicle.type === VehicleType.CAR)
      return this.spotType !== SpotType.MOTORCYCLE;

    return this.spotType === SpotType.LARGE;
  }
}
