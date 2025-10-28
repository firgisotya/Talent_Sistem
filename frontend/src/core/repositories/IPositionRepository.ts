export interface IPositionRepository {
  getAllPositions(): Promise<any>;
  getAll(): Promise<any>; // Added for compatibility
  createPosition(positionData: any): Promise<any>;
  updatePosition(id: string, positionData: any): Promise<any>;
  deletePosition(id: string): Promise<void>;
}