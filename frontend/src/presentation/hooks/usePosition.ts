import { useState, useEffect } from 'react';
import { 
  GetAllPositionsUseCase, 
  CreatePositionUseCase, 
  UpdatePositionUseCase, 
  DeletePositionUseCase 
} from '../../core/usecases/position';

interface UsePositionProps {
  getAllPositionsUseCase: GetAllPositionsUseCase;
  createPositionUseCase: CreatePositionUseCase;
  updatePositionUseCase: UpdatePositionUseCase;
  deletePositionUseCase: DeletePositionUseCase;
}

export const usePosition = ({ 
  getAllPositionsUseCase, 
  createPositionUseCase, 
  updatePositionUseCase, 
  deletePositionUseCase 
}: UsePositionProps) => {
  const [positions, setPositions] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchAllPositions = async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await getAllPositionsUseCase.execute();
      setPositions(result.data);
      return result;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch positions');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const createPosition = async (positionData: any) => {
    try {
      setLoading(true);
      setError(null);
      const result = await createPositionUseCase.execute(positionData);
      setPositions([...positions, result]);
      return result;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create position');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updatePosition = async (id: string, positionData: any) => {
    try {
      setLoading(true);
      setError(null);
      const result = await updatePositionUseCase.execute(id, positionData);
      
      // Update the position in the local state
      setPositions(positions.map(pos => pos.id === id ? result : pos));
      return result;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update position');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deletePosition = async (id: string) => {
    try {
      setLoading(true);
      setError(null);
      await deletePositionUseCase.execute(id);
      
      // Remove the position from the local state
      setPositions(positions.filter(pos => pos.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete position');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    positions,
    loading,
    error,
    fetchAllPositions,
    createPosition,
    updatePosition,
    deletePosition
  };
};