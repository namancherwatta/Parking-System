import { ParkingFloor } from "../models/parkingFloor";
import { Vehicle } from "../models/vehicle";
import { SpotStatus } from "../models/enum";
import { ParkingSpot } from "../models/parkingSpot";

export class SpotAllocator {

  findSpot(floors: ParkingFloor[], vehicle: Vehicle): ParkingSpot | null {
    for (const floor of floors) {
      const spot = floor.getAvailableSpot(vehicle);
      if (spot) {
        spot.status = SpotStatus.OCCUPIED;
        spot.parkedVehicle = vehicle;
        return spot;
      }
    }
    return null;
  }
}
