import { useState, useEffect } from 'react';
import { 
  CreateBiodataUseCase, 
  GetBiodataUseCase, 
  UpdateBiodataUseCase, 
  DeleteBiodataUseCase, 
} from '../../core/usecases/biodata';

interface UseBiodataProps {
  createBiodataUseCase: CreateBiodataUseCase;
  getBiodataUseCase: GetBiodataUseCase;
  updateBiodataUseCase: UpdateBiodataUseCase;
  deleteBiodataUseCase: DeleteBiodataUseCase;
}

export const useBiodata = ({ 
  createBiodataUseCase, 
  getBiodataUseCase, 
  updateBiodataUseCase, 
  deleteBiodataUseCase 
}: UseBiodataProps) => {
  const [biodata, setBiodata] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createBiodata = async (biodataData: any) => {
    try {
      setLoading(true);
      setError(null);
      const result = await createBiodataUseCase.execute(biodataData);
      setBiodata(result);
      return result;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create biodata');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const fetchBiodata = async (userId: string) => {
    try {
      setLoading(true);
      setError(null);
      const result = await getBiodataUseCase.execute(userId);
      setBiodata(result);
      return result;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch biodata');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateBiodata = async (id: string, biodataData: any) => {
    try {
      setLoading(true);
      setError(null);
      const result = await updateBiodataUseCase.execute(id, biodataData);
      setBiodata(result);
      return result;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update biodata');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteBiodata = async (id: string) => {
    try {
      setLoading(true);
      setError(null);
      await deleteBiodataUseCase.execute(id);
      setBiodata(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete biodata');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    biodata,
    loading,
    error,
    createBiodata,
    fetchBiodata,
    updateBiodata,
    deleteBiodata
  };
};