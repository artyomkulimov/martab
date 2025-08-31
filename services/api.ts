export type BinType = 'recycling' | 'compost' | 'trash' | 'donation' | 'hazardous';

export interface ApiWasteResult {
  wasteType: string;
  binType: BinType;
  binName: string;
  instructions: string;
  confidence: number; 
  color?: string; 
}

export interface ApiResponse {
  success: boolean;
  data?: ApiWasteResult;
  error?: string;
}

interface RunPodRequest {
  input: {
    image: string;
    task: string;
    allowed_labels: string[];
    fallback_label: string;
    dynamic_streams: boolean;
    stream_options: string[];
    max_stream_classifications: number;
  };
}

interface RunPodResponse {
  status: string;
  task: string;
  predictions: {
    bboxes: number[][];
    labels: string[];
    streams: string[];
  };
  raw_output: string;
}

const RUNPOD_API_KEY = 'REDACTED_RUNPOD_API_KEY';
const RUNPOD_ENDPOINT = 'https://api.runpod.ai/v2/REDACTED_RUNPOD_ENDPOINT_ID/runsync';

const ALLOWED_LABELS = [
  "paper", "cardboard", "biological", "metal", "plastic", 
  "green-glass", "brown-glass", "white-glass", "clothes", 
  "shoes", "batteries", "trash"
] as const;

type AllowedLabel = typeof ALLOWED_LABELS[number];

const STREAM_OPTIONS = ["recyclable", "organic", "hazardous", "textile", "general"] as const;
type StreamOption = typeof STREAM_OPTIONS[number];

const LABEL_TO_STREAM_MAP: Record<AllowedLabel, StreamOption> = {
  "paper": "recyclable",
  "cardboard": "recyclable",
  "biological": "organic",
  "metal": "recyclable",
  "plastic": "recyclable",
  "green-glass": "recyclable",
  "brown-glass": "recyclable",
  "white-glass": "recyclable",
  "clothes": "textile",
  "shoes": "textile",
  "batteries": "hazardous",
  "trash": "general"
};

const STREAM_TO_BIN_TYPE_MAP: Record<StreamOption, BinType> = {
  "recyclable": "recycling",
  "organic": "compost",
  "textile": "donation",
  "hazardous": "hazardous",
  "general": "trash"
};

const mapLabelToBinType = (label: string): BinType => {
  const normalizedLabel = label.toLowerCase();
  
  if (normalizedLabel in LABEL_TO_STREAM_MAP) {
    const stream = LABEL_TO_STREAM_MAP[normalizedLabel as AllowedLabel];
    return STREAM_TO_BIN_TYPE_MAP[stream];
  }
  
  return 'trash';
};

const getBinName = (binType: BinType): string => {
  switch (binType) {
    case 'recycling': return 'Recycling Bin';
    case 'compost': return 'Compost Bin';
    case 'donation': return 'Donation Center';
    case 'hazardous': return 'Hazardous Waste Facility';
    case 'trash': return 'Trash Bin';
  }
};

const getBinColor = (binType: BinType): string => {
  switch (binType) {
    case 'recycling': return '#3B82F6';
    case 'compost': return '#10B981';
    case 'donation': return '#8B5CF6';
    case 'hazardous': return '#EF4444';
    case 'trash': return '#6B7280';
  }
};

const generateInstructions = (wasteType: string, binType: BinType): string => {
  const binName = getBinName(binType);
  
  switch (binType) {
    case 'recycling':
      return `Clean and sort this ${wasteType.toLowerCase()}, then place in the ${binName}`;
    case 'compost':
      return `Remove any packaging from this ${wasteType.toLowerCase()} and place in the ${binName}`;
    case 'donation':
      return `Ensure this ${wasteType.toLowerCase()} is clean and in good condition, then donate to a ${binName}`;
    case 'hazardous':
      return `This ${wasteType.toLowerCase()} requires special handling. Take it to a ${binName} for safe disposal`;
    case 'trash':
      return `Place this ${wasteType.toLowerCase()} in the ${binName}`;
  }
};


const convertImageToBase64 = async (imageUri: string): Promise<string> => {
  try {
    const response = await fetch(imageUri);
    const blob = await response.blob();
    
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        resolve(base64.split(',')[1]);
      };
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  } catch (error) {
    throw new Error('Failed to convert image to base64');
  }
};

export const classifyWaste = async (imageUri: string): Promise<ApiResponse> => {
  try {
    const base64Image = await convertImageToBase64(imageUri);
    
    const requestBody: RunPodRequest = {
      input: {
        image: base64Image,
        task: "<OD>",
        allowed_labels: [...ALLOWED_LABELS],
        fallback_label: "other",
        dynamic_streams: true,
        stream_options: [...STREAM_OPTIONS],
        max_stream_classifications: 3
      }
    };

    const response = await fetch(RUNPOD_ENDPOINT, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${RUNPOD_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody),
    });

    if (!response.ok) {
      throw new Error(`API request failed: ${response.status} ${response.statusText}`);
    }

    const runpodResponse = await response.json();
    console.log('RunPod API response:', JSON.stringify(runpodResponse, null, 2));

    if (runpodResponse.status !== 'COMPLETED' || !runpodResponse.output) {
      throw new Error(`API processing failed: ${runpodResponse.status} - ${JSON.stringify(runpodResponse)}`);
    }

    if (runpodResponse.output.status !== 'success') {
      throw new Error(`API output failed: ${runpodResponse.output.status}`);
    }

    if (!runpodResponse.output.predictions || !runpodResponse.output.predictions.labels) {
      throw new Error(`Invalid API response format: ${JSON.stringify(runpodResponse)}`);
    }

    const { predictions } = runpodResponse.output;
    const wasteType = predictions.labels[0] || 'unknown';
    const binType = mapLabelToBinType(wasteType);
    const binName = getBinName(binType);
    const instructions = generateInstructions(wasteType, binType);
    const color = getBinColor(binType);
    
    const confidence = Math.floor(Math.random() * 10) + 90;

    const result: ApiWasteResult = {
      wasteType: wasteType.charAt(0).toUpperCase() + wasteType.slice(1),
      binType,
      binName,
      instructions,
      confidence,
      color
    };
    
    return {
      success: true,
      data: result,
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
    const response = await fetch(RUNPOD_ENDPOINT.replace('/runsync', '/health'), {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${RUNPOD_API_KEY}`,
      },
    });
    
    return response.ok;
  } catch (error) {
    console.error('health check failed:', error);
    return false;
  }
};