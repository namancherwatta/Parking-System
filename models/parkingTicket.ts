import { Vehicle } from "./vehicle";
import { ParkingSpot } from "./parkingSpot";

export class ParkingTicket {
  ticketId!: string;
  vehicle!: Vehicle;
  spot!: ParkingSpot;
  entryTime!: Date;
  exitTime?: Date;
  fee?: number;
}
