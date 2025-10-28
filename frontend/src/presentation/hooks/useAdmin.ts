import { useState, useEffect } from 'react';
import { 
  GetAllBiodataUseCase, 
  GetBiodataByIdUseCase, 
  DeleteBiodataByIdUseCase, 
  GetStatisticsUseCase 
} from '../../core/usecases/admin';

interface UseAdminProps {
  getAllBiodataUseCase: GetAllBiodataUseCase;
  getBiodataByIdUseCase: GetBiodataByIdUseCase;
  deleteBiodataByIdUseCase: DeleteBiodataByIdUseCase;
  getStatisticsUseCase: GetStatisticsUseCase;
}

export const useAdmin = ({ 
  getAllBiodataUseCase, 
  getBiodataByIdUseCase, 
  deleteBiodataByIdUseCase, 
  getStatisticsUseCase 
}: UseAdminProps) => {
  const [biodataList, setBiodataList] = useState<any[]>([]);
  const [biodataDetail, setBiodataDetail] = useState<any>(null);
  const [statistics, setStatistics] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchAllBiodata = async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await getAllBiodataUseCase.execute();
      setBiodataList(result.data.data);
      return result;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch biodata list');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const fetchBiodataById = async (id: string) => {
    try {
      setLoading(true);
      setError(null);
      const result = await getBiodataByIdUseCase.execute(id);
      setBiodataDetail(result);
      return result;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch biodata detail');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteBiodataById = async (id: string) => {
    try {
      setLoading(true);
      setError(null);
      await deleteBiodataByIdUseCase.execute(id);
      
      // Remove the biodata from the local state
      setBiodataList(biodataList.filter(item => item.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete biodata');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const fetchStatistics = async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await getStatisticsUseCase.execute();
      setStatistics(result);
      return result;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch statistics');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    biodataList,
    biodataDetail,
    statistics,
    loading,
    error,
    fetchAllBiodata,
    fetchBiodataById,
    deleteBiodataById,
    fetchStatistics
  };
};