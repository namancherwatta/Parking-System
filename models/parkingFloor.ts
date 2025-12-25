import { ParkingSpot } from "./parkingSpot";
import { Vehicle } from "./vehicle";
import { SpotStatus } from "./enum";

export class ParkingFloor {
  constructor(
    public floorNumber: number,
    public spots: ParkingSpot[]
  ) {}

  getAvailableSpot(vehicle: Vehicle): ParkingSpot | null {
    for (const spot of this.spots) {
      if (spot.status === SpotStatus.FREE && spot.canFit(vehicle)) {
        return spot;
      }
    }
    return null;
  }
}
