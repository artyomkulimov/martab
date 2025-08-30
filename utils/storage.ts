import AsyncStorage from '@react-native-async-storage/async-storage';

export interface ScanResult {
  id: string;
  timestamp: string;
  imageUri: string;
  wasteType: string;
  binType: 'recycling' | 'compost' | 'trash';
  binName: string;
  instructions: string;
  co2Impact: number; 
}

export interface ScanStats {
  totalScans: number;
  recycledItems: number;
  compostItems: number;
  trashItems: number;
  co2Saved: number;
}

const STORAGE_KEYS = {
  SCAN_RESULTS: '@tarteeb_scan_results',
  STATS: '@tarteeb_stats',
} as const;

export const saveScanResult = async (result: Omit<ScanResult, 'id' | 'timestamp'>): Promise<void> => {
  try {
    const scanResult: ScanResult = {
      ...result,
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
    };

    
    const existingResults = await getScanResults();
    const updatedResults = [scanResult, ...existingResults];

   
    const limitedResults = updatedResults.slice(0, 100);

  
    await AsyncStorage.setItem(STORAGE_KEYS.SCAN_RESULTS, JSON.stringify(limitedResults));

   
    await updateStats(scanResult);
  } catch (error) {
    console.error('Error saving scan result:', error);
  }
};

export const getScanResults = async (): Promise<ScanResult[]> => {
  try {
    const results = await AsyncStorage.getItem(STORAGE_KEYS.SCAN_RESULTS);
    return results ? JSON.parse(results) : [];
  } catch (error) {
    console.error('Error getting scan results:', error);
    return [];
  }
};

export const getStoredStats = async (): Promise<ScanStats> => {
  try {
    const stats = await AsyncStorage.getItem(STORAGE_KEYS.STATS);
    return stats ? JSON.parse(stats) : {
      totalScans: 0,
      recycledItems: 0,
      compostItems: 0,
      trashItems: 0,
      co2Saved: 0,
    };
  } catch (error) {
    console.error('Error getting stats:', error);
    return {
      totalScans: 0,
      recycledItems: 0,
      compostItems: 0,
      trashItems: 0,
      co2Saved: 0,
    };
  }
};

const updateStats = async (newScan: ScanResult): Promise<void> => {
  try {
    const currentStats = await getStoredStats();
    
    const updatedStats: ScanStats = {
      totalScans: currentStats.totalScans + 1,
      recycledItems: currentStats.recycledItems + (newScan.binType === 'recycling' ? 1 : 0),
      compostItems: currentStats.compostItems + (newScan.binType === 'compost' ? 1 : 0),
      trashItems: currentStats.trashItems + (newScan.binType === 'trash' ? 1 : 0),
      co2Saved: currentStats.co2Saved + Math.max(0, newScan.co2Impact),
    };

    await AsyncStorage.setItem(STORAGE_KEYS.STATS, JSON.stringify(updatedStats));
  } catch (error) {
    console.error('Error updating stats:', error);
  }
};

export const removeScanResult = async (scanId: string): Promise<void> => {
  try {
    const existingResults = await getScanResults();
    const scanToRemove = existingResults.find(scan => scan.id === scanId);
    
    if (!scanToRemove) {
      return;
    }
    
    const updatedResults = existingResults.filter(scan => scan.id !== scanId);
    await AsyncStorage.setItem(STORAGE_KEYS.SCAN_RESULTS, JSON.stringify(updatedResults));
    const currentStats = await getStoredStats();
    const updatedStats: ScanStats = {
      totalScans: Math.max(0, currentStats.totalScans - 1),
      recycledItems: Math.max(0, currentStats.recycledItems - (scanToRemove.binType === 'recycling' ? 1 : 0)),
      compostItems: Math.max(0, currentStats.compostItems - (scanToRemove.binType === 'compost' ? 1 : 0)),
      trashItems: Math.max(0, currentStats.trashItems - (scanToRemove.binType === 'trash' ? 1 : 0)),
      co2Saved: Math.max(0, currentStats.co2Saved - Math.max(0, scanToRemove.co2Impact)),
    };

    await AsyncStorage.setItem(STORAGE_KEYS.STATS, JSON.stringify(updatedStats));
  } catch (error) {
    console.error('Error removing scan result:', error);
  }
};

export const clearAllData = async (): Promise<void> => {
  try {
    await AsyncStorage.multiRemove([STORAGE_KEYS.SCAN_RESULTS, STORAGE_KEYS.STATS]);
  } catch (error) {
    console.error('Error clearing data:', error);
  }
};