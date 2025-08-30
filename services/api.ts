//todo change this later when the actual api is running
export interface ApiWasteResult {
  wasteType: string;
  binType: 'recycling' | 'compost' | 'trash';
  binName: string;
  instructions: string;
  confidence: number; 
  co2Impact: number; 
  color?: string; 
}

export interface ApiResponse {
  success: boolean;
  data?: ApiWasteResult;
  error?: string;
}


// mock data, remove this when api running
const mockResults: ApiWasteResult[] = [
  {
    wasteType: 'Plastic Bottle',
    binType: 'recycling',
    binName: 'Recycling Bin',
    instructions: 'Empty and rinse the bottle, then place in blue recycling bin',
    confidence: 94,
    co2Impact: 0.5,
    color: '#3B82F6'
  },
  {
    wasteType: 'Food Waste',
    binType: 'compost',
    binName: 'Compost Bin',
    instructions: 'Remove any packaging and place in green compost bin',
    confidence: 88,
    co2Impact: 0.2,
    color: '#10B981'
  },
  {
    wasteType: 'General Waste',
    binType: 'trash',
    binName: 'Trash Bin',
    instructions: 'Place in general waste bin',
    confidence: 76,
    co2Impact: 0,
    color: '#6B7280'
  }
];


export const classifyWaste = async (imageUri: string): Promise<ApiResponse> => {
  try {
    //! implement the acual api call, setup the backend on my local server first.

    await new Promise(resolve => setTimeout(resolve, 2000)); 
    
    const mockResult = mockResults[Math.floor(Math.random() * mockResults.length)];
    
    return {
      success: true,
      data: mockResult,
    };
  } catch (error) {
    console.error('Error classifying waste:', error);
    
    let errorMessage: string;
    if (error instanceof Error) {
      errorMessage = error.message;
    } else {
      errorMessage = 'Failed to classify waste';
    }
    
    return {
      success: false,
      error: errorMessage,
    };
  }
};


export const checkApiHealth = async (): Promise<boolean> => {
  try {
    //! create check later.
    return true;
    
  } catch (error) {
    console.error('health check failed:', error);
    return false;
  }
};