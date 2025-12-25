import { ParkingRepository } from "./repository/parkingRepository";
import { ParkingFloor } from "./models/parkingFloor";
import { ParkingSpot } from "./models/parkingSpot";
import { SpotType, VehicleType } from "./models/enum";
import { ParkingLotService } from "./services/parkingLotService";
import { Vehicle } from "./models/vehicle";

// Setup
const repo = new ParkingRepository();

repo.floors.push(
  new ParkingFloor(1, [
    new ParkingSpot("1A", SpotType.MOTORCYCLE),
    new ParkingSpot("1B", SpotType.COMPACT),
    new ParkingSpot("1C", SpotType.LARGE),
  ])
);

const service = new ParkingLotService(repo);

// Entry
const car = new Vehicle("KA01AB1234", VehicleType.CAR);
const ticket = service.checkIn(car);

console.log("Ticket:", ticket.ticketId);

// Exit
setTimeout(() => {
  const fee = service.checkOut(ticket.ticketId);
  console.log("Parking Fee:", fee);
}, 3000);
