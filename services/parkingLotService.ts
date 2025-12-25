import { ParkingRepository } from "../repository/parkingRepository";
import { SpotAllocator } from "./spotAllocator";
import { Vehicle } from "../models/vehicle";
import { ParkingTicket } from "../models/parkingTicket";
import { FeeCalculator } from "./feeCalculator";
import { SpotStatus } from "../models/enum";

const id = crypto.randomUUID();

export class ParkingLotService {
  private allocator = new SpotAllocator();

  constructor(private repo: ParkingRepository) {}

  checkIn(vehicle: Vehicle): ParkingTicket {
    const spot = this.allocator.findSpot(this.repo.floors, vehicle);

    if (!spot) {
      throw new Error("No parking spot available");
    }

    const ticket = new ParkingTicket();
    ticket.ticketId = crypto.randomUUID();
    ticket.vehicle = vehicle;
    ticket.spot = spot;
    ticket.entryTime = new Date();

    this.repo.activeTickets.set(ticket.ticketId, ticket);
    return ticket;
  }

  checkOut(ticketId: string): number {
    const ticket = this.repo.activeTickets.get(ticketId);

    if (!ticket) {
      throw new Error("Invalid ticket");
    }

    ticket.exitTime = new Date();

    const hours = Math.max(
      1,
      Math.ceil(
        (ticket.exitTime.getTime() - ticket.entryTime.getTime()) /
          (1000 * 60 * 60)
      )
    );

    const strategy = FeeCalculator.getStrategy(ticket.vehicle.type);
    ticket.fee = strategy.calculate(hours);

    // free spot
    ticket.spot.status = SpotStatus.FREE;
    ticket.spot.parkedVehicle = null;

    this.repo.activeTickets.delete(ticketId);

    return ticket.fee;
  }

  getAvailability() {
    const availability: Record<string, number> = {};

    for (const floor of this.repo.floors) {
      for (const spot of floor.spots) {
        if (spot.status === SpotStatus.FREE) {
          availability[spot.spotType] =
            (availability[spot.spotType] || 0) + 1;
        }
      }
    }

    return availability;
  }
}
